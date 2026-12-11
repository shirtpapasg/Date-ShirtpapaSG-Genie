"""ep25/make_upload.py: the captions (ep25.srt, short1.srt, short2.srt) from the timelines, ep25/upload_ep25.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep25_tl.json (the final cut), and ep25/app_moments.json (the videos.js moments).
As ep20/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep25
(the root disk is small). Title, description and sources from ep25/SCRIPT.md sections 3, 5 and 6.
    python3 ep25/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep25"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep25', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep25_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "A hot playground: is the Sun a giant fire?"), ("answer", "Last time's answer: atoms join in the Sun"),
         ("welcome", "Today"), ("povDive", "Become a hydrogen atom in the Sun's core"), ("povFuse", "Extra idea: nuclear fusion"),
         ("povBounce", "Ride the energy out of the Sun"), ("povSpace", "8 minutes 20 seconds to Earth"), ("povEarth", "Sunlight lands in Singapore"),
         ("playground", "Never look straight at the Sun"), ("worldUS", "The USA: NASA's Parker Solar Probe"), ("worldIN", "India: ISRO's Aditya-L1"),
         ("worldSG", "Singapore: floating solar panels at Tengeh"), ("turn", "How old is the sunshine on your face?"),
         ("recap", "The textbook link: Primary 6 energy"), ("try", "Try this: a fair test with two cups"), ("think", "Think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Why Does The Sun Shine? Become An Atom Inside The Sun! | TheOneApp, Explored EP25"
desc = ("The Sun isn't a giant fire! Shrink down with Pip, Momo and Basil and BE one tiny hydrogen atom in the Sun's core, where it's about "
        "15 million °C (NASA). Atoms crash together and join to make helium: that's nuclear fusion. The helium is a tiny bit lighter, and that "
        "tiny bit of mass becomes a lot of energy. Ride that energy as it bounces for many thousands of years, bursts out as sunlight, and "
        "crosses 150 million km to Earth in about 8 minutes 20 seconds. Then see how scientists study the Sun safely: NASA's Parker Solar Probe "
        "(USA), ISRO's Aditya-L1 (India), and Singapore's floating solar panels on Tengeh Reservoir.\n"
        "Never look straight at the Sun, not even with sunglasses or through binoculars.\n\n"
        "Textbook links:\n"
        "- Singapore: Primary 6 (the Sun as our primary source of energy; photosynthesis; solar panels: light energy to electrical energy). "
        "Try this: a Primary 3 fair test; Primary 4 heat. Atoms and fusion are an extra idea.\n"
        "- USA, NGSS: 4-PS3-2, 4-PS3-4, 5-PS3-1.\n"
        "- India, NCERT Curiosity: Class 6 'Beyond Earth' (the Sun is a star).\n\n"
        "Try this, with a grown-up: fill two same cups with the same amount of water, wrap one in a dark cloth and one in a white cloth, and "
        "leave them in the morning sun for half an hour while you wait in the shade. Which water is warmer?\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- NASA Science, Sun: Facts (science.nasa.gov/sun/facts)\n"
        "- NASA Space Place, Where does the Sun get its energy? (spaceplace.nasa.gov)\n"
        "- US Department of Energy, Fission and Fusion: What is the Difference? (energy.gov)\n"
        "- OpenStax, Astronomy 2e, 16.2 Mass, Energy, and the Theory of Relativity (openstax.org)\n"
        "- NASA StarChild, Question of the Month, Sept 1999; NASA SOHO FAQ; Smithsonian NASM, How Things Fly\n"
        "- NASA, Eclipse safety (science.nasa.gov/eclipses/safety)\n"
        "- NASA, Parker Solar Probe Makes History With Closest Pass to Sun, 27 Dec 2024; Parker Solar Probe blog, 10 Sep 2026\n"
        "- ISRO, Aditya-L1 mission page; Aditya-L1 Announcement of Opportunity, July 2026; Aditya-L1 Catches the Sun's Early Warning Signs, 28 Aug 2026 (isro.gov.in)\n"
        "- Prime Minister's Office Singapore, Official Opening of Sembcorp Tengeh Floating Solar Farm, July 2021 (pmo.gov.sg)\n"
        "- Energy Market Authority, Singapore to Accelerate Solar Deployment to Meet 3 GWp Solar Target by 2030, 2 Mar 2026\n"
        "- MSE, Written Reply to PQ on Safety Measures for Extreme UV Levels, 7 May 2024; MOH, High Temperatures advisory, 20 Apr 2016; MSE and NEA, Heat Stress Advisory, 24 Jul 2023\n"
        "- UCAR Center for Science Education, Albedo and Climate (scied.ucar.edu)\n"
        "- MOE Primary Science syllabus (P3 fair test, P4 heat, P6 energy); NGSS 4-PS3-2, 4-PS3-4, 5-PS3-1; NCERT Curiosity, Class 6 Ch 12 Beyond Earth" + FOOT)
TAGS = ["the sun", "why does the sun shine", "nuclear fusion", "hydrogen", "helium", "solar energy", "solar panels", "photosynthesis",
        "parker solar probe", "aditya-l1", "tengeh reservoir", "primary 6 science", "singapore", "india", "science for kids", "theoneapp explored"]
OK = ("Built from ep25/SCRIPT.md (11 Dec 2026) by the EP25 builder; renders checked (decode, frames, loudness, holds). Dates are set by the "
      "coordinator (at: SET_BY_PARENT) and every entry is held. Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep25", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep25.mp4", "thumb": f"{H}/thumb_ep25.jpg", "captions": f"{H}/ep25.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep25-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "The Sun Isn't On Fire?! So Why Does It Shine? #Shorts",
      "desc": ("The Sun isn't burning like a fire. So why does it shine? Be one tiny hydrogen atom in the Sun's core: atoms crash together and "
               "join, and four hydrogen atoms become one helium atom. The helium is a tiny bit lighter, and that tiny bit of mass becomes a lot "
               "of energy. You burst out as sunlight and reach Earth in about 8 minutes 20 seconds! (NASA, Sun: Facts; NASA Space Place; "
               "OpenStax Astronomy 2e, 16.2; NASA SOHO FAQ)" + WATCH + FOOT),
      "tags": ["the sun", "nuclear fusion", "hydrogen", "helium", "sunlight", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep25-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Can You Look At The Sun With Sunglasses? NO! #Shorts",
      "desc": ("Never look straight at the Sun: not even with sunglasses, and never through binoculars. Sunglasses are not safe for looking at "
               "the Sun, and binoculars make it much worse. Scientists use special filters. And to study the Sun up close, NASA's Parker Solar "
               "Probe flew within about 6 million km of the Sun's surface in December 2024, faster than anything people have ever built. "
               "(NASA, Eclipse safety; NASA, Parker Solar Probe Makes History With Closest Pass to Sun, 27 Dec 2024)" + WATCH + FOOT),
      "tags": ["the sun", "eye safety", "sunglasses", "parker solar probe", "nasa", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A hot day at the playground"), ("answer", "Atoms join inside the Sun"), ("povDive", "Become a hydrogen atom"),
       ("povCore", "The Sun's core: about 15 million °C"), ("povFuse", "Four hydrogen atoms become one helium atom"),
       ("povBounce", "Bouncing for many thousands of years"), ("povSpace", "8 minutes 20 seconds to Earth"), ("povEarth", "Sunlight lands in Singapore"),
       ("playground", "Never look straight at the Sun"), ("eyes", "Scientists use special filters"), ("worldUS", "NASA's Parker Solar Probe"),
       ("worldIN", "India's Aditya-L1 watches the Sun"), ("worldSG", "Floating solar panels at Tengeh"), ("turn", "How old is your sunshine?"),
       ("recap", "The textbook link"), ("try", "Try this: dark cloth, white cloth")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep25.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
