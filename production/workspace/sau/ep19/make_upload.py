"""ep19/make_upload.py: the captions (ep19.srt, short1.srt, short2.srt) from the timelines, ep19/upload_ep19.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep19_tl.json (the final cut), and ep19/app_moments.json (the videos.js moments).
As ep17/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep19
(the root disk is small). Title, description and sources from ep19/SCRIPT.md sections 3 and 5 (DRAFT 2; the "to confirm" items as written).
    python3 ep19/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep19"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep19', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny: cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep19_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "A waterspout off Singapore"), ("answer", "Last time's answer: water bears"), ("povSea", "Be a tiny bit of water: warm air rises"),
         ("povCondense", "Condensing into a cloud"), ("povTower", "A giant storm cloud"),
         ("povBump", "How a cloud makes lightning"), ("povLightning", "Lightning and thunder"), ("povHail", "Growing into a hailstone"),
         ("povFall", "Too heavy: melting into rain"), ("povSpin", "A waterspout!"),
         ("spoutCut", "Is it sucking up the sea?"), ("globeTour", "India: the Kal Baisakhi storms of Kolkata"), ("safeLightning", "Staying safe from lightning"),
         ("hailWorld", "Hail: Singapore and the record in the USA"), ("spoutWorld", "Waterspouts: Singapore and the Florida Keys"),
         ("tornado", "Tornadoes on the Great Plains, and staying safe"), ("recap", "The textbook link"),
         ("try", "Try this: count from the flash to the thunder"), ("think", "Think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Waterspouts, Hail And Lightning! Where Does Wild Weather Come From? | TheOneApp, Explored EP19"
SAFE = ("Stay safe: when you hear thunder, go indoors, and stay away from trees, open fields and water. Singapore: myENV lightning alerts "
        "(NEA). India: IMD warnings and the Damini app. USA: National Weather Service tornado warnings (go to a basement, a safe room or an "
        "inside room away from windows). Never go closer to look at a waterspout.")
desc = ("A waterspout off Singapore, hail as big as a volleyball in South Dakota, and the Kal Baisakhi storms of Kolkata: wild weather happens "
        "all over the world! Shrink down with Pip, Momo and Basil and BE a tiny bit of water: evaporate from the sea, rise in warm air, condense "
        "into a cloud, freeze, make lightning, grow into a hailstone, melt into rain, and watch a waterspout spin over the sea. Then fly the globe "
        "to India and the USA: Kolkata's nor'westers, the record Vivian hailstone, the Florida Keys' waterspouts and Great Plains tornadoes, and "
        "how people stay safe in each place. Textbook links:\n"
        "- Singapore: Primary 4 (matter; heat), Primary 5 (the water cycle), Primary 6 (energy conversion).\n"
        "- USA, NGSS: 3-ESS2-1, 3-ESS3-1, 4-PS3-2, 5-ESS2-1.\n"
        "- India, NCERT: Class 7 'Winds, Storms and Cyclones' and Class 8 'Some Natural Phenomena' (older editions).\n\n"
        "Try this: count from the flash to the thunder.\n\n" + "\n".join(ch) + "\n\n" + SAFE +
        "\n\nSources:\n"
        "- Ministry of Sustainability and the Environment (Singapore), replies on the lightning alert system, 4 Aug 2026 (mse.gov.sg)\n"
        "- Meteorological Service Singapore, Climate of Singapore (weather.gov.sg)\n"
        "- NOAA National Severe Storms Laboratory: Thunderstorms 101, Lightning 101, Hail 101, Tornadoes 101 (nssl.noaa.gov)\n"
        "- US National Weather Service: Thunder; Tornado safety; Waterspouts (Key West and Miami offices); the Vivian hailstone (Aberdeen office) (weather.gov)\n"
        "- Tan et al. (University of Leeds and MSS), hail in Singapore, Royal Meteorological Society, 2019 (rmets.org)\n"
        "- CNA, Today and The Straits Times, 26-27 Jun 2013: hail in the west of Singapore\n"
        "- CNA, 15 Dec 2012 and The New Paper, 16 May 2019: NEA, about three waterspouts a year over Singapore waters\n"
        "- Mothership and Must Share News, 10 Jul 2021: a waterspout from East Coast to Changi\n"
        "- NOAA Ocean Service, What is a waterspout? (oceanservice.noaa.gov)\n"
        "- National Geographic Education, Waterspout (education.nationalgeographic.org)\n"
        "- Gongshang Primary School, Safety Matters: the Lightning Warning System (moe.edu.sg)\n"
        "- India Meteorological Department, press release, 16 Apr 2026 (imd.gov.in)\n"
        "- Chakrabarty, Nath and Sengupta, Nor'wester over West Bengal, MAUSAM, 2007 (mausamjournal.imd.gov.in)\n"
        "- Raj, Sahoo, Puviarasan and Chandrasekar, Atmosphere 16(8) 989, 2025 (mdpi.com)\n"
        "- Government of Goa, IMD launched mobile apps (the Damini app, IITM Pune), 6 Jun 2023 (goa.gov.in)\n"
        "- Devanas et al. (NWS Key West), waterspout probability for the Florida Keys, AMS Annual Meeting 2017 (ams.confex.com)\n"
        "- MOE Primary Science syllabus: Matter and Heat (P4), Water cycle (P5), Energy conversion (P6)" + FOOT)
TAGS = ["waterspout", "hail", "hailstone", "lightning", "thunder", "tornado", "thunderstorm", "storm cloud", "water cycle", "condensation",
        "evaporation", "kal baisakhi", "kolkata", "florida keys", "tornado alley", "primary 5 science", "singapore", "theoneapp explored"]
OK = ("Teacher 10 Dec 2026 (relayed by the coordinator): 'go for EP19, globe with US inset'. Dates are set by the coordinator "
      "(at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep19", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep19.mp4", "thumb": f"{H}/thumb_ep19.jpg", "captions": f"{H}/ep19.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep19-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "A Hailstone As Big As A Volleyball?! #Shorts",
      "desc": ("How big can a hailstone get? Hail grows layer by layer, as rising air carries it up through ice-cold droplets again and again. "
               "In the USA, in July 2010, a hailstone 8 inches (20 cm) across fell in Vivian, South Dakota: as big as a volleyball, the biggest "
               "ever measured in the USA. When thunder roars, go indoors! (NOAA NSSL, Hail 101; US National Weather Service, Aberdeen)" + WATCH + FOOT),
      "tags": ["hail", "hailstone", "volleyball", "south dakota", "thunderstorm", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep19-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Is A Waterspout A Tornado? #Shorts",
      "desc": ("A waterspout is like a tornado over water. But it is not sucking up the sea! Only the spray at the bottom is sea water, thrown up "
               "by the wind. The tall grey funnel is made of tiny droplets, made when water vapour cools and condenses, just like a cloud. The "
               "Florida Keys in the USA may have more waterspouts than anywhere in the world. Never go closer to look at one! (National Geographic "
               "Education; NOAA; US National Weather Service, Key West and Miami)" + WATCH + FOOT),
      "tags": ["waterspout", "tornado", "condensation", "florida keys", "water cycle", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("povSea", "Be a tiny bit of water"), ("povRise", "Warm air rises"), ("povCondense", "Condensing into a cloud"), ("povTower", "A giant storm cloud"),
       ("povBump", "How lightning is made"), ("povLightning", "Lightning and thunder"), ("povHail", "Growing a hailstone"), ("povFall", "Melting into rain"),
       ("povSpout", "A waterspout"), ("globeTour", "Storms in Kolkata, India"), ("safeLightning", "Lightning safety"), ("hailWorld", "The biggest hailstone in the USA"),
       ("spoutWorld", "Waterspouts in Singapore and Florida"), ("tornado", "Tornadoes on the Great Plains"), ("recap", "The textbook link"), ("try", "Try this")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V: assert len(v['title']) <= 100 and len(v['desc']) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep19.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc), 'chars (limit 5000)')
