"""ep26/make_upload.py: the captions (ep26.srt, short1.srt, short2.srt) from the timelines, ep26/upload_ep26.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep26_tl.json (the final cut), and ep26/app_moments.json (the videos.js moments).
As ep24/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep26
(the root disk is small). Title, description and sources from ep26/SCRIPT.md sections 3, 5 and 6.
    python3 ep26/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep26"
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
NAMES = [("coldOpen", "A flowerpot plate in an HDB corridor"), ("answer", "Last time's answer: how does a mosquito find you?"),
         ("welcome", "Today"), ("povDive", "Become a mosquito egg"), ("povHatch", "Hatch into a wriggler, then a pupa"),
         ("povEmerge", "Fly out as an adult"), ("povNeed", "The female's hunt: breath, smell and warmth"), ("turn", "Stop the water"),
         ("wipeout", "Singapore's Mozzie Wipeout: B-L-O-C-K"), ("wolbachia", "Project Wolbachia"), ("worldIN", "India"),
         ("worldUS", "The USA: the Florida Keys"), ("recap", "Textbook links: Primary 3 and Primary 6"), ("try", "Try this, and think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "How Does A Mosquito Find You In The Dark?! Be A Mosquito! | TheOneApp, Explored EP26"
desc = ("How does a tiny mosquito find you, even in the dark? Shrink down with Pip, Momo and Basil and BE a mosquito egg, stuck to the wall of "
        "a flowerpot plate. Water covers you, you hatch into a wriggling larva, become a pupa, and fly out as an adult in about a week. Only "
        "the female bites: she needs blood to make her eggs. She finds people by the carbon dioxide we breathe out, then our smell and our "
        "warmth. So how do we stop her? Stop the water! See Singapore's Mozzie Wipeout (B-L-O-C-K) and Project Wolbachia, India's weekly "
        "cooler clean-up, and the Florida Keys' Wolbachia mosquitoes in the USA. Textbook links:\n"
        "- Singapore: Primary 3 (life cycles of animals: egg, larva, pupa, adult), Primary 6 (populations). Primary 5 link: we breathe out "
        "carbon dioxide. Extra idea: Wolbachia stops eggs from being fertilised (NEA).\n"
        "- USA, NGSS: 3-LS1-1, 4-LS1-2.\n"
        "- India, NCERT: Class 5 EVS 'A Treat for Mosquitoes'.\n\n"
        "Try this, with a grown-up: go on a water hunt at home. Tip out water from flowerpot plates, pails and vases, and scrub the sides. "
        "Leave anything up high to grown-ups. Every week!\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- NEA, Prevent Aedes mosquito breeding; Mozzie Wipeout B-L-O-C-K (nea.gov.sg); gov.sg, Stop Dengue Now with B-L-O-C-K\n"
        "- NEA, Project Wolbachia - Singapore: how it works, species targeted, safety; coverage as of Oct 2026; NEJM 2026 result (nea.gov.sg)\n"
        "- NEA, Protect yourself from mosquito bites (nea.gov.sg)\n"
        "- NIH MedlinePlus Magazine, How mosquitoes tell the difference between animal and human hosts, 26 Sep 2022\n"
        "- US CDC, Life Cycle of Aedes Mosquitoes; Mosquito Control at Home; About Dengue (cdc.gov)\n"
        "- India: National Center for Vector Borne Diseases Control (Ministry of Health and Family Welfare), dengue vector control guidelines; "
        "All India Radio, National Dengue Day 2026, 16 May 2026 (newsonair.gov.in)\n"
        "- WHO, Dengue and severe dengue fact sheet (who.int)\n"
        "- Florida Keys Mosquito Control District, Wolbachia Male Mosquito Project, Summer 2025 (keysmosquito.org)\n"
        "- MOE Primary Science syllabus: life cycles (P3), populations (P6); NGSS 3-LS1-1, 4-LS1-2; NCERT Class 5 EVS Ch 8" + FOOT)
TAGS = ["mosquito", "dengue", "aedes", "life cycle", "larva", "pupa", "carbon dioxide", "wolbachia", "stagnant water", "mozzie wipeout",
        "primary 3 science", "primary 6 science", "singapore", "india", "florida keys", "science for kids", "theoneapp explored"]
OK = ("Schedule (brief, as asked): public Sun 20 Dec 2026, 8 am SGT; Shorts 20 Dec, 12 pm and 4 pm SGT. Dates are set by the coordinator "
      "(at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep26", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep26.mp4", "thumb": f"{H}/thumb_ep26.jpg", "captions": f"{H}/ep26.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep26-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "How Does A Mosquito Find You In The Dark?! #Shorts",
      "desc": ("Be the mosquito! You climb out of the water as an adult and fly, and you're a female. Males drink only plant juices, but a "
               "female needs blood to make her eggs. So how does she find people, even in the dark? First the carbon dioxide we breathe "
               "out, which she can sense from more than 9 metres away, then our smell and our warmth. (NIH MedlinePlus Magazine, 2022; "
               "NEA; US CDC)" + WATCH + FOOT),
      "tags": ["mosquito", "carbon dioxide", "dengue", "aedes", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep26-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Singapore Fights Mosquitoes With MORE Mosquitoes?! #Shorts",
      "desc": ("Why does Singapore let out more mosquitoes? Project Wolbachia releases male mosquitoes carrying a natural bacterium called "
               "Wolbachia. Males don't bite, and when they mate with wild females, the eggs don't hatch. In June 2025 the Florida Keys "
               "Mosquito Control District, in the USA, released male Wolbachia mosquitoes too. And every home can help: Aedes mosquitoes "
               "breed in clean, stagnant water, so stop the water every week! (NEA, Project Wolbachia; Florida Keys Mosquito Control "
               "District, 2025; NEA, Prevent Aedes mosquito breeding)" + WATCH + FOOT),
      "tags": ["mosquito", "wolbachia", "dengue", "singapore", "florida keys", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A flowerpot plate in an HDB corridor"), ("answer", "Carbon dioxide, smell and warmth"), ("povDive", "Become a mosquito egg"),
       ("povHatch", "Hatch into a wriggler"), ("povPupa", "A pupa floats near the surface"), ("povEmerge", "Fly out as an adult"),
       ("povNeed", "Males drink plant juices"), ("povHunt", "Follow the carbon dioxide"), ("povClose", "Smell and warmth"),
       ("povPop", "POP! Back to normal size"), ("turn", "Stop the water"), ("wipeout", "The Mozzie Wipeout: B-L-O-C-K"),
       ("wolbachia", "Project Wolbachia"), ("worldIN", "India's weekly cooler clean-up"), ("worldUS", "The Florida Keys, USA"),
       ("recap", "The textbook links"), ("try", "Go on a water hunt")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep26.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
