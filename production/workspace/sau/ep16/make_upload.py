"""ep16/make_upload.py: the captions (ep16.srt, short1.srt, short2.srt) from the timelines, ep16/upload_ep16.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep16_tl.json (the final cut), and ep16/app_moments.json (the videos.js moments).
NOTHING is uploaded here (the coordinator uploads). Every entry is "hold": true (sau_upload.py uploads an entry only when it is named, e.g.
    python3 production/youtube/sau_upload.py sau-ep16 sau-ep16-s1 sau-ep16-s2) and carries the requested "at" (private until then). Made for
Kids, as every TheOneApp, Explored video. The files are the renders in /dev/shm/ep16 (the root disk is small).
Schedule (teacher, 4 Dec 2026, relayed by the coordinator: "go EP 15 & EP 16 ... build make it live. EP 15 tomorrow 8am, EP16 will be aired
next Wednesday 8am"): episode Wed 9 Dec 2026, Short 1 Thu 10 Dec, Short 2 Fri 11 Dec, 8 am SGT (00:00Z); the episode in "TheOneApp, Explored",
the Shorts ONLY in "TheOneApp Shorts".
    python3 ep16/make_upload.py   (from workspace/sau)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); SAU = os.path.dirname(H); OUT = "/dev/shm/ep16"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep16', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); out = []
    for i, c in enumerate(tv['caps'], 1): out.append(f"{i}\n{ts(c['t0'])} --> {ts(c['t1'])}\n{' '.join(w['t'] for w in c['w'])}\n")
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny: out.append(f"{len(out) + 1}\n{ts(ny['t0'])} --> {ts(ny['t1'] + 1.5)}\nNow you know!\n")
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep16_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("dusk", "What did the fruit bat drop?"), ("povShrink", "Be a mango on a tree"), ("povBat", "A flying fox lands"),
         ("povFall", "Down into a pig pen"), ("news", "The news: a 1999 mystery"), ("caseFile", "The case file: clues and suspects"),
         ("newVirus", "A new virus: Nipah"), ("caseClosed", "How Singapore stopped it"), ("dengue", "The textbook link: dengue and mosquitoes"),
         ("lifeCycle", "A mosquito's life cycle"), ("habitat", "Habitats and deforestation"), ("sgBats", "Fruit bats in Singapore"),
         ("sgHabits", "Break the chain"), ("try", "Try this: draw the chains")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "The Fruit Bat Mystery! How Did A Virus Get From Bats To People? | TheOneApp, Explored EP16"
desc = ("In December 2026, a Singapore documentary told how doctors here solved a virus mystery in 1999. Shrink down with Pip, Momo and Basil "
        "and BE a mango on a tree at a pig farm: meet a flying fox, take a tumble into a pig pen, and see how a virus can travel from a fruit bat "
        "to a pig without the bat ever meeting the pig. Then follow the case file: the first suspect, the new virus called Nipah, and how "
        "Singapore broke the chain by stopping live pig imports. Find out how dengue is carried by Aedes mosquitoes, why Singapore's fruit bats "
        "are good neighbours (they pollinate flowers and spread seeds, so just watch, never touch), and what you can do. Linked to Primary 3 "
        "(Life cycles of animals: the mosquito) and Primary 6 (Man's impact on the environment: deforestation and habitats). Try this: draw "
        "the chains and break them.\n\n" + "\n".join(ch) +
        "\n\nSources:\n"
        "- WHO fact sheets: Nipah virus (29 Jan 2026); Zoonoses (1 Dec 2026); Japanese encephalitis; Dengue and severe dengue (who.int)\n"
        "- WHO Disease Outbreak News, April and May 1999\n"
        "- Ministry of Health Singapore, joint press releases, 19 and 30 March 1999 (moh.gov.sg)\n"
        "- US CDC: MMWR, Update: Outbreak of Nipah Virus, Malaysia and Singapore, 1999; About Nipah Virus (cdc.gov)\n"
        "- NEA: Prevent Aedes mosquito breeding; Project Wolbachia (nea.gov.sg)\n"
        "- gov.sg: Stop Dengue Now with B-L-O-C-K\n"
        "- NParks (Animal and Veterinary Service): Bats (avs.nparks.gov.sg)\n"
        "- Pulliam et al., J. R. Soc. Interface 9(66), 89-101 (2012): mango trees beside the pig pens\n"
        "- CNA Insider, Outbreak, Part 1 (December 2026)" + FOOT)
TAGS = ["fruit bat", "flying fox", "nipah virus", "virus", "zoonosis", "animals to people", "dengue", "aedes mosquito", "mosquito life cycle",
        "stagnant water", "habitat", "deforestation", "life cycles", "primary 3 science", "primary 6 science", "singapore", "theoneapp explored"]
OK = ("Teacher 4 Dec 2026 (relayed by the coordinator): 'go EP 15 & EP 16 ... build make it live. EP 15 tomorrow 8am, EP16 will be aired next "
      "Wednesday 8am'. Episode Wed 9 Dec, Short 1 Thu 10 Dec, Short 2 Fri 11 Dec, 8 am SGT. Not uploaded here: the coordinator uploads.")
V = [{"id": "sau-ep16", "hold": True, "made_for_kids": True, "at": "2026-12-09T00:00:00Z", "file": f"{OUT}/ep16.mp4", "thumb": f"{H}/thumb_ep16.jpg", "captions": f"{H}/ep16.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep16-s1", "hold": True, "made_for_kids": True, "at": "2026-12-10T00:00:00Z", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "How Did A Virus Get From A Bat To A Pig? #Shorts",
      "desc": ("Be a mango on a tree at a pig farm. A flying fox nibbles you and lets you drop into a pig pen, and a pig gobbles you up. That is how "
               "a virus got from a fruit bat to a pig, without the bat ever meeting the pig. Watch the full episode: " + TITLE.replace(" | ", " (") + ")" + FOOT),
      "tags": ["fruit bat", "flying fox", "nipah virus", "virus", "pig", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep16-s2", "hold": True, "made_for_kids": True, "at": "2026-12-11T00:00:00Z", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "Singapore's 1999 Virus Mystery! #Shorts",
      "desc": ("In 1999, Singapore's doctors first suspected a mosquito virus, but the tests said no. It was a new virus, Nipah, that lives in "
               "fruit bats. Singapore stopped bringing in live pigs, and the case was closed. Watch the full episode: " + TITLE.replace(" | ", " (") + ")" + FOOT),
      "tags": ["nipah virus", "1999", "virus", "singapore", "disease detective", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("povShrink", "Be a mango"), ("povBat", "A flying fox lands"), ("povFall", "Down into a pig pen"), ("news", "The news"),
       ("caseFile", "The case file"), ("newVirus", "A new virus: Nipah"), ("caseClosed", "How Singapore stopped it"), ("dengue", "The textbook link"),
       ("lifeCycle", "A mosquito's life cycle"), ("habitat", "Habitats"), ("sgBats", "Fruit bats in Singapore"), ("sgHabits", "Break the chain"),
       ("try", "Try this")]
import re
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", mom)
json.dump(V, open(f'{H}/upload_ep16.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc), 'chars (limit 5000)')
