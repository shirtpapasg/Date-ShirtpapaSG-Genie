"""ep29/make_upload.py (made from ep24/make_upload.py): the captions (ep29.srt, short1.srt, short2.srt) from the timelines,
ep29/upload_ep29.json (sau_upload.py's VIDEOS format; it reads epNN/upload_epNN.json) with chapters timed from ep29_tl.json (the final cut),
and ep29/app_moments.json (the videos.js moments). NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT"
(the coordinator sets the dates). Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts".
The files are the renders in /dev/shm/ep29 (the root disk is small). Title, description and sources from ep29/SCRIPT.md sections 3, 5 and 6.
    python3 ep29/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep29"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep29', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep29_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "A red flash over Marina Bay, and then BOOM"), ("answer", "Last time's question: where do firework colours come from?"),
         ("welcome", "Today"), ("povDive", "Become one tiny firework star"), ("povLaunch", "Launch! The lift charge and the slow fuse"),
         ("povGlow", "Burst! Why you glow red"), ("povAtom", "Extra idea: hot atoms give out light"), ("povEnergy", "Energy changes in a firework"),
         ("povRace", "The race: light and sound"), ("promenade", "Why blue is the hardest colour, and keeping pets calm"),
         ("worldSG", "Singapore: the Marina Bay Countdown"), ("worldIN", "India: Diwali and green crackers"), ("worldUS", "The USA: the Fourth of July"),
         ("count", "Count from the flash to the bang"), ("recap", "The textbook links: Primary 6 and Primary 4"), ("try", "Try this, and think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Where Do Firework Colours Come From? And Why Is The Bang Late? | TheOneApp, Explored EP29"
desc = ("Happy New Year! Shrink down with Pip, Momo and Basil and BE one tiny firework star at Marina Bay. A lift charge launches you into the "
        "sky, a fuse burns like a timer, the shell bursts, and you glow RED, because of the strontium inside you. Find out which metals make red, "
        "green, blue and yellow, where the gold sparks come from, and why blue is the hardest colour to make. Then race your own light across the "
        "bay: you'll see why the flash always comes before the BANG. See New Year and festival fireworks in Singapore, India and the USA, and how "
        "people keep everyone, pets included, safe. Textbook links:\n"
        "- Singapore: Primary 6 (energy conversion: chemical potential energy to light, heat, sound and kinetic energy); Primary 4 (we see an "
        "object when light from it enters our eyes). Atoms and the speed of sound are extra ideas.\n"
        "- USA, NGSS: 4-PS3-2.\n"
        "- India, NCERT Curiosity: Class 7 'Changes Around Us: Physical and Chemical'.\n\n"
        "Try this: with a grown-up, in a big open field, stand far apart and watch them bang two pot lids together once. You'll see them meet "
        "before you hear the clang!\n"
        "Fireworks are only for trained grown-ups. Children watch from a safe distance, and pets stay indoors in a quiet room.\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- USGS, What minerals produce the colors in fireworks? (usgs.gov)\n"
        "- John A. Conkling, Pyrotechnics, Scientific American, July 1990 (republished 2016)\n"
        "- US Department of Energy, NNSA, Facts About Fireworks, 3 Jul 2016 (energy.gov)\n"
        "- NASA Glenn Research Center, Speed of Sound (grc.nasa.gov); US National Weather Service, Thunder (weather.gov)\n"
        "- URA, Marina Bay Singapore Countdown 2027, 24 Nov 2026 (ura.gov.sg)\n"
        "- MHA, written reply on unlicensed pyrotechnic use, 6 May 2026 (mha.gov.sg): Guns, Explosives and Weapons Control Act 2021\n"
        "- US Consumer Product Safety Commission, Fireworks Safety Tips as America Turns 250, 24 Jun 2026 (cpsc.gov)\n"
        "- ASPCA, Managing Pet Anxiety During Fourth of July Fireworks and Other Festivities (aspca.org)\n"
        "- India: PIB, Ministry of Science and Technology, CSIR-NEERI green crackers, 2018 and 2019 (pib.gov.in); Down To Earth, "
        "CSIR labs develop green crackers, 29 Oct 2018\n"
        "- India: Environment (Protection) Rules, firecracker noise limits, G.S.R. 682(E) 1999, amended 2006\n"
        "- NOAA NESDIS, What Causes a Rainbow? (nesdis.noaa.gov), for next time's answer\n"
        "- MOE Primary Science syllabus: energy conversion (P6), light (P4); NGSS 4-PS3-2; NCERT Curiosity, Class 7" + FOOT)
TAGS = ["fireworks", "new year", "firework colours", "metals", "strontium", "barium", "copper", "light and sound", "speed of sound",
        "energy conversion", "primary 6 science", "primary 4 science", "singapore", "india", "diwali", "science for kids", "theoneapp explored"]
OK = ("Teacher 11 Dec 2026 (in the build brief): 'go' for EP29; public Sun 27 Dec 2026, 8 am SGT, Shorts 12 pm and 4 pm. Dates are set "
      "by the coordinator (at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep29", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep29.mp4", "thumb": f"{H}/thumb_ep29.jpg", "captions": f"{H}/ep29.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep29-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Are Fireworks Red, Green And Blue? #Shorts",
      "desc": ("Each firework colour comes from a different metal glowing when it gets very hot! Be one tiny firework star: you burst, you get "
               "very, very hot, and you glow red, because of the strontium in you. Strontium glows red, barium green, copper blue, and sodium "
               "a bright yellow. (USGS, What minerals produce the colors in fireworks?; US Department of Energy, NNSA, Facts About Fireworks, "
               "2016; Scientific American, Pyrotechnics)" + WATCH + FOOT),
      "tags": ["fireworks", "firework colours", "metals", "strontium", "new year", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep29-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Do You See Fireworks Before You Hear Them? #Shorts",
      "desc": ("Light reaches you almost at once, but the bang takes about three seconds to cross one kilometre! Count from the flash to the "
               "bang and divide by three: that's about how many kilometres away the firework is. In the USA, divide by five for miles. "
               "(NASA Glenn Research Center, Speed of Sound; US National Weather Service, Thunder)" + WATCH + FOOT),
      "tags": ["fireworks", "light and sound", "speed of sound", "new year", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A red flash over Marina Bay"), ("answer", "Metals glow different colours"), ("povDive", "Become a firework star"),
       ("povLaunch", "Launched into the sky"), ("povFuse", "The slow fuse"), ("povGlow", "Glowing red"), ("povAtom", "Hot atoms give out light"),
       ("povEnergy", "Energy changes"), ("povRace", "Light races ahead of sound"), ("bayRace", "Flash first, then bang"),
       ("promenade", "Blue is the hardest colour"), ("petsHome", "Keeping pets calm"), ("worldSG", "Singapore's countdown"),
       ("worldIN", "India's green crackers"), ("worldUS", "The Fourth of July"), ("count", "Count the seconds"), ("recap", "The textbook link"),
       ("try", "Try this with pot lids")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
    assert v['hold'] is True and v['at'] == "SET_BY_PARENT" and v['made_for_kids'] is True
assert V[0]['playlist'] == "TheOneApp, Explored" and all(v['playlist'] == "TheOneApp Shorts" for v in V[1:])
json.dump(V, open(f'{H}/upload_ep29.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
