"""ep28xmas/make_upload.py: the captions (ep28x.srt, short1.srt, short2.srt) from the timelines, ep28xmas/upload_ep28x.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep28x_tl.json (the final cut), and ep28xmas/app_moments.json (the videos.js moments).
As ep21/make_upload.py (EP28 is EP21 re-cut for Tue 22 Dec 2026). NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep28xmas
(the root disk is small). Title, description and sources from ep28xmas/SCRIPT.md sections 3, 5 and 6.
    python3 ep28xmas/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep28xmas"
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
NAMES = [("coldOpen", "Three Christmases: snow, the beach, the lights"), ("answer", "Last time: hot in Singapore, cold in New York?"),
         ("welcome", "Hot or cold? Who is first?"), ("povDive", "Be a beam of sunlight: the Sun to Singapore"), ("povNY", "New York: a low slant, colder"),
         ("povSYD", "Sydney: high Sun, summer"), ("tilt", "The Earth is tilted 23.4 degrees"), ("orchard", "Singapore: Orchard Road lights since 1984"),
         ("circuit", "How the lights work: a closed circuit"), ("india", "India: Kerala stars, Park Street, a mango tree"),
         ("thanks", "Thanksgiving, and Pongal"), ("newYork", "New York: a white Christmas is rare"), ("fir", "The fir tree's adaptations"),
         ("reindeer", "The reindeer's adaptations"), ("sydney", "Summer in Sydney; the spinning Earth"), ("kiribati", "Kiritimati: Christmas Day first"),
         ("turn", "Same date, different weather: the textbook link"), ("try", "Try this, and think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Why Is Christmas Hot In Singapore But Cold In New York? | TheOneApp, Explored EP28"
desc = ("Christmas Day is the same date everywhere. So why is it winter in New York, summer in Sydney, and warm all year in Singapore? "
        "Pip wants snow, Basil wants the beach and Momo loves the lights. Shrink down and BE a beam of sunlight: leave the Sun, travel for "
        "about 8 minutes, and land on Singapore, New York and Sydney. See why the tilted Earth makes the same beam spread out in New York in "
        "December. Then visit Orchard Road's lights (since 1984) and learn how a closed circuit makes them glow; the stars of Kerala, "
        "Kolkata's Park Street and a decorated banana or mango tree in India; Thanksgiving in the USA, and Pongal; the fir and the reindeer, adapted "
        "to the cold; and Kiritimati, whose name means Christmas, the first place to reach 25 December. Textbook links:\n"
        "- Singapore: Primary 3 (day and night: the Earth rotates once every 24 hours), Primary 5 (a closed circuit lets the current flow), "
        "Primary 6 (structural adaptations).\n"
        "- USA, NGSS: 5-ESS1-2, 4-PS3-2, 3-LS4-3.\n\n"
        "Christmas is a Christian festival that celebrates the birth of Jesus. In Singapore, people of every race and religion enjoy the lights.\n\n"
        "Try this with a grown-up: in a dark room, shine a torch straight down at a sheet of paper, then tilt it. Which spot is bigger, and which is brighter?\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- NASA Space Place, What causes the seasons? (spaceplace.nasa.gov); US Naval Observatory; NOAA NESDIS, Why does Earth have seasons?\n"
        "- Meteorological Service Singapore, Climate of Singapore (weather.gov.sg); Bureau of Meteorology, Sydney climate\n"
        "- Northeast Regional Climate Center (Cornell, with NOAA), white Christmas odds in New York, 17 Dec 2024 (nrcc.cornell.edu)\n"
        "- Ministry of Manpower, Public holidays for 2026 (mom.gov.sg)\n"
        "- Mothership, Orchard Road Christmas light-up across the years, 2016; Remember Singapore, 2025; NLB Infopedia\n"
        "- Government of India, List of gazetted holidays 2026 (dfe.gov.in)\n"
        "- Kerala Tourism, Celebrating a green Christmas and New Year (keralatourism.org)\n"
        "- Outlook Traveller, Christmas celebrations in India; Deccan Herald, Merry Kolkata\n"
        "- US National Archives, Thanksgiving (archives.gov)\n"
        "- Roots.sg (National Heritage Board), Pongal\n"
        "- Michigan Tech, Winter trees; Forest Society (New Hampshire)\n"
        "- US Fish and Wildlife Service, Caribou keep it cool in the cold; University of Alaska Fairbanks; Alaska Department of Fish and Game\n"
        "- National Geographic, first and last places to start a new day; NASA Earth Observatory, Kiritimati; Britannica\n"
        "- MOE Primary Science syllabus 2023: Cycles (P3), Electrical Systems (P5), Adaptations (P6); NGSS 5-ESS1-2, 4-PS3-2, 3-LS4-3" + FOOT)
TAGS = ["christmas", "christmas around the world", "seasons", "earth tilt", "why is it hot in singapore", "white christmas", "orchard road",
        "christmas in india", "kerala", "park street", "thanksgiving", "pongal", "closed circuit", "adaptations", "reindeer", "kiritimati",
        "primary science", "singapore", "theoneapp explored"]
OK = ("Teacher (relayed by the coordinator, 11 Dec 2026): the Christmas episode moves from Tue 15 Dec to Tue 22 Dec 2026 and is re-cut as EP28 "
      "(new last-time line and Think about it; ep21/ left as it is). Dates are set by the coordinator (at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep28x", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep28x.mp4", "thumb": f"{H}/thumb_ep28x.jpg", "captions": f"{H}/ep28x.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep28x-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Is Christmas HOT In Singapore But COLD In New York? #Shorts",
      "desc": ("Be a beam of sunlight on Christmas Day! In Singapore you hit the ground almost straight down: one small, warm spot. In New York "
               "you come in low, so the same beam spreads over about twice as much ground: weaker, so colder. Why? The Earth is tilted, and in "
               "December the northern half leans away from the Sun. (NASA Space Place; NOAA; Meteorological Service Singapore)" + WATCH + FOOT),
      "tags": ["christmas", "seasons", "earth tilt", "singapore", "new york", "sunlight", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep28x-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Which Place Gets Christmas Day FIRST? #Shorts",
      "desc": ("The Earth spins once every 24 hours, so the new day sweeps around the world. Kiritimati, an island in Kiribati whose name means "
               "Christmas, reaches 25 December first. Singapore gets there 6 hours later, New York 19 hours later, and American Samoa 25 hours "
               "later! (National Geographic; NASA Earth Observatory; MOE Primary 3 Science: day and night)" + WATCH + FOOT),
      "tags": ["christmas", "time zones", "kiritimati", "kiribati", "earth rotation", "day and night", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "Three Christmases"), ("answer", "Last time's open question"), ("povDive", "Be a beam of sunlight"),
       ("povSG", "Straight down on Singapore"), ("povNY", "A low slant over New York"), ("povSYD", "Summer in Sydney"),
       ("tilt", "The tilted Earth"), ("orchard", "Orchard Road's lights"), ("circuit", "A closed circuit lights the LEDs"),
       ("india", "Christmas in India"), ("thanks", "Thanksgiving and Pongal"), ("newYork", "A white Christmas is rare"),
       ("fir", "The fir's adaptations"), ("reindeer", "The reindeer's adaptations"), ("spin", "The spinning Earth"),
       ("kiribati", "Kiritimati comes first"), ("recap", "The textbook link"), ("try", "Try this")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
    assert v['hold'] is True and v['at'] == "SET_BY_PARENT" and v['made_for_kids'], v['id']
    assert v['playlist'] == ("TheOneApp, Explored" if v['id'] == 'sau-ep28x' else "TheOneApp Shorts"), v['id']
json.dump(V, open(f'{H}/upload_ep28x.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
