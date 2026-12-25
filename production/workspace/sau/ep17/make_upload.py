"""ep17/make_upload.py: the captions (ep17.srt, short1.srt, short2.srt) from the timelines, ep17/upload_ep17.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep17_tl.json (the final cut), and ep17/app_moments.json (the videos.js moments).
NOTHING is uploaded here (the coordinator uploads). Every entry is "hold": true (sau_upload.py uploads an entry only when it is named, e.g.
    python3 production/youtube/sau_upload.py sau-ep17 sau-ep17-s1 sau-ep17-s2) and carries the requested "at" (private until then). Made for
Kids, as every TheOneApp, Explored video. The files are the renders in /dev/shm/ep17 (the root disk is small).
Schedule (teacher, 4 Dec 2026, relayed by the coordinator: "go EP 15 & EP 16 ... build make it live. EP 15 tomorrow 8am, EP17 will be aired
next Wednesday 8am"): episode Wed 9 Dec 2026, Short 1 Thu 10 Dec, Short 2 Fri 11 Dec, 8 am SGT (00:00Z); the episode in "TheOneApp, Explored",
the Shorts ONLY in "TheOneApp Shorts".
    python3 ep17/make_upload.py   (from workspace/sau)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(H); OUT = "/dev/shm/ep17"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep17', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    # EP17: the like-and-subscribe line follows "Now you know!", so its caption ends before the next one and the list is sorted by time
    if ny: cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep17_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("voidDeck", "Tiny animals in the moss?"), ("answer", "Last time's answer: dengue"), ("povShrink", "Be a water bear"),
         ("povDry", "The moss dries out"), ("povTun", "Curl up into a tun"), ("povRain", "Then, rain!"), ("news", "The news: water bears and Mars"),
         ("mars", "What Mars is like"), ("lab", "The test in a lab on Earth and its results"), ("thousand", "1,000 years on Mars?"),
         ("textbook", "The textbook link: living things respond"), ("adapt", "Adaptations"), ("sgMoss", "Water bears in Singapore"),
         ("try", "Try this: the raisin test")]
ch = []
# YouTube needs 10 s or more per chapter: "results" (9 s) is inside the lab chapter
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Water Bears! Could This Tiny Animal Survive On Mars? | TheOneApp, Explored EP17"
desc = ("In December 2026, scientists tested whether a tiny animal that lives in moss could survive on Mars. Shrink down with Pip, Momo and Basil "
        "and BE a water bear: walk through the moss forest on a void deck wall, dry out into a tun when the Sun bakes the moss, and wake up when "
        "the rain comes. Then see what happened when scientists put nearly 6,000 dried water bears into Mars-like conditions in a lab on Earth: "
        "the Mars-like air did not harm them, strong radiation did, and a model estimates that a tun kept out of ultraviolet light might last "
        "more than 1,000 years on Mars (an estimate: no water bear has been to Mars). Linked to Primary 3 (living things need water, food and "
        "air, and respond to changes in the environment) and Primary 6 (adaptations: adapt and survive, move to other places, or die). "
        "Try this: the raisin test.\n\n" + "\n".join(ch) +
        "\n\nSources:\n"
        "- Penn State News, 2 Dec 2026: Dehydrated 'water bears' may be able to survive a millennium on Mars (psu.edu)\n"
        "- Bakermans, Palmer, Beblo-Vranesevic, Rettberg, Vecchi and Pearce, Survival of Anhydrobiotic Tardigrade Ramazzottius cf. varieornatus "
        "after Exposure to Martian Environmental Conditions, Astrobiology (2026), doi 10.1177/15311074261507683\n"
        "- Phys.org, 2 Dec 2026 (provided by Pennsylvania State University)\n"
        "- Natural History Museum, London: Life in Earth's most extreme environments; Life in soil (nhm.ac.uk)\n"
        "- SERC, Carleton College, Microbial Life: Tardigrades (Water Bears)\n"
        "- NASA JPL, 14 Sep 2000: Experiment Shows Mars Needs to Take Antioxidants for Life (jpl.nasa.gov)\n"
        "- MOE Primary Science syllabus: Diversity of living things (P3), Adaptations (P6)\n"
        "- Last time's answer: NEA, Dengue (nea.gov.sg)" + FOOT)
TAGS = ["water bear", "tardigrade", "tun", "mars", "moss", "survive", "drying out", "evaporation", "adaptations", "living things",
        "respond to changes", "space science", "primary 3 science", "primary 6 science", "singapore", "theoneapp explored"]
OK = ("Teacher 4 Dec 2026 (relayed by the coordinator): 'go EP 15 & EP 16. Skip water bear and make it EP 17' and 'build make it live ... "
      "Then EP 17 11/12, Saturday 8am'; 5 Dec: Sat 12 Dec confirmed. Episode Sat 12 Dec, Short 1 Sun 13 Dec, Short 2 Mon 14 Dec, 8 am SGT. "
      "Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep17", "hold": True, "made_for_kids": True, "at": "2026-12-12T00:00:00Z", "file": f"{OUT}/ep17.mp4", "thumb": f"{H}/thumb_ep17.jpg", "captions": f"{H}/ep17.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep17-s1", "hold": True, "made_for_kids": True, "at": "2026-12-13T00:00:00Z", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "This Animal Dries Up… Then Wakes Up! #Shorts",
      "desc": ("Be a water bear, an animal no bigger than a full stop, living in the moss on a void deck wall. When the moss dries out, you pull in "
               "your legs and dry into a tun. When the rain comes, you wake up and walk away. (Natural History Museum, London; SERC, Carleton College)" + WATCH + FOOT),
      "tags": ["water bear", "tardigrade", "tun", "moss", "drying out", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep17-s2", "hold": True, "made_for_kids": True, "at": "2026-12-14T00:00:00Z", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Could A Water Bear Survive On Mars? #Shorts",
      "desc": ("In a 28-day test in a lab on Earth, scientists put nearly 6,000 dried water bears into Mars-like conditions. The Mars-like air did "
               "not harm them, but strong radiation did. A model estimates a tun kept out of ultraviolet light might last more than 1,000 years on "
               "Mars. That is an estimate: no water bear has been to Mars. (Penn State News, 2 Dec 2026; Bakermans et al., Astrobiology 2026)" + WATCH + FOOT),
      "tags": ["water bear", "tardigrade", "mars", "space science", "experiment", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("povShrink", "Be a water bear"), ("povDry", "The moss dries out"), ("povTun", "Curl up into a tun"), ("povRain", "Then, rain!"),
       ("news", "The news"), ("mars", "What Mars is like"), ("lab", "The lab test"), ("results", "The results"), ("thousand", "1,000 years on Mars?"),
       ("textbook", "The textbook link"), ("adapt", "Adaptations"), ("sgMoss", "Water bears in Singapore"), ("try", "Try this")]
import re
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", mom)
json.dump(V, open(f'{H}/upload_ep17.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc), 'chars (limit 5000)')
