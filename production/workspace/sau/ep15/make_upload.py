"""ep15/make_upload.py: the captions (ep15.srt, short1.srt, short2.srt) from the timelines, ep15/upload_ep15.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep15_tl.json (the final cut), and ep15/app_moments.json (the videos.js moments).
NOTHING is uploaded here. Every entry is "hold": true (sau_upload.py uploads an entry only when it is named, e.g.
    python3 production/youtube/sau_upload.py sau-ep15 sau-ep15-s1 sau-ep15-s2) and carries the requested "at" (private until then). Made for Kids, as every TheOneApp, Explored video. The files are the renders in /dev/shm/ep15 (the root disk is small).
Schedule (teacher, 4 Dec 2026, relayed by the coordinator: "build make it live. EP 15 tomorrow 8am"): episode Sat 5 Dec 2026, Short 1 Sun 6 Dec,
Short 2 Mon 7 Dec, 8 am SGT (00:00Z); the episode in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". Upload only after the teacher has watched the render and said so.
    python3 ep15/make_upload.py   (from workspace/sau)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(H); OUT = "/dev/shm/ep15"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep15', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); out = []
    for i, c in enumerate(tv['caps'], 1): out.append(f"{i}\n{ts(c['t0'])} --> {ts(c['t1'])}\n{' '.join(w['t'] for w in c['w'])}\n")
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny: out.append(f"{len(out) + 1}\n{ts(ny['t0'])} --> {ts(ny['t1'] + 1.5)}\nNow you know!\n")
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep15_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("schoolField", "What's that mark on your arm?"), ("povShrink", "Be a white blood cell"), ("povRod", "A TB bacterium splits in two"),
         ("povVirus", "Measles viruses: far smaller"), ("news", "The news: TB and measles"), ("textbook", "The textbook link: is a virus alive?"),
         ("clinic", "Why no antibiotics for a cold?"), ("sgVaccine", "Vaccines and the mark on your arm"), ("sgCanteen", "Stop germs spreading"),
         ("try", "Try this: the germ size model")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
FOOT = ("\n\nTheOneApp, Explored: one real news story every Thursday, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "Virus vs Bacteria! Why Won't The Doctor Give Antibiotics For A Cold? | TheOneApp, Explored EP15"
desc = ("In December 2026, a Singapore documentary looked at how doctors and scientists keep familiar germs like tuberculosis (TB) and measles in "
        "check. Shrink down with Pip, Momo and Basil and BE a white blood cell on patrol in an air sac in your lungs: watch a TB bacterium grow and "
        "split in two, then meet measles viruses, so small that more than ten could line up along it, which can only make copies inside a body "
        "cell. Find out why antibiotics work on bacteria but not on viruses (so the doctor won't give them for a cold), what the small BCG mark on "
        "your arm is, and what you can do to stop germs spreading. Linked to Primary 3 (Diversity of living things: bacteria); the air sacs in "
        "your lungs come back in Primary 5 (the respiratory system). In Primary 5, the Health Promotion Board's school team gives some booster "
        "vaccines at school. Try this: the germ size model.\n\n" + "\n".join(ch) +
        "\n\nSources:\n"
        "- Communicable Diseases Agency (CDA), Measles (cda.gov.sg/public/diseases/measles)\n"
        "- CDA, Tuberculosis (cda.gov.sg/public/diseases/tuberculosis)\n"
        "- CDA, Vaccinations (cda.gov.sg/public/vaccinations)\n"
        "- MOH/CDA, National Childhood Immunisation Schedule, updated 1 April 2026\n"
        "- HealthHub, Bacillus Calmette-Guerin (BCG) Vaccine; Consume Antibiotics Responsibly; Child Health Booklet (healthhub.sg)\n"
        "- WHO fact sheets: Tuberculosis; Measles (who.int)\n"
        "- NHS: Antibiotics; Tuberculosis (nhs.uk)\n"
        "- CDC: Public Health Image Library 8438 (TB bacterium size); Pink Book chapter 13, Measles (virus size); Antibiotic Prescribing and Use (cdc.gov)\n"
        "- NHGRI Talking Glossary: Virus; Bacteria (genome.gov)\n"
        "- Tufts University School of Medicine, 15 Nov 2024: TB bacteria double about every 24 hours\n"
        "- CNA Insider, Outbreak, Parts 1 and 2 (December 2026)" + FOOT)
TAGS = ["virus", "bacteria", "virus vs bacteria", "germs", "tuberculosis", "TB", "measles", "antibiotics", "vaccine", "BCG", "white blood cell",
        "diversity of living things", "primary 3 science", "primary 5 science", "singapore", "theoneapp explored"]
OK = ("Teacher 4 Dec 2026 (relayed by the coordinator): 'build make it live. EP 15 tomorrow 8am'. Episode 5 Dec, Short 1 6 Dec, Short 2 7 Dec, "
      "8 am SGT. Not uploaded yet: this session's permission check refused YouTube access on 4 Dec.")
V = [{"id": "sau-ep15", "hold": True, "made_for_kids": True, "at": "2026-12-05T00:00:00Z", "file": f"{OUT}/ep15.mp4", "thumb": f"{H}/thumb_ep15.jpg", "captions": f"{H}/ep15.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep15-s1", "hold": True, "made_for_kids": True, "at": "2026-12-06T00:00:00Z", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "Is Every Germ Alive? Virus vs Bacteria #Shorts",
      "desc": ("Be a white blood cell in an air sac in your lungs. A TB bacterium grows and splits in two by itself. A measles virus is far smaller, "
               "and it can only make copies inside a body cell. Watch the full episode: " + TITLE.replace(" | ", " (") + ")" + FOOT),
      "tags": ["virus", "bacteria", "tuberculosis", "measles", "germs", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep15-s2", "hold": True, "made_for_kids": True, "at": "2026-12-07T00:00:00Z", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Why No Antibiotics For A Cold? #Shorts",
      "desc": ("Antibiotics work on bacteria, not on viruses, and colds and flu are caused by viruses. So antibiotics won't help you get better faster "
               "from a cold. Cover your cough with a tissue, and wash your hands with soap before you eat. Watch the full episode: "
               + TITLE.replace(" | ", " (") + ")" + FOOT),
      "tags": ["antibiotics", "virus", "bacteria", "common cold", "germs", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("povShrink", "Be a white blood cell"), ("povRod", "A TB bacterium splits in two"), ("povVirus", "Measles viruses"), ("news", "The news"),
       ("textbook", "The textbook link"), ("clinic", "Why no antibiotics for a cold?"), ("sgVaccine", "Vaccines"), ("sgCanteen", "Stop germs spreading"),
       ("try", "Try this")]
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", mom)
json.dump(V, open(f'{H}/upload_ep15.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc), 'chars (limit 5000)')
