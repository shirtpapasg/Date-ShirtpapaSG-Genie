#!/usr/bin/env python3
"""
Puppet walk rig, version 3: painted LEGLESS bodies + separate bending legs, mesh-skinned.

    python3 puppet_rig.py build all|<name>      # cut out the body, make legs/arms -> <name>/parts/
    python3 puppet_rig.py trio A|B              # 6 s clip + sheets + hip strips
                                                #   A: bodies with painted arms, B: armless bodies + added arms
    python3 puppet_rig.py still <name> f1,f2,.. out.png [zoom] [y0]   # debug frames of one character

Characters: pip, momo, basil (bodies with painted arms) and pipB, momoB, basilB (armless bodies).

How a character is put together (back to front):
    far leg (darker)  ->  near leg  ->  [B: far arm]  ->  BODY  ->  [B: near arm]
* BODY is ONE picture (the teacher's legless painting, cut out of its white background),
  warped by a triangle mesh with smooth bone weights (linear-blend skinning): the tail bends in
  segments, painted arms (version A) swing about the shoulder, the rest only bobs / leans / squashes.
* LEGS are separate sprites drawn here in the body's own colours (outline colour, fur colour and
  paint grain are sampled from the body picture). Each leg is a triangle mesh with three bones
  (upper leg, lower leg, foot) blended over a wide band at knee and ankle, solved by 2-bone IK
  from a planted foot. The hip end is tucked up behind the round bottom of the body.
* Version B arms are the teacher's own painted arms lifted from the version-A picture of the same
  character, placed on the armless body and swung about the shoulder.
All coordinates are pixels of the body picture after "src_scale" (0.45): x right, y down.
"""
import sys, os, json, math, subprocess
import numpy as np
import cv2

HERE = os.path.dirname(os.path.abspath(__file__))
SCRATCH = "/tmp/claude-0/-home-user/f3e26637-45e3-500b-b0ae-6ea6bcb4a7b0/scratchpad"
SRC_DIR = ("/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/characters/"
           "teacher_adventure_2026-12-01/")
PAD = 120            # transparent margin round every body picture
SRC_SCALE = 0.45

# shared walk (screen pixels / seconds; converted to picture pixels per character)
WALK = dict(fps=60, cycle=0.9, step_px=64.45, duty=0.58, lift_px=9.0, bob_px=2.5, bob_delay=0.055,
            lean=1.2, lean_osc=0.8, squash=0.012, foot_strike=8.0, foot_off=14.0,
            arm=6.0, arm_far=7.0, arm_delay=0.04, tail_lag_frames=8, tail_seg_lag_frames=5,
            far_dx=18, far_dy=-6, far_scale=0.94, far_dark=0.84)

# ----------------------------------------------------------------------------
# Characters
# ----------------------------------------------------------------------------
PIP = dict(
    src="pip_body_nolegs.webp", bottom=542, hip=(335, 474), leg_clear=60, height_px=300,
    tail=dict(line=[(225, 470), (180, 490), (130, 480), (85, 440), (60, 390), (62, 340), (90, 300),
                    (130, 275), (175, 275), (205, 300), (212, 335), (200, 355)],
              mask=[(20, 245), (232, 245), (234, 345), (205, 372), (170, 360), (150, 385), (165, 425),
                    (205, 445), (224, 448), (229, 505), (215, 525), (60, 545), (15, 400)],
              mask_blur=4, joints=(-1, 0.30, 0.60), blend=0.13, amp=(2.4, 3.2, 4.0)),
    arms=dict(near=dict(mask=[(228, 330), (300, 300), (345, 315), (345, 365), (300, 385), (292, 412),
                              (225, 415), (220, 370)], blur=7, pivot=(305, 318)),
              far=dict(mask=[(470, 325), (530, 330), (535, 405), (490, 410), (465, 395)], blur=5,
                       pivot=(472, 345))),
    leg=dict(kind="pip", L1=64, L2=64, r=(34, 30, 24), foot_len=62, foot_h=34, ankle_h=22, outline=5.0,
             fur=(250, 470, 320, 530), foot=(238, 385, 270, 400), grain=(250, 440, 330, 520)),
)
PIPB = dict(
    src="pip_body_noarms_nolegs.webp", bottom=546, hip=(345, 478), leg_clear=60, height_px=300,
    tail=dict(line=[(222, 470), (180, 495), (130, 490), (85, 455), (55, 400), (55, 345), (80, 300),
                    (125, 275), (170, 275), (203, 300), (212, 335), (200, 355)],
              mask=[(10, 245), (232, 245), (236, 350), (205, 372), (170, 360), (150, 385), (165, 425),
                    (205, 445), (222, 450), (227, 505), (215, 530), (60, 548), (10, 400)],
              mask_blur=4, joints=(-1, 0.30, 0.60), blend=0.13, amp=(2.4, 3.2, 4.0)),
    arm_sprites=dict(src="pip",
        near=dict(poly=[(240, 318), (350, 318), (345, 362), (312, 380), (296, 392), (294, 410), (282, 416),
                        (250, 418), (228, 412), (218, 390), (224, 362), (236, 340)],
                  soft=[(215, 338), (355, 338)], sigma=5, pivot=(305, 322), to=(312, 330), scale=1.06),
        far=dict(poly=[(469, 322), (535, 326), (538, 408), (488, 412), (471, 398), (468, 360)],
                 under=[(452, 330), (472, 326), (474, 398), (454, 398)], pivot=(470, 345), to=(493, 352),
                 scale=1.06)),
    leg=dict(kind="pip", L1=64, L2=64, r=(35, 31, 25), foot_len=64, foot_h=35, ankle_h=23, outline=5.2,
             fur=(250, 470, 330, 535), foot=(330, 330, 380, 350), grain=(250, 440, 330, 520)),
)
MOMO = dict(
    src="momo_body_nolegs.webp", bottom=537, hip=(322, 470), leg_clear=60, height_px=300,
    tail=dict(line=[(200, 452), (160, 458), (120, 440), (95, 400), (90, 350), (105, 310), (125, 285),
                    (115, 258), (100, 248)],
              mask=[(40, 210), (176, 210), (177, 295), (161, 335), (159, 392), (178, 418), (199, 426),
                    (204, 480), (120, 492), (55, 430), (45, 300)],
              mask_blur=3, joints=(-1, 0.33, 0.62), blend=0.13, amp=(2.0, 3.0, 3.8)),
    arms=dict(near=dict(mask=[(310, 300), (380, 300), (450, 330), (515, 310), (518, 372), (450, 405),
                              (400, 418), (315, 388), (300, 340)], blur=6, pivot=(330, 340), amp=5.0),
              far=dict(mask=[(166, 340), (205, 310), (262, 288), (262, 335), (225, 385), (192, 402),
                             (166, 388)], blur=3, pivot=(258, 300))),
    leg=dict(kind="momo", L1=64, L2=64, r=(35, 31, 25), foot_len=60, foot_h=34, ankle_h=22, outline=6.6,
             fur=(292, 438, 300, 446), stripe=(256, 452, 262, 458), cream=(380, 470, 420, 500),
             grain=(330, 430, 420, 520)),
)
MOMOB = dict(
    src="momo_body_noarms_nolegs.webp", bottom=553, hip=(335, 486), leg_clear=60, height_px=300,
    tail=dict(line=[(192, 478), (150, 490), (105, 465), (80, 420), (75, 370), (90, 325), (105, 300),
                    (100, 270), (90, 255)],
              mask=[(25, 220), (182, 220), (182, 300), (162, 340), (147, 390), (152, 420), (172, 445),
                    (190, 452), (196, 517), (120, 527), (48, 440), (28, 300)],
              mask_blur=3, joints=(-1, 0.33, 0.62), blend=0.13, amp=(2.0, 3.0, 3.8)),
    arm_sprites=dict(src="momo",
        near=dict(poly=[(300, 292), (350, 292), (360, 302), (400, 326), (440, 331), (470, 320), (490, 312),
                        (512, 322), (518, 345), (505, 368), (470, 392), (430, 408), (400, 414), (360, 402),
                        (318, 382), (305, 372), (296, 340)],
                  soft=[(300, 380), (336, 298)], sigma=5, pivot=(330, 340), to=(322, 372), scale=1.10),
        far=dict(poly=[(162, 335), (205, 305), (250, 284), (257.5, 291), (243.5, 315), (230.5, 345),
                       (220.5, 372), (214, 396), (185, 402), (165, 390)],
                 under=[(250, 284), (275, 292), (232, 398), (212, 398)], under_fill=(215, 340),
                 pivot=(250, 300), to=(246, 322), scale=0.95)),
    leg=dict(kind="momo", L1=64, L2=64, r=(36, 32, 26), foot_len=62, foot_h=35, ankle_h=23, outline=7.0,
             fur=(292, 425, 300, 433), stripe=(270, 475, 276, 481), cream=(400, 480, 440, 510),
             grain=(340, 440, 430, 530)),
)
BASIL = dict(
    src="basil_body_nolegs.webp", bottom=534, hip=(335, 470), leg_clear=60, height_px=300,
    tail=dict(line=[(300, 500), (200, 490), (140, 470), (95, 430), (85, 380), (100, 330), (105, 295),
                    (85, 270), (62, 262)],
              mask=[(50, 245), (150, 268), (172, 320), (166, 380), (152, 410), (172, 438), (215, 444),
                    (250, 440), (262, 545), (115, 545), (45, 440)],
              mask_blur=4, joints=(0.26, 0.44, 0.62, 0.80), blend=0.09, amp=(1.6, 2.2, 2.8, 3.2)),
    arms=dict(near=dict(mask=[(245, 330), (300, 320), (350, 335), (352, 385), (300, 400), (292, 450),
                              (270, 468), (225, 455), (222, 400)], blur=6, pivot=(318, 350), amp=5.0),
              far=dict(mask=[(445, 345), (500, 360), (530, 400), (525, 442), (480, 446), (450, 415)], blur=5,
                       pivot=(450, 370))),
    leg=dict(kind="basil", L1=64, L2=64, r=(34, 30, 24), foot_len=60, foot_h=32, ankle_h=21, outline=6.4,
             fur=(300, 345, 330, 370), cream=(380, 430, 420, 470), grain=(300, 340, 340, 400)),
)
BASILB = dict(
    src="basil_body_noarms_nolegs.webp", bottom=546, hip=(350, 480), leg_clear=60, height_px=300,
    tail=dict(line=[(300, 505), (200, 500), (130, 480), (80, 440), (65, 390), (85, 340), (105, 300),
                    (85, 268), (52, 250)],
              mask=[(35, 232), (150, 262), (177, 320), (162, 380), (142, 400), (152, 430), (200, 440),
                    (250, 445), (262, 558), (105, 553), (38, 450)],
              mask_blur=4, joints=(0.26, 0.44, 0.62, 0.80), blend=0.09, amp=(1.6, 2.2, 2.8, 3.2)),
    arm_sprites=dict(src="basil",
        near=dict(poly=[(226, 398), (250, 380), (300, 340), (350, 330), (354, 380), (318, 396), (302, 404),
                        (296, 440), (288, 462), (262, 472), (240, 464), (224, 442), (222, 415)],
                  soft=[(226, 392), (345, 322)], sigma=5, pivot=(325, 352), to=(342, 366), scale=1.04),
        far=dict(poly=[(448.5, 345), (470, 350), (505, 365), (532, 400), (528, 444), (480, 450), (455, 427),
                       (450, 400)],
                 under=[(430, 350), (452, 346), (453, 412), (432, 410)], pivot=(450, 372), to=(463, 386),
                 scale=1.04)),
    leg=dict(kind="basil", L1=64, L2=64, r=(35, 31, 25), foot_len=61, foot_h=33, ankle_h=21, outline=6.8,
             fur=(290, 370, 320, 400), cream=(380, 440, 420, 480), grain=(280, 350, 330, 420)),
)
# Legs are cut from the teacher's walk pictures (coordinates in that picture after `scale`).
LEG_REF = dict(
    pip=dict(src='pip_walk_side.jpg', scale=0.5, poly=[(418, 500), (406, 470), (393, 450), (372, 434), (315, 450), (300, 535), (315, 545), (348, 560), (374, 578), (388, 592), (400, 598), (414, 596), (438, 582), (462, 566), (482, 550), (484, 532), (474, 519), (456, 517), (438, 524), (420, 536)], _old=[(408, 495), (420, 536), (438, 524), (456, 517), (474, 519), (484, 532), (482, 550), (462, 566), (438, 582), (414, 596), (400, 598), (388, 592), (374, 578), (348, 560), (315, 545), (300, 535), (310, 480), (365, 470)], ankle=(418, 555), heel=(402, 593), toe=(472, 547), knee=(375, 520), hip=(340, 485), k=0.95),
    momo=dict(src='momo_walk4_4.png', scale=0.55, poly=[(363, 392), (361, 402), (354.5, 420.5), (344, 435.5), (328.5, 451), (307.5, 463.5), (287, 471.5), (266, 478), (270, 486), (300, 499), (335, 519), (360, 534), (390, 532), (420, 515), (438, 492), (442, 468), (432, 446), (408, 440), (393, 448), (392, 436), (389, 416), (380, 398), (369, 387)], ankle=(392, 486), heel=(370, 529), toe=(419, 497.5), knee=(350, 440), hip=(318, 405), k=1.0, stripe_at=0.7, max_half_width=40),
    basil=dict(src='basil_walk_cut.png', scale=0.5, poly=[(229, 387), (236, 372), (250, 363), (270, 359), (291, 362), (309, 369), (326, 380), (339, 396.5), (347.5, 414), (350.5, 430), (353, 443), (363, 431), (380, 425), (399, 427), (411, 437), (414, 452), (409, 469), (396, 483), (379, 499), (361, 515), (346, 526), (330, 529.5), (317, 525), (308, 513), (299, 496), (287, 481), (271, 469), (255, 462), (249, 459)], ankle=(345, 487), heel=(334, 529), toe=(406, 466), knee=(300, 430), hip=(268, 390), k=0.9),
)
CHARS = dict(pip=PIP, momo=MOMO, basil=BASIL, pipB=PIPB, momoB=MOMOB, basilB=BASILB)
for _n, _c in CHARS.items():
    _c["name"] = _n
    _c["parts_dir"] = os.path.join(HERE, _n, "parts")


# ----------------------------------------------------------------------------
# helpers
# ----------------------------------------------------------------------------
def P(pts):
    return np.asarray(pts, np.float64) + PAD


def poly_mask(shape, pts, feather=1.0, ss=4):
    h, w = shape
    m = np.zeros((h * ss, w * ss), np.uint8)
    cv2.fillPoly(m, [np.round(np.asarray(pts) * ss).astype(np.int32)], 255)
    m = cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    if feather > 0:
        m = cv2.GaussianBlur(m, (0, 0), feather * 0.5)
    return m


def smooth_line(pts, n=12):
    p = np.asarray(pts, np.float64)
    if len(p) < 3:
        return p
    q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for i in range(1, len(q) - 2):
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * ((2 * q[i]) + (-q[i - 1] + q[i + 1]) * t +
                              (2 * q[i - 1] - 5 * q[i] + 4 * q[i + 1] - q[i + 2]) * t * t +
                              (-q[i - 1] + 3 * q[i] - 3 * q[i + 1] + q[i + 2]) * t ** 3))
    out.append(p[-1])
    return np.array(out)


def half_plane(shape, a, b, sigma):
    h, w = shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    a = np.asarray(a, np.float64); b = np.asarray(b, np.float64)
    d = b - a; n = np.array([-d[1], d[0]]) / np.hypot(*d)
    dist = (xx - a[0]) * n[0] + (yy - a[1]) * n[1]
    return np.clip(0.5 + dist / (2.5 * sigma), 0, 1).astype(np.float32)


def nearest_fill(rgb, known):
    _, lab = cv2.distanceTransformWithLabels((~known).astype(np.uint8), cv2.DIST_L2, 5,
                                             labelType=cv2.DIST_LABEL_PIXEL)
    ys, xs = np.nonzero(known)
    lut = np.zeros((lab.max() + 1, 2), np.int32)
    lut[lab[ys, xs]] = np.stack([ys, xs], 1)
    src = lut[lab]
    return rgb[src[..., 0], src[..., 1]]


def sm(e0, e1, x):
    t = np.clip((np.asarray(x, np.float64) - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def rot(deg):
    a = math.radians(deg); c, s = math.cos(a), math.sin(a)
    return np.array([[c, -s], [s, c]])


def A_lin(L, p_from=(0, 0), p_to=(0, 0)):
    """3x3: x -> p_to + L (x - p_from)"""
    M = np.eye(3); M[:2, :2] = L; M[:2, 2] = np.asarray(p_to, float) - L @ np.asarray(p_from, float)
    return M


def A_rot_about(p, deg, scale=1.0):
    return A_lin(rot(deg) * scale, p, p)


def A_tr(dx, dy):
    M = np.eye(3); M[0, 2] = dx; M[1, 2] = dy
    return M


def save_rgba(path, rgb, a):
    cv2.imwrite(path, np.dstack([np.clip(rgb, 0, 255), np.clip(a, 0, 1) * 255]).astype(np.uint8))


def load_pm(path, dark=1.0):
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED).astype(np.float32)
    a = im[..., 3:] / 255.0
    return np.dstack([im[..., :3] * dark * a, im[..., 3:]]).astype(np.float32)   # premultiplied


def med(rgb, alpha, rect):
    x0, y0, x1, y1 = [int(v) + PAD for v in rect]
    px = rgb[y0:y1, x0:x1][alpha[y0:y1, x0:x1] > 0.95]
    return np.median(px.reshape(-1, 3), axis=0)


# ----------------------------------------------------------------------------
# 1. build: cut out the body, paint the legs, lift the arms
# ----------------------------------------------------------------------------
def cutout(path, scale=SRC_SCALE, thr=232):
    """white-background painting -> RGB (float), alpha (0..1) at `scale`, padded by PAD."""
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)[..., :3]
    cand = (im.min(2) > thr).astype(np.uint8)
    n, lab = cv2.connectedComponents(cand, connectivity=4)        # background = near-white touching the border
    border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    fg = (~np.isin(lab, border[border > 0])).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
    fg = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.float32)
    fg = cv2.erode(fg, np.ones((3, 3), np.uint8))                  # shave the white-blended rim
    a = cv2.GaussianBlur(fg, (0, 0), 0.8)
    pm = np.dstack([im.astype(np.float32) * a[..., None], a * 255])
    h, w = im.shape[:2]
    pm = cv2.resize(pm, (int(round(w * scale)), int(round(h * scale))), interpolation=cv2.INTER_AREA)
    pm = cv2.copyMakeBorder(pm, PAD, PAD, PAD, PAD, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
    al = pm[..., 3] / 255
    rgb = np.where(al[..., None] > 0.02, pm[..., :3] / np.maximum(al[..., None], 1e-6), 0)
    rgb = np.where((al > 0.5)[..., None], rgb, nearest_fill(rgb, al > 0.5))
    return rgb.astype(np.float32), al.astype(np.float32)


def outline_colour(rgb, alpha):
    lum = rgb.mean(2)
    dark = (alpha > 0.95) & (lum < np.percentile(lum[alpha > 0.95], 3))
    return np.median(rgb[dark], axis=0)


def make_leg(L, cols, grain, seed=0):
    """Paint one leg in rest pose (straight down, foot to the right) in the body's colours.
    -> rgb, alpha, geometry (sprite pixels)."""
    S = 4
    r0, r1, r2 = L["r"]; L1, L2 = L["L1"], L["L2"]; fl, fh, ah = L["foot_len"], L["foot_h"], L["ankle_h"]
    ow = L["outline"]
    W_, H_ = int(2 * r0 + fl + 60), int(L1 + L2 + ah + r0 + 40)
    cx, hy = r0 + 30.0, r0 + 15.0
    hip = np.array([cx, hy]); knee = np.array([cx, hy + L1]); ank = np.array([cx, hy + L1 + L2])
    sole = ank[1] + ah
    kind = L["kind"]
    rng = np.random.RandomState(seed + 7)

    def circ_hull(c0, ra, c1, rb):
        t = np.linspace(0, 2 * np.pi, 40)
        pts = np.vstack([np.c_[c0[0] + ra * np.cos(t), c0[1] + ra * np.sin(t)],
                         np.c_[c1[0] + rb * np.cos(t), c1[1] + rb * np.sin(t)]])
        return cv2.convexHull(np.round(pts * S).astype(np.int32))

    m = np.zeros((H_ * S, W_ * S), np.uint8)
    cv2.fillConvexPoly(m, circ_hull(hip, r0, knee, r1), 255)
    cv2.fillConvexPoly(m, circ_hull(knee, r1, ank, r2), 255)
    rh = fh * 0.5; rt = fh * 0.56
    heel_c = np.array([cx - r2 * 0.95 + rh, sole - rh]); toe_c = np.array([cx + fl - rt, sole - rt])
    foot = np.zeros_like(m)
    cv2.fillConvexPoly(foot, circ_hull(heel_c, rh, toe_c, rt), 255)
    if kind == "basil":                       # three rounded toes at the front
        for dy_, rr in ((-rt * 0.95, rt * 0.55), (-rt * 0.25, rt * 0.6), (rt * 0.45, rt * 0.55)):
            cv2.circle(foot, (int((toe_c[0] + rt * 0.62) * S), int((toe_c[1] + dy_) * S)), int(rr * S), 255, -1)
    foot[int(sole * S):] = 0
    m = np.maximum(m, foot)
    m = cv2.GaussianBlur(m, (0, 0), S * 0.9); m = (m > 127).astype(np.uint8) * 255   # soften corners

    # painted outline: a band inside the edge, its width wandering a little like a brush line
    def er(w):
        k = int(round(w * S)) * 2 + 1
        return cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    nz = cv2.GaussianBlur(rng.rand(H_ * S, W_ * S).astype(np.float32), (0, 0), S * 9)
    nz = (nz - nz.min()) / (nz.max() - nz.min() + 1e-6)
    inner = (er(ow * 0.82).astype(np.float32) * (1 - nz) + er(ow * 1.18).astype(np.float32) * nz) / 255
    mf = m.astype(np.float32) / 255
    line = np.clip(mf - inner, 0, 1)

    fill = np.zeros((H_ * S, W_ * S, 3), np.float32); fill[:] = cols["fur"]
    yy, xx = np.mgrid[0:H_ * S, 0:W_ * S].astype(np.float32) / S
    extra = np.zeros((H_ * S, W_ * S), np.float32)        # thin inner lines (toes)

    def stroke(pts, w):
        cv2.polylines(extra, [np.round(smooth_line(pts) * S).astype(np.int32)], False, 1.0,
                      max(1, int(round(w * S))), cv2.LINE_AA)

    footzone = sm(ank[1] - 4, ank[1] + 8, yy)
    if kind == "pip":
        light = cols["foot"]
        k = (footzone * sm(cx - r2, cx + 10, xx) * 0.85)[..., None]
        fill = fill * (1 - k) + light * k
        for fx in (0.55, 0.78):
            x = cx + fl * fx
            stroke([(x + 3, sole - fh * 0.98), (x - 2, sole - fh * 0.72), (x + 1, sole - fh * 0.48)], ow * 0.55)
    elif kind == "momo":
        st = np.zeros((H_ * S, W_ * S), np.float32)
        for y0, ln, th in ((hy + 18, 0.78, 13), (hy + 52, 0.70, 12), (hy + 86, 0.74, 11), (hy + 116, 0.62, 9)):
            xl = cx - r0 - 4
            pts = np.array([(xl, y0 - th / 2), (xl + 2 * r0 * ln * 0.55, y0 - th * 0.42 + 4),
                            (xl + 2 * r0 * ln, y0 + 9), (xl + 2 * r0 * ln * 0.5, y0 + th * 0.5 + 5),
                            (xl, y0 + th / 2)])
            cv2.fillPoly(st, [np.round(pts * S).astype(np.int32)], 1.0, cv2.LINE_AA)
        st = cv2.GaussianBlur(st, (0, 0), S * 0.8)[..., None]
        fill = fill * (1 - st) + cols["stripe"] * st
        # cream paw with a jagged edge
        zx = cx + fl * 0.30 + 5 * np.sin(yy * 0.9) + 3 * np.sin(yy * 2.3 + 1)
        k = (footzone * sm(-2, 2, xx - zx))[..., None]
        fill = fill * (1 - k) + cols["cream"] * k
        for fx in (0.62, 0.82):
            x = cx + fl * fx
            stroke([(x + 3, sole - fh * 0.99), (x - 2, sole - fh * 0.74), (x + 1, sole - fh * 0.52)], ow * 0.5)
    elif kind == "basil":
        scale_col = cols["fur"] * 0.80
        sc = np.zeros((H_ * S, W_ * S), np.float32)
        for (sx, sy) in ((-8, 30), (9, 44), (-6, 62), (10, 78), (-4, 98), (8, 114), (-2, 132)):
            c = (int((cx + sx) * S), int((hy + sy) * S))
            cv2.ellipse(sc, c, (int(7 * S), int(6 * S)), 0, 20, 160, 1.0, int(1.9 * S), cv2.LINE_AA)
        sc = cv2.GaussianBlur(sc, (0, 0), S * 0.5)[..., None] * 0.85
        fill = fill * (1 - sc) + scale_col * sc
        # small cream claws on the three toes
        cl = np.zeros((H_ * S, W_ * S), np.float32)
        for dy_ in (-rt * 0.95, -rt * 0.25, rt * 0.45):
            c = np.array([toe_c[0] + rt * 1.02, toe_c[1] + dy_])
            pts = np.array([c + (-3, -3.2), c + (7, 0.5), c + (-3, 3.4)])
            cv2.fillPoly(cl, [np.round(pts * S).astype(np.int32)], 1.0, cv2.LINE_AA)
        kk = int(1.6 * S)
        clm = cv2.dilate(cl, np.ones((kk, kk), np.uint8))
        mf = np.maximum(mf, clm); line = np.maximum(line * (1 - cl), np.clip(clm - cl, 0, 1))
        fill = fill * (1 - cl[..., None]) + cols["cream"] * cl[..., None]
        for dy_ in (-rt * 0.42, rt * 0.12):
            y = toe_c[1] + dy_
            stroke([(toe_c[0] + rt * 0.95, y), (toe_c[0] + rt * 0.3, y + 1), (toe_c[0] - rt * 0.1, y + 3)], ow * 0.5)

    # watercolour feel: paint grain lifted from the body + a little pooling near the edge
    g = cv2.resize(grain, (W_ * S, H_ * S), interpolation=cv2.INTER_CUBIC)
    fill = fill * g[..., None]
    dist = cv2.distanceTransform((mf > 0.5).astype(np.uint8), cv2.DIST_L2, 5) / S
    fill = fill * (1 - 0.07 * np.exp(-dist / 7.0))[..., None]
    ln = np.clip(np.maximum(line, extra * (mf > 0.5) * 0.9), 0, 1)[..., None]
    rgb = fill * (1 - ln) + cols["outline"] * ln
    rgb = cv2.resize(rgb, (W_, H_), interpolation=cv2.INTER_AREA)
    a = cv2.resize(mf, (W_, H_), interpolation=cv2.INTER_AREA)
    rgb = cv2.GaussianBlur(rgb, (0, 0), 0.55)
    a = cv2.GaussianBlur(a, (0, 0), 0.5)
    rgb = np.where((a > 0.5)[..., None], rgb, nearest_fill(rgb, a > 0.5))
    roll_c, roll_r = toe_c, rt                 # the foot rolls on its heel circle and its toe circle
    if kind == "basil":
        roll_c, roll_r = np.array([toe_c[0] + rt * 0.62, sole - rt * 0.55]), rt * 0.55
    geo = dict(hip=hip.tolist(), knee=knee.tolist(), ankle=ank.tolist(), sole=sole,
               heel_c=heel_c.tolist(), heel_r=rh, toe_c=roll_c.tolist(), toe_r=roll_r)
    return rgb, a, geo


def load_ref(path, scale):
    """reference picture (RGBA cut-out or white background) -> rgb, alpha, padded by PAD."""
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    if im.shape[2] == 3:
        return cutout(path, scale)
    im = im.astype(np.float32); a = im[..., 3:] / 255
    pm = np.dstack([im[..., :3] * a, im[..., 3:]])
    pm = cv2.resize(pm, (int(round(im.shape[1] * scale)), int(round(im.shape[0] * scale))), interpolation=cv2.INTER_AREA)
    pm = cv2.copyMakeBorder(pm, PAD, PAD, PAD, PAD, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
    al = pm[..., 3] / 255
    rgb = np.where(al[..., None] > 0.02, pm[..., :3] / np.maximum(al[..., None], 1e-6), 0)
    rgb = np.where((al > 0.5)[..., None], rgb, nearest_fill(rgb, al > 0.5))
    return rgb.astype(np.float32), al.astype(np.float32)


def make_leg_ref(Rf, cols, grain):
    """The leg as the teacher drew it: cut from the walk picture, turned so the sole is flat,
    scaled, and re-coloured with the new body's own palette (a gradient map by brightness:
    outline -> [stripe] -> fur -> light), plus the body's paint grain."""
    rgb, alpha = load_ref(SRC_DIR + Rf["src"], Rf["scale"])
    a = alpha * poly_mask(alpha.shape, P(Rf["poly"]), 1.0)
    heel, toe, ank = P(Rf["heel"]), P(Rf["toe"]), P(Rf["ankle"])
    if Rf.get("max_half_width"):          # above the knee keep only a band round the leg axis (the rest hides in the body)
        kn = P(Rf["knee"]); dv = (ank - kn) / np.hypot(*(ank - kn))
        yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]].astype(np.float32)
        along = (xx - kn[0]) * dv[0] + (yy - kn[1]) * dv[1]
        perp = np.abs(-(xx - kn[0]) * dv[1] + (yy - kn[1]) * dv[0])
        a = a * np.where(along < 0, 1 - sm(Rf["max_half_width"] - 2, Rf["max_half_width"] + 2, perp), 1).astype(np.float32)
    ang = math.degrees(math.atan2(heel[1] - toe[1], toe[0] - heel[0]))       # painted foot tilt
    k = Rf["k"]
    c = np.array([230.0, 250.0])                                              # ankle position in the sprite
    M = A_lin(rot(ang) * k, ank, c)
    size = (460, 340)
    pm = cv2.warpAffine(np.dstack([rgb * a[..., None], a * 255]).astype(np.float32), M[:2], size, flags=cv2.INTER_CUBIC)
    al = np.clip(pm[..., 3] / 255, 0, 1)
    col = np.where(al[..., None] > 0.02, pm[..., :3] / np.maximum(al[..., None], 1e-6), 0)
    col = np.where((al > 0.5)[..., None], col, nearest_fill(col, al > 0.5))
    # gradient map
    lum = col.mean(2); inside = al > 0.9
    l_out = np.percentile(lum[inside], 3)
    body = inside & (lum > l_out + 0.45 * (np.percentile(lum[inside], 60) - l_out))
    l_fur = np.median(lum[body]); l_hi = np.percentile(lum[inside], 99)
    xs = [l_out, l_fur]; cs = [cols["outline"], cols["fur"]]
    if "stripe" in cols:
        xs.insert(1, l_out + Rf.get("stripe_at", 0.7) * (l_fur - l_out)); cs.insert(1, cols["stripe"])
    light = cols.get("cream", cols.get("foot"))
    if light is not None and l_hi > l_fur + 12:
        xs.append(max(l_hi, l_fur + 13)); cs.append(light)
    out = np.dstack([np.interp(lum, xs, [c_[i] for c_ in cs]) for i in range(3)]).astype(np.float32)
    g = cv2.resize(grain, size, interpolation=cv2.INTER_CUBIC)
    out = cv2.GaussianBlur(out * g[..., None], (0, 0), 0.6)
    tp = lambda p: (M @ np.array([p[0], p[1], 1.0]))[:2]
    h2, t2 = tp(heel), tp(toe); sole = 0.5 * (h2[1] + t2[1]); r = 9.0 * k
    geo = dict(hip=tp(P(Rf["hip"])).tolist(), knee=tp(P(Rf["knee"])).tolist(), ankle=c.tolist(), sole=float(sole),
               heel_c=[float(h2[0]), float(sole - r)], heel_r=r, toe_c=[float(t2[0]), float(sole - r)], toe_r=r)
    return out, al, geo


def build(name):
    C = CHARS[name]
    d = C["parts_dir"]; os.makedirs(d, exist_ok=True)
    rgb, alpha = cutout(SRC_DIR + C["src"])
    save_rgba(os.path.join(d, "body.png"), rgb, alpha)
    shape = alpha.shape
    L = C["leg"]
    cols = dict(outline=outline_colour(rgb, alpha), fur=med(rgb, alpha, L["fur"]))
    for k in ("foot", "stripe", "cream"):
        if k in L:
            cols[k] = med(rgb, alpha, L[k])
    if "stripe" in cols and np.abs(cols["stripe"] - cols["fur"]).max() < 15:   # sample missed a stripe
        cols["stripe"] = cols["fur"] * np.array([0.88, 0.78, 0.94])
    # paint grain: brightness variation of a patch of the body, as a multiplier around 1
    x0, y0, x1, y1 = [int(v) + PAD for v in L["grain"]]
    patch = rgb[y0:y1, x0:x1].mean(2)
    lo = cv2.GaussianBlur(patch, (0, 0), 6)
    grain = np.clip(patch / np.maximum(lo, 1), 0.90, 1.10).astype(np.float32)
    grain = np.vstack([np.hstack([grain, grain[:, ::-1]]), np.hstack([grain[::-1], grain[::-1, ::-1]])])
    lrgb, la, geo = make_leg_ref(LEG_REF[name.rstrip("B")], cols, grain)
    save_rgba(os.path.join(d, "leg.png"), lrgb, la)
    info = dict(name=name, pad=PAD, src_scale=SRC_SCALE, leg=geo,
                colours={k: [float(x) for x in v] for k, v in cols.items()})
    # version B: lift the teacher's painted arms from the version-A picture of the same character
    if "arm_sprites" in C:
        A = C["arm_sprites"]
        srgb, salpha = cutout(SRC_DIR + CHARS[A["src"]]["src"])
        for side in ("near", "far"):
            s = A[side]
            m = poly_mask(shape, P(s["poly"]), 1.2)
            a = salpha * m
            col = srgb
            if side == "near":
                a = a * half_plane(shape, *P(s["soft"]), s["sigma"])      # fades into the shoulder
            else:
                ext = poly_mask(shape, P(s["under"]), 1.0)                # hidden overlap behind the body
                if s.get("under_fill"):
                    x, y = [int(v + PAD) for v in s["under_fill"]]
                    fill = np.broadcast_to(np.median(srgb[y - 2:y + 3, x - 2:x + 3].reshape(-1, 3), 0), srgb.shape)
                else:
                    fill = nearest_fill(srgb, a > 0.9)
                col = srgb * a[..., None] + fill * (1 - a[..., None])
                a = np.maximum(a, ext)
            # move it onto the armless body (scale about its shoulder, shoulder -> new shoulder)
            M = A_lin(np.eye(2) * s["scale"], P(s["pivot"]), P(s["to"]))
            pm = np.dstack([col * a[..., None], a * 255]).astype(np.float32)
            pm = cv2.warpAffine(pm, M[:2], (shape[1], shape[0]), flags=cv2.INTER_CUBIC)
            al = np.clip(pm[..., 3] / 255, 0, 1)
            out = np.where(al[..., None] > 0.02, pm[..., :3] / np.maximum(al[..., None], 1e-6), 0)
            save_rgba(os.path.join(d, side + "_arm.png"), out, al)
    json.dump(info, open(os.path.join(d, "rig.json"), "w"), indent=1)
    print(name, "built; colours", {k: np.round(v).astype(int).tolist() for k, v in cols.items()})


# ----------------------------------------------------------------------------
# 2. triangle mesh + linear-blend skinning
# ----------------------------------------------------------------------------
class Mesh:
    """Regular triangle grid over the opaque part of a picture, drawn with skinned vertices.
    Each triangle is an affine map of the ORIGINAL picture (piecewise-affine warp)."""

    def __init__(self, tex_pm, step):
        self.tex = tex_pm
        a = tex_pm[..., 3] > 2
        h, w = a.shape
        cover = cv2.dilate(a.astype(np.uint8), np.ones((2 * step + 1, 2 * step + 1), np.uint8))
        gx = np.arange(0, w + step, step); gy = np.arange(0, h + step, step)
        idx = -np.ones((len(gy), len(gx)), np.int64)
        verts, tris = [], []

        def vid(j, i):
            if idx[j, i] < 0:
                idx[j, i] = len(verts); verts.append((gx[i], gy[j]))
            return idx[j, i]
        for j in range(len(gy) - 1):
            for i in range(len(gx) - 1):
                if cover[min(gy[j] + step // 2, h - 1), min(gx[i] + step // 2, w - 1)]:
                    v00, v10, v01, v11 = vid(j, i), vid(j, i + 1), vid(j + 1, i), vid(j + 1, i + 1)
                    if (i + j) % 2:
                        tris += [(v00, v10, v11), (v00, v11, v01)]
                    else:
                        tris += [(v00, v10, v01), (v10, v11, v01)]
        self.verts = np.array(verts, np.float64)
        self.tris = np.array(tris, np.int64)
        self.vh = np.c_[self.verts, np.ones(len(self.verts))]
        self.W = None

    def set_weights(self, W, order_key=None):
        self.W = W.astype(np.float64)
        if order_key is not None:                # later triangles are drawn on top
            self.tris = self.tris[np.argsort(order_key[self.tris].mean(1), kind="stable")]
        Sm = np.zeros((len(self.tris), 2, 3))
        Sm[:, 0, :] = self.verts[self.tris][:, :, 0]; Sm[:, 1, :] = self.verts[self.tris][:, :, 1]
        self.Sm = Sm

    def skin(self, Ts):
        pos = np.zeros((len(self.verts), 2))
        for i, T in enumerate(Ts):
            pos += self.W[:, i:i + 1] * (self.vh @ T.T)[:, :2]
        return pos

    def draw(self, canvas, pos):
        """pos = vertex positions in canvas pixels. Composites the warped picture onto canvas (premultiplied)."""
        H, W = canvas.shape[:2]
        x0 = max(int(math.floor(pos[:, 0].min())) - 2, 0); y0 = max(int(math.floor(pos[:, 1].min())) - 2, 0)
        x1 = min(int(math.ceil(pos[:, 0].max())) + 3, W); y1 = min(int(math.ceil(pos[:, 1].max())) + 3, H)
        if x1 <= x0 or y1 <= y0:
            return
        p = pos - (x0, y0)
        D = p[self.tris]                                         # (M,3,2)
        Dm = np.ones((len(self.tris), 3, 3)); Dm[:, 0, :] = D[:, :, 0]; Dm[:, 1, :] = D[:, :, 1]
        det = np.linalg.det(Dm)
        ok = np.abs(det) > 1e-9
        A = np.zeros((len(self.tris) + 1, 2, 3)); A[-1, :, 2] = -1e5        # last row = "no triangle"
        Aok = np.zeros((len(self.tris), 2, 3)); Aok[:, :, 2] = -1e5
        Aok[ok] = self.Sm[ok] @ np.linalg.inv(Dm[ok])
        A[:-1] = Aok
        idb = np.full((y1 - y0, x1 - x0), len(self.tris), np.int32)
        pts = np.round(D * 16).astype(np.int32)
        for k in np.nonzero(ok)[0]:
            cv2.fillConvexPoly(idb, pts[k], int(k), cv2.LINE_8, 4)
        yy, xx = np.mgrid[0:y1 - y0, 0:x1 - x0].astype(np.float32)
        Af = A.astype(np.float32)
        mx = Af[idb, 0, 0] * xx + Af[idb, 0, 1] * yy + Af[idb, 0, 2]
        my = Af[idb, 1, 0] * xx + Af[idb, 1, 1] * yy + Af[idb, 1, 2]
        lay = cv2.remap(self.tex, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
        lay = np.clip(lay, 0, 255)
        lay[..., :3] = np.minimum(lay[..., :3], lay[..., 3:4])
        reg = canvas[y0:y1, x0:x1]
        reg[:] = lay + reg * (1 - lay[..., 3:4] / 255.0)


def sample(img, pts):
    return cv2.remap(img, pts[:, 0].astype(np.float32).reshape(-1, 1), pts[:, 1].astype(np.float32).reshape(-1, 1),
                     cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE).ravel()


# ----------------------------------------------------------------------------
# 3. the rig
# ----------------------------------------------------------------------------
class Rig:
    def __init__(self, name):
        C = self.C = CHARS[name]
        d = C["parts_dir"]
        self.info = json.load(open(os.path.join(d, "rig.json")))
        W = self.W = dict(WALK)
        body = load_pm(os.path.join(d, "body.png"))
        self.shape = body.shape[:2]
        a = body[..., 3]
        self.top = float(np.nonzero(a.max(1) > 20)[0].min())
        xs = np.nonzero(a.max(0) > 20)[0]; self.x_left = float(xs.min()); self.x_right = float(xs.max())
        self.floor = C["bottom"] + PAD + C["leg_clear"]
        self.scale = C["height_px"] / (self.floor - self.top)
        self.T = W["cycle"]; self.fps = W["fps"]
        self.step = W["step_px"] / self.scale; self.v = 2 * self.step / self.T
        self.bob = W["bob_px"] / self.scale; self.lift = W["lift_px"] / self.scale
        self.hip = P(C["hip"]); self.seat = np.array([self.hip[0], C["bottom"] + PAD])
        # ---- body mesh: bones = [body, tail segments..., near arm, far arm]
        m = self.body = Mesh(body, 8)
        V = m.verts
        t = C["tail"]
        line = smooth_line(P(t["line"]), 20)
        seg = np.hypot(*np.diff(line, axis=0).T); s = np.concatenate([[0], np.cumsum(seg)]); s /= s[-1]
        d2 = ((V[:, None, :] - line[None]) ** 2).sum(2)
        sv = s[np.argmin(d2, 1)]
        tmask = cv2.GaussianBlur(poly_mask(self.shape, P(t["mask"]), 0), (0, 0), t["mask_blur"])
        tm = sample(tmask, V)
        c = [np.ones(len(V)) if j <= 0 else sm(j - t["blend"], j + t["blend"], sv) for j in t["joints"]]
        c.append(np.zeros(len(V)))
        cols = [tm * (c[i] - c[i + 1]) for i in range(len(t["joints"]))]
        self.tJ = [P(t["line"][0]) if j <= 0 else line[np.searchsorted(s, j)] for j in t["joints"]]
        self.arm_piv = []
        for side in ("near", "far"):
            if "arms" in C:
                ar = C["arms"][side]
                am = cv2.GaussianBlur(poly_mask(self.shape, P(ar["mask"]), 0), (0, 0), ar["blur"])
                cols.append(sample(am, V)); self.arm_piv.append(P(ar["pivot"]))
        Wt = np.stack(cols, 1)
        Wt = Wt / np.maximum(Wt.sum(1), 1.0)[:, None]
        m.set_weights(np.c_[1 - Wt.sum(1), Wt])
        # ---- version B arm sprites (rigid, about the shoulder)
        self.sprites = {}
        if "arm_sprites" in C:
            for side in ("near", "far"):
                self.sprites[side] = (load_pm(os.path.join(d, side + "_arm.png")), P(C["arm_sprites"][side]["to"]))
        # ---- leg mesh: bones = [upper leg, lower leg, foot]
        g = self.info["leg"]
        self.g = {k: np.array(v, float) for k, v in g.items() if k in ("hip", "knee", "ankle")}
        self.L1 = float(np.hypot(*(self.g["knee"] - self.g["hip"])))
        self.L2 = float(np.hypot(*(self.g["ankle"] - self.g["knee"])))
        self.heel_cn = np.array(g["heel_c"]) - self.g["ankle"]; self.heel_r = g["heel_r"]
        self.toe_cn = np.array(g["toe_c"]) - self.g["ankle"]; self.toe_r = g["toe_r"]
        self.ankle_h = g["sole"] - self.g["ankle"][1]
        self.sole_mid = 0.5 * (self.heel_cn[0] + self.toe_cn[0])
        self.rest1 = math.degrees(math.atan2(*(self.g["knee"] - self.g["hip"])[::-1]))
        self.rest2 = math.degrees(math.atan2(*(self.g["ankle"] - self.g["knee"])[::-1]))
        # hip height so that the leg is comfortably bent when standing
        self.Lleg = 150.0                                        # hidden hip pivot this far above the ankle
        dleg = (self.g["ankle"] - self.g["hip"]); self.rest_leg = math.degrees(math.atan2(dleg[1], dleg[0]))
        self.hip = np.array([self.hip[0], self.floor - self.ankle_h - 0.965 * self.Lleg])
        self.legs = {}
        for far in (False, True):
            lm = Mesh(load_pm(os.path.join(d, "leg.png"), W["far_dark"] if far else 1.0), 6)
            y = lm.verts[:, 1]
            dsh = (self.g["ankle"] - self.g["knee"]) / self.L2
            csh = sm(-26, 26, (lm.verts - self.g["knee"]) @ dsh)                   # wide band at the knee
            cft = sm(self.g["ankle"][1] - 11, self.g["ankle"][1] + 7, y)
            # everything in front of the shin is foot (else the toes get dragged by the shin bone)
            x = lm.verts[:, 0] - self.g["ankle"][0]
            r2 = 22.0
            cft = np.maximum(cft, sm(r2 * 0.75, r2 * 1.25, x) * sm(self.g["ankle"][1] - 40, self.g["ankle"][1] - 16, y))
            lm.set_weights(np.c_[1 - csh, csh * (1 - cft), csh * cft], order_key=y)
            self.legs[far] = lm

    # -- body ---------------------------------------------------------------
    def body_state(self, t):
        W = self.W; u = t / self.T
        ph = 2 * math.pi * 2 * (u - W["bob_delay"])
        bob = self.bob * math.cos(ph)                           # + = down ; lowest just after contact
        lean = W["lean"] + W["lean_osc"] * math.cos(ph - 2 * math.pi * 0.08)
        q = W["squash"] * math.cos(ph - 2 * math.pi * 0.05)     # squashed when low
        X = self.v * t
        Mb = A_tr(X, bob) @ A_rot_about(self.seat, lean) @ A_lin(np.diag([1 + q, 1 - q]), self.seat, self.seat)
        return X, bob, Mb

    def arm_angles(self, t):
        W = self.W
        cs = math.cos(2 * math.pi * (t / self.T - W["arm_delay"]))   # near leg forward at u=0 -> near arm back
        near_amp = self.C.get("arms", {}).get("near", {}).get("amp", W["arm"])
        return -near_amp * cs, W["arm_far"] * cs                 # forward +

    def body_bones(self, t, Mb):
        W = self.W; u = t / self.T
        lag = W["tail_lag_frames"] / self.fps / self.T; sl = W["tail_seg_lag_frames"] / self.fps / self.T
        Ts = [Mb]; T = Mb
        for i, amp in enumerate(self.C["tail"]["amp"]):
            ui = u - W["bob_delay"] - lag - i * sl
            r = amp * (0.75 * math.cos(2 * math.pi * 2 * ui) + 0.45 * math.sin(2 * math.pi * (ui - 0.1)))
            T = T @ A_rot_about(self.tJ[i], r); Ts.append(T)
        for piv, ang in zip(self.arm_piv, self.arm_angles(t)):
            Ts.append(Mb @ A_rot_about(piv, -ang))
        return Ts

    # -- legs ---------------------------------------------------------------
    def foot_target(self, t, far):
        """-> ankle (world), foot pitch phi (deg, toes up +). Planted sole in stance, arc in swing."""
        W = self.W; T = self.T; duty = W["duty"]
        sc = W["far_scale"] if far else 1.0
        floor = self.floor + (W["far_dy"] if far else 0)
        hipx = self.hip[0] + (W["far_dx"] if far else 0)
        ph = 0.5 if far else 0.0
        u = t / T - ph; k = math.floor(u); f = u - k; t0 = (k + ph) * T
        ps, po = W["foot_strike"], W["foot_off"]

        def planted(t0_, phi):
            """ankle for a foot standing on the floor, pitched by phi: it ROLLS (no slip) on its
            heel circle (toes up) or its toe circle (heel up)."""
            xa = hipx + self.v * t0_ + duty * self.step - self.sole_mid * sc     # ankle x when flat
            R = rot(-phi) * sc
            c, r, sgn = (self.heel_cn, self.heel_r, -1) if phi >= 0 else (self.toe_cn, self.toe_r, 1)
            cw = np.array([xa + c[0] * sc + sgn * r * sc * math.radians(abs(phi)), floor - r * sc])
            return cw - R @ c
        if f < duty:
            g = f / duty
            phi = float(ps * (1 - sm(0, 0.18, g)) - po * sm(0.62, 1.0, g))
            return planted(t0, phi), phi
        s = (f - duty) / (1 - duty); e = float(sm(0, 1, s))
        A0 = planted(t0, -po); A1 = planted(t0 + T, ps)
        phi = -po + (ps + po) * e
        R = rot(-phi) * sc
        low = max((R @ self.heel_cn)[1] + self.heel_r * sc, (R @ self.toe_cn)[1] + self.toe_r * sc)
        return np.array([A0[0] + (A1[0] - A0[0]) * e, floor - self.lift * math.sin(math.pi * s) ** 2 - low]), phi

    def leg_bones(self, t, far, Mb):
        W = self.W
        sc = W["far_scale"] if far else 1.0
        h = self.hip + ((W["far_dx"], 0) if far else (0, 0))
        Hw = (Mb @ np.array([h[0], h[1], 1.0]))[:2]
        ank, phi = self.foot_target(t, far)
        # The painted leg is a haunch + foot with no separate shin, so it is ONE bone from a high
        # (hidden) hip pivot to the ankle; it telescopes a few percent along its axis inside the body
        # instead of bending at a knee (a knee made the haunch stick out as a flap).
        dv = ank - Hw; dist = float(np.hypot(*dv))
        st = dist / (self.Lleg * sc)
        Lm = rot(math.degrees(math.atan2(dv[1], dv[0]))) @ np.diag([sc * st, sc]) @ rot(-self.rest_leg)
        T_th = T_sh = A_lin(Lm, self.g["ankle"], ank)
        Kw = Hw
        T_ft = A_lin(rot(-phi) * sc, self.g["ankle"], ank)
        return [T_th, T_sh, T_ft], dict(hip=Hw, knee=Kw, ankle=ank, phi=phi, stretch=st)

    # -- one frame ------------------------------------------------------------
    def render(self, t, origin, size, ss=2):
        (w, h), (ox, oy) = size, origin
        sc = self.scale
        S = np.array([[sc * ss, 0, -ox * ss], [0, sc * ss, -oy * ss], [0, 0, 1.0]]) @ A_tr(0, -self.floor)
        canvas = np.zeros((h * ss, w * ss, 4), np.float32)
        X, bob, Mb = self.body_state(t)
        bones = self.body_bones(t, Mb)
        for far in (True, False):
            Ts, _ = self.leg_bones(t, far, Mb)
            m = self.legs[far]
            m.draw(canvas, m.skin([S @ T for T in Ts]))
        if "far" in self.sprites:
            self._sprite(canvas, S @ Mb, "far", t)
        self.body.draw(canvas, self.body.skin([S @ T for T in bones]))
        if "near" in self.sprites:
            self._sprite(canvas, S @ Mb, "near", t)
        if ss > 1:
            canvas = cv2.resize(canvas, (w, h), interpolation=cv2.INTER_AREA)
        return canvas

    def _sprite(self, canvas, SM, side, t):
        an, af = self.arm_angles(t)
        tex, piv = self.sprites[side]
        A = SM @ A_rot_about(piv, -(an if side == "near" else af))
        lay = cv2.warpAffine(tex, A[:2], (canvas.shape[1], canvas.shape[0]), flags=cv2.INTER_CUBIC)
        lay = np.clip(lay, 0, 255); lay[..., :3] = np.minimum(lay[..., :3], lay[..., 3:4])
        canvas[:] = lay + canvas * (1 - lay[..., 3:4] / 255.0)


# ----------------------------------------------------------------------------
# 4. the scene
# ----------------------------------------------------------------------------
WD, HT = 1920, 1080
FLOOR_Y = 905


def background():
    bg = np.zeros((HT, WD, 3), np.float32)
    yy = np.linspace(0, 1, 700)[:, None]
    bg[:700] = np.array([247, 234, 214]) * (1 - yy[..., None]) + np.array([242, 226, 200]) * yy[..., None]
    bg[700:738] = (252, 252, 252)
    bg[736:738] = (226, 228, 232)
    bg[698:700] = (232, 222, 206)
    y2 = np.linspace(0, 1, HT - 738)[:, None]
    bg[738:] = np.array([160, 205, 228]) * (1 - y2[..., None]) + np.array([172, 214, 236]) * y2[..., None]
    bg[738:746] *= np.linspace(0.90, 1.0, 8)[:, None, None]
    return bg


def paste(out, img_pm, ox, oy):
    h, w = img_pm.shape[:2]
    x0, y0 = max(ox, 0), max(oy, 0); x1, y1 = min(ox + w, WD), min(oy + h, HT)
    if x1 <= x0 or y1 <= y0:
        return
    s = img_pm[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
    reg = out[y0:y1, x0:x1]
    reg[:] = s[..., :3] + reg * (1 - s[..., 3:4] / 255.0)


def draw_shadow(out, rig, t, sx0):
    X, bob, _ = rig.body_state(t)
    bx = sx0 + (X + rig.hip[0] + 10) * rig.scale
    k = 1.0 - 0.02 * bob * rig.scale
    S4 = 4
    big = np.zeros((120 * S4, 520 * S4), np.float32)
    sxo = bx - 260 - math.floor(bx - 260)
    cv2.ellipse(big, (int(round((260 + sxo) * S4)), 60 * S4), (int(112 * k * S4), int(15 * k * S4)),
                0, 0, 360, 1.0, -1, cv2.LINE_AA)
    sh = cv2.GaussianBlur(cv2.resize(big, (520, 120), interpolation=cv2.INTER_AREA), (0, 0), 7) * 0.30 * 255
    paste(out, np.dstack([sh[..., None] / 255 * np.array([70, 80, 95], np.float32), sh]),
          int(math.floor(bx - 260)), FLOOR_Y - 1 - 60)


def draw_char(out, rig, t, sx0):
    """sx0 = screen x of padded-picture x=0 when X=0."""
    sc = rig.scale
    X = rig.v * t
    w = int(math.ceil(rig.shape[1] * sc)) + 60
    h = int(math.ceil(rig.floor * sc)) + 60
    ox = int(math.floor(sx0 + X * sc)) - 30
    oy = FLOOR_Y - int(math.ceil(rig.floor * sc)) - 30
    paste(out, rig.render(t, (ox - sx0, oy - FLOOR_Y), (w, h)), ox, oy)


def cast_for(version, names=("basil", "momo", "pip"), lefts=(34, 372, 690), phases=(0.37, 0.70, 0.0)):
    cast = []
    for n, left, ph in zip(names, lefts, phases):
        rig = Rig(n + ("B" if version == "B" else ""))
        cast.append((rig, left - rig.x_left * rig.scale, ph))     # `left` = screen x of the body's left edge at t=0
    return cast


def frame_at(cast, bg, i):
    out = bg.copy()
    for rig, sx, ph in cast:
        dt = ph * rig.T
        draw_shadow(out, rig, i / rig.fps + dt, sx - rig.v * dt * rig.scale)
    for rig, sx, ph in cast:
        dt = ph * rig.T                                           # phase shift: footprints shift with it
        draw_char(out, rig, i / rig.fps + dt, sx - rig.v * dt * rig.scale)
    return np.clip(out + 0.5, 0, 255).astype(np.uint8)


def render_scene(cast, out_path, seconds=6.0, keep=()):
    bg = background()
    n = int(round(seconds * cast[0][0].fps))
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{WD}x{HT}",
           "-r", "60", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
           "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-r", "60",
           "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
           "-movflags", "+faststart", out_path]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    kept = {}
    for i in range(n):
        f = frame_at(cast, bg, i)
        p.stdin.write(f.tobytes())
        if i in keep:
            kept[i] = f
    p.stdin.close(); p.wait()
    print("clip:", out_path)
    return kept


def make_sheets(kept, rig, sx):
    sc = rig.scale; vs = rig.v * sc / rig.fps
    left = lambda i: sx + rig.x_left * sc + vs * i               # screen x of the body's left edge
    name = rig.C["name"]

    def crop(i, x0, y0, w, h, z=1):
        x0 = int(np.clip(x0, 0, WD - w))
        c = kept[i][y0:y0 + h, x0:x0 + w].copy()
        if z != 1:
            c = cv2.resize(c, None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
        cv2.putText(c, f"f{i}", (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (60, 60, 60), 1, cv2.LINE_AA)
        return c
    s0 = 120                                                    # 15 consecutive frames, FIXED camera
    tiles = [crop(s0 + i, left(s0 + 7) - 70, 570, 430, 370) for i in range(15)]
    for tl in tiles:
        cv2.line(tl, (0, FLOOR_Y - 570), (12, FLOOR_Y - 570), (0, 0, 255), 1)
    cv2.imwrite(os.path.join(SCRATCH, f"trio_puppet_sheet_{name}_consec.jpg"),
                np.vstack([np.hstack(tiles[r * 5:(r + 1) * 5]) for r in range(3)]), [cv2.IMWRITE_JPEG_QUALITY, 95])
    idx = [108 + int(round(k * 54 / 12)) for k in range(12)]     # 12 frames across one cycle, camera follows
    tiles = [crop(i, left(i) - 70, 570, 430, 370) for i in idx]
    cv2.imwrite(os.path.join(SCRATCH, f"trio_puppet_sheet_{name}_cycle.jpg"),
                np.vstack([np.hstack(tiles[r * 4:(r + 1) * 4]) for r in range(3)]), [cv2.IMWRITE_JPEG_QUALITY, 95])
    # 2x strip of 8 consecutive frames at the hips (fixed camera)
    hipx = lambda i: sx + rig.hip[0] * sc + vs * i
    tiles = [crop(126 + i, hipx(130) - 120, FLOOR_Y - 150, 240, 170, 2) for i in range(8)]
    cv2.imwrite(os.path.join(SCRATCH, f"trio_puppet_hips_{name}.jpg"),
                np.vstack([np.hstack(tiles[:4]), np.hstack(tiles[4:])]), [cv2.IMWRITE_JPEG_QUALITY, 95])
    if rig.sprites:                                             # shoulders (version B: added arms)
        tiles = [crop(126 + i, left(130) + 10, FLOOR_Y - 215, 260, 150, 2) for i in range(8)]
        cv2.imwrite(os.path.join(SCRATCH, f"trio_puppet_shoulders_{name}.jpg"),
                    np.vstack([np.hstack(tiles[:4]), np.hstack(tiles[4:])]), [cv2.IMWRITE_JPEG_QUALITY, 95])


def trio(version):
    cast = cast_for(version)
    out = os.path.join(SCRATCH, "trio_puppet_walk.mp4" if version == "A" else "trio_puppet_walk_basilB.mp4")
    kept = render_scene(cast, out, keep=set(range(108, 163)))
    for rig, sx, ph in cast:
        make_sheets(kept, rig, sx)
    print("sheets written")


def still(name, frames, out, z=2.0, y0=560):
    rig = Rig(name); bg = background()
    tiles = []
    for i in frames:
        t = i / 60; o = bg.copy(); sx = 420 - rig.x_left * rig.scale - rig.v * t * rig.scale
        draw_shadow(o, rig, t, sx); draw_char(o, rig, t, sx)
        c = np.clip(o, 0, 255).astype(np.uint8)[y0:935, 380:760]
        c = cv2.resize(c, None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
        cv2.putText(c, str(i), (5, 20), 0, 0.6, (0, 0, 255), 2); tiles.append(c)
    cv2.imwrite(out, np.hstack(tiles))


if __name__ == "__main__":
    what = sys.argv[1]
    if what == "build":
        for n in (CHARS if sys.argv[2] == "all" else [sys.argv[2]]):
            build(n)
    elif what == "trio":
        trio(sys.argv[2])
    elif what == "still":
        still(sys.argv[2], [int(v) for v in sys.argv[3].split(",")], sys.argv[4],
              float(sys.argv[5]) if len(sys.argv) > 5 else 2.0, int(sys.argv[6]) if len(sys.argv) > 6 else 560)
