"""ep26/make_upload.py: the captions (ep26.srt, short1.srt, short2.srt) from the timelines, ep26/upload_ep26.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep26_tl.json (the final cut), and ep26/app_moments.json (the videos.js moments).
As ep24/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true; v2 (18 Dec 2026, EP27 "Dengue", the Socratic rebuild):
the "at" times are the brief's (episode 2026-12-24T10:00:00Z, Shorts 12:00:00Z and 14:00:00Z). Made for Kids. The episode goes in
"TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /home/user/render_store/ep26_fix (render26.sh).
Title, description and sources from ep26/SCRIPT_v2_socratic.md (and SCRIPT.md section 3). 22 Dec 2026 (the checker's fix list): Wolbachia's
eggs "don't hatch" (NEA's words), "Heart only asks, points and names", the USA chapter without the CDC backyard (cut), and a chapter
shorter than 10 s joins the one before it.
    python3 ep26/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/home/user/render_store/ep26_fix"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep26', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep26_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "Only at night? A flowerpot plate in an HDB corridor"), ("lastQ", "Last time's question: how does a mosquito find you?"),
         ("welcome", "Today: shrink as small as a mosquito egg"), ("povDive", "Become a mosquito egg"), ("povSplash", "Water covers the eggs: hatch!"),
         ("povPupa", "From larva to pupa"), ("povEmerge", "Fly out as an adult"), ("povNeed", "Only the female bites"),
         ("povHunt", "Follow the carbon dioxide: Momo's idea"), ("povClose", "Then smell and warmth"), ("corridor", "Stop the water"),
         ("wipeout", "Singapore's Mozzie Wipeout: B-L-O-C-K"), ("wolbachia", "Project Wolbachia: why let out MORE mosquitoes?"),
         ("worldIN", "India: coolers and tanks"), ("worldUS", "The USA: the Florida Keys"), ("recap", "Textbook links: Primary 3 and Primary 6"),
         ("try", "Try this: a water hunt at home"), ("think", "Think about it: the ERP gantry"), ("close", "So how does a mosquito find you?")]
JOIN = {"worldUS": "India and the USA: coolers, tanks and the Florida Keys"}   # a chapter under 10 s joins the one before, under this name
rows = []
for i, (sc, name) in enumerate(NAMES):
    t = 0 if i == 0 else max(0, int(T0[sc] - .4)); nxt = int(T0[NAMES[i + 1][0]] - .4) if i + 1 < len(NAMES) else int(tl['END'])
    if rows and nxt - t < 10 and sc in JOIN: rows[-1][1] = JOIN[sc]; continue
    rows.append([t, name])
ch = [f"{t // 60}:{t % 60:02d} {name}" for t, name in rows]
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "How Does A Mosquito Find You? Be A Mosquito! | TheOneApp, Explored EP27"
desc = ("Basil thinks mosquitoes only come out at night. But the clock says half past three in the afternoon, a mosquito flies past his "
        "nose, and Pip reads the poster: the Aedes mosquito, which can spread dengue, bites mostly in the daytime (NEA). So how does it find "
        "you? Momo has an idea: maybe it follows our breath. Shrink down with Pip, Momo and Basil and BE a mosquito egg, stuck to the wall "
        "of a flowerpot plate, and work it out together. Water covers the eggs and they hatch into wrigglers that breathe through a tube on "
        "the tail; about four days later each one becomes a pupa that doesn't eat; two days after that it flies out as an adult. Only the "
        "female bites: she needs blood to make her eggs. She follows the carbon dioxide we breathe out (Momo was right!), then our smell, "
        "then our warmth. So how do we stop her? Stop the water! See Singapore's Mozzie Wipeout (B-L-O-C-K) and Project Wolbachia, India's "
        "weekly cooler clean-up, and the Florida Keys' Wolbachia mosquitoes in the USA. Heart only asks, points and names: the buddies work "
        "out every idea themselves. Textbook links:\n"
        "- Singapore: Primary 3 (life cycles of animals: egg, larva, pupa, adult), Primary 6 (populations). Primary 5 link: we breathe out "
        "carbon dioxide. Extra idea: when Wolbachia males mate with wild females, the eggs don't hatch (NEA).\n"
        "- USA, NGSS: 3-LS1-1, 4-LS1-2.\n"
        "- India, NCERT: Class 5 EVS 'A Treat for Mosquitoes'.\n\n"
        "Try this, with a grown-up: go on a water hunt at home. Tip out water from flowerpot plates, pails and vases, and scrub the sides, "
        "where eggs stick. Leave anything up high to grown-ups. Every week!\n\n"
        "Think about it: a car drives under an ERP gantry without stopping. How does the gantry know the car has paid? Answer next time!\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- NEA, Prevent Aedes mosquito breeding; Mozzie Wipeout B-L-O-C-K (nea.gov.sg); gov.sg, Stop Dengue Now with B-L-O-C-K\n"
        "- NEA, Project Wolbachia - Singapore: how it works, species targeted, safety; coverage as of Oct 2026; NEJM 2026 result (nea.gov.sg)\n"
        "- NEA, Protect yourself from mosquito bites (nea.gov.sg)\n"
        "- NIH MedlinePlus Magazine, How mosquitoes tell the difference between animal and human hosts, 26 Sep 2022\n"
        "- US CDC, Life Cycle of Aedes Mosquitoes; Mosquito Control at Home; About Dengue (cdc.gov); CDC Public Health Image Library, ID 30234 "
        "(larvae breathe through a siphon tube)\n"
        "- India: National Center for Vector Borne Diseases Control (Ministry of Health and Family Welfare), dengue vector control guidelines; "
        "All India Radio, National Dengue Day 2026, 16 May 2026 (newsonair.gov.in)\n"
        "- WHO, Dengue and severe dengue fact sheet (who.int)\n"
        "- Florida Keys Mosquito Control District, Wolbachia Male Mosquito Project, Summer 2025 (keysmosquito.org)\n"
        "- MOE Primary Science syllabus: life cycles (P3), populations (P6); NGSS 3-LS1-1, 4-LS1-2; NCERT Class 5 EVS Ch 8\n"
        "- The ERP question: LTA OneMotoring, Electronic Road Pricing (onemotoring.lta.gov.sg)" + FOOT)
TAGS = ["mosquito", "dengue", "aedes", "life cycle", "larva", "pupa", "carbon dioxide", "wolbachia", "stagnant water", "mozzie wipeout",
        "primary 3 science", "primary 6 science", "singapore", "india", "florida keys", "science for kids", "theoneapp explored"]
OK = ("v2, 18 Dec 2026, fixed 22 Dec 2026 (the checker's NOT READY list): the Socratic rework for the teacher's rule of 17 Dec 2026 (ep26/SCRIPT_v2_socratic.md); renders checked with "
      "ep26/check.sh (full decode, frames, 60 fps, loudness). Schedule as briefed: the episode public Thu 24 Dec 2026 10:00Z (6 pm SGT), the "
      "Shorts 12:00Z and 14:00Z (8 pm and 10 pm SGT). Every entry is held. Not uploaded here: the coordinator uploads.")
AT = {"ep": "2026-12-24T10:00:00Z", "s1": "2026-12-24T12:00:00Z", "s2": "2026-12-24T14:00:00Z"}
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep26", "hold": True, "made_for_kids": True, "at": AT["ep"], "file": f"{OUT}/ep26.mp4", "thumb": f"{H}/thumb_ep26.jpg", "captions": f"{H}/ep26.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep26-s1", "hold": True, "made_for_kids": True, "at": AT["s1"], "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "How Does A Mosquito Find You? Follow One! | Explored EP27 #Shorts",
      "desc": ("How does a mosquito find you? Follow one with Pip, Momo and Basil! Pip reads the card: males drink only plant juices, but a "
               "female needs blood to make her eggs. Momo spots the blue curls: carbon dioxide, breathed out by someone nearby, which a "
               "mosquito can sense from more than 9 metres away. Closer up, Basil works out the rest: she smells our skin and feels our "
               "warmth. First our breath, then our smell, then our warmth! (NIH MedlinePlus Magazine, 2022; NEA; US CDC)" + WATCH + FOOT),
      "tags": ["mosquito", "carbon dioxide", "dengue", "aedes", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep26-s2", "hold": True, "made_for_kids": True, "at": AT["s2"], "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Would Singapore Let Out MORE Mosquitoes? | Explored EP27 #Shorts",
      "desc": ("Why would Singapore let out more mosquitoes? Basil thinks they'll bite everyone, but Pip reads the box: they are males "
               "carrying a natural bacterium called Wolbachia, and males don't bite. Momo watches what happens when they meet wild females: "
               "the eggs don't hatch, so fewer and fewer mosquitoes grow up. Basil reads the results: by October 2026 Project Wolbachia "
               "covered more than half of Singapore's homes, and in release areas the risk of dengue fell by more than 70 per cent. "
               "(NEA, Project Wolbachia - Singapore)" + WATCH + FOOT),
      "tags": ["mosquito", "wolbachia", "dengue", "singapore", "florida keys", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A flowerpot plate in an HDB corridor"), ("lastQ", "Momo's idea: follow our breath?"), ("povDive", "Become a mosquito egg"),
       ("povSplash", "Water covers the eggs"), ("povHatch", "Hatch into a wriggler"), ("povPupa", "A pupa floats near the surface"), ("povEmerge", "Fly out as an adult"),
       ("povNeed", "Males drink plant juices"), ("povHunt", "Follow the carbon dioxide"), ("povClose", "Smell and warmth"),
       ("povPop", "POP! Back to normal size"), ("turn", "Stop the water"), ("wipeout", "The Mozzie Wipeout: B-L-O-C-K"),
       ("wolbachia", "Project Wolbachia"), ("worldIN", "India's weekly cooler clean-up"), ("worldUS", "The Florida Keys, USA"),
       ("recap", "The textbook links"), ("try", "Go on a water hunt"),
       ("think", "Think about it: the ERP gantry")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
    assert v['hold'] is True and v['made_for_kids'] is True and re.fullmatch(r"2026-12-24T1[024]:00:00Z", v['at']), v['id']
assert ch[0].startswith("0:00 "), ch[0]
json.dump(V, open(f'{H}/upload_ep26.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
