"""ep27erp/make_upload.py: the captions (ep27erp.srt, short1.srt, short2.srt) from the timelines, ep24/upload_ep27erp.json (sau_upload.py's VIDEOS
format; it reads epNN/upload_epNN.json) with chapters timed from ep27erp_tl.json (the final cut), and ep24/app_moments.json (the videos.js moments).
As ep24/make_upload.py. NOTHING is uploaded here. Every entry is "hold": true and its "at" is "SET_BY_PARENT" (the coordinator sets the dates).
Made for Kids. The episode goes in "TheOneApp, Explored", the Shorts ONLY in "TheOneApp Shorts". The files are the renders in /dev/shm/ep27erp
(the root disk is small). Title, description and sources from ep27erp/SCRIPT.md sections 3, 5 and 6.
    python3 ep27erp/make_upload.py   (from workspace/sau)"""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__)); OUT = "/dev/shm/ep27erp"
def ts(x): x = max(0, x); return f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
for v in ('ep27erp', 'short1', 'short2'):
    tv = json.load(open(f'{H}/{v}_tl.json')); cs = [(c['t0'], c['t1'], ' '.join(w['t'] for w in c['w'])) for c in tv['caps']]
    ny = next((x for x in tv['segs'] if x['scene'] == 'nyk'), None)
    if ny and not any('now you know' in x.lower() for a, b, x in cs if a >= ny['t0'] - .5):
        cs.append((ny['t0'], min([ny['t1'] + 1.5] + [a - .05 for a, _, _ in cs if a > ny['t0']]), 'Now you know!'))
    out = [f"{k}\n{ts(a)} --> {ts(b)}\n{x}\n" for k, (a, b, x) in enumerate(sorted(cs), 1)]
    open(f'{H}/{v}.srt', 'w').write("\n".join(out)); print(v, 'srt', len(out), 'captions, END', tv['END'])
tl = json.load(open(f'{H}/ep27erp_tl.json')); T0 = {}
for s in tl['scenes']: T0.setdefault(s['scene'], s['t0'])
NAMES = [("coldOpen", "A car pays without stopping. How?"), ("answer", "Last time's answer, and the cameras"), ("welcome", "Today"),
         ("povDive", "Become a tiny radio message"), ("povRush", "Extra idea: the antenna"), ("povCircuit", "The unit's closed circuit"),
         ("povAnswer", "The car answers. BEEP!"), ("povPass", "Paid while still moving"), ("gantryOut", "Cameras are only the back-up"),
         ("erp2", "ERP 2: satellites from 1 January 2027"), ("worldIN", "India: FASTag"), ("worldUS", "The USA: E-ZPass and New York"),
         ("worldCA", "Canada: Highway 407 ETR"), ("cousins", "Cousins: the MRT card and a pet's microchip"),
         ("recap", "The textbook link: P5 circuits, P6 energy"), ("try", "Try this"), ("think", "Think about it")]
ch = []
for sc, name in NAMES:
    t = 0 if not ch else max(0, int(T0[sc] - .4)); ch.append(f"{t // 60}:{t % 60:02d} {name}")
# YouTube needs every chapter to be 10 s or more
st = [int(c.split()[0].split(':')[0]) * 60 + int(c.split()[0].split(':')[1]) for c in ch] + [int(tl['END'])]
short = [ch[i] for i in range(len(ch)) if st[i + 1] - st[i] < 10]; assert not short, short
FOOT = ("\n\nTheOneApp, Explored: one real news story every week, and the science from your textbook (Primary 3 to Primary 6, Singapore). "
        "The sister series of TheOneApp, Explained.\n\n#TheOneAppExplored #PrimaryScience #Singapore")
TITLE = "How Does ERP Work? Cars That Pay Without Stopping! | TheOneApp, Explored EP27"
desc = ("BEEP! A car drives under an ERP gantry in Singapore without stopping, and it still pays. How? Shrink down with Pip, Momo and Basil "
        "and BE a tiny radio message: leave the gantry's antenna as fast as light, get caught by the antenna of the small unit in the car, "
        "wake its closed circuit, and come back as the car's own number. The charge is paid, BEEP!, and the car never slows down. Then find "
        "out why the cameras are only the back-up, why ERP charges more at the busiest times, and what changes on 1 January 2027, when "
        "Singapore switches to ERP 2 and satellites take over from the big gantries (LTA). Then see the same radio trick around the world: "
        "FASTag in India, E-ZPass in the USA, New York City's Manhattan toll, and Highway 407 ETR in Canada. Plus your MRT card and a pet's "
        "microchip, which has no battery at all! Textbook links:\n"
        "- Singapore: Primary 5 (electrical systems: a closed circuit, a battery as the energy source), Primary 6 (energy conversion: "
        "chemical potential, electrical and sound energy). Radio waves, antennas and satellites are extra ideas.\n"
        "- USA, NGSS: 4-PS3-2, 4-PS3-4, 4-PS4-3.\n"
        "- India, NCERT Curiosity: Class 7 'Electricity: Circuits and their Components'.\n\n"
        "Try this: play the gantry game indoors. One person is the gantry; everyone else answers 'Who's there?' with a secret number, but "
        "only when asked!\n"
        "Road safety: cross only at crossings and never play near roads. Never take apart a gadget or its battery.\n\n"
        + "\n".join(ch) +
        "\n\nSources:\n"
        "- Ministry of Transport, Electronic Road Pricing (ERP), updated 2 Nov 2026 (mot.gov.sg)\n"
        "- LTA news releases: Singapore to Transition to ERP 2 from 1 January 2027, 7 Dec 2026; Road Traffic Act amendments for ERP 2, 3 Feb 2026; "
        "ERP 2.0 On-Board Unit installation, 23 Oct 2023 (lta.gov.sg)\n"
        "- LTA OneMotoring, Electronic Road Pricing (ERP), updated 7 Dec 2026; LTA, switching from IU to ERP 2.0's On-Board Unit brochure; "
        "LTA, OBU Starter Kit (onemotoring.lta.gov.sg)\n"
        "- Chin Kian-Keong and Chandrasekar Palanisamy (LTA), Road Pricing for Managing Traffic in Singapore, PIARC World Road Congress, 2011\n"
        "- NASA Science, Tour of the Electromagnetic Spectrum (science.nasa.gov); GPS.gov, How GPS Works\n"
        "- IHMCL (NHAI), Frequently Asked Questions on FASTag (nhai.gov.in)\n"
        "- E-ZPass Delaware, How it works (ezpassde.com); E-ZPass InterAgency Group (e-zpassgroup.org)\n"
        "- MTA, About the Congestion Relief Zone toll (mta.info); NYC311, congestion pricing\n"
        "- 407 ETR, Travel with us and FAQ (407etr.com)\n"
        "- NLB Infopedia, Ez-link card; SimplyGo FAQ (simplygo.com.sg)\n"
        "- American Veterinary Medical Association, Microchipping your pet, 2022 (avma.org); WSAVA microchip FAQ\n"
        "- MOE Primary Science syllabus: electrical systems (P5), energy conversion (P6); NGSS 4-PS3-2, 4-PS3-4, 4-PS4-3; "
        "NCERT Curiosity, Class 7 Ch 3" + FOOT)
TAGS = ["erp", "electronic road pricing", "erp 2", "radio waves", "antenna", "closed circuit", "battery", "energy conversion",
        "fastag", "e-zpass", "407 etr", "rfid", "primary 5 science", "primary 6 science", "singapore", "science for kids", "theoneapp explored"]
OK = ("Teacher chose the topic and the date (relayed by the coordinator, 11 Dec 2026): public Mon 21 Dec 2026, 8 am SGT, Shorts 12 pm and "
      "4 pm. Dates are set by the coordinator (at: SET_BY_PARENT). Not uploaded here: the coordinator uploads.")
WATCH = " Watch the full episode: " + TITLE.replace(" | ", " (") + ")"
V = [{"id": "sau-ep27erp", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/ep27erp.mp4", "thumb": f"{H}/thumb_ep27erp.jpg", "captions": f"{H}/ep27erp.srt",
      "playlist": "TheOneApp, Explored", "title": TITLE, "desc": desc, "tags": TAGS, "_ok": OK},
     {"id": "sau-ep27erp-s1", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short1.mp4", "thumb": f"{H}/thumb_short1.jpg", "captions": f"{H}/short1.srt",
      "playlist": "TheOneApp Shorts", "title": "How Does A Car Pay Without Stopping? #Shorts",
      "desc": ("A car drives under an ERP gantry without stopping, and still pays. How? Be a tiny radio message: leave the gantry's antenna, "
               "get caught by the antenna of the small unit in the car, and come back as the car's own number. BEEP! The charge is paid, and "
               "the car never slows down. (We draw the radio waves so you can see them; in real life they are invisible.) (LTA OneMotoring; "
               "LTA engineers, Road Pricing for Managing Traffic in Singapore, PIARC 2011; NASA Science, Tour of the Electromagnetic Spectrum)" + WATCH + FOOT),
      "tags": ["erp", "electronic road pricing", "radio waves", "antenna", "singapore", "shorts", "theoneapp explored"], "_ok": OK},
     {"id": "sau-ep27erp-s2", "hold": True, "made_for_kids": True, "at": "SET_BY_PARENT", "file": f"{OUT}/short2.mp4", "thumb": f"{H}/thumb_short2.jpg", "captions": f"{H}/short2.srt",
      "playlist": "TheOneApp Shorts", "title": "FASTag, E-ZPass, 407 ETR: The Same Radio Trick As ERP! #Shorts",
      "desc": ("Is ERP only in Singapore? India's FASTag sticker, the USA's E-ZPass transponder and Canada's Highway 407 ETR use the same "
               "radio trick: a reader at the road talks to a small device on the windscreen, and the toll comes off a linked account. On the "
               "407, a car without a transponder has its licence plate photographed, just like Singapore's ERP! (IHMCL/NHAI, FASTag FAQ; "
               "E-ZPass Delaware, How it works; 407etr.com)" + WATCH + FOOT),
      "tags": ["fastag", "e-zpass", "407 etr", "erp", "rfid", "india", "usa", "canada", "shorts", "theoneapp explored"], "_ok": OK}]
MOM = [("coldOpen", "A car pays without stopping"), ("answer", "Last time's answer"), ("povDive", "Become a tiny radio message"),
       ("povLaunch", "As fast as light"), ("povRush", "The unit's antenna"), ("povCircuit", "A closed circuit wakes up"),
       ("povAnswer", "The car's own number. BEEP!"), ("povPass", "Paid while still moving"), ("gantryOut", "Cameras are the back-up"),
       ("erp2", "ERP 2: satellites from 1 January 2027"), ("worldIN", "India's FASTag"), ("worldUS", "E-ZPass and New York City"),
       ("worldCA", "Canada's Highway 407 ETR"), ("cousins", "The MRT card and a pet's microchip"), ("recap", "The textbook link"),
       ("try", "Try the gantry game"), ("think", "Think about it")]
for _, w in MOM: assert not re.search(r"\b(no|not|mistake)\b", w, re.I), w
mom = [{"at": f"{int(T0[sc]) // 60}:{int(T0[sc]) % 60:02d}", "what": w} for sc, w in MOM]
json.dump({"len": f"{int(tl['END']) // 60}:{int(tl['END']) % 60:02d}", "moments": mom}, open(f'{H}/app_moments.json', 'w'), indent=1, ensure_ascii=False)
print("app moments:", len(mom))
for v in V:
    assert len(v['title']) <= 100 and len(v['desc'].encode()) < 5000 and '<' not in v['desc'] and '>' not in v['desc'], v['id']
json.dump(V, open(f'{H}/upload_ep27erp.json', 'w'), indent=1, ensure_ascii=False); print("\n".join(ch)); print(len(desc.encode()), 'bytes (limit 5000)')
