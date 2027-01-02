"""ep21m/make_upload.py: the captions (ep21m.srt, short1.srt, short2.srt) from the timelines, ep21m/upload_ep21m.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep21m_tl.json (the final cut), and ep21m/app_moments.json (the videos.js moments).
As ep24/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep21m
(the root disk is small). Title, description and sources from ep21m/SCRIPT.md sections 3, 5 and 6.
    python3 ep21m/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep21m"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep21m', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep21m_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "December rain at a void deck"), ("answer", "Last time's answer: Sure-O-Matic"), ("welcome", "Today"),
         ("povDive", "Be one drop of water in the South China Sea"), ("povSurge", "Ride a monsoon surge"), ("povRise", "Rise, lose heat, condense into a cloud"),
         ("povFall", "Fall as rain in Bidadari"), ("povDrain", "Drain, Pelton Canal, Kallang River, Marina Reservoir"), ("povBarrage", "Marina Barrage"),
         ("voidDeck", "Why from the northeast?"), ("monsoonMap", "What a monsoon is"), ("flood", "Why flash floods happen"),
         ("record", "The record day: 24 cm of rain"), ("_safe", "Stay safe in heavy rain"), ("reservoir", "The twist, and India's monsoon"),
         ("worldUS", "The USA: atmospheric rivers and Arizona's monsoon"), ("recap", "The textbook link: Primary 5 water cycle"),
         ("try", "Try this: make a rain gauge"), ("think", "Think about it")]
T0["_safe"] = next(x["t0"] for x in tl["segs"] if x["id"] == "basil2")
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Monsoon Surge! Why So Much Rain (And Floods) In December? | TheOneApp, Explored EP21"
desc = ("Why does Singapore get so much rain, and sometimes flash floods, in December? Shrink down with Pip, Momo and Basil and BE one drop of "
        "water in the South China Sea! A monsoon surge, extra-strong winds from the northeast, helps you evaporate and pushes you all the way to "
        "Singapore. You rise, lose heat and condense into a cloud, fall as rain in Bidadari, and race through a drain, Pelton Canal and the "
        "Kallang River to Marina Reservoir, where Marina Barrage lets extra water out to sea. Then find out what a monsoon really is (a wind that "
        "changes direction with the seasons!), why flash floods happen, how to stay safe, and how the monsoon rains work in Tamil Nadu, India, "
        "and California and Arizona, USA. Textbook links:\n"
        "- Singapore: Primary 5 (the water cycle: evaporation and condensation; wind makes water evaporate faster). Monsoons and atmospheric "
        "rivers are extra ideas.\n"
        "- USA, NGSS: 3-ESS2-1, 3-ESS2-2, 3-ESS3-1, 5-ESS2-1.\n"
        "- India, NCERT Curiosity: Class 7 'Heat Transfer in Nature' (land and sea breezes; the water cycle); Class 6 'A Journey through States "
        "of Water'.\n\n"
        "Try this with a grown-up: make a rain gauge from a straight-sided plastic cup and a ruler, put it on open ground away from drains and "
        "ledges, and read it after the rain stops.\n"
        "Stay safe in heavy rain: stay away from drains, canals and flooded roads, never walk through flood water, and ask a grown-up to check "
        "PUB's flood alerts (myENV app, PUB Flood Alerts on Telegram).\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- Meteorological Service Singapore (MSS): Climate of Singapore; Monsoon update, 2 Dec 2026; Fortnightly outlook, 16 Jan 2025; "
        "Singapore Climate 2025: The Year in Numbers (weather.gov.sg)\n"
        "- PUB: Marina Barrage; Media Factsheet on Alkaff Lake, 3 Sep 2024; Get flood-ready (Flood Safety Tips), 2024; Building Singapore Flood "
        "Resilience in a Changing Climate, 30 Dec 2022 (pub.gov.sg)\n"
        "- National Climate Change Secretariat, Drainage and flood prevention (nccs.gov.sg)\n"
        "- UK Met Office, What are monsoons?, 27 May 2025; Penn State METEO 3, Monsoons: Giant Sea / Land Breezes\n"
        "- India Meteorological Department, RMC Chennai: Report on Northeast Monsoon 2024 (Mar 2025); press release, 15 Oct 2026\n"
        "- NOAA: What are atmospheric rivers? (2025); PSL AR Portal, About ARs; Climate.gov, The drought-busting benefits of atmospheric rivers\n"
        "- US National Weather Service, Flagstaff: Monsoon info (weather.gov/fgz)\n"
        "- MOE Primary Science syllabus: the water cycle (P5); NGSS 3-ESS2-1, 3-ESS2-2, 3-ESS3-1, 5-ESS2-1; NCERT Curiosity, Class 7 Ch 7 and "
        "Class 6 Ch 8\n"
        "- Map data: Natural Earth; Singapore outline from URA Master Plan data (via github.com/yinshanyang/singapore)" + FOOT)
TAGS = ["monsoon", "monsoon surge", "northeast monsoon", "singapore rain", "flash flood", "water cycle", "evaporation", "condensation",
        "marina barrage", "rain gauge", "atmospheric river", "primary 5 science", "singapore", "india", "science for kids", "theoneapp explored"]
OK = ("Teacher chose this topic and its date (Tue 15 Dec 2026; episode 8 am SGT, Shorts 12 pm and 4 pm): build-ready, no review round. Dates "
      "are set by the coordinator (at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep21m", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep21m.mp4", "thumb": f"{H}/thumb_ep21m.jpg", "captions": f"{H}/ep21m.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep21m-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "How Does Sea Water Become Singapore's Rain? Ride A Monsoon Surge! #Shorts",
      "desc": ("Be one drop of water in the South China Sea! Wind makes water evaporate faster, a monsoon surge's strong northeast winds push "
               "the water vapour all the way to Singapore, and there it rises, loses heat and condenses into a rain cloud. (Meteorological "
               "Service Singapore, Monsoon update, 2 Dec 2026; MOE Primary 5 science: the water cycle)" + WATCH + FOOT),
      "tags": ["monsoon surge", "water cycle", "evaporation", "condensation", "singapore", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep21m-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "24 cm Of Rain In ONE Day?! Why Flash Floods Happen #Shorts",
      "desc": ("On 10 January 2025, a monsoon surge dropped 241.8 mm of rain on Pulau Tekong in one day: Singapore's wettest January day on "
               "record. When rain falls faster than drains and canals can carry it, water spills over: a flash flood. Most go down within an "
               "hour. Stay away from drains, canals and flooded roads, and ask a grown-up to check PUB's flood alerts. (Meteorological Service "
               "Singapore, 16 Jan 2025; PUB, Get flood-ready and 30 Dec 2022)" + WATCH + FOOT),
      "tags": ["flash flood", "monsoon surge", "rain gauge", "singapore", "safety", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "December rain at a void deck"), ("povDive", "Be one drop of water"), ("povSea", "Wind helps water evaporate"),
       ("povSurge", "Ride a monsoon surge"), ("povRise", "Condense into a cloud"), ("povFall", "Rain on Bidadari"),
       ("povDrain", "Drain, canal, river, reservoir"), ("povBarrage", "Marina Barrage"), ("monsoonMap", "A monsoon is a wind"),
       ("flood", "Why flash floods happen"), ("record", "24 cm of rain in one day"), ("reservoir", "Rain fills our reservoirs"),
       ("worldIN", "Tamil Nadu's monsoon"), ("worldUS", "Atmospheric rivers"), ("recap", "The textbook link"), ("try", "Make a rain gauge")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep21m.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
