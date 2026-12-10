"""Adventure S1 EP4 "The Kranji Flood Rescue": make one readable document from the Adventure session's script (the
vault's Plans/videos/Adventure/s1_ep04_outdoor_script.md, read only): who and what must be designed for 3D, the full
script in order, and the script by character. No line is changed.
Usage: python3 -I script_pdf.py SCRIPT.md OUT.html OUT_by_character.md"""
import re, sys, html, collections
src, outh, outm = sys.argv[-3:]; e = html.escape; T = open(src).read(); rows = []; sec = ""; secs = []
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
INFO = {"Heart": ("voice", "Voice only in 3D. Nothing to design."), "Pip": ("animal", "3D model ready. This episode needs a raincoat or hood on him: the script shows rain gear, and your rule says the buddies wear no items. You decide."),
        "Momo": ("animal", "3D model ready. Same question about the rain hood."), "Basil": ("animal", "3D model ready. Same question: the blooper needs his fluffy raincoat hood."),
        "GLITCH": ("robot", "Views made and approved; his 3D model is being made now."), "Uncle Lim": ("human", "3D model ready. Here he wears a rain poncho and carries a basket of eggs; one inset shows him swimming in goggles.")}
shots = " ".join(r["shot"] for r in rows).lower()
ANIMALS = [("Otter family and the lost pup", "otter|pup", "The heart of the story: Pip's promise. The pup must act (on a floating log, reunited at the end)."), ("Frogs", "frog", "In the fish tank by mistake; need a rock and air."), ("Fish", "fish", "In tanks, and all around the buddies on the underwater ride among the gills."),
           ("Mudskipper", "mudskipper", "The exception: a fish that comes onto the mud."), ("Sea star", "sea star", "Not a fish."), ("Terrapin and turtle eggs", "terrapin|turtle", "The terrapin in the fish tank; the leathery eggs in Uncle Lim's side story."),
           ("Hens, and hens' eggs", "hen", "The egg farm; some birds cannot fly."), ("Heron", "heron", "The ride on a heron's wing through the storm: flight feathers and down feathers."), ("Fruit bat", "bat", "In the bird aviary by mistake: the title question."),
           ("Butterflies, dragonfly, ants, bee, beetle", "butterfl|dragonfl|ant\\b|ants|bee\\b|beetle", "The insects: six legs, feelers, three body parts."), ("Spider", "spider", "Not an insect: eight legs."), ("Monitor lizard", "monitor", "Cold and still, sent to the 'sick bay' by mistake."),
           ("Snake", "snake", "Named as the reptile without four legs."), ("Crocodile", "crocodile", "Seen once, far off on the riverbank (8:50), with a snake on a branch and a turtle."), ("Goats", "goat", "The goat farm: fur, milk, born alive.")]
b = ["<h1>TheOneApp Adventure, Season 1 EP4 &ldquo;The Kranji Flood Rescue&rdquo; (outdoor, 3D)</h1>",
     "<p>Printed on 10 Dec 2026 from the script written today by the Adventure session: <b>version 1, waiting for your OK</b>. Not one line is changed here. About 1,530 spoken words, about 12 minutes 15 seconds. Part 1 shows who and what must be designed, Part 2 is the full script in order, Part 3 is the script by character.</p>",
     "<h2>Part 1. What must be designed and built</h2><h3>Characters who speak</h3><table><tr><th>Character</th><th>Type</th><th>Lines</th><th>Words</th><th>3D status</th></tr>"]
for w, rs in CH.items(): b.append("<tr><td><b>%s</b></td><td>%s</td><td>%d</td><td>%d</td><td>%s</td></tr>" % (e(w), INFO[w][0], len(rs), sum(words(r["line"]) for r in rs), e(INFO[w][1])))
b.append("</table><h3>People who do not speak</h3><ul><li><b>Farmers</b> (in boats, on the flooded roads) and <b>rangers</b> at the shelter: background people, no lines. A small group to design, human.</li></ul>")
b.append("<h3>Animals (none of them speak)</h3><table><tr><th>Animal</th><th>Times named in the shots</th><th>What it does in the story</th></tr>" + "".join("<tr><td><b>%s</b></td><td>%d</td><td>%s</td></tr>" % (e(n), len(re.findall(p, shots)), e(d)) for n, p, d in ANIMALS) + "</table><p>The counts come from a word search of the shot notes, so they show how much each animal is used, not an exact shot list.</p>")
b.append("<h3>Places</h3><ul>" + "".join("<li>%s</li>" % e(x) for x in ["Sungei Buloh: the boardwalk, mangroves, mudflat, river and main bridge, in a storm", "The rescue shelter (the visitor centre on stilts) with six shelter areas: water tanks, damp shade, perches, basking lamps, warm straw, a net tent", "The flooded Kranji farms and road (goat pens, frog ponds, egg sheds under water; boats)", "The flood drain, with the pup on a floating log", "Ride 1: under water, among the gills of fish", "Ride 2: on a heron's wing, among the feathers"]) + "</ul>")
b.append("<h3>Not 3D</h3><ul><li>Flat overlays: the clock cards (HIGH TIDE AT 6:00 P.M.), the pick board, word cards, GLITCH's RULE headers and log cards, the orange ?, the score bar, the small-print safety lines, the MISSION COMPLETE stamp.</li></ul>")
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
m = ["# Adventure S1 EP4 \"The Kranji Flood Rescue\": the script by character (10 Dec 2026, from script v1; no line changed)\n"]
for w, rs in CH.items(): m.append("\n## %s (%s): %d lines, %d words\n" % (w, INFO[w][0], len(rs), sum(words(r["line"]) for r in rs))); m += ["- %s  \"%s\"" % (r["t"], r["line"]) for r in rs]
open(outm, "w").write("\n".join(m) + "\n"); print("rows", len(rows), "spoken", sum(r["spoken"] for r in rows), {w: len(rs) for w, rs in CH.items()}, "words", sum(words(r["line"]) for r in rows if r["spoken"]), [(n, len(re.findall(p, shots))) for n, p, d in ANIMALS])
