"""ep24/make_upload.py: the captions (ep24.srt, short1.srt, short2.srt) from the timelines, ep24/upload_ep24.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep24_tl.json (the final cut), and ep24/app_moments.json (the videos.js moments).
As ep20/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep24
(the root disk is small). Title, description and sources from ep24/SCRIPT.md sections 3, 5 and 6.
    python3 ep24/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep24"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep24', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep24_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "A battery recycling bin, and used nuclear fuel"), ("answer", "Last time's answer: why call used fuel waste?"),
         ("welcome", "Today"), ("povDive", "Become a fuel pellet"), ("povAtom", "Extra idea: a neutron splits an atom"),
         ("povPlant", "Heat, steam, turbine, generator"), ("povUsed", "Used fuel: more than 90% of its energy left"), ("povPool", "The pool and the cask"),
         ("povChoice", "Store it, or recycle it?"), ("worldUS", "The USA and France"), ("worldIN", "India: the new reactor at Kalpakkam"),
         ("problems", "Why recycling is hard"), ("worldSG", "Singapore"), ("scale", "People still disagree"),
         ("recap", "The textbook link: Primary 6 energy"), ("try", "Try this, and think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Nuclear Waste Still Has Most Of Its Energy?! Can We Use It Again? | TheOneApp, Explored EP24"
desc = ("Nuclear 'waste' isn't what you think! Shrink down with Pip, Momo and Basil and BE one tiny fuel pellet, the size of a pencil eraser. "
        "A neutron splits one of your atoms, a chain reaction makes heat, steam spins a turbine, and a generator makes electricity. After about "
        "five years you're taken out as 'used fuel', yet more than 90% of your energy is still inside (US Department of Energy). You cool down in "
        "a deep pool, wait in a steel-and-concrete cask, and then comes the choice: store it, or recycle it? See what the USA, France, India and "
        "Singapore do, and why people still disagree: recycling costs more, it separates plutonium that must be guarded, and some waste is still "
        "left. What would YOU choose? Textbook links:\n"
        "- Singapore: Primary 6 (energy conversion: nuclear, heat, kinetic and electrical energy). Atoms are an extra idea.\n"
        "- USA, NGSS: 4-ESS3-1, 4-PS3-2, 4-PS3-4, 5-PS1-1.\n"
        "- India, NCERT Curiosity: Class 8 'Particulate Nature of Matter' (the extra idea: atoms).\n\n"
        "Try this: line up some dominoes and push the first one. That's like a chain reaction!\n"
        "Used nuclear fuel is kept safely behind water, steel and concrete, and only trained workers go near it.\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- US Department of Energy, Office of Nuclear Energy, 5 Fast Facts about Spent Nuclear Fuel, 3 Oct 2022 (energy.gov)\n"
        "- US DOE, High Burnup Research Cask Project fact sheet, Apr 2025; PNNL, New Life for Used Nuclear Fuel, 20 Aug 2026 (pnnl.gov)\n"
        "- Congressional Research Service, Considerations for Reprocessing of Spent Nuclear Fuel, R48364, 23 Jan 2025\n"
        "- US NRC: Dry cask storage; Storage of spent fuel; Student Corner, What is nuclear fuel?; Radiation basics (nrc.gov)\n"
        "- US EIA, Nuclear explained (eia.gov); US DOE, Fission and Fusion: What is the Difference? (energy.gov)\n"
        "- LibreTexts, Tro, Chemistry: A Molecular Approach, 20.8 Converting Mass to Energy; US EPA, RadTown\n"
        "- Idaho National Laboratory, EBR-II; Argonne National Laboratory report ANL-6605\n"
        "- Orano, MOX, a fuel assembly made from recycled nuclear fuel (orano.group)\n"
        "- India: Department of Atomic Energy and PIB, Prototype Fast Breeder Reactor at Kalpakkam, 7 Apr 2026 (pib.gov.in)\n"
        "- US DOE, Nuclear Lifecycle Innovation Campuses, updated 9 Oct 2026 (energy.gov)\n"
        "- Singapore: MTI, 4 Aug 2026; MSE, 19 May 2026; gov.sg, 21 May 2026; NEA, Where to recycle e-waste (nea.gov.sg)\n"
        "- NASA Space Place, Where does the Sun get its energy? (spaceplace.nasa.gov)\n"
        "- MOE Primary Science syllabus: energy conversion (P6); NGSS 4-ESS3-1, 4-PS3-2, 4-PS3-4, 5-PS1-1; NCERT Curiosity, Class 8 Ch 7" + FOOT)
TAGS = ["nuclear energy", "used nuclear fuel", "nuclear waste", "recycling", "energy conversion", "chain reaction", "atoms", "heat energy",
        "kinetic energy", "electrical energy", "primary 6 science", "singapore", "india", "france", "science for kids", "theoneapp explored"]
OK = ("Teacher 11 Dec 2026 (relayed by the coordinator): 'go' for EP24; public Fri 18 Dec 2026, 8 am SGT, Shorts 12 pm and 4 pm. Dates are set "
      "by the coordinator (at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep24", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep24.mp4", "thumb": f"{H}/thumb_ep24.jpg", "captions": f"{H}/ep24.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep24-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Nuclear Waste Still Has Over 90% Of Its Energy?! #Shorts",
      "desc": ("Used nuclear fuel is taken out of a reactor after about five years, yet more than 90% of its energy is still inside! Be one tiny "
               "fuel pellet, the size of a pencil eraser: a neutron splits your atoms, a steady chain reaction makes heat, and then comes the "
               "choice: store it, or recycle it? (US Department of Energy, 5 Fast Facts about Spent Nuclear Fuel, 2022; EIA, Nuclear explained; "
               "Congressional Research Service R48364, 2025)" + WATCH + FOOT),
      "tags": ["nuclear energy", "used nuclear fuel", "chain reaction", "recycling", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep24-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Can You Recycle Nuclear Fuel? Some Countries Do! #Shorts",
      "desc": ("Some countries do! France has recycled used fuel into new fuel for more than 50 years. In April 2026, India's new reactor at "
               "Kalpakkam, in Tamil Nadu, started its first chain reaction, with fuel that uses plutonium recovered from India's used fuel. But "
               "recycling costs more, the plutonium must be guarded, and some waste is still left, so people still disagree. What do YOU think? "
               "(Orano; India's Department of Atomic Energy and PIB, 7 Apr 2026; Congressional Research Service R48364, 2025)" + WATCH + FOOT),
      "tags": ["nuclear energy", "recycling", "france", "india", "kalpakkam", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A battery recycling bin"), ("povDive", "Become a fuel pellet"), ("povAtom", "A neutron splits an atom"),
       ("povSplit", "A steady chain reaction"), ("povPlant", "Heat, steam, turbine, generator"), ("povUsed", "More than 90% of the energy left"),
       ("povPool", "Cooling in a deep pool"), ("povCask", "A steel-and-concrete cask"), ("povChoice", "Store it, or recycle it?"),
       ("worldUS", "The USA"), ("worldFR", "France recycles"), ("worldIN", "India's new reactor"), ("problems", "Why recycling is hard"),
       ("worldSG", "Singapore is studying"), ("scale", "People still disagree"), ("recap", "The textbook link"), ("try", "Try this with dominoes")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep24.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
