"""ep24/make_upload.py: the captions (ep24.srt, short1.srt, short2.srt) from the timelines, ep24/upload_ep24.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep24_tl.json (the final cut), and ep24/app_moments.json (the videos.js moments).
As ep23/make_upload.py (v2, 17 Dec 2026). NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in
/home/user/render_store/ep24_fix. Title, description and sources from ep24/SCRIPT_v2_socratic.md.
    python3 ep24/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/home/user/render_store/ep24_fix"
def ts(x): m = int(round(max(0, x) * 1000)); return f"{m // 3600000:02d}:{m // 60000 % 60:02d}:{m // 1000 % 60:02d},{m % 1000:03d}"   # whole milliseconds first (x.9996 s is the next second)
for v in ('ep24', 'short1', 'short2'):
    # 18 Dec: each cue ends 0.1 s after its last word is said (the picture's captions stay up to 0.7 s), so every cue is within 0.25 s of the speech
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], min(c['t1'], c['w'][-1]['b'] + .1), ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + .1] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep24_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "A battery bin, and used nuclear fuel"), ("lastQ", "Last time's question: why call used fuel waste?"),
         ("welcome", "Today: shrink into a nuclear power station"), ("mwRod", "Is it green goo? Pellets and rods"), ("mwAtom", "A neutron splits an atom: fission"),
         ("mwPlant", "Chain reaction: heat, steam, turbine, generator"), ("mwUsed", "Used fuel: what is left inside?"), ("mwPool", "The pool: still hot, and the blue glow"),
         ("mwCask", "The dry cask: steel, concrete and air"), ("bin", "Could we recycle it? France and the USA"), ("worldIN", "India: the new reactor at Kalpakkam"),
         ("problems", "Three clues: why recycling is hard"), ("worldSG", "Singapore"), ("scale", "Use it, or store it?"),
         ("recap", "The textbook link: Primary 6 energy"), ("try", "Try this, and think about it")]
ch = []
for sc, name in NAMES:   # each chapter on the crossfade's middle (the engine's t0 - .4), to the nearest second
    t = 0 if not ch else max(0, int(round(T0[sc] - .4))); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: a new episode every day, with one real news story and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Is Nuclear Waste Really Waste? Store It Or Recycle It? | TheOneApp, Explored EP24"
desc = ("Is nuclear waste glowing green goo? Shrink down with Pip, Momo and Basil, ride beside the fuel in a nuclear power station, and work it "
        "out from what you see. Watch a neutron split a uranium atom (fission), follow the chain reaction's heat to the steam, the turbine and "
        "the generator, then count the hundred squares of a used fuel pellet. Why can't the reactor keep using it? The buddies find that "
        "leftover bits soak up the neutrons, and that the easy-to-split uranium (U-235) is running low. Most of what is left is U-238, which "
        "only special fast reactors can use. See why used fuel waits in a deep pool (and spot the blue glow called Cherenkov light), then "
        "moves into a dry cask of steel and concrete. Then the big question: store it, or recycle it? France recycles its used fuel once, "
        "and recycled fuel makes only about one tenth of France's nuclear power. Recycling costs a lot, the plutonium it makes must be "
        "guarded, and some waste is still left to store. Storing has a downside too: used fuel stays dangerous for thousands of years, and "
        "the USA still has no permanent place to keep it. The USA stores its used fuel and is exploring places to recycle it one day, India "
        "is starting a fast reactor, and Singapore is still studying. People disagree. What would YOU choose?\n\nTextbook links:\n"
        "- Singapore: Primary 6, energy conversion (heat, kinetic and electrical energy). Nuclear energy and atoms are an extra idea: they "
        "are not in the MOE Primary Science syllabus.\n"
        "- USA, NGSS: 4-ESS3-1, 4-PS3-2, 4-PS3-4, 5-PS1-1.\n"
        "- India, NCERT Curiosity: Class 8 'Particulate Nature of Matter' (the extra idea: atoms).\n\n"
        "Try this: line up some dominoes and push the first one. What happens? It is just like a chain reaction!\n"
        "Used nuclear fuel is kept behind water, steel and concrete, and only trained workers go near it.\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- US Department of Energy, Office of Nuclear Energy, 5 Fast Facts about Spent Nuclear Fuel, 3 Oct 2022 (more than 90% of the potential "
        "energy remains after five years; the USA does not recycle today; about 90,000 tonnes; France recycles) (energy.gov)\n"
        "- Congressional Research Service, Considerations for Reprocessing of Spent Nuclear Fuel, R48364, 23 Jan 2025 (about 95% uranium, 1% "
        "plutonium, 4% fission products; why the USA stopped)\n"
        "- US NRC, Backgrounder on Radioactive Waste, Jan 2024 (no facility yet for the permanent disposal of high-level waste; "
        "plutonium-239 has a half-life of 24,000 years)\n"
        "- US NRC: Spent fuel pools (about 20 feet of water above the fuel; cooling and shielding); Dry cask storage (nrc.gov)\n"
        "- IAEA, What is Cherenkov radiation?; US DOE, Fission and Fusion: What is the Difference?; US EIA, Nuclear explained\n"
        "- Orano, la Hague: used fuel from power stations recycled there since 1976, about 40,000 tonnes so far; recycled materials make about 10% "
        "of France's nuclear electricity (orano.group)\n"
        "- World Nuclear Association: Processing of Used Nuclear Fuel (recycled once, as MOX fuel; most of used fuel is U-238); Fast "
        "Neutron Reactors (world-nuclear.org)\n"
        "- India: Department of Atomic Energy and PIB, Prototype Fast Breeder Reactor at Kalpakkam, first criticality 6 Apr 2026 (pib.gov.in); "
        "World Nuclear News\n"
        "- US DOE, Nuclear Lifecycle Innovation Campuses: request for information, 28 Jan 2026 (energy.gov)\n"
        "- Singapore: MSE and EMA media release, 19 May 2026 (mse.gov.sg, ema.gov.sg); gov.sg, Is Singapore adopting nuclear energy? (studying "
        "small modular reactors, no decision yet); NEA, Where to recycle e-waste (nea.gov.sg)\n"
        "- The Singapore map contains information from Master Plan 2019 Subzone Boundary (No Sea) accessed on 18 Dec 2026 from data.gov.sg "
        "which is made available under the terms of the Singapore Open Data Licence version 1.0; the land around it: (c) OpenStreetMap "
        "contributors (ODbL)\n"
        "- Northeast Regional Climate Center (Cornell, with NOAA): a white Christmas in New York City is rare, about 1 year in 10\n"
        "- MOE Primary Science syllabus: energy conversion (P6); NGSS 4-ESS3-1, 4-PS3-2, 4-PS3-4, 5-PS1-1; NCERT Curiosity, Class 8 Ch 7" + FOOT)
TAGS = ["nuclear energy", "used nuclear fuel", "nuclear waste", "recycling", "energy conversion", "chain reaction", "atoms", "heat energy",
        "kinetic energy", "electrical energy", "primary 6 science", "singapore", "india", "france", "science for kids", "theoneapp explored"]
OK = ("v5 (18 Dec 2026, round 2): the New York line (light snow), the detailed Singapore map, the storing downside, about 20 s shorter. "
      "v4 (18 Dec 2026): the checker's fixes (balanced title and story, fair France and U-238 lines, India's own map, Shorts safe zones). v3: the Socratic rewrite (Heart only asks, points and names; the buddies read each map, sign and card). Public Mon 21 Dec 2026 10:00Z; the dates are set by the coordinator (at: SET_BY_PARENT). "
      "Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep24", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep24.mp4", "thumb": f"{H}/thumb_ep24.jpg", "captions": f"{H}/ep24.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep24-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Is Nuclear Waste Really Waste? Count The Squares! EP24 #Shorts",
      "desc": ("After five years in a reactor, how much of a fuel pellet has really been used up? Count the hundred squares with Pip, Momo and "
               "Basil, read the energy meter, and watch where the neutrons go. So why can't the reactor keep using it? Look at what the leftover bits "
               "do, and how much easy-to-split uranium is left. (US Department of Energy, "
               "5 Fast Facts about Spent Nuclear Fuel, 2022; Congressional Research Service R48364, 2025)" + WATCH + FOOT),
      "tags": ["nuclear energy", "used nuclear fuel", "nuclear waste", "chain reaction", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep24-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Why Is Used Nuclear Fuel Kept Under Water? EP24 #Shorts",
      "desc": ("Used nuclear fuel sits at the bottom of a deep pool. Is it cold? Read the thermometer, listen to the radiation "
               "meter down by the fuel and up at the top, and work out what the water is for. Basil spots a blue glow by the fuel, and Heart names it: Cherenkov light. "
               "(US NRC, Spent fuel pools: about 20 feet of water above the fuel; IAEA, What is Cherenkov radiation?)" + WATCH + FOOT),
      "tags": ["nuclear energy", "used nuclear fuel", "radiation", "cherenkov light", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A battery recycling bin"), ("lastQ", "Last time's question"), ("mwRod", "Pellets and rods"), ("mwAtom", "A neutron splits an atom"),
       ("mwPlant", "Heat, steam, turbine, generator"), ("mwUsed", "Count the hundred squares"), ("mwPool", "The pool that glows blue"),
       ("mwCask", "A steel-and-concrete cask"), ("worldFR", "France recycles once"), ("worldUS", "The USA stores"), ("worldIN", "India's new reactor"),
       ("problems", "Three clues"), ("worldSG", "Singapore is studying"), ("scale", "Use it, or store it?"), ("recap", "The textbook link"), ("try", "Try this with dominoes")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep24.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
