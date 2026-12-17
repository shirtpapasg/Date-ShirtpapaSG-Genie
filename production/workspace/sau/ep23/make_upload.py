"""ep23/make_upload.py: the captions (ep23.srt, short1.srt, short2.srt) from the timelines, ep23/upload_ep23.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep23_tl.json (the final cut), and ep23/app_moments.json (the videos.js moments).
As ep20/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the final renders in
/home/user/render_store/ep23_fix (/dev/shm/ep23_fix links there). v2 (17 Dec 2026): the Socratic rewrite (SCRIPT_v2_socratic.md), new chapters. Title, description and sources from ep23/SCRIPT.md sections 3, 5 and 6.
    python3 ep23/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/home/user/render_store/ep23_fix"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep23', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep23_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "Ice floats in your drink, and on frozen lakes"), ("lastQ", "Last time's question: why does ice float?"),
         ("povDive", "Be a tiny bit of lake water in winter"), ("mwSink", "Colder water sinks, warmer water rises"),
         ("mwTurn", "The lake turns over: 4 °C from top to bottom"), ("mwCold", "Colder than 4 °C: spreading out on top"),
         ("mwFreeze", "Freezing at 0 °C: rings with gaps, so ice expands"), ("mwLid", "Ice floats: a lid like a blanket"),
         ("mwUnder", "How fish survive under the ice"), ("fair", "A fair test: same size, different mass"), ("whatIf", "What if ice was denser than water?"),
         ("worldIN", "Kashmir, India: Chillai Kalan"), ("worldUS", "Minnesota, USA: frozen lakes and ice safety"),
         ("worldSG", "Singapore: never frozen"), ("recap", "Textbook links"), ("try", "Try this: freeze water in a plastic cup"),
         ("think", "Think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Why Does Ice Float? Density, And How Fish Survive A Frozen Lake | TheOneApp, Explored EP23"
SAFE = "Ice safety: never go on ice without a grown-up who has checked it. The Minnesota DNR says there is no such thing as 100 percent safe ice."
desc = ("Ice floats in your drink, and in winter it floats on lakes, from Dal Lake in Kashmir, India, to the frozen lakes of Minnesota, USA. "
        "But under the ice, fish are still alive! Shrink down with Pip, Momo and Basil and BE a tiny bit of lake water as winter comes: lose heat, "
        "squeeze closer and sink, then spread out, freeze into rings with gaps, and float as a lid of ice. Meet the carp resting in the liquid water "
        "below. Then a fair test with blocks of the same size gives us a bonus science word, DENSITY: why ice is less dense than water, and why "
        "4 °C water sinks to the bottom of a lake. Then visit Kashmir's Chillai Kalan, Minnesota's ice-fishing lakes "
        "and Singapore's iced Milo. Try this: freeze water in a plastic cup and see it rise above the line, with the same mass!\n\n" + SAFE +
        "\n\nTextbook links:\n"
        "- Singapore: Primary 3 (materials: float or sink), Primary 4 (matter: mass, occupies space, solid / liquid / gas; heat: losing heat, "
        "contraction, change of state), Primary 5 (water freezes at 0 °C). Density is a bonus word, beyond the primary syllabus.\n"
        "- USA, NGSS: 5-PS1-1, 5-PS1-2, 2-PS1-4 (density itself is beyond Grade 5).\n"
        "- India, NCERT Curiosity: Class 6 'A Journey through States of Water'; Class 8 'The Amazing World of Solutes, Solvents, and Solutions' "
        "(density, floating and sinking).\n\n"
        "Try this with a grown-up: plastic cups only, never glass.\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- USGS Water Science School, Water Density (usgs.gov)\n"
        "- Maine Department of Environmental Protection, Seasonal Magic: How Ice Out in Lakes and Ponds Helps Nourish Life (maine.gov)\n"
        "- NASA Earthdata, Lake Ice (earthdata.nasa.gov)\n"
        "- Iowa DNR, Why Don't Fish Freeze in the Winter?, 5 Dec 2014 (iowadnr.gov)\n"
        "- Minnesota DNR MinnAqua, Fish in Winter; Ice safety; Ice thickness guidelines; Lakes, rivers and wetlands facts; ice-in and ice-out records (dnr.state.mn.us)\n"
        "- Minnesota Legislature, State symbols (leg.mn.gov)\n"
        "- Fisheries and Oceans Canada, Canadian Hydrographic Service, Water circulation in the Great Lakes (tides.gc.ca)\n"
        "- PTI via Telangana Today, Parts of Dal Lake freezes as Kashmir reels under severe cold, 14 Jan 2026; IANS via Sambad English, 10 Jan 2026\n"
        "- The Tribune, Waterbodies across Kashmir valley freeze, temperature plummets below zero, Jan 2024 (tribuneindia.com)\n"
        "- ICAR journals: the fish of Dal Lake, common carp (epubs.icar.org.in, krishi.icar.gov.in)\n"
        "- Meteorological Service Singapore, Historical extremes (temperature) (weather.gov.sg)\n"
        "- NOAA Office of Response and Restoration: why oil floats (response.restoration.noaa.gov)\n"
        "- MOE Primary Science syllabus (P3 to P5); NGSS 5-PS1-1, 5-PS1-2, 5-PS1-3, 2-PS1-4; NCERT Curiosity, Class 6 and Class 8" + FOOT)
TAGS = ["density", "why does ice float", "ice", "water", "freezing", "frozen lake", "fish in winter", "states of matter", "float or sink",
        "dal lake", "kashmir", "minnesota", "ice safety", "primary 3 science", "primary 4 science", "primary 5 science", "singapore", "theoneapp explored"]
OK = ("Teacher 11 Dec 2026 (relayed by the coordinator): 'go' for EP23. Dates are set by the coordinator "
      "(at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep23", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep23.mp4", "thumb": f"{H}/thumb_ep23.jpg", "captions": f"{H}/ep23.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep23-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Don't Fish Freeze Under A Frozen Lake? #Shorts",
      "desc": ("Ice floats, so it makes a lid on the lake, like a blanket. Below it, the water stays liquid, and many fish rest near the bottom. "
               "Fish are cold-blooded: in cold water they slow down, move less and need less food. Resting, but awake! "
               "(USGS Water Science School; Iowa DNR; Minnesota DNR MinnAqua, Fish in Winter)" + WATCH + FOOT),
      "tags": ["fish in winter", "frozen lake", "why does ice float", "ice", "cold-blooded", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep23-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Ice Is A Solid... So Why Does It Float?! #Shorts",
      "desc": ("For most things, the solid is denser than the liquid. But ice is LESS dense than water, so it floats, even in your iced Milo! "
               "Density is how much mass is packed into a space: a block of water has more mass than the same-size block of ice. Water is densest at "
               "about 4 °C. (USGS Water Science School, Water Density; Maine DEP)" + WATCH + FOOT),
      "tags": ["density", "why does ice float", "ice", "float or sink", "iced milo", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "Ice floats in your drink"), ("povDive", "Be a tiny bit of lake water"), ("mwSink", "Colder water sinks"),
       ("mwFreeze", "Freezing into ice at 0 °C"), ("mwLid", "The ice lid floats"), ("mwUnder", "Fish resting under the ice"),
       ("blocks", "Bonus word: density"), ("whatIf", "What if ice was denser?"), ("worldIN", "Dal Lake in Kashmir, India"),
       ("worldUS", "Frozen lakes in Minnesota, USA"), ("worldSG", "Singapore's coldest day"), ("recap", "Textbook links"), ("try", "Try this with plastic cups")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep23.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
