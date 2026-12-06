import re,html,sys,json
def parse(fn,level):
    eps=[];cur=None
    for line in open(fn).read().split('\n'):
        m=re.match(r'^## EP(\d+) · (.+?) · (.+)$',line)
        if m: cur={'level':level,'ep':m.group(1),'name':m.group(2),'title':m.group(3)}; eps.append(cur); continue
        m=re.match(r'^- \*\*(.+?):\*\* (.*)$',line)
        if m and cur is not None: cur[m.group(1)]=m.group(2)
        if line.startswith('## Notes'): cur=None
    return eps
B='/home/user/Date-ShirtpapaSG-Genie/production/workspace/3d/buddies/'
p5=parse(B+'EPISODES_P5_MONSTERS.md','P5'); p6=parse(B+'EPISODES_P6_MONSTERS.md','P6')
def g(e,*ks):
    for k in ks:
        if k in e: return e[k]
    return ''
def rows(eps):
    o=[]
    for e in eps:
        c=[e['ep'],f"<b>{html.escape(e['name'])}</b><br>{html.escape(e['title'])}",g(e,'Science concept'),g(e,'Monster'),g(e,'How Dr Shortcut causes it','How Dr Hoax causes it'),g(e,'The problem'),g(e,'First try fails'),g(e,'The solution'),g(e,'How the buddies defeat Dr Shortcut','How the buddies defeat Dr Hoax')]
        o.append('<tr>'+''.join(f'<td>{x if i==1 else html.escape(x)}</td>' for i,x in enumerate(c))+'</tr>')
    return '\n'.join(o)
head='<tr>'+''.join(f'<th>{h}</th>' for h in ['EP','Villain and title','Science concept (Explained wording)','Monster','How the mastermind causes it','Crisis and deadline','Misconception (first try fails)','How the buddies solve it','How the buddies defeat him'])+'</tr>'
doc=f'''<!doctype html><html><head><meta charset="utf-8"><title>Crisis Map v2</title><style>
@page{{size:A3 landscape;margin:10mm}} body{{font-family:Arial,Helvetica,sans-serif;font-size:8.6pt;color:#111}}
h1{{font-size:18pt;margin:0 0 4px}} h2{{font-size:13pt;margin:14px 0 6px;page-break-before:always}} h2.first{{page-break-before:auto}}
p{{margin:3px 0}} table{{border-collapse:collapse;width:100%}} th{{background:#17324d;color:#fff;text-align:left;padding:4px;font-size:8.6pt}}
td{{border:1px solid #9aa;padding:4px;vertical-align:top}} tr{{page-break-inside:avoid}} tr:nth-child(even) td{{background:#f3f6f9}}
td:nth-child(1){{width:2%}} td:nth-child(2){{width:8%}} td:nth-child(3){{width:13%}} td:nth-child(4){{width:9%}}
</style></head><body>
<h1>TheOneApp P5 and P6 Crisis Map, version 2: the monster map</h1>
<p><b>APPROVED by the teacher on 6 Dec 2026.</b> This is the current Crisis Map. It replaces the Crisis Map of 28 Nov 2026. Built from the accepted episode breakdowns (EPISODES_P5_MONSTERS.md and EPISODES_P6_MONSTERS.md).</p>
<p><b>Rules:</b> every villain is a monster-type creature in a natural setting · Dr Shortcut (P5) or Dr Hoax (P6) causes the trouble · the monster is helped, never beaten · Pip, Momo and Basil solve it with the science taught in TheOneApp Explained · the buddies win clearly and defeat the mastermind directly, in public, without injury · he blames the buddies and does not reflect.</p>
<p><b>Still to be written:</b> P5 EP27 and EP28 (season finale), P6 EP21, and P6 EP25 to EP30 (finale with Dr Hoax, Dr Shortcut, MIRROR and Heart).</p>
<h2 class="first">Primary 5: Dr Shortcut ({len(p5)} episodes)</h2><table>{head}{rows(p5)}</table>
<h2>Primary 6: Dr Hoax ({len(p6)} episodes)</h2><table>{head}{rows(p6)}</table>
</body></html>'''
open(sys.argv[1],'w').write(doc); print(len(p5),len(p6),[k for k in p5[0]])
