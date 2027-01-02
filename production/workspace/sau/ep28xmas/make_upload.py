"""ep28xmas/make_upload.py: EP25, the Christmas episode (the folder, files and upload ids stay ep28x*). Writes the captions (ep28x.srt,
short1.srt, short2.srt) from the timelines, ep28xmas/upload_ep28x.json (sau_upload.py's VIDEOS format) with chapters timed from
ep28x_tl.json (the final cut), and ep28xmas/app_moments.json (the videos.js moments). NOTHING is uploaded here: the coordinator uploads.
Every entry is "hold": true (uploaded only when named). The episode goes public Tue 22 Dec 2026 00:00 UTC, the Shorts 04:00 and 08:00 UTC
that day. Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the
loudness-matched renders in /home/user/render_store/ep28xmas_fix (render25.sh). Words and sources from ep28xmas/SCRIPT_v2_socratic.md.
    python3 ep28xmas/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/home/user/render_store/ep28xmas_fix"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep28x', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep28x_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "Three Christmases: snow, the beach, the lights"), ("answer", "Last time's question: two ideas to test"),
         ("mxDive", "Be a beam of sunlight: leave the Sun"), ("mxSG", "Singapore: straight down, a small bright spot"),
         ("mxNY", "New York: a low slant, spread out"), ("mxTilt", "Why the slant? The tilted Earth"),
         ("mxOrbit", "Around the Sun: the seasons swap"), ("mxEq", "Near the equator: warm all year"),
         ("mxPop", "Singapore: Orchard Road's lights"), ("circuit", "How the lights work: a closed circuit"),
         ("india", "India: Kerala's stars and a mango tree"), ("newYork", "New York: the fir keeps its needles"),
         ("reindeer", "The reindeer's hooves and hair"), ("feast", "Christmas food around the world"),
         ("spin", "The spinning Earth: who is first?"), ("kiribati", "Kiritimati: Christmas Day first"),
         ("turn", "Who was right? The tilt and the spin"), ("recap", "The textbook links"), ("try", "Try this"), ("think", "Think about it: the atoms inside the Sun")]
ch = []   # FIX 17 Dec (round 2): the Orchard Road chapter starts at mxPop, as the street appears
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Why Is Christmas Hot In Singapore But Cold In New York? | TheOneApp, Explored EP25"
THINK = ("A nuclear power station splits atoms. The Sun gets energy from atoms in a different way. "
         "What happens to the atoms inside the Sun? Answer next time!")
desc = ("Christmas Day is the same date everywhere. So why is it winter in New York, summer in Sydney, and warm all year in Singapore? "
        "And who gets Christmas Day first? Last time we asked: Christmas in Singapore is hot, but in New York it snows. Why? Basil thinks "
        "New York is further from the Sun; Momo thinks the sunlight lands differently. So Pip, Momo and Basil test both ideas: shrink down "
        "and BE a beam of sunlight! Leave the Sun, cross about 150 million km of space, and land on Singapore and then New York. The buddies "
        "work out for themselves why the same sunlight warms one place and hardly warms the other, what makes the slant (the tilted Earth), "
        "why the seasons swap as the Earth travels around the Sun, and why Singapore, near the equator, stays warm all year.\n\n"
        "Then a Christmas tour: Orchard Road's lights and the closed circuit that makes them glow; Kerala's Christmas stars and a decorated "
        "mango tree in India; why New York's fir trees keep their needles all winter; the reindeer's hollow hairs and wide hooves; real "
        "Christmas food from Singapore, India, the USA and Australia; and the spinning Earth that brings Christmas Day to Kiritimati first.\n\n"
        "Textbook links:\n"
        "- Singapore: Primary 3 (day and night: the Earth rotates once every 24 hours), Primary 5 (a closed circuit lets the current flow), "
        "Primary 6 (structural adaptations).\n"
        "- USA, NGSS: 5-ESS1-2, 4-PS3-2, 3-LS4-3.\n\n"
        "Christmas is a Christian festival that celebrates the birth of Jesus. In Singapore, people of every race and religion enjoy the lights.\n\n"
        "Try this with a grown-up: in a dark room, shine a torch straight down at some paper, then at a slant. Trace both spots. Which one is "
        "bigger, and dimmer?\n\n"
        "Think about it: " + THINK + "\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- NASA Space Place, What causes the seasons? (spaceplace.nasa.gov); NOAA SciJinks, What causes the seasons?; US Naval Observatory\n"
        "- NASA, Earth fact sheet (closest to the Sun in early January, farthest in early July)\n"
        "- Meteorological Service Singapore, Climate of Singapore (weather.gov.sg); National Weather Service New York; Northeast Regional "
        "Climate Center (Cornell, with NOAA), white Christmas odds in New York\n"
        "- Ministry of Manpower, Public holidays for 2026 (mom.gov.sg); Government of India, List of holidays 2026\n"
        "- Kerala Tourism, Celebrating a green Christmas (keralatourism.org); Outlook Traveller, Christmas celebrations in India\n"
        "- Michigan Technological University, Winter trees; Society for the Protection of New Hampshire Forests\n"
        "- US Fish and Wildlife Service, Caribou keep it cool in the cold; University of Alaska Fairbanks\n"
        "- Christmas food: NPR and SBS (Australia); Kerala Tourism and Outlook Traveller (Kerala); Time Out Singapore and the MICHELIN Guide "
        "Singapore (Singapore); WTOP and Time Out (USA)\n"
        "- timeanddate.com, time zones (Kiritimati UTC+14, Singapore UTC+8, New York UTC-5); Britannica, Kiritimati\n"
        "- MOE Primary Science syllabus 2023: Cycles (P3), Electrical Systems (P5), Adaptations (P6); NGSS 5-ESS1-2, 4-PS3-2, 3-LS4-3" + FOOT)
TAGS = ["christmas", "christmas around the world", "seasons", "earth tilt", "why is it hot in singapore", "white christmas", "orchard road",
        "christmas in india", "kerala", "closed circuit", "adaptations", "fir tree", "reindeer", "christmas food", "kiritimati",
        "day and night", "primary science", "singapore", "theoneapp explored"]
OK = ("Teacher (17 Dec 2026, relayed by the coordinator): rewritten as a Socratic v2 (SCRIPT_v2_socratic.md) and renumbered EP25; it answers "
      "EP24's Think-about-it and asks a new one (the atoms inside the Sun). Replaces the earlier private uploads of these ids "
      "(sau_uploaded.json). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
AT = {"sau-ep28x": "2026-12-22T10:00:00Z", "sau-ep28x-s1": "2026-12-22T12:00:00Z", "sau-ep28x-s2": "2026-12-22T14:00:00Z"}   # 6 pm SGT, Shorts 8 and 10 pm (the release times now set)
V = [{"id": "sau-ep28x", "hold": True, "made_for_kids": True, "at": AT["sau-ep28x"], "file": f"{OUT}/ep28x.mp4", "thumb": f"{H}/thumb_ep28x.jpg", "captions": f"{H}/ep28x.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep28x-s1", "hold": True, "made_for_kids": True, "at": AT["sau-ep28x-s1"], "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Is Christmas HOT In Singapore But COLD In New York? #Shorts",
      "desc": ("Be a beam of sunlight on Christmas Day! In Singapore you come down almost straight: a small, bright, warm spot. In New York "
               "you come in at a low slant, so the same light spreads over about twice the ground: weaker, so colder. And why the slant? "
               "The Earth is tilted, and in December the northern half leans away from the Sun. (NASA Space Place; NOAA; Meteorological "
               "Service Singapore)" + WATCH + FOOT),
      "tags": ["christmas", "seasons", "earth tilt", "singapore", "new york", "sunlight", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep28x-s2", "hold": True, "made_for_kids": True, "at": AT["sau-ep28x-s2"], "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Which Place Gets Christmas Day FIRST? #Shorts",
      "desc": ("Is it Christmas Day everywhere at the same time? Watch midnight sweep around the spinning Earth! One whole spin takes 24 hours, "
               "which gives us day and night. Kiritimati, an island in Kiribati whose name means Christmas, reaches 25 December first. "
               "Singapore gets there 6 hours later, and New York 19 hours later. (timeanddate.com; Britannica; MOE Primary 3 Science: "
               "day and night)" + WATCH + FOOT),
      "tags": ["christmas", "time zones", "kiritimati", "kiribati", "earth rotation", "day and night", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "Three Christmases"), ("answer", "Last time's question: two ideas"), ("mxDive", "Be a beam of sunlight"),
       ("mxSG", "Straight down on Singapore"), ("mxNY", "A low slant over New York"), ("mxTilt", "The tilted Earth"),
       ("mxOrbit", "Around the Sun: the seasons swap"), ("mxEq", "Warm all year near the equator"), ("mxPop", "Orchard Road's lights"),
       ("circuit", "A closed circuit lights the string"), ("india", "Christmas in India"), ("fir", "The fir keeps its needles"),
       ("reindeer", "The reindeer's adaptations"), ("feast", "Christmas food around the world"), ("spin", "The spinning Earth"),
       ("kiribati", "Kiritimati comes first"), ("recap", "The textbook links"), ("try", "Try this"), ("think", "Think about it")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
    assert v['hold'] is True and re.fullmatch(r"2026-12-22T1[024]:00:00Z", v['at']) and v['made_for_kids'], v['id']
    assert v['playlist'] == ("TheOneApp, Explored" if v['id'] == 'sau-ep28x' else "TheOneApp Shorts"), v['id']
    assert 'EP28' not in json.dumps(v), v['id']
json.dump(V, open(f'{H}/upload_ep28x.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
