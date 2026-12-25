"""ep20/make_upload.py: the captions (ep20.srt, short1.srt, short2.srt) from the timelines, ep20/upload_ep20.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep20_tl.json (the final cut), and ep20/app_moments.json (the videos.js moments).
As ep19/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep20
(the root disk is small). Title, description and sources from ep20/SCRIPT.md sections 3, 5 and 6.
    python3 ep20/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep20"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep20', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep20_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "Sure-O-Matic Science: a new video every few minutes"), ("answer", "Last time's answer: why no snow in Singapore?"),
         ("welcome", "Who checked it?"), ("povDive", "Be a made-up fact: inside the AI"), ("povGuess", "Guessing the next word"),
         ("povPost", "Posted! Copied again and again"), ("picnic", "Tip 1: wrap the ice in a cloth? A fair test"),
         ("iceWhy", "Why: trapped air, a poor conductor of heat"), ("voidDeck", "Tip 2: magnets stick to all metals?"),
         ("magnetTest", "A fair test with a magnet"), ("flat", "Tip 3: the equinox heat alert"), ("equinox", "What the equinox really is"),
         ("indiaFake", "India: a fake 55 °C alert"), ("turn", "Why AI can sound sure and still be wrong"), ("worldSG", "Singapore: forecasting dengue early"),
         ("worldIN", "India: monsoon forecasts for 38 million farmers"), ("worldUS", "USA: AI weather models, and a lightning myth"),
         ("recap", "The textbook link"), ("try", "Try this, and think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "True Or Fake?! Can You Trust An AI Science Channel? | TheOneApp, Explored EP20"
MADE_UP = "Sure-O-Matic Science is made up for this video. It is not a real channel."
desc = ("Pip, Momo and Basil follow Sure-O-Matic Science, a made-up AI channel that posts a new video every few minutes. One tip keeps their "
        "picnic drinks cold. Two tips cost them a whole afternoon! Shrink down and BE a made-up fact: see how an AI guesses likely words, sounds "
        "sure, and never checks. Then learn how scientists check a claim, with a fair test and a trusted source, and see how AI really helps "
        "people in Singapore (dengue forecasts), India (monsoon forecasts for 38 million farmers) and the USA (NOAA's AI weather models), and how "
        "old myths still spread. Would YOU keep following it? Textbook links:\n"
        "- Singapore: Primary 3 (the fair test; magnets), Primary 4 (heat: poor conductors).\n"
        "- USA, NGSS: 3-5-ETS1-3, 5-PS1-3, 4-PS3-2.\n"
        "- India, NCERT Curiosity: Class 6 'The Wonderful World of Science' and 'Exploring Magnets'; Class 7 'Heat Transfer in Nature'.\n\n"
        + MADE_UP + "\n\nTry this with a grown-up: a fridge magnet, a paper clip, some foil and a pencil. Guess which will stick, then test!\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- US National Weather Service, Lightning myths (weather.gov)\n"
        "- NOAA National Severe Storms Laboratory, Lightning FAQ (nssl.noaa.gov)\n"
        "- NOAA news release, NOAA deploys new generation of AI-driven global weather models, 17 Dec 2025 (noaa.gov)\n"
        "- University of Chicago, Institute for Climate and Sustainable Growth, AI forecasts for 38 million farmers in India, 2025 (climate.uchicago.edu)\n"
        "- Google, How AI is helping 38 million farmers with advance weather predictions, 15 Sep 2025 (blog.google)\n"
        "- Seltenrich, Singapore Success: New Model Helps Forecast Dengue Outbreaks, Environmental Health Perspectives 124(9), 2016 (NEA's model)\n"
        "- Meteorological Service Singapore, Historical extremes (temperature) and Climate of Singapore (weather.gov.sg)\n"
        "- TODAY, NEA denies claims that temperature can hit 40 C, 17 Mar 2016; Mothership, 28 Apr 2023\n"
        "- NOAA NESDIS, the equinox; NASA, Embracing the Equinox (science.nasa.gov)\n"
        "- IANS via Free Press Journal, PIB debunks viral fake alert on 55 C heatwave, 21 May 2025; LatestLY and Inshorts, same day\n"
        "- OpenAI Help Center, Does ChatGPT tell the truth? (help.openai.com)\n"
        "- Google for Developers, Introduction to Large Language Models (developers.google.com)\n"
        "- Last time's answer: Tan et al. (University of Leeds and MSS), Royal Meteorological Society, 2019; Meteorological Service Singapore\n"
        "- MOE Primary Science syllabus: the fair test and magnets (P3), heat (P4); NGSS 3-5-ETS1-3, 5-PS1-3, 4-PS3-2; NCERT Curiosity, Class 6 and 7" + FOOT)
TAGS = ["fair test", "artificial intelligence", "ai for kids", "fake news", "fact check", "magnets", "iron and steel", "heat", "poor conductor of heat",
        "ice melting", "equinox", "dengue", "monsoon", "lightning myth", "primary 3 science", "primary 4 science", "singapore", "theoneapp explored"]
OK = ("Teacher 10 Dec 2026 (relayed by the coordinator): 'go' for EP20. Dates are set by the coordinator "
      "(at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep20", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep20.mp4", "thumb": f"{H}/thumb_ep20.jpg", "captions": f"{H}/ep20.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep20-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Can AI Sound Totally Sure... And Be Totally Wrong? #Shorts",
      "desc": ("An AI writes by guessing the most likely next word. It does not look anything up, so 'Magnets stick to all metals!' can sound "
               "right and still be false. A fair test shows the truth: magnets attract iron and steel, and aluminium is non-magnetic. "
               + MADE_UP + " (OpenAI Help Center; Google for Developers, Introduction to Large Language Models; MOE Primary 3 Science)" + WATCH + FOOT),
      "tags": ["artificial intelligence", "ai for kids", "magnets", "fair test", "iron and steel", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep20-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Wrap Ice In A Cloth: Faster Or Slower? #Shorts",
      "desc": ("Does a cloth make your ice melt faster, or slower? A fair test with two ice cubes gives the answer: the wrapped one is still ice! "
               "The cloth traps air, and air is a poor conductor of heat, so heat from the warm room flows in slowly. "
               + MADE_UP + " (MOE Primary 4 Science: heat)" + WATCH + FOOT),
      "tags": ["ice", "melting", "fair test", "heat", "poor conductor of heat", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "An AI science channel"), ("povDive", "Be a made-up fact"), ("povGuess", "How an AI guesses the next word"),
       ("povPost", "Posted and copied"), ("iceTest", "A fair test with ice"), ("iceWhy", "Trapped air keeps ice cold"),
       ("magnetTest", "A fair test with a magnet"), ("equinox", "The real equinox"), ("indiaFake", "A fake heat alert in India"),
       ("turn", "Sounding sure is different from checking"), ("worldSG", "Dengue forecasts in Singapore"), ("worldIN", "Monsoon forecasts in India"),
       ("worldUS", "AI weather models in the USA"), ("recap", "The textbook link"), ("try", "Try this")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
    assert MADE_UP in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep20.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
