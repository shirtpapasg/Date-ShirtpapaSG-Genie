"""Adventure scripts: make one readable document from an Adventure session script (a file in the
vault's Plans/videos/Adventure/, read only), using an episode CONFIG.json: who and what must be designed for 3D, the full
script in order, and the script by character. No line is changed.
Usage: python3 -I script_pdf.py SCRIPT.md CONFIG.json OUT.html OUT_by_character.md"""
import re, sys, html, collections, json
src, cfgp, outh, outm = sys.argv[-4:]; e = html.escape; T = open(src).read(); rows = []; sec = ""; secs = []
for ln in T.split("\n"):
    if ln.startswith("## "): sec = ln[3:].strip(); secs.append(sec); continue
    if not ln.startswith("|"): continue
    c = [x.strip() for x in ln.strip().strip("|").split("|")]
    if len(c) < 4 or c[0] in ("Time", "LO") or set(c[0]) <= set("-: "): continue
    who = c[1].replace("(B-PLOT) ", ""); rows.append(dict(t=c[0], who=who, line=c[2], shot=" | ".join(c[3:]), sec=sec, spoken=not who.startswith("(") and bool(c[2])))
def fmt(x): x = e(x).replace("&lt;br&gt;", "<br>"); return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", x)
def words(x): return len(re.findall(r"[A-Za-z0-9']+", x))
CH = collections.OrderedDict()
for r in rows:
    if r["spoken"]:
        for w in (["Pip", "Momo", "Basil"] if r["who"] == "Trio" else [r["who"]]): CH.setdefault(w, []).append(r)
CFG = json.load(open(cfgp)); INFO = {k_: tuple(v_) for k_, v_ in CFG["info"].items()}
shots = " ".join(r["shot"] for r in rows).lower()
ANIMALS = [tuple(x) for x in CFG["living"]]
b = ["<h1>%s</h1>" % e(CFG["title"]), "<p>%s</p>" % CFG["intro"],
     "<h2>Part 1. What must be designed and built</h2><h3>Characters who speak</h3><table><tr><th>Character</th><th>Type</th><th>Lines</th><th>Words</th><th>3D status</th></tr>"]
for w, rs in CH.items(): b.append("<tr><td><b>%s</b></td><td>%s</td><td>%d</td><td>%d</td><td>%s</td></tr>" % (e(w), INFO[w][0], len(rs), sum(words(r["line"]) for r in rs), e(INFO[w][1])))
b.append("</table><h3>People who do not speak</h3><ul>%s</ul>" % "".join("<li>%s</li>" % x for x in CFG["silent"]))
b.append("<h3>%s</h3><table><tr><th>What</th>" % e(CFG["living_title"]) + "<th>Times named in the shots</th><th>What it does in the story</th></tr>" + "".join("<tr><td><b>%s</b></td><td>%d</td><td>%s</td></tr>" % (e(n), len(re.findall(p, shots)), e(d)) for n, p, d in ANIMALS) + "</table><p>The counts come from a word search of the shot notes, so they show how much each animal is used, not an exact shot list.</p>")
b.append("<h3>Places</h3><ul>" + "".join("<li>%s</li>" % e(x) for x in CFG["places"]) + "</ul>")
b.append("<h3>Not 3D</h3><ul><li>%s</li></ul>" % e(CFG["flat"]))
b.append("<h2>Part 2. The full script, in order</h2>"); cur = None
for r in rows:
    if r["sec"] != cur:
        if cur is not None: b.append("</table>")
        cur = r["sec"]; b.append("<h3>%s</h3><table class='s'><tr><th>Time</th><th>Who</th><th>Line</th><th>What is seen</th></tr>" % e(cur))
    b.append("<tr%s><td>%s</td><td><b>%s</b></td><td>%s</td><td>%s</td></tr>" % ("" if r["spoken"] else " class='n'", e(r["t"]), e(r["who"]), fmt(r["line"]), fmt(r["shot"])))
b.append("</table><h2>Part 3. The script by character</h2>")
for w, rs in CH.items():
    b.append("<h3>%s: %d lines</h3><table><tr><th>Time</th><th>Line</th></tr>" % (e(w), len(rs)) + "".join("<tr><td>%s</td><td>&ldquo;%s&rdquo;%s</td></tr>" % (e(r["t"]), fmt(r["line"]), " <i>(all three together)</i>" if r["who"] == "Trio" else "") for r in rs) + "</table>")
css = "@page{size:A4;margin:11mm}body{font-family:Arial,Helvetica,sans-serif;font-size:8.8pt;line-height:1.35;color:#111}h1{font-size:15pt;margin:0 0 4px}h2{font-size:13pt;margin:16px 0 4px;color:#0b3d6b;border-bottom:2px solid #0b3d6b}h3{font-size:10.5pt;margin:10px 0 3px;color:#0b3d6b}table{border-collapse:collapse;width:100%}th{background:#17324d;color:#fff;text-align:left;padding:3px 4px}td{border:1px solid #9aa;padding:3px 4px;vertical-align:top}tr{page-break-inside:avoid}table.s td:nth-child(1){width:6%}table.s td:nth-child(2){width:9%}table.s td:nth-child(3){width:36%}tr.n td{background:#f1f3f5;color:#444}ul{margin:3px 0;padding-left:16px}"
open(outh, "w").write("<!doctype html><html><head><meta charset='utf-8'><style>" + css + "</style></head><body>" + "\n".join(b) + "</body></html>")
m = ["# %s: the script by character (10 Dec 2026; no line changed)\n" % CFG["md_title"]]
for w, rs in CH.items(): m.append("\n## %s (%s): %d lines, %d words\n" % (w, INFO[w][0], len(rs), sum(words(r["line"]) for r in rs))); m += ["- %s  \"%s\"" % (r["t"], r["line"]) for r in rs]
open(outm, "w").write("\n".join(m) + "\n"); print("rows", len(rows), "spoken", sum(r["spoken"] for r in rows), {w: len(rs) for w, rs in CH.items()}, "words", sum(words(r["line"]) for r in rows if r["spoken"]), [(n, len(re.findall(p, shots))) for n, p, d in ANIMALS])
