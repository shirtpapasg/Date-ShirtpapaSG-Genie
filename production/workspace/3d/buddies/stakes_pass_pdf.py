"""Build the review PDF of the stakes pass: for every accepted episode, the proposed new "problem", "If the buddies
fail", "How it comes back on him" and the sentence added to the ending. Reads STAKES_PASS_P5.json and
STAKES_PASS_P6.json (proposals only: the accepted episode files are not changed by this script).
Usage: python3 -I stakes_pass_pdf.py OUT.html   then print the HTML to PDF."""
import json, sys, html, os
H = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[-1]; e = html.escape; b = []
b.append("<h1>TheOneApp 3D: stakes pass on the 49 accepted episodes, PROPOSAL for your review (10 Dec 2026)</h1>")
b.append("<p>Your two rules: every outcome must threaten lives or livelihoods against a clock, and the disaster must come back on the mastermind who caused it. For each accepted episode this shows the proposed new lines. Nothing in the accepted episode files has been changed yet. The science concept, the solution, the teamwork and the defeat of each episode stay as you accepted them.</p>")
for lvl, fn, who0 in (("Primary 5", "STAKES_PASS_P5.json", "Dr Shortcut"), ("Primary 6", "STAKES_PASS_P6.json", "Dr Hoax")):
    p = os.path.join(H, fn)
    if not os.path.exists(p): continue
    d = json.load(open(p)); b.append("<h1>%s</h1>" % lvl)
    for k in sorted(d, key=lambda x: int(x[2:])):
        v = d[k]; who = v.get("who", who0)
        b.append("<div class='ep'><h2>%s %s</h2><ul><li><b>The problem (new):</b> %s</li><li class='fail'><b>If the buddies fail:</b> %s</li><li class='back'><b>How it comes back on %s:</b> %s</li>%s</ul></div>" % (lvl.replace("Primary ", "P"), e(v["title"]), e(v["problem"]), e(v["fail"]), e(who), e(v["back"]), ("<li><b>Added to the ending:</b> %s</li>" % e(v["ending_add"])) if v.get("ending_add") else ""))
css = "body{font-family:DejaVu Sans,Arial,sans-serif;font-size:10.5pt;line-height:1.42;color:#111;margin:0}h1{font-size:16pt;margin:14pt 0 6pt;color:#0b3d6b}h2{font-size:12pt;margin:12pt 0 3pt;color:#0b3d6b;border-bottom:1px solid #9bb}.ep{break-inside:avoid}ul{margin:3pt 0 0 0;padding-left:16pt}li{margin:2.5pt 0}li.fail{background:#fdecea;border-left:4px solid #b3261e;padding:3pt 6pt;list-style:none;margin-left:-10pt}li.back{background:#fff4d6;border-left:4px solid #b26a00;padding:3pt 6pt;list-style:none;margin-left:-10pt}p{margin:5pt 0}"
open(out, "w").write("<!doctype html><html><head><meta charset='utf-8'><style>" + css + "</style></head><body>" + "\n".join(b) + "</body></html>"); print("episodes", sum(x.count("class='ep'") for x in b))
