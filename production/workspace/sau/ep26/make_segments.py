"""ep26/make_segments.py: writes ep26_segments.json, EP26 "How Does A Mosquito Find You In The Dark?! Be A Mosquito!" (TheOneApp, Explored),
plus short1_segments.json ("How does a mosquito find you, even in the dark?") and short2_segments.json ("Why does Singapore let out more
mosquitoes?").

BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep26/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP26-dengue-mosquito.md is identical). Names Kokoro says wrongly are fixed in the voice step only (ep26/voice26.py),
never here. Format: the EP24 kit (ep24/make_segments.py). The journey (countdown -> povPop, the pop back at the HDB corridor) has NO
music (teacher, 26 Nov 2026); a soft bed returns for Wolbachia and the world tour, never under the B-L-O-C-K steps.
    python3 ep26/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): an HDB corridor, late afternoon; the pupil waters a potted plant; water trickles into the flowerpot plate; a faint bzzz
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "hold": 0.6, "sfx": [["hum@-16", 0.0], ["rumble@-20", 0.2], ["drip@-6", 1.0], ["drip@-8", 1.6], ["ep09_buzz@-14", 2.3], ["whoosh@-10", 3.1], ["ep09_buzz@-6", 3.3]]},
  {"id": "hook", "scene": "coldOpen", "text": "That little bit of water in the flowerpot plate can become a mosquito nursery! And the mosquito that grows there can find you by your breath. So how do we stop it?",
   "sfx": [["drip", "water"], ["sparkle@-6", "nursery"], ["breath@-8", "breath"], ["ping", "stop"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Easy! Mosquitoes only come out at night. In the daytime, I'm safe!", "sfx": [["jiggle@-6", 0.2], ["whoosh@-8", "daytime"]]},
  # ---- LAST TIME'S ANSWER (EP25's Think-about-it), Basil's idea fixed first
  {"id": "answer", "scene": "answer", "text": "Not quite, Basil! The Aedes mosquito, which can spread a disease called dengue, bites mostly in the daytime. And last time's question: how can a mosquito find you, even in the dark? You breathe out a gas called carbon dioxide, and a mosquito senses it from more than nine metres away. Closer up, it smells your skin, and feels your warmth.",
   "sfx": [["ep03_stamp@-4", "quite"], ["sun_whoosh@-8", "daytime"], ["ding", "question"], ["breath@-6", "breathe"], ["pop", "nine"], ["ep07_sniff@-6", "smells"], ["sparkle@-6", "warmth"]]},
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll become a mosquito, from egg to grown-up, and see how Singapore, India and the USA fight back. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are one mosquito egg (Heart soft; NATURAL SOUND ONLY)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["hum@-14", 0.0], ["whoosh", 0.5], ["space_warp", 1.1], ["sparkle", 2.2], ["drip@-6", 2.6]]},
  {"id": "j1", "scene": "povEgg", "soft": True, "text": "You're one tiny mosquito egg, stuck to the wet wall of a flowerpot plate, just above the water.",
   "sfx": [["drip@-10", 0.0], ["pop", "egg"], ["ep03_clink@-8", "stuck"], ["drip@-6", "water"]]},
  {"id": "j2", "scene": "povSplash", "silent": 2.0, "sfx": [["splash", 0.1], ["pipe_rush@-8", 0.3], ["ep05_gulp@-6", 1.0], ["underwater@-6", 1.2]]},
  {"id": "j3", "scene": "povHatch", "soft": True, "text": "When water covers you, you hatch! Now you're a larva, a wriggler. You wriggle near the water's surface, and grow fast.",
   "sfx": [["underwater@-12", 0.0], ["ep05_crack@-6", "hatch"], ["bubble@-6", "larva"], ["squeeze@-10", "wriggle"], ["bubble@-8", "surface"], ["sparkle@-8", "grow"]]},
  {"id": "j5", "scene": "povPupa", "soft": True, "text": "In about four days, you become a pupa. You don't eat. You float near the surface, and change.",
   "sfx": [["underwater@-14", 0.0], ["ep09_tick", "about"], ["ep09_tick", "four"], ["ding@-6", "pupa"], ["bubble@-8", "float"], ["sparkle@-6", "change"]]},
  {"id": "j6", "scene": "povEmerge", "silent": 2.0, "sfx": [["ep05_crack", 0.2], ["squeeze@-6", 0.6], ["ep09_wings@-6", 1.3]]},
  {"id": "j7", "scene": "povEmerge", "soft": True, "text": "Two days later, you climb out as an adult, and fly! Egg to adult in about a week. And you're a female.",
   "sfx": [["ep09_wings@-6", "fly"], ["whoosh", "fly+0.2"], ["ding", "week"], ["sparkle", "female"]]},
  {"id": "j8", "scene": "povNeed", "soft": True, "text": "Males drink only plant juices. But you need blood, to make your eggs. So you go looking for a person.",
   "sfx": [["ep09_buzz@-14", 0.0], ["ep06_slurp@-8", "juices"], ["pop", "eggs"], ["whoosh@-6", "looking"]]},
  {"id": "j9", "scene": "povHunt", "silent": 2.0, "sfx": [["ep09_buzz@-10", 0.0], ["wind@-14", 0.2], ["whirr@-16", 0.6]]},
  {"id": "j10", "scene": "povHunt", "soft": True, "text": "Then you sense it: carbon dioxide, breathed out by someone nearby. Follow it!",
   "sfx": [["ep09_buzz@-12", 0.0], ["ep07_exhale@-6", "carbon"], ["sparkle@-8", "breathed"], ["whoosh", "follow"]]},
  {"id": "j11", "scene": "povClose", "silent": 1.6, "sfx": [["ep09_buzz@-8", 0.0], ["rumble@-12", 0.3], ["riser@-10", 0.5]]},
  {"id": "j12", "scene": "povClose", "soft": True, "text": "Closer up, you smell skin, and feel warmth. There! A warm arm!",
   "sfx": [["ep09_buzz@-8", 0.0], ["ep07_sniff@-4", "smell"], ["sun_whoosh@-8", "warmth"], ["ep09_buzz@-4", "there"]]},
  {"id": "j13", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-6", 0.0], ["pop", 0.55], ["hum@-16", 0.7], ["ep09_buzz@-18", 0.9]]},
  # ---- BACK AT THE CORRIDOR (music stays out)
  {"id": "pip1", "scene": "corridor", "who": "pip", "text": "Phew, no bite! And it all started in one little flowerpot plate!", "sfx": [["pop", "flowerpot"]]},
  {"id": "momo1", "scene": "corridor", "who": "momo", "text": "Then why don't we just stop the water?", "sfx": [["drip@-6", 0.3]]},
  # ---- THE TURN
  {"id": "turn", "scene": "turn", "text": "Exactly! Aedes mosquitoes breed in clean, stagnant water, even as little as a twenty-cent coin. No water, no new mosquitoes!", "hold": 0.6,
   "sfx": [["riser@-8", 0.0], ["drip", "stagnant"], ["ep03_coin", "coin"], ["splash@-6", "no"], ["tada@-4", "mosquitoes#2"]]},
  # ---- SINGAPORE: B-L-O-C-K (no music)
  {"id": "sg1", "scene": "wipeout", "text": "In Singapore, NEA, the National Environment Agency, asks every home to do the Mozzie Wipeout, at least once a week. B: break up hardened soil in plant pots. L: lift and empty flowerpot plates. O: overturn pails. C: change the water in vases. K: keep roof gutters clear.",
   "sfx": [["whoosh", "singapore"], ["ep03_stamp@-6", "wipeout"], ["ding", "week"], ["ep05_crack@-8", "break"], ["splash@-8", "empty"], ["thud@-6", "overturn"], ["drip", "change"], ["whoosh@-6", "keep"]]},
  # ---- WOLBACHIA (a soft music bed returns)
  {"id": "sg2", "scene": "wolbachia", "text": "And Singapore has a second trick: more mosquitoes!", "sfx": [["reveal@-6", "trick"], ["ep09_swarm@-10", "more"]]},
  {"id": "basil2", "scene": "wolbachia", "who": "basil", "text": "More mosquitoes?! They'll bite everyone!", "sfx": [["jiggle@-6", 0.2]]},
  {"id": "sg3", "scene": "wolbachia", "text": "Not these! Project Wolbachia releases male mosquitoes, carrying a natural bacterium called Wolbachia. Males don't bite. When they mate with wild females, the eggs don't hatch. By October twenty twenty-six, it covered more than half of all homes in Singapore, and in release areas, the risk of dengue fell by more than seventy per cent.",
   "sfx": [["ep03_stamp@-6", "these"], ["ep09_swarm@-8", "releases"], ["sparkle", "bacterium"], ["pop", "don't"], ["ep09_tick", "hatch"], ["ding", "october"], ["lamp_click", "half"], ["tada@-6", "seventy"]]},
  # ---- INDIA
  {"id": "in1", "scene": "worldIN", "text": "In India, dengue mosquitoes can breed in water coolers and tanks at home. India's National Center for Vector Borne Diseases Control says: once a week, empty, scrub and dry coolers and containers, and cover water tanks.",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["whirr@-10", "coolers"], ["splash@-6", "empty"], ["squeeze@-8", "scrub"], ["thud@-6", "cover"]]},
  # ---- THE USA
  {"id": "us1", "scene": "worldUS", "text": "In the USA, the same Aedes mosquito lives in the Florida Keys. In June twenty twenty-five, the Florida Keys Mosquito Control District released male Wolbachia mosquitoes there too. And the US CDC says: once a week, empty and scrub, turn over, cover, or throw out anything that holds water.",
   "sfx": [["whoosh", "usa"], ["ping", "keys"], ["ep09_swarm@-10", "released"], ["ding", "cdc"], ["splash@-8", "empty"], ["thud@-6", "turn"], ["pop", "cover"], ["ep03_clank@-8", "throw"]]},
  {"id": "pip2", "scene": "worldUS", "who": "pip", "text": "Three countries, one rule: stop the water, every week!", "sfx": [["splash@-8", "stop"], ["ding", "week"]]},
  # ---- TEXTBOOK LINKS (rule 2; rule 10)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Three, you learn that the mosquito has four stages in its life cycle: the egg, the larva, the pupa and the adult. And in Primary Six, you learn about populations. When fewer eggs hatch, the mosquito population gets smaller.", "hold": 0.3,
   "sfx": [["ding", "three"], ["pop", "egg"], ["pop", "larva"], ["pop", "pupa"], ["pop", "adult"], ["ding", "six"], ["ep09_tick", "fewer"], ["ep09_tick", "smaller"]]},
  {"id": "try", "scene": "try", "text": "Try this, with a grown-up! Go on a water hunt at home. Tip out the water in flowerpot plates, pails and vases, and scrub the sides, where eggs stick. Leave anything up high to grown-ups. Every week!", "hold": 0.4,
   "sfx": [["pop", "try"], ["splash@-8", "tip"], ["squeeze@-8", "scrub"], ["ding", "every"]]},
  {"id": "think", "scene": "think", "text": "Think about it! A car drives under an ERP gantry without stopping, but it still pays. How does the gantry know? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["pass_by@-4", "drives"], ["ep03_beep@-8", "pays"], ["sparkle", "know"]]},
  {"id": "close", "scene": "close", "text": "So remember. A mosquito grows up in a little water, and the female finds you by your breath, smell and warmth. So every week, stop the water! From one flowerpot plate, to whole countries fighting back!", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "grows"], ["pop", "female"], ["pop", "every"], ["splash@-8", "stop"], ["sparkle", "countries"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
BEDS = [["pad_wonder", "sg2", "pip2", -17], ["pad_wonder", "tb", "close", -15]]

spec = {"episode": "SAU EP26", "title": "How does a mosquito find you in the dark?! Be a mosquito!",
        "tag": "🌏 TheOneApp, Explored · EP 26 · Dengue mosquitoes",
        "intro": {"goals": [["🥚", "Become a mosquito", "become"], ["👃", "How it finds you", "grown-up"], ["🌏", "Singapore, India, USA fight back", "singapore"]]},
        "next": ["NEXT TIME", "A car drives under an ERP gantry", "without stopping, but it still pays.", "How does the gantry know?"],
        "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🥚", "It grows up in a little water", "grows", 0, "#2d6a4f"], ["👃", "The female finds you by breath, smell and warmth", "female", 0, "#3a86ff"], ["💧", "Every week, stop the water", "every", 0, "#e85d04"]]},
        "kws": [["answer", "carbon", "CARBON DIOXIDE", "#0077b6"], ["j3", "larva", "LARVA", "#b5651d"], ["j5", "pupa", "PUPA", "#7a5a3c"],
                ["turn", "stagnant", "STAGNANT WATER", "#2a9d8f"], ["tb", "life", "LIFE CYCLE", "#2d6a4f"], ["tb", "population", "POPULATION", "#7b2cbf"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("pip1")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
assert not any(ids.index(b[1]) <= ids.index("sg1") <= ids.index(b[2]) for b in BEDS), "no music under B-L-O-C-K"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
json.dump(spec, open(f"{H}/ep26_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep26_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
S1 = [{"id": "q1", "scene": "qcard", "text": "How does a mosquito find you, even in the dark?", "new": True},
      ep("j6", id="j0s", silent=2.0, sfx=[["ep05_crack", 0.15], ["squeeze@-6", 0.5], ["ep09_wings@-6", 1.2]]),
      ep("j7", id="j7s", text="You climb out as an adult, and fly! And you're a female.", new_cut=True, sfx=[["ep09_wings@-6", "fly"], ["whoosh", "fly+0.2"], ["sparkle", "female"]]),
      ep("j8"), ep("j10"), ep("j12"), ep("j13"), WATCH, NYK_S, SUB_S]
S2 = [{"id": "q2", "scene": "qcard", "text": "Why does Singapore let out more mosquitoes?", "new": True},
      ep("sg3", id="sg3s", text="Project Wolbachia releases male mosquitoes, carrying a natural bacterium called Wolbachia. Males don't bite. When they mate with wild females, the eggs don't hatch.", new_cut=True,
         sfx=[["ep09_swarm@-8", "releases"], ["sparkle", "bacterium"], ["pop", "don't"], ["ep09_tick", "hatch"]]),
      ep("us1", id="us1s", text="In June twenty twenty-five, the Florida Keys Mosquito Control District, in the USA, released male Wolbachia mosquitoes there too.", new_cut=True,
         sfx=[["whoosh", "june"], ["ping", "keys"], ["ep09_swarm@-10", "released"]]),
      ep("turn", text="Aedes mosquitoes breed in clean, stagnant water, even as little as a twenty-cent coin. No water, no new mosquitoes!", new_cut=True, hold=0.4),
      WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "How does a mosquito find you?", [["j10", "carbon", "CARBON DIOXIDE", "#0077b6"]]),
                            ("short2", S2, "Why let out MORE mosquitoes?", [["turn", "stagnant", "STAGNANT WATER", "#2a9d8f"]])):
    json.dump({"episode": f"SAU EP26 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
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
