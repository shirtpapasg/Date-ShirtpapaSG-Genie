"""ep27erp/make_segments.py: writes ep27erp_segments.json, EP27 "How Does ERP Work? Cars That Pay Without Stopping!" (TheOneApp, Explored),
plus short1_segments.json ("How does a car pay without stopping?") and short2_segments.json ("Is ERP only in Singapore?").

BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep27erp/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP27-erp-road-pricing.md is identical). The spoken forms of section 2 are used where the script gives them
("ERP two" for ERP 2, "four-oh-seven ETR" for 407 ETR, years and numbers in words); build_tl27erp.py merges them back into the
caption forms ("ERP 2", "407 ETR", "2027", "99%"). Names Kokoro says wrongly (ERP, FASTag, Manhattan) are fixed in the voice step only
(ep27erp/voice27erp.py), never here. Format: the EP24 kit (ep24/make_segments.py). The journey (countdown -> povPop, the POP back in the
back seat) has NO music (teacher, 26 Nov 2026); a soft bed returns for the world tour and drops out under the turn (ERP 2) and the
Think-about-it.
    python3 ep27erp/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): evening on a Singapore expressway, the family car glides under an ERP gantry: BEEP!
  {"id": "c0", "scene": "coldOpen", "silent": 3.4, "sfx": [["traffic@-6", 0.0], ["ep09_tick@-12", 0.5], ["ep09_tick@-12", 0.9], ["pass_by@-10", 1.9], ["erp_beep", 2.55]]},
  {"id": "hook", "scene": "coldOpen", "lead": 0.85, "text": "That car just paid to use this road, without stopping. No toll booth, no coins. So how? And the same trick works in India, the USA and Canada!",
   "sfx": [["traffic@-10", 0.0], ["erp_beep", 0.1], ["ep03_coin@-6", "paid"], ["ep03_stamp@-8", "booth"], ["ep03_coin@-8", "coins"], ["pop", "how"], ["ping", "india"], ["ping", "usa"], ["ping", "canada"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Easy! A camera takes a photo of every car!", "sfx": [["jiggle@-6", 0.2], ["click", "photo"]]},
  # ---- LAST TIME'S ANSWER (EP26's Think-about-it), Basil's idea fixed first
  {"id": "answer", "scene": "answer", "text": "Not quite, Basil! The cameras are only the back-up. Last time, I asked: how does the gantry know? It sends out invisible radio waves. A small unit in the car picks them up and answers with its own number!",
   "sfx": [["ep03_stamp@-4", "quite"], ["ding", "asked"], ["radio_whoosh", "sends"], ["radio_whoosh@-4", "waves"], ["pop", "unit"], ["radio_whoosh", "answers"], ["sparkle", "number"]]},
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll become a tiny radio message, then visit India, the USA and Canada. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are one tiny radio message (Heart soft; NATURAL SOUND ONLY)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["traffic@-12", 0.0], ["hum@-10", 0.0], ["cable_zip@-4", 0.6], ["zap", 1.3], ["spark@-4", 1.8], ["sparkle@-6", 2.4]]},
  {"id": "j1", "scene": "povLaunch", "soft": True, "text": "You're a tiny radio message, leaving the gantry's antenna. Here's an extra idea: radio waves are invisible, and travel as fast as light!",
   "sfx": [["radio_whoosh", 0.0], ["radio_whoosh@-6", "leaving"], ["sparkle@-6", "extra"], ["radio_whoosh@-6", "invisible"], ["sun_whoosh@-6", "fast"]]},
  {"id": "j2", "scene": "povRush", "silent": 2.0, "sfx": [["rush@-6", 0.0], ["pass_by", 1.3]]},
  {"id": "j3", "scene": "povRush", "soft": True, "text": "In a flash, you reach the car. A small unit catches you with its antenna, a metal part that sends and receives radio waves.",
   "sfx": [["pass_by@-4", "flash"], ["ep03_clink", "catches"], ["sparkle@-6", "antenna"], ["radio_whoosh@-8", "sends"], ["radio_whoosh@-8", "receives"]]},
  {"id": "j4", "scene": "povCircuit", "silent": 2.0, "sfx": [["cable_zip@-4", 0.1], ["buzz@-14", 0.4]]},
  {"id": "j5", "scene": "povCircuit", "soft": True, "text": "Inside the unit, electric current flows through a closed circuit. The energy comes from the car's battery. Now the unit can answer!",
   "sfx": [["hum@-14", 0.0], ["cable_zip@-6", "current"], ["click", "closed"], ["power_up@-8", "battery"], ["ping", "answer"]]},
  {"id": "j6", "scene": "povAnswer", "silent": 1.8, "sfx": [["riser@-8", 0.0], ["radio_whoosh", 0.7]]},
  {"id": "j7", "scene": "povAnswer", "soft": True, "text": "It sends back a new radio message: its own number. Then the charge is paid, from a card in the unit, or from the family's account.", "hold": 0.7,
   "sfx": [["radio_whoosh", "sends"], ["ep09_tick", "own"], ["ep09_tick", "number"], ["ep03_coin@-4", "paid"], ["ep03_slide@-6", "card"], ["ding@-6", "account"], ["erp_beep", "end+0.25"]]},   # FIX 12 Dec 2026: no spoken "Beep!", the sound plays after the line
  {"id": "j8", "scene": "povPass", "silent": 1.6, "sfx": [["traffic@-8", 0.0], ["pass_by@-6", 0.3]]},
  {"id": "j9", "scene": "povPass", "soft": True, "text": "The car never slowed down. It was all over while it was still passing under the gantry!", "hold": 0.4,
   "sfx": [["traffic@-12", 0.0], ["radio_whoosh@-8", "over"], ["erp_beep@-6", "passing"], ["pass_by@-8", "gantry"]]},
  {"id": "j10", "scene": "povPop", "silent": 1.6, "sfx": [["spark@-4", 0.0], ["zap@-4", 0.35], ["pop", 0.6], ["ep09_tick@-12", 1.0], ["ep09_tick@-12", 1.4]]},
  # ---- BACK IN THE BACK SEAT (music stays out)
  {"id": "cam", "scene": "gantryOut", "text": "And the cameras? If a car has no working unit, or not enough money on its card, they photograph its number plate, and the owner pays later.",
   "sfx": [["ep03_stamp@-6", "cameras"], ["pop", "unit"], ["pop", "money"], ["click", "photograph"], ["flash@-14", "photograph+0.05"], ["ep03_slide", "later"]]},
  {"id": "why", "scene": "gantryOut", "text": "Why charge at all? To manage traffic. At the busiest times and places, the charge is higher, so some drivers pick another time or road, and traffic keeps moving.",
   "sfx": [["ding", "why"], ["ep09_tick", "busiest"], ["ep09_tick", "places"], ["pop", "higher"], ["whoosh", "another"], ["sparkle", "moving"]]},
  {"id": "momo1", "scene": "erp2", "who": "momo", "text": "Will the gantries always be there?", "sfx": [["pop", 0.2]]},
  # ---- THE TURN: ERP 2 (music out)
  {"id": "erp2", "scene": "erp2", "text": "Not for long! From the first of January twenty twenty-seven, Singapore switches to ERP two. A new on-board unit uses radio signals from satellites to know where the car is, and works out the charge itself. No big gantries needed!", "hold": 0.4,
   "sfx": [["stinger@-8", "long"], ["ding", "january"], ["reveal@-6", "switches"], ["pop", "on-board"], ["sparkle", "satellites"], ["radio_whoosh@-6", "know"], ["ep09_tick", "works"], ["ep09_tick", "charge"], ["whoosh", "needed"]]},
  {"id": "erp2b", "scene": "erp2", "text": "By the first of December twenty twenty-six, ninety-nine percent of the vehicles that need one had it.",
   "sfx": [["ding", "december"], ["sparkle", "ninety-nine"], ["pop", "had"]]},
  # ---- THE WORLD (a soft music bed)
  {"id": "in1", "scene": "worldIN", "text": "Other countries use the same trick! In India, cars, buses and trucks carry a FASTag sticker on the windscreen. At the toll plaza, a reader detects it, and the toll comes off the linked account, with barely a stop!",
   "sfx": [["whoosh", "other"], ["ping", "india"], ["pop", "cars"], ["pop", "buses"], ["pop", "trucks"], ["ep03_press", "sticker"], ["radio_whoosh@-6", "reader"], ["erp_beep@-6", "detects"], ["ep03_coin@-6", "account"], ["whoosh", "barely"]]},
  {"id": "us1", "scene": "worldUS", "text": "In the USA, millions of drivers use an E-ZPass transponder inside the windshield. An antenna at the toll reads it, and the toll comes off their account. It works in twenty states!",
   "sfx": [["whoosh", "usa"], ["ping", "usa+0.3"], ["pop", "transponder"], ["radio_whoosh@-6", "reads"], ["erp_beep@-6", "reads+0.4"], ["ep03_coin@-6", "account"], ["sparkle", "twenty"]]},
  {"id": "us2", "scene": "worldUS", "text": "And since January twenty twenty-five, drivers in New York City pay a toll to drive into the busiest part of Manhattan.",
   "sfx": [["ding", "january"], ["ping", "york"], ["whoosh", "manhattan"]]},
  {"id": "ca1", "scene": "worldCA", "text": "In Canada, Highway four-oh-seven ETR near Toronto has no toll booths at all. Sensors read a transponder. No transponder? Cameras photograph the licence plate, just like ERP's back-up!",
   "sfx": [["whoosh", "canada"], ["ping", "toronto"], ["ep03_stamp@-8", "booths"], ["radio_whoosh@-6", "sensors"], ["erp_beep@-6", "transponder"], ["click", "photograph"], ["flash@-14", "photograph+0.05"], ["ding", "back-up"]]},
  {"id": "momo2", "scene": "cousins", "who": "momo", "text": "So it's like tapping my card at the MRT gate?", "sfx": [["erp_beep@-6", "tapping+0.3"]]},
  {"id": "cous", "scene": "cousins", "text": "Yes, Momo! Your card has a tiny chip and an antenna, and it talks to the gate's reader by radio. And a pet's microchip has no battery at all! The vet's scanner sends a radio signal that wakes it up, and the chip answers with its number.", "hold": 0.4,
   "sfx": [["ding", "yes"], ["pop", "chip"], ["sparkle@-6", "antenna"], ["radio_whoosh@-6", "radio"], ["erp_beep@-8", "radio+0.4"], ["pop", "microchip"], ["ep03_stamp@-8", "battery"], ["radio_whoosh@-6", "sends"], ["sparkle", "wakes"], ["erp_beep@-6", "number"]]},
  # ---- TEXTBOOK LINKS (rule 2; rule 10)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Five, you learn that current flows in a closed circuit, with a battery as the energy source. In Primary Six, energy can be converted from one form to another: chemical potential energy in the car's battery becomes electrical energy, and the beep is sound energy.", "hold": 0.3,
   "sfx": [["ding", "five"], ["cable_zip@-8", "current"], ["click", "closed"], ["ding", "six"], ["pop", "chemical"], ["pop", "electrical"], ["erp_beep", "beep"], ["pop", "sound"]]},
  {"id": "pip2", "scene": "try", "who": "pip", "text": "And remember: cross only at crossings, never play near roads, and never take apart a gadget or its battery!", "sfx": [["ep09_tick", "crossings"], ["pop", "roads"], ["ep03_stamp@-6", "apart"]]},
  {"id": "try", "scene": "try", "text": "Great rule, Pip! Try the gantry game, indoors. One person is the gantry; everyone else is a car with a secret number. As you walk past, the gantry asks, ‘Who's there?’, and you answer with your number, but only when asked, like a pet's microchip!", "hold": 0.5,
   "sfx": [["ding", "great"], ["pop", "gantry"], ["pop", "secret"], ["footsteps@-10", "walk"], ["ping", "who's"], ["pop", "answer"], ["sparkle", "microchip"]]},
  {"id": "think", "scene": "think", "text": "Think about it! On Christmas Day, it's hot in Singapore but cold in New York. How can the same day be so different? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["sun_whoosh@-8", "hot"], ["wind@-12", "cold"], ["sparkle", "different"]]},
  {"id": "close", "scene": "close", "text": "So remember. The gantry sends radio waves, the unit answers with its number, and the charge is paid, without stopping. India, the USA and Canada use the same trick!", "hold": 0.4,
   "sfx": [["ding", "remember"], ["radio_whoosh@-6", "waves"], ["radio_whoosh@-6", "answers"], ["erp_beep", "paid"], ["pop", "india"], ["sparkle", "trick"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
BEDS = [["pad_wonder", "in1", "cous", -17], ["pad_wonder", "tb", "try", -16], ["pad_wonder", "close", "close", -15]]
NEXTQ = ["NEXT TIME", "On Christmas Day, it's hot in Singapore", "but cold in New York.", "How can the same day be so different?"]

spec = {"episode": "SAU EP27", "title": "How does ERP work? Cars that pay without stopping!",
        "tag": "🌏 TheOneApp, Explored · EP 27 · How ERP works",
        "intro": {"goals": [["📡", "Be a tiny radio message", "become"], ["🌏", "India, USA, Canada", "india"]]},
        "next": NEXTQ, "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["📡", "The gantry sends radio waves", "sends", 0, "#3a86ff"], ["🔢", "The unit answers with its number", "answers", 0, "#2d6a4f"], ["🌏", "Same trick: India, USA, Canada", "india", 0, "#e85d04"]]},
        "kws": [["answer", "radio", "RADIO WAVES", "#3a86ff"], ["j3", "antenna", "ANTENNA", "#7b2cbf"], ["j5", "closed", "CLOSED CIRCUIT", "#e85d04"],
                ["erp2", "satellites", "SATELLITE", "#0077b6"], ["tb", "electrical", "ELECTRICAL ENERGY", "#2d6a4f"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("cam")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
assert not any(ids.index(b[1]) <= ids.index(x) <= ids.index(b[2]) for b in BEDS for x in ("erp2", "erp2b", "think")), "music out under the turn and the think"
assert E0["think"]["text"] == "Think about it! On Christmas Day, it's hot in Singapore but cold in New York. How can the same day be so different? Answer next time!"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
json.dump(spec, open(f"{H}/ep27erp_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep27erp_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = dict(E["sub"])
S1 = [{"id": "q1", "scene": "qcard", "text": "A car drives under a gantry without stopping, and still pays. How?", "new": True, "sfx": [["erp_beep@-6", "pays"], ["pop", "how"]]},
      ep("j0", silent=2.0, sfx=[["hum@-10", 0.0], ["cable_zip@-4", 0.2], ["zap", 0.8], ["sparkle@-6", 1.5]]),
      ep("j1", id="j1s", text="You're a tiny radio message, leaving the gantry's antenna.", new_cut=True, sfx=[["radio_whoosh", 0.0], ["radio_whoosh@-6", "leaving"]]),
      ep("j3"), ep("j7", hold=0.6), ep("j9"), WATCH, NYK_S, SUB_S]
S2 = [{"id": "q2", "scene": "qcard", "text": "Do other countries have cars that pay without stopping?", "new": True, "sfx": [["ping", "countries"], ["pop", "stopping"]]},
      ep("in1", id="in1s", text="In India, cars, buses and trucks carry a FASTag sticker on the windscreen. At the toll plaza, a reader detects it, and the toll comes off the linked account, with barely a stop!", new_cut=True,
         sfx=[["ping", "india"], ["pop", "cars"], ["pop", "buses"], ["pop", "trucks"], ["ep03_press", "sticker"], ["radio_whoosh@-6", "reader"], ["erp_beep@-6", "detects"], ["ep03_coin@-6", "account"], ["whoosh", "barely"]]),
      ep("us1"),
      ep("ca1", id="ca1s", text="In Canada, Highway four-oh-seven ETR near Toronto has no toll booths at all. Sensors read a transponder. No transponder? Cameras photograph the licence plate, just like Singapore's ERP!", new_cut=True,
         sfx=[["whoosh", "canada"], ["ping", "toronto"], ["ep03_stamp@-8", "booths"], ["radio_whoosh@-6", "sensors"], ["erp_beep@-6", "transponder"], ["click", "photograph"], ["flash@-14", "photograph+0.05"], ["ding", "erp"]]),
      WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "How does a car pay without stopping?", [["j3", "antenna", "ANTENNA", "#7b2cbf"]]),
                            ("short2", S2, "Is ERP only in Singapore?", [])):
    json.dump({"episode": f"SAU EP27 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.35 if s.get("soft") else 2.9 if s.get("who") else 2.6
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0
    for s in segs: t += est(s) + .55
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate)")
