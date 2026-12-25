"""ep22/make_upload.py: the captions (ep22.srt, short1.srt, short2.srt) from the timelines, ep22/upload_ep22.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep22_tl.json (the final cut), and ep22/app_moments.json (the videos.js moments).
As ep20/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the loudness-fixed renders in
/home/user/render_store/ep22_fix (/dev/shm/ep22_fix links there). v2 (17 Dec 2026): the Socratic rewrite (SCRIPT_v2_socratic.md), new chapters.
    python3 ep22/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/home/user/render_store/ep22_fix"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep22', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep22_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "A shooting star at East Coast Park"), ("answer", "Last time's answer: is a shooting star a star?"),
         ("welcome", "Today: become a speck of space dust"), ("povDive", "Ride one grain of dust from asteroid Phaethon"),
         ("mwOrbit", "Every December, Earth ploughs into the trail"), ("mwApproach", "35 km a second: we hit the top of our air"),
         ("mwEntry", "Why does it glow? A bicycle-pump clue"), ("mwBurn", "The grain melts and burns up"),
         ("mwStreak", "The streak: glowing hot air, about 100 km up"), ("beach", "Back on the beach: energy changing"),
         ("news", "The Geminid meteor shower, December 2026"),
         ("worldSG", "Singapore: a bright city, so find a dark beach park"), ("worldIN", "India: Hanle Dark Sky Reserve, Ladakh"),
         ("worldUS", "USA: NASA's tips for watching"), ("recap", "Textbook links"), ("try", "Try this, and think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Geminids! How Does A Speck Of Dust Become A Shooting Star? | TheOneApp, Explored EP22"
SAFE = "Watch the sky with a grown-up, never alone at night. You only need your eyes."
desc = ("A shooting star isn't a star at all! Shrink down with Pip, Momo and Basil and ride one grain of space dust left behind by the asteroid "
        "3200 Phaethon, and work out what is going on together. Every December, Earth ploughs through Phaethon's dust trail. Each grain hits our "
        "air at 35 kilometres a second, squashes the air in front of it (a bicycle pump gives a clue!) until the air glows, and burns up about "
        "100 km above the ground. That's the Geminid meteor shower, which peaked on the nights of 13 and 14 December 2026, and it comes back every December. "
        "Then find out how to watch it in Singapore, India and the USA: dark, open places, clear skies, 30 minutes for your eyes, and always "
        "with a grown-up. Textbook links:\n"
        "- Singapore: Primary 4 (light: sources of light), Primary 6 (energy conversion; frictional force).\n"
        "- USA, NGSS: 4-PS3-1, 4-PS3-2, 4-PS3-3, 5-ESS1-1, 5-ESS1-2.\n"
        "- India, NCERT Curiosity: Class 6 'Beyond Earth'; Class 7 'Earth, Moon, and the Sun'.\n\n"
        "Try this: rub your hands together fast. Feel the heat?\n" + SAFE + "\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- NASA Watch the Skies, Dark Skies, Dazzling Streaks: Your Guide to the 2026 Geminids, 8 Dec 2026 (nasa.gov)\n"
        "- NASA Science, Geminids (science.nasa.gov)\n"
        "- NASA, Asteroid's Comet-Like Tail Is Not Made of Dust, Solar Observatories Reveal, 25 Apr 2023 (nasa.gov)\n"
        "- NASA JPL Small-Body Database, 3200 Phaethon (ssd.jpl.nasa.gov): the orbit, drawn to scale\n"
        "- NASA Space Place, What is a meteor shower? and How does our Sun compare with other stars? (spaceplace.nasa.gov)\n"
        "- American Meteor Society, FAQ and Meteor Shower Calendar 2026 (amsmeteors.org)\n"
        "- Scientific American, The Science of Shooting Stars (scientificamerican.com)\n"
        "- ESA, How shooting stars and satellites turn heat into light (esa.int)\n"
        "- Falchi et al., The new world atlas of artificial night sky brightness, Science Advances, 2016\n"
        "- Meteorological Service Singapore, Climate of Singapore (weather.gov.sg); Singapore Department of Statistics (singstat.gov.sg)\n"
        "- TheSmartLocal, 7 Dec 2026; Mothership, Dec 2024 and Dec 2025 (where to watch in Singapore)\n"
        "- Indian Institute of Astrophysics, Hanle Dark Sky Reserve (iiap.res.in); Time Out India, 8 Dec 2026\n"
        "- timeanddate.com, Moon phases 2026, Singapore\n"
        "- MOE Primary Science syllabus: light (P4), energy conversion and frictional force (P6); NGSS 4-PS3-1, 4-PS3-2, 4-PS3-3, "
        "5-ESS1-1, 5-ESS1-2; NCERT Curiosity, Class 6 and 7" + FOOT)
TAGS = ["geminids", "geminid meteor shower", "shooting star", "meteor", "meteor shower", "space dust", "asteroid phaethon", "light pollution",
        "energy conversion", "kinetic energy", "heat energy", "light energy", "friction", "primary 4 science", "primary 6 science", "singapore",
        "astronomy for kids", "theoneapp explored"]
OK = ("v2 Socratic rewrite (the teacher's rule of 17 Dec 2026, relayed by the coordinator); replaces the 11 Dec cut. Dates are set by the "
      "coordinator (at: SET_BY_PARENT; planned: episode 2026-12-19T00:00:00Z). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep22", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep22.mp4", "thumb": f"{H}/thumb_ep22.jpg", "captions": f"{H}/ep22.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep22-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "A Shooting Star Is NOT A Star?! Ride Inside One #Shorts",
      "desc": ("Ride inside a shooting star! Heart asks, and Pip, Momo and Basil work it out. It is not a star: it is one tiny grain of space "
               "dust, about the size of a grain of sand, plunging into our air. It squashes the air in front of it, and squashed air heats up "
               "(feel a bicycle pump get warm) so much that it glows. That long, bright streak is mostly glowing hot air, much bigger than the "
               "dust. (NASA Science, Geminids; NASA Space Place; Scientific American, The Science of Shooting Stars; ESA; MOE Primary 6 "
               "Science: energy conversion)" + WATCH + FOOT),
      "tags": ["shooting star", "meteor", "geminids", "space dust", "energy conversion", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep22-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "How To See A Shooting Star (Even From A Bright City!) #Shorts",
      "desc": ("Want to see a shooting star from Singapore? A 2016 world atlas of night skies found Singapore the most light-polluted country, "
               "so in the city you may see only the brightest ones. Go with a grown-up to a dark, open place like a beach park, late at night, "
               "and check for clear skies. NASA's tips: give your eyes 30 minutes, stay away from phone screens, and wrap up warm. The "
               "Geminids come back every December! " + SAFE + " (Falchi et al., Science Advances, 2016; NASA Watch the Skies, 8 Dec 2026; "
               "Meteorological Service Singapore)" + WATCH + FOOT),
      "tags": ["geminids", "shooting star", "meteor shower", "light pollution", "stargazing", "singapore", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A shooting star at East Coast Park"), ("answer", "Is a shooting star a star?"), ("povDive", "Be one grain of space dust"),
       ("mwTrail", "Phaethon's river of dust"), ("mwOrbit", "Earth ploughs into the trail every December"), ("mwApproach", "35 km a second"),
       ("mwEntry", "Squashed air heats up and glows"), ("mwBurn", "The grain melts into hot gas"), ("mwStreak", "The streak is mostly glowing air"),
       ("energy", "Kinetic energy to heat and light"), ("news", "The Geminid meteor shower"), ("worldSG", "Watching from Singapore"),
       ("worldIN", "Hanle Dark Sky Reserve, India"), ("worldUS", "NASA's tips for watching"), ("recap", "The textbook links"), ("try", "Try this")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep22.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
