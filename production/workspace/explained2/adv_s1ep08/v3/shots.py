"""EP8 v3 "Shipwreck!" shot plan: which picture, clip or card goes under each spoken line.
Talk shot: ("talk", bg, [(sprite, x, foot, height, flip), ...], opts). The speaker's sprite (matched by name) moves its mouth.
  Every line is its own shot. build3.plan() stages it: the first line on a new set is the scene's WIDE; after that each line is a staged
  close-up of its speaker (cam="w" keeps the wide where the action must be seen; frame=(x0, y0, zoom) gives a hand-set fixed framing;
  on="pip" puts a narrator's line on a close-up of a listener). gl=True: a GLITCH line here cuts to GLITCH in his room (the GLITCH LINK).
Clip shot: ("clip", "K3", opts)  opts: lead = seconds of clip before the voice starts, trim = seconds cut from the clip's start.
term = a key word box at the top. bottles = the glass bottles on the deck: "whole", "break" (a08), "broken". Card shot: ("card", kind, opts).
FACES (teacher, 2 Jan 2027: "why are the human so happy during crisis"): every human picture that smiles is swapped for its worried copy
(gst8/<pose>_w.png, made by make_worried8.py) through the whole story: nobody is safe until the rescue, which is not in this episode.
Buddies use only the painted worried and gasp pictures (eyes open) until the ending recap: their other pictures all smile.
No thumbs-up, smile or wave before the ending recap. pip_present is never used."""
WORRIED = {"kuya_jun_front", "kuya_jun_side", "lakshmi_front", "okafor_front", "paolo_front", "leo_front", "arun_side", "arun_kneel_work", "lola_nena_kneel_reach"}
def hw(n): return n + "_w" if n in WORRIED else n
# character groups (x, foot, height)
def P(p="worried", x=560, f=1010, h=330, fl=False): return ("pip_" + p, x, f, h, fl)
def M(p="worried", x=900, f=1010, h=320, fl=False): return ("momo_" + p, x, f, h, fl)
def B(p="worried", x=1240, f=1005, h=330, fl=True): return ("basil_" + ("worry" if p == "worried" else p), x, f, h, fl)   # worry = the worried painting with small talking mouths
def JN(p="front", x=1560, f=1045, h=580, fl=False): return (hw("kuya_jun_" + p), x, f, h, fl)
def AR(p="side", x=380, f=1045, h=520, fl=False): return (hw("arun_" + p), x, f, h, fl)
def LK(p="front", x=1640, f=1050, h=540, fl=False): return (hw("lakshmi_" + p), x, f, h, fl)
def OK(p="front", x=1500, f=1050, h=560, fl=False): return (hw("okafor_" + p), x, f, h, fl)
def BE(p="front", x=1300, f=1050, h=380, fl=False): return (hw("bea_" + p), x, f, h, fl)
def LE(p="front", x=1560, f=1050, h=400, fl=False): return (hw("leo_" + p), x, f, h, fl)
def PA(p="front", x=1440, f=1050, h=360, fl=False): return (hw("paolo_" + p), x, f, h, fl)
def LN(p="front", x=1700, f=1050, h=520, fl=False): return (hw("lola_nena_" + p), x, f, h, fl)
def ST(p="front", x=1450, f=1040, h=640, fl=False): return ("stranger_" + p, x, f, h, fl)
def GL(p="idle", x=700, f=1000, h=520, fl=False): return ("glitch_v3" + p, x, f, h, fl)
BUD = lambda p="worried", q="worried", r="worried": [P(p, 640), M(q, 960), B(r, 1280)]
def T(bg, chars, **o): return ("talk", bg, chars, o)
def C(k, **o): return ("clip", k, o)
D, CAB, SEA, RAFT, RAIN, SAND, NIGHT, ROOM = "B1_boat_deck", "B2_cabin", "B3_open_sea", "B4_raft_crossing", "B5_beach_rain", "B6_open_sand", "B7_beach_night", "B8_glitch_room"
deck = lambda p="worried", q="worried", r="worried", extra=(), **o: T(D, [P(p, 640), M(q, 900), B(r, 1160)] + list(extra), **o)
W_, K_ = dict(bottles="whole"), dict(bottles="broken")
ARW = [AR("side", 590), P("worried", 1000), M("worried", 1300), B("worried", 1600)]          # Arun and the buddies by the bottles
def arw(pp="worried", mm="worried", bb="worried"): return [AR("side", 590), P(pp, 1000), M(mm, 1300), B(bb, 1600)]
SHOT = {
 # HOOK
 "c01": C("K1", lead=0.3), "c02": C("K1", cont=True),
 "c03": T(SEA, [], lead=0.2),
 "c04": T(ROOM, [GL("droop", 960)]),
 # THE WRECK
 "w01": deck(extra=[JN("front")], gl=True, **W_),
 "w02": deck(extra=[JN("front")], **W_),
 "w03": T(D, [P("worried", 540), M("worried", 820), LK("front", 1150), JN("front", 1560)], **W_),
 "w04": T(D, [P("worried", 540), M("worried", 820), LK("front", 1150), JN("front", 1560)], **W_),
 "w05": deck("worried", "worried", "worried", [JN("front")], **W_),
 "w06": deck("worried", "worried", "worried", [JN("front")], **W_),
 "w07": deck("worried", "worried", "worried", [JN("front")], **W_),
 "w08": T(D, BUD(), cam="w", **W_),
 # ACT 1
 "a02": T(D, arw("worried"), cam="c", **W_),
 "a03": T(D, arw(), **W_),
 "a04": T(D, arw(), gl=True, **W_),
 "a05": T(D, arw(mm="gasp"), **W_),
 "a06": T(D, arw(bb="worried"), **W_),
 "a07": T(D, [AR("kneel_work", 575, 1045, 420, True), P("worried", 1040)], frame=(150, 470, 1.75), **W_),
 "a08": T(D, [AR("kneel_work", 575, 1045, 420, True), P("gasp", 1000), M("gasp", 1290)], frame=(40, 280, 1.35), lead=.55, bottles="break", hit=.45),
 "a09": T(D, [AR("palm", 620), P("worried", 1000, fl=True), M("worried", 1300), B("worried", 1600)], **K_),
 "a10": T(D, [AR("palm", 620), P("worried", 1000, fl=True), M("worried", 1300)], term="FRAGILE", **K_),
 "a11": T(D, [AR("palm", 620), P("worried", 1000, fl=True), M("worried", 1300), B("worried", 1600)], term="STRENGTH", **K_),
 "a12": T(D, [AR("side", 620), P("worried", 1000, fl=True), M("worried", 1300)], **K_),
 "a13": T(D, [AR("side", 620), P("worried", 1000, fl=True), M("worried", 1300)], term="FLEXIBLE", **K_),
 # ACT 1b
 "m03": T(D, [M("worried", 640), P("worried", 930), JN("front", 1450)], **K_),
 "m04": T(D, [M("worried", 640), P("worried", 930), JN("front", 1450)], gl=True, **K_),
 "m05": T(D, [M("worried", 640), P("worried", 930), B("worried", 1200), JN("front", 1570)], **K_),
 "m06": T(D, [M("worried", 640), P("worried", 930), B("worried", 1200), JN("front", 1570)], term="WHAT IT'S MADE OF", **K_),
 "m07": T(D, [M("gasp", 760), JN("front", 1350)], **K_),
 "m08": T(D, [M("gasp", 760), JN("hands_head", 1350)], lead=1.2, **K_),
 "m09": T(D, [M("worried", 760), JN("hands_head", 1350)], **K_),
 "m10": ("card", "predict", {}),
 "m11": T(D, [M("worried", 960, h=360)], term="FLOAT OR SINK?", **K_),
 # RIDE 1
 "r01": T(D, [M("worried", 960, h=360)], term="TRAPPED AIR", **K_),
 "r02": T(D, [M("worried", 960, h=360)], term="TRAPPED AIR", **K_),
 "r03": T(D, [M("gasp", 960, h=360)], **K_),
 "r04": T(D, [M("worried", 760), P("worried", 1060), B("worried", 1360)], **K_),
 # ACT 2
 "p01": T(CAB, [B("worried", 700, fl=False), OK("front", 1300)], lead=0.8),
 "p02": T(CAB, [B("worried", 700, fl=False), OK("front", 1300)]),
 "b03": T(CAB, [B("worried", 700, fl=False), OK("front", 1300)], gl=True),
 "b04": T(CAB, [B("worried", 700, fl=False), OK("front", 1300)], term="THICK IS NOT WATERPROOF"),
 "b05": T(D, [M("worried", 760), AR("palm", 1300, fl=True)], term="PLASTIC", cam="c", **K_),
 "b06": T(D, [M("worried", 760), AR("palm", 1300, fl=True)], **K_),
 "b07": T(D, [P("worried", 760), AR("palm", 1300, fl=True)], **K_),
 # RIDE 2
 "s01": T(D, [P("worried", 960, h=360)], term="ABSORBS WATER", **K_),
 "s02": T(D, [P("worried", 960, h=360)], **K_),
 "s03": T(D, [P("worried", 960, h=360)], term="BACTERIA", **K_),
 "s04": T(D, [P("worried", 960, h=360)], term="INFECTION", **K_),
 "s05": T(D, [P("worried", 960, h=360)], term="WATERPROOF", **K_),
 "s06": T(D, [P("worried", 760), AR("palm", 1300, fl=True)], **K_),
 "s07": T(D, [P("worried", 760), AR("palm", 1300, fl=True)], **K_),
 "s08": T(D, [P("worried", 760), AR("side", 1300, fl=True)], **K_),
 "s09": T(D, [P("worried", 760), AR("side", 1300, fl=True)], **K_),
 # ACT 3
 "x02": deck("worried", "worried", "worried", gl=True, **K_),
 "x03": deck("worried", "worried", "worried", term="STRONG + FLEXIBLE", **K_),
 "x04": deck("worried", "worried", "worried", lead=0.4, **K_),
 "x05": deck("worried", "worried", "worried", **K_),
 "k01": T(D, [P("worried", 640), LK("front", 1000), BE("front", 1320), PA("front", 1480), LE("front", 1640)], cam="w", **K_),
 "k02": T(D, [P("worried", 640), LK("front", 1000), BE("front", 1320), PA("front", 1480), LE("front", 1640)], **K_),
 "k03": T(D, [JN("front", 1300)], cam="c", lead=0.6, **K_),          # Jun shouts from the deck; the raft is seen in the clip that follows
 "k04": C("K8", lead=0.2),
 "k05": T(RAFT, [LN("kneel_reach", 700, h=480), B("worried", 1200, fl=True)], frame=(0, 230, 1.3)),   # the raft set opens here, wide
 "k06": T(RAFT, [LN("kneel_reach", 700, h=480), B("worried", 1200, fl=True)], term="STRONG + FLEXIBLE"),
 "k07": C("K9", lead=0.6),
 "k08": C("K10", lead=0.5),
 # ACT 4
 "n01": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380), M("worried", 1480)]),
 "n02": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380), M("worried", 1480)]),
 "n03": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380), M("gasp", 1480)]),
 "n04": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480), P("worried", 560)], term="BACTERIA"),
 "n04b": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480), B("worried", 560, fl=False)], term="SALT WATER"),
 "n05": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480)]),
 "n06": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480)]),
 "n07": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480)]),
 "n08": T(RAIN, [BE("sit", 700, h=340), JN("front", 1300)]),
 "n09": T(RAIN, [M("worried", 700), JN("front", 1300)], term="WATERPROOF SHEET"),
 # ACT 5
 "o01": T(RAIN, [B("worried", 700, fl=False), JN("front", 1300)]),
 "o02": T(RAIN, [B("worried", 700, fl=False), JN("front", 1300)], term="CLEAR VIEW OF THE SKY"),
 "o03": T(SAND, [P("worried", 600), B("worried", 1000, fl=False), JN("side", 1450, fl=True)]),
 "o04": T(SAND, [P("worried", 600), B("worried", 1000, fl=False), JN("side", 1450, fl=True)]),
 "o05": T(SAND, [P("worried", 600), B("worried", 1000, fl=False), JN("side", 1450, fl=True)], lead=0.5),
 "o06": T(SAND, [P("worried", 600), B("worried", 1000, fl=False), JN("side", 1450, fl=True)]),
 "o07": T(SAND, [P("worried", 600), B("worried", 1000, fl=False), JN("side", 1450, fl=True)]),
 "o08": T(SAND, [M("worried", 600), B("worried", 950, fl=False), LK("front", 1450)]),
 "o09": T(SAND, [M("worried", 600), B("worried", 950, fl=False), LK("front", 1450)]),
 # ACT 6
 "x06": T(NIGHT, [OK("front", 1300), B("worried", 700, fl=False)], gl=True),
 "x07": T(NIGHT, [OK("front", 1300), B("worried", 700, fl=False)], term="OPAQUE"),
 "x08": T(NIGHT, [OK("front", 1300), B("worried", 700, fl=False)], term="TRANSPARENT"),
 "k10": T(NIGHT, [B("worried", 700, fl=False), LE("front", 1200), LK("front", 1500)], lead=0.6),
 "x09": T(NIGHT, [LE("front", 1200), LK("front", 1500)], frame=(780, 440, 1.7)),
 # CLOSE
 "z00": C("K14", lead=0.4),
 "z01": T(NIGHT, [AR("side", 500), LK("front", 800), BE("front", 1050), PA("front", 1200), LE("front", 1350)], frame=(330, 400, 1.6)),   # the people, safe on the sand
 "z02": T(NIGHT, BUD(), on="pip"),
 "z03": T(ROOM, [GL("droop", 960)]),
 "z04": T(ROOM, [GL("droop", 960)]),
 "z05": T(ROOM, [GL("droop", 960)]),
 "z06": T(ROOM, [GL("droop", 620), ST("shoulder_hand", 1350)]),
 "z07": T(ROOM, [GL("droop", 620), ST("arm_forward", 1350)]),
 "z08": T(ROOM, [GL("up", 620), ST("front", 1350)]),
 "z09": T(ROOM, [GL("hold", 620), ST("side", 1350)], red=True),
 "z10": T(NIGHT, [P("worried", 960, h=380)], cam="w"),
 # ENDING (the recap, outside the story: the buddies may smile again)
 "e01": T(RAIN, BUD("thumbsup", "stand", "smile"), cam="w", recap=True),
 "e02": T(RAIN, BUD("thumbsup", "stand", "smile")),
 "e03": T(RAIN, BUD("thumbsup", "stand", "smile")),
 "e05": T(ROOM, [GL("proud", 960)], red=True, cam="w"),
 "e06": T(ROOM, [GL("proud", 620), ST("notebook", 1350)], red=True),
 "e06b": ("card", "storm", {}), "e06d": ("card", "storm", {"cont": True}),
 "e07": T(RAIN, BUD("thumbsup", "stand", "smile"), cam="w", sub=True),
}
WHO_SPRITE = {"pip": "pip_", "momo": "momo_", "basil": "basil_", "jun": "kuya_jun_", "arun": "arun_", "lakshmi": "lakshmi_", "okafor": "okafor_",
              "bea": "bea_", "leo": "leo_", "lola": "lola_nena_", "stranger": "stranger_", "glitch": "glitch_"}
# lines said by someone who is in the clip, or the inset: GLITCH lines always show the inset unless he is on screen
