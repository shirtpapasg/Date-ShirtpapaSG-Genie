"""ep25/make_upload.py: the captions (ep25.srt, short1.srt, short2.srt) from the timelines, ep25/upload_ep25.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep25_tl.json (the final cut), and ep25/app_moments.json (the videos.js moments).
As ep23/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The folder is ep25; the episode is EP26.
The files are the final renders in /home/user/render_store/ep25_fix (/dev/shm/ep25_fix links there). v2 (18 Dec 2026): the Socratic rework
(SCRIPT_v2_socratic.md): new chapters on the v2 scene starts, the v2 description and its sources.
    python3 ep25/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/home/user/render_store/ep25_fix"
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
NAMES = [("coldOpen", "Is the Sun a giant fire?"), ("lastQ", "Last time's question: what happens to atoms in the Sun?"),
         ("povDive", "Shrink into the Sun's core"), ("mwFuse", "Slow motion: two nuclei crash and join"), ("mwMass", "Weigh them: where did the mass go?"),
         ("mwOut", "Follow the light out of the Sun"), ("mwSurf", "The surface: no flames, no smoke"), ("mwSpace", "8 minutes 20 seconds to Earth"),
         ("mwEarth", "Sunlight lands in Singapore"), ("playground", "Never look straight at the Sun"), ("worldUS", "The USA: NASA's Parker Solar Probe"),
         ("worldIN", "India: ISRO's Aditya-L1"), ("versus", "Fission or fusion: what's different?"), ("lab", "Fusion on Earth: ITER and NIF"),
         ("turn", "How old is the sunshine on your face?"), ("recap", "Textbook links: our primary source of energy"),
         ("try", "Try this: dark cloth, white cloth"), ("think", "Think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc])); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more; each one starts on its scene's first second
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
assert all(0 <= T0[sc] - st[i] < 1 for i, (sc, _) in enumerate(NAMES) if i), "a chapter is off its scene start"
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Why Does The Sun Shine? Shrink Into The Sun's Core! | TheOneApp, Explored EP26"   # 18 Dec 2026: the video says "nucleus", not "atom"
desc = ("The Sun isn't a giant fire! So why does it shine? Shrink down with Pip, Momo and Basil and become a tiny hydrogen nucleus in the "
        "Sun's core, where it's about 15 million °C (NASA). Watch two nuclei crash and stick together in slow motion: that joining is called "
        "fusion. Count them: four hydrogen go in, one helium comes out. Weigh them: the helium is a tiny bit lighter. Where did the missing "
        "mass go? It became a lot of light and heat. Then ride that light as it bounces inside the Sun for many thousands of years, bursts "
        "out of the bubbling surface, and crosses 150 million km to Earth in about 8 minutes 20 seconds.\n"
        "Last time's question, answered: a nuclear power station splits big atoms (fission); the Sun joins the smallest atoms (fusion). Can "
        "people make fusion on Earth? Meet ITER, being built in France, which plans to heat hydrogen to 150 million °C, ten times hotter than "
        "the Sun's core, and the USA's National Ignition Facility, which in December 2022 got more fusion energy out than its laser light put "
        "in, for the first time. But its lasers used far more electricity than the fusion gave back: fusion power is still many years away.\n"
        "Never look straight at the Sun, not even with sunglasses, and never through binoculars. See how scientists study it safely: NASA's "
        "Parker Solar Probe (USA) and ISRO's Aditya-L1 (India).\n\n"
        "Textbook links:\n"
        "- Singapore: Primary 6 (the Sun as our primary source of energy; photosynthesis; solar panels: light energy to electrical energy). "
        "Try this: a Primary 3 fair test; Primary 4 heat. Atoms and fusion are an extra idea.\n"
        "- USA, NGSS: 4-PS3-2, 4-PS3-4, 5-PS3-1.\n"
        "- India, NCERT Curiosity: Class 6 'Beyond Earth' (the Sun is a star).\n\n"
        "Try this, with a grown-up: fill two same cups with the same water, wrap one in a dark cloth and one in a white cloth, and leave "
        "them in the morning sun for half an hour while you wait in the shade. Which water is warmer? Check with thermometers: touch can't "
        "judge warmth fairly.\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- NASA Science, Sun: Facts (science.nasa.gov/sun/facts)\n"
        "- NASA SOHO FAQ (soho.nascom.nasa.gov); Smithsonian National Air and Space Museum, How long does it take light from the Sun to get to Earth?\n"
        "- OpenStax, Astronomy 2e, 16.2 Mass, Energy, and the Theory of Relativity (openstax.org)\n"
        "- US Department of Energy, Fission and Fusion: What is the Difference? (energy.gov); US EIA, Nuclear explained (eia.gov)\n"
        "- NASA, Eclipse safety (science.nasa.gov/eclipses/safety)\n"
        "- NASA, Parker Solar Probe Makes History With Closest Pass to Sun, 27 Dec 2024; Parker Solar Probe blog, 30th solar encounter, 9 Dec 2026\n"
        "- ISRO, Aditya-L1 mission page; Aditya-L1 Catches the Sun's Early Warning Signs, 28 Aug 2026 (isro.gov.in)\n"
        "- The Singapore map contains information from Master Plan 2019 Subzone Boundary (No Sea) accessed on 18 Dec 2026 from data.gov.sg "
        "which is made available under the terms of the Singapore Open Data Licence version 1.0; the land around it: (c) OpenStreetMap "
        "contributors (ODbL)\n"
        "- Fusion for Energy, ITER and What is fusion? (fusionforenergy.europa.eu); ITER Organization, baseline press conference summary, July 2024\n"
        "- Lawrence Livermore National Laboratory, LLNL achieves fusion ignition (llnl.gov); US DOE, DOE National Laboratory Makes History by "
        "Achieving Fusion Ignition, 13 Dec 2022 (energy.gov); Physics Today, National Ignition Facility surpasses long-awaited fusion milestone\n"
        "- Encyclopaedia Britannica, Great Pyramid of Giza\n"
        "- MOE Primary Science syllabus (P3 fair test, P4 heat, P6 energy); NGSS 4-PS3-2, 4-PS3-4, 5-PS3-1; NCERT Curiosity, Class 6 Ch 12 Beyond Earth" + FOOT)
TAGS = ["the sun", "why does the sun shine", "nuclear fusion", "fission and fusion", "hydrogen", "helium", "solar energy", "photosynthesis",
        "parker solar probe", "aditya-l1", "iter", "national ignition facility", "primary 6 science", "singapore", "india", "science for kids",
        "theoneapp explored"]
OK = ("v3, 18 Dec 2026 (round 2): the checker's round-2 fixes (end card, maps clear of India, balance, detailed Singapore map with its credit, "
      "music through the cuts, Basil holds his binoculars). "
      "v2, 18 Dec 2026: the Socratic rework for the teacher's rule of 17 Dec 2026 (ep25/SCRIPT_v2_socratic.md), built by the EP26 v2 builder; "
      "renders checked with ep25/check.sh (full decode, frames, 60 fps, loudness). Dates are set by the coordinator (at: SET_BY_PARENT) and "
      "every entry is held. Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep25", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep25.mp4", "thumb": f"{H}/thumb_ep25.jpg", "captions": f"{H}/ep25.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep25-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Does The Sun Shine? Shrink Into Its Core! | Explored EP26 #Shorts",   # 18 Dec 2026: the Short never mentions fire
      "desc": ("Why does the Sun shine? Shrink into the Sun's core with Pip, Momo and Basil. In slow motion, two hydrogen nuclei crash and "
               "stick together: that joining is called fusion. Count them: four hydrogen go in, one helium comes out. Weigh them: the helium "
               "is a tiny bit lighter. So where did the missing mass go? It turned into energy: light and heat! (NASA, Sun: Facts; OpenStax "
               "Astronomy 2e, 16.2)" + WATCH + FOOT),
      "tags": ["the sun", "nuclear fusion", "hydrogen", "helium", "why does the sun shine", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep25-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Can You Look At The Sun With Sunglasses? NO! | Explored EP26 #Shorts",
      "desc": ("Can you look at the Sun if you wear sunglasses? Pip says no: never look straight at the Sun, not even with sunglasses, and "
               "never through binoculars. The Sun's light has enough energy to warm the whole Earth, so it could burn your eyes, and binoculars "
               "gather even more light. Scientists use special Sun filters, or send a spacecraft: NASA's Parker Solar Probe flew within about "
               "6 million km of the Sun's surface in December 2024. (NASA, Eclipse safety; NASA, Parker Solar Probe Makes History With "
               "Closest Pass to Sun, 27 Dec 2024)" + WATCH + FOOT),
      "tags": ["the sun", "eye safety", "sunglasses", "parker solar probe", "nasa", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A hot day at the playground"), ("lastQ", "Split or join? Last time's question"), ("povDive", "Shrink into the Sun's core"),
       ("mwCore", "The Sun's core: about 15 million °C"), ("mwFuse", "Four hydrogen join into one helium"), ("mwMass", "A tiny bit of mass becomes energy"),
       ("mwOut", "Bouncing for many thousands of years"), ("mwSurf", "The Sun's bubbling surface"), ("mwSpace", "8 minutes 20 seconds to Earth"),
       ("mwEarth", "Sunlight lands in Singapore"), ("playground", "Keep your eyes safe from the Sun"), ("worldUS", "NASA's Parker Solar Probe"),
       ("worldIN", "India's Aditya-L1 watches the Sun"), ("versus", "Fission splits, fusion joins"), ("lab", "Fusion on Earth: ITER and NIF"),
       ("turn", "How old is your sunshine?"), ("recap", "The textbook link"), ("try", "Try this: dark cloth, white cloth")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep25.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
