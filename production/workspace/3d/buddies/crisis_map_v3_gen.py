"""Build the Crisis Map, version 3: all 58 accepted episodes (P5 EP1 to EP28, P6 EP1 to EP30) with the stakes
("If the buddies fail"), the rebound on the mastermind, the other characters and the key lines of dialogue.
Reads EPISODES_P5_MONSTERS.md, EPISODES_P6_MONSTERS.md and, when present, CAST_P5.json and CAST_P6.json.
Usage: python3 -I crisis_map_v3_gen.py OUT.html   (then print to PDF, A3 landscape)"""
import re, html, sys, json, os
B = os.path.dirname(os.path.abspath(__file__)) + "/"; e = html.escape
def parse(fn, level):
    eps = []; cur = None
    for line in open(fn).read().split("\n"):
        m = re.match(r"^## EP(\d+) · (.+?) · (.+)$", line)
        if m: cur = {"level": level, "ep": int(m.group(1)), "name": m.group(2), "title": m.group(3)}; eps.append(cur); continue
        if line.startswith("## ") or line.startswith("# "): cur = None; continue
        m = re.match(r"^- \*\*(.+?):\*\* (.*)$", line)
        if m and cur is not None: cur[m.group(1)] = m.group(2)
    return sorted(eps, key=lambda x: x["ep"])
def g(ep, *starts):
    for k, v in ep.items():
        if isinstance(k, str) and any(k.startswith(s) for s in starts): return v
    return ""
def cast_of(level):
    p = B + "CAST_%s.json" % level; return json.load(open(p)) if os.path.exists(p) else {}
NAMES = {"Heart": "Heart", "Basil_wrong": "Basil (wrong idea)", "Momo": "Momo", "Pip": "Pip", "Basil_right": "Basil (change of mind)", "Mastermind": None, "Dr Shortcut": "Dr Shortcut"}
def rows(eps, level):
    C = cast_of(level); o = []
    for ep in eps:
        c = C.get("EP%d" % ep["ep"], {}); who = "Dr Hoax" if g(ep, "How Dr Hoax causes it") else "Dr Shortcut"
        cast = "".join("<div class='c'><b>%s</b>: %s <i>&ldquo;%s&rdquo;</i></div>" % (e(x["who"]), e(x["purpose"]), e(x["line"])) for x in c.get("cast", []))
        lines = "".join("<div class='l'><b>%s:</b> &ldquo;%s&rdquo;</div>" % (e(NAMES.get(k) or c.get("mastermind_name", who)), e(v)) for k, v in c.get("lines", {}).items())
        lines += "".join("<div class='l'><b>%s:</b> &ldquo;%s&rdquo;</div>" % (e(x["who"]), e(x["line"])) for x in c.get("extra", []))
        cells = ["<b>%d</b>" % ep["ep"], "<b>%s</b><br>%s%s" % (e(ep["name"]), e(ep["title"]), "<br><span class='tag'>with Uncle Lim</span>" if c.get("uncle_lim") else ""), e(g(ep, "Science concept")),
                 "<b>Monster:</b> %s<br><b>Cause:</b> %s" % (e(g(ep, "Monster")), e(g(ep, "How Dr"))), "%s<div class='fail'><b>If the buddies fail:</b> %s</div>" % (e(g(ep, "The problem")), e(g(ep, "If the buddies fail"))),
                 "<b>First try fails:</b> %s<br><b>Solution:</b> %s" % (e(g(ep, "First try fails")), e(g(ep, "The solution"))), "%s<div class='back'><b>How it comes back on him:</b> %s</div>" % (e(g(ep, "How the buddies defeat")), e(g(ep, "How it comes back on"))), cast, lines]
        o.append("<tr>" + "".join("<td>%s</td>" % x for x in cells) + "</tr>")
    return "\n".join(o)
head = "<tr>" + "".join("<th>%s</th>" % h for h in ["EP", "Villain and title", "Science concept", "Monster, and how the mastermind causes it", "Crisis, deadline and what is at stake", "Misconception and solution", "The defeat, and how it comes back on him", "Other characters (what each is for, and one line)", "Key lines (one job each)"]) + "</tr>"
p5 = parse(B + "EPISODES_P5_MONSTERS.md", "P5"); p6 = parse(B + "EPISODES_P6_MONSTERS.md", "P6")
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Crisis Map v3</title><style>
@page{{size:A3 landscape;margin:9mm}} body{{font-family:Arial,Helvetica,sans-serif;font-size:7.9pt;line-height:1.3;color:#111}}
h1{{font-size:18pt;margin:0 0 4px}} h2{{font-size:13pt;margin:12px 0 6px;page-break-before:always}} h2.first{{page-break-before:auto}}
p{{margin:3px 0;font-size:9pt}} table{{border-collapse:collapse;width:100%;table-layout:fixed}} th{{background:#17324d;color:#fff;text-align:left;padding:4px;font-size:8pt}}
td{{border:1px solid #9aa;padding:4px;vertical-align:top;overflow-wrap:break-word}} tr{{page-break-inside:avoid}} tr:nth-child(even) td{{background:#f3f6f9}}
col.a{{width:2%}} col.b{{width:7%}} col.c{{width:9%}} col.d{{width:12%}} col.e{{width:14%}} col.f{{width:14%}} col.g{{width:14%}} col.h{{width:15%}} col.i{{width:13%}}
.fail{{background:#fdecea;border-left:3px solid #b3261e;padding:2px 4px;margin-top:3px}} .back{{background:#fff4d6;border-left:3px solid #b26a00;padding:2px 4px;margin-top:3px}}
.c,.l{{margin-bottom:3px}} .tag{{background:#dff3e4;border:1px solid #3a7;padding:0 3px;font-size:7pt}}
</style></head><body>
<h1>TheOneApp P5 and P6 Crisis Map, version 3: the monster map, all {len(p5) + len(p6)} episodes</h1>
<p><b>ACCEPTED by the teacher on 10 Dec 2026</b> ("accepted, rebuild the crisis map with all 58 episodes"). It replaces version 2 of 6 Dec 2026. Built from EPISODES_P5_MONSTERS.md and EPISODES_P6_MONSTERS.md.</p>
<p><b>Rules:</b> every villain is a monster-type creature in a natural setting · Dr Shortcut (P5) or Dr Hoax (P6) causes the trouble · the monster is helped, never beaten · Pip, Momo and Basil solve it with the science taught in TheOneApp Explained · the buddies win clearly and defeat the mastermind directly, in public.</p>
<p><b>Stakes (10 Dec 2026):</b> every outcome threatens people's lives or their livelihood, against a clock (red). The disaster comes back on the mastermind who caused it: he is caught in it, the buddies' fix saves him, and he pays in public (amber).</p>
<p><b>Dialogue (10 Dec 2026):</b> every character has a purpose in the story, and every line does one job: it states the stakes or the deadline, states the wrong idea, asks the clue question, states the science concept, shows a change of mind, gives an instruction that moves the plan, or delivers the defeat. No greetings, no filler, no speeches.</p>
<p><b>Still to check:</b> the science lines of P5 EP27 and EP28, P6 EP21 and P6 EP25 to EP30 were written from the syllabus, not from the Explained plan. No new character is drawn or modelled before its design is approved; Heart is seen only in P6 EP30, from the teacher's own picture.</p>
<h2 class="first">Primary 5: Dr Shortcut ({len(p5)} episodes)</h2><table><colgroup><col class="a"><col class="b"><col class="c"><col class="d"><col class="e"><col class="f"><col class="g"><col class="h"><col class="i"></colgroup>{head}{rows(p5, "P5")}</table>
<h2>Primary 6: Dr Hoax ({len(p6)} episodes)</h2><table><colgroup><col class="a"><col class="b"><col class="c"><col class="d"><col class="e"><col class="f"><col class="g"><col class="h"><col class="i"></colgroup>{head}{rows(p6, "P6")}</table>
</body></html>'''
open(sys.argv[-1], "w").write(doc); print(len(p5), len(p6), [x["ep"] for x in p6][-10:], sum(1 for x in p5 + p6 if not g(x, "If the buddies fail")), sum(1 for x in p5 + p6 if not g(x, "How it comes back on")))
