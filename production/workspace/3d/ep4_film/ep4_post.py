"""First-cut finishing for EP4: enlarge each rendered picture to 1920x1080, add the caption for its script line, the
on-screen words, the small print and a FIRST CUT tag, and draw the two cards. Writes numbered pictures for ffmpeg.
Usage: python3 -I ep4_post.py SHOTS.json FRAMES_DIR OUT_DIR [first_picture last_picture]"""
import sys, os, json, random
from PIL import Image, ImageDraw, ImageFont
meta = json.load(open(sys.argv[1])); src, out = sys.argv[2], sys.argv[3]; a, b = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (0, meta["total"] - 1); os.makedirs(out, exist_ok=True)
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"; FI = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
def F(p, s): return ImageFont.truetype(p, s)
COL = {"Pip": (190, 215, 255), "Momo": (255, 176, 102), "Basil": (143, 227, 160), "GLITCH": (120, 230, 240), "Heart": (255, 158, 196), "Uncle Lim": (255, 226, 110), "Salesman": (201, 224, 138), "Farmer": (255, 255, 255), "Egg farmer": (255, 255, 255), "Ranger": (255, 255, 255)}
def wrap(d, text, font, width):
    words = text.split(" "); lines = []; cur = ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines
def panel(im, box, alpha=170):
    ov = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(ov).rounded_rectangle(box, 14, fill=(0, 0, 0, alpha)); return Image.alpha_composite(im, ov)
missing = 0
for sh in meta["shots"]:
    for j in range(sh["n"]):
        g = sh["start"] + j
        if g < a or g > b: continue
        op = os.path.join(out, "o_%05d.jpg" % g)
        if os.path.exists(op): continue
        if sh["card"]:
            title = "MONSTER" in sh["words"].upper(); fl = {1: 1.0, 2: 0.6, 3: 0.2, 8: 0.9, 9: 0.4, 10: 0.12}.get(j, 0.0) if title else 0.0          # lightning behind the title: two flashes
            im = Image.new("RGBA", (1920, 1080), tuple(int(c0 + (c1 - c0) * fl) for c0, c1 in zip((6, 12, 26), (176, 196, 236))) + (255,)); d = ImageDraw.Draw(im)
            if fl >= 0.4:
                rb = random.Random(5 if j < 5 else 9); x = rb.randint(380, 1540); y = 0; pts = [(x, y)]
                while y < 470: x += rb.randint(-90, 90); y += rb.randint(40, 80); pts.append((x, y))
                d.line(pts, fill=(255, 255, 255, 255), width=9, joint="curve"); k = len(pts) // 2; bx, by = pts[k]; br = [(bx, by)]
                for _ in range(4): bx += rb.randint(30, 110) * (1 if x < 960 else -1); by += rb.randint(30, 70); br.append((bx, by))
                d.line(br, fill=(240, 245, 255, 255), width=5, joint="curve")
            random.seed(g)
            for k in range(160): x, y = random.randint(0, 1920), random.randint(0, 1080); d.line((x, y, x + 6, y + 46), fill=(70, 90, 130, 255), width=2)
            parts = sh["words"].split("|"); f1 = F(FB, 96 if len(parts[0]) < 28 else 76); f2 = F(FR, 40); w1 = d.textlength(parts[0], font=f1); d.text(((1920 - w1) / 2, 430), parts[0], font=f1, fill=(255, 226, 110))
            if len(parts) > 1:
                for i, l in enumerate(wrap(d, parts[1], f2, 1500)): d.text(((1920 - d.textlength(l, font=f2)) / 2, 580 + 54 * i), l, font=f2, fill=(255, 255, 255))
        else:
            fp = os.path.join(src, "g_%05d.jpg" % g)
            if not os.path.exists(fp): missing += 1; continue
            im = Image.open(fp).convert("RGB").resize((1920, 1080), Image.LANCZOS).convert("RGBA"); d = ImageDraw.Draw(im)
            if sh["words"]:
                f = F(FB, 54); ls = sh["words"].split("|"); wd = max(d.textlength(l, font=f) for l in ls); im = panel(im, (40, 36, 40 + wd + 56, 36 + 76 * len(ls) + 24), 190); d = ImageDraw.Draw(im)
                for i, l in enumerate(ls): d.text((68, 46 + 76 * i), l, font=f, fill=(255, 235, 120))
            if sh["small"]:
                f = F(FR, 30); wd = d.textlength(sh["small"], font=f); im = panel(im, (40, 800, 40 + wd + 40, 852), 190); d = ImageDraw.Draw(im); d.text((60, 808), sh["small"], font=f, fill=(255, 255, 255))
            who, line = sh["who"], sh["line"]
            if line and who != "(music)":
                sfx = who == "(SFX)"; f = F(FI if sfx else FR, 46); fb = F(FB, 46); name = "" if sfx else who + ":  "; nw = d.textlength(name, font=fb); ls = wrap(d, line, f, 1700 - nw); hh = 62 * len(ls) + 36; y0 = 1080 - hh - 34
                tw = max(d.textlength(l, font=f) for l in ls) + nw; x0 = (1920 - tw) / 2; im = panel(im, (x0 - 34, y0, x0 + tw + 34, y0 + hh), 185); d = ImageDraw.Draw(im)
                if name: d.text((x0, y0 + 16), name, font=fb, fill=COL.get(who, (255, 255, 255)))
                for i, l in enumerate(ls): d.text((x0 + nw, y0 + 16 + 62 * i), l, font=f, fill=(170, 215, 255) if sfx else (255, 255, 255))
        d = ImageDraw.Draw(im); f = F(FB, 24); d.text((1920 - 190, 22), "DRAFT CUT", font=f, fill=(255, 255, 255, 150))
        im.convert("RGB").save(op, quality=90)
print("POST done: pictures %d to %d, missing %d" % (a, b, missing))
