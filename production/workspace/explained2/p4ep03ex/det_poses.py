"""det_poses.py (P4 EP3 Explained, 29 Nov 2026): the teacher's seven Basil-in-the-deerstalker paintings (characters/sprites/poses/basil_det_*.png,
cut out by poses.py, WHO=basil_det, scaled by the belly to his plain poses) -> spr/basil_det_<pose>.png (x .75, like every pose) + spr/manifest.js
entries (anchor from poses.json x .75; bh = his sitting body height, so h means the same as for his other poses). Then a contact sheet."""
import os, json
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); S = f"{H}/../characters/sprites"; O = os.path.realpath(f"{H}/spr"); K = .75
src = open(f"{O}/manifest.js").read(); M = json.loads(src[src.index("=") + 1: src.rindex(";")]); PJ = json.load(open(f"{S}/poses/poses.json"))["basil_det"]
bh = M["basil_sit_closed"]["bh"]
for p in ("idle", "smile", "shocked", "think", "happy", "wave", "cheer"):
    im = Image.open(f"{S}/poses/basil_det_{p}.png"); im = im.resize((round(im.width * K), round(im.height * K)), Image.LANCZOS); im.save(f"{O}/basil_det_{p}.png", optimize=True)
    ax, ay = PJ[p]["anchor"]; M[f"basil_det_{p}"] = {"file": f"spr/basil_det_{p}.png", "w": im.width, "h": im.height, "ax": round(ax * K, 1), "ay": round(ay * K, 1), "bh": bh}
open(f"{O}/manifest.js", "w").write(src[:src.index("=") + 1] + json.dumps(M) + ";")
# contact sheet: the plain sitting sprite (with its code hat in the video) then the five cut-outs, feet on one line, at one scale
names = [f"basil_det_{p}" for p in ("idle", "smile", "shocked", "think", "happy", "wave", "cheer")]
W, Hh, foot = 300, 380, 350; sheet = Image.new("RGB", (W * len(names), Hh + 30), (244, 236, 214)); d = ImageDraw.Draw(sheet)
for i, n in enumerate(names):
    e = M[n]; im = Image.open(f"{O}/{os.path.basename(e['file'])}"); k = 300 / e["bh"]
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); x = i * W + W // 2 - round(e["ax"] * k); y = foot - round(e["ay"] * k)
    sheet.paste(im, (x, y), im); d.text((i * W + 8, Hh + 6), n.replace("basil_", ""), fill=(40, 30, 70))
d.line([(0, foot), (sheet.width, foot)], fill=(200, 80, 60), width=1)
sheet.save(os.environ.get("SHEET", "/dev/shm/p4ep03ex/basil_det_sheet.jpg"), quality=90); print("ok", [M[n]["h"] for n in names])
