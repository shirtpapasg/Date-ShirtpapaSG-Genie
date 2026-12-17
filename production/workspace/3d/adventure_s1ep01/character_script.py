"""Adventure S1 EP1 "The Great Void Deck Sort": turn the approved script (the vault's
Plans/videos/Adventure/s1_ep01_void_deck_sort_script.md, read only) into a script BY CHARACTER, with the list of
everything the 3D version needs designed or built. Nothing in the script is changed.
Usage: python3 -I character_script.py SCRIPT.md OUT.html OUT.md"""
import re, sys, html, collections
src, outh, outm = sys.argv[-3:]; e = html.escape; rows = []; sec = ""
for ln in open(src).read().split("\n"):
    if ln.startswith("## "): sec = re.sub(r"\s*\(.*", "", ln[3:]).strip(); continue
    if not ln.startswith("|"): continue
    c = [x.strip() for x in ln.strip().strip("|").split("|")]
    if len(c) < 4 or c[0] in ("Time", "---") or set(c[0]) <= set("-: "): continue
    t, who, line, shot = c[0], c[1], c[2], " | ".join(c[3:]); who = who.replace("(B-PLOT) ", "")
    rows.append(dict(t=t, who=who, line=line, shot=re.sub(r"\*\*", "", shot), sec=sec, spoken=not who.startswith("(") and bool(line)))
# lines that tell no part of the story and teach no science: jokes and catchphrase beats (flagged, NOT removed)
FLAG = ["Diversity. Leave it to the expert.", "Basil learnt that word four seconds ago.", "Snack break? ...No. Not now, Momo.", "More complex. Like me. Every day.", "Basil is the same size as yesterday.", "Snack break! Best. Lesson. Ever.", "Is the camera living?", "No.", "Is Basil living?", "...Let me check my list."]
CH = collections.OrderedDict(); 
for r in rows:
    if not r["spoken"]: continue
    for w in (["Pip", "Momo", "Basil"] if r["who"] == "Trio" else [r["who"]]): CH.setdefault(w, []).append(r)
INFO = {"Heart": ("voice", "Voice only in 3D (teacher, 5 Dec 2026). Nothing to design."), "Pip": ("animal", "3D model ready (Pip v10): changing face, blink, walks."), "Momo": ("animal", "3D model ready (Momo v12): changing face. Blink pictures still to make."),
        "Basil": ("animal", "3D model ready (Basil v6): moving jaw. Blink pictures still to make."), "GLITCH": ("robot", "NOT ready. Your two paintings exist; the front, back and side views and the 3D model are still to make."),
        "Uncle Lim": ("human", "3D model ready (10 Dec 2026): changing face, glasses, helmet, cup. In this episode he is on foot at his corridor with his kopi, so no bicycle.")}
OTHER = [("Grandpa Chinchilla", "animal", "Seen once, asleep in an armchair, in a small inset picture (0:39). No lines. Test sheet drawn, awaiting your yes or no. A flat picture would do."),
         ("The truck driver (\"truck uncle\")", "human", "Uncle Lim calls to him twice (10:00, 11:17). He never speaks. He can stay unseen inside the truck, so no design is needed unless you want him seen."),
         ("Kindergarten children", "human", "Only talked about (the height chart, the show at five). Never seen. No design needed."),
         ("Cat with kittens; hen, eggs and chick; dodo", "animal", "Pictures on a book page and a museum sign (9:24, 9:31). Flat pictures, not 3D characters.")]
PLANTS = ["Sunflowers in pots: drooping, then upright (Momo's own, the heart of the story)", "Bean plants: three pots after a week (pale and weak; dry and drooping; green and strong), and shoots coming up in a time-lapse", "Mimosa: leaves that fold when touched and re-open", "Mushroom log", "Uncle Lim's money plant in a bottle", "Potted plant leaning towards the window", "Fern leaf, underside with spores", "Seed tray labelled SMALL STONES; a pebble in a pot"]
PROPS = ["Robot dog toy that sits when GLITCH claps (it must move)", "Standing fan that turns and stops", "Ball; toy car", "Water bowls; taped boxes; LIVING and NON-LIVING stickers and signs", "Recycling truck; cans, bottles", "Pip's clipboard and checklist; picture cards", "Plate of biscuits; watering can; Pip's water bottle; a steaming cup", "Kindergarten height chart; picture book; museum sign", "GLITCH's charging dock; Clean-Up Day banners"]
SETS = ["The void deck (exists: SET_VoidDeck), dressed for Clean-Up Day", "The storeroom, dark", "Uncle Lim's corridor with his plant rack; the lift, letterboxes and dustbin", "Inside a sunflower leaf (shrink ride 1)", "On a mimosa leaf, leaflets like green walls (shrink ride 2)", "The street outside, for the truck"]
FLAT = ["Flat overlays, not 3D: the clock cards, the pick board and its cards, word cards, GLITCH's RULE headers and log cards, the orange ?, the table and graphic organiser, the score bar, the MISSION COMPLETE stamp, sound-words"]
def words(x): return len(re.findall(r"[A-Za-z0-9']+", x))
b = ["<h1>TheOneApp Adventure, Season 1 EP1 &ldquo;The Great Void Deck Sort&rdquo;: the script by character, for the 3D version</h1>",
     "<p>Made on 10 Dec 2026 from your approved script (version 3, live on YouTube). <b>No line has been changed.</b> It shows who needs to be designed, what each character says, and what else must be built.</p>", "<h2>1. Characters who speak</h2><table><tr><th>Character</th><th>Type</th><th>Lines</th><th>Words</th><th>3D status</th></tr>"]
for w, rs in CH.items(): b.append("<tr><td><b>%s</b></td><td>%s</td><td>%d</td><td>%d</td><td>%s</td></tr>" % (e(w), INFO[w][0], len(rs), sum(words(r["line"]) for r in rs), e(INFO[w][1])))
b.append("</table><h2>2. Characters seen or named who do not speak</h2><table><tr><th>Character</th><th>Type</th><th>What the script needs</th></tr>" + "".join("<tr><td><b>%s</b></td><td>%s</td><td>%s</td></tr>" % (e(a), t_, e(c_)) for a, t_, c_ in OTHER) + "</table>")
for ttl, lst in (("3. Living things to build (plants)", PLANTS), ("4. Objects to build", PROPS), ("5. Places to build", SETS), ("6. Not 3D", FLAT)): b.append("<h2>%s</h2><ul>%s</ul>" % (ttl, "".join("<li>%s</li>" % e(x) for x in lst)))
fl = [r for r in rows if r["spoken"] and r["line"] in FLAG]
b.append("<h2>7. Lines to look at under your new rule (&ldquo;no unnecessary speeches&rdquo;)</h2><p>These %d lines are jokes or catchphrase beats. They tell no part of the story and teach no science. You approved them on 1 Dec as humour, so I have only marked them. Tell me which to keep for the 3D version.</p><table><tr><th>Time</th><th>Who</th><th>Line</th></tr>%s</table>" % (len(fl), "".join("<tr><td>%s</td><td>%s</td><td>&ldquo;%s&rdquo;</td></tr>" % (r["t"], e(r["who"]), e(r["line"])) for r in fl)))
b.append("<h2>8. The script, character by character</h2>")
for w, rs in CH.items():
    b.append("<h3>%s: %d lines</h3><table><tr><th>Time</th><th>Part</th><th>Line</th><th>What is seen</th></tr>" % (e(w), len(rs)))
    for r in rs: b.append("<tr%s><td>%s</td><td>%s</td><td>&ldquo;%s&rdquo;%s</td><td>%s</td></tr>" % (" class='f'" if r["line"] in FLAG else "", r["t"], e(r["sec"]), e(r["line"]), " <i>(all three together)</i>" if r["who"] == "Trio" else "", e(r["shot"][:170])))
    b.append("</table>")
css = "@page{size:A4;margin:12mm}body{font-family:Arial,Helvetica,sans-serif;font-size:9pt;line-height:1.35;color:#111}h1{font-size:15pt;margin:0 0 4px}h2{font-size:12pt;margin:14px 0 4px;color:#0b3d6b}h3{font-size:11pt;margin:12px 0 3px;color:#0b3d6b}table{border-collapse:collapse;width:100%}th{background:#17324d;color:#fff;text-align:left;padding:3px 4px}td{border:1px solid #9aa;padding:3px 4px;vertical-align:top}tr{page-break-inside:avoid}tr.f td{background:#fff4d6}ul{margin:3px 0;padding-left:16px}"
open(outh, "w").write("<!doctype html><html><head><meta charset='utf-8'><style>" + css + "</style></head><body>" + "\n".join(b) + "</body></html>")
m = ["# Adventure S1 EP1: the script by character (made 10 Dec 2026 from the approved script v3; no line changed)\n"]
for w, rs in CH.items():
    m.append("\n## %s (%s): %d lines, %d words. %s\n" % (w, INFO[w][0], len(rs), sum(words(r["line"]) for r in rs), INFO[w][1])); m += ["- %s  \"%s\"%s" % (r["t"], r["line"], "  [marked: joke or catchphrase beat]" if r["line"] in FLAG else "") for r in rs]
open(outm, "w").write("\n".join(m) + "\n")
print("rows", len(rows), "spoken", sum(r["spoken"] for r in rows), {w: (len(rs), sum(words(r["line"]) for r in rs)) for w, rs in CH.items()}, "flagged", len(fl), "total words", sum(words(r["line"]) for r in rows if r["spoken"]))
