"""ep24/make_segments.py: writes ep24_segments.json, EP24 "Nuclear Waste Still Has Most Of Its Energy?! Can We Use It Again?"
(TheOneApp, Explored), plus short1_segments.json ("Nuclear waste still has most of its energy?!") and short2_segments.json
("Can you recycle nuclear fuel?").

BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep24/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP24-nuclear-waste.md is identical). Names Kokoro says wrongly are fixed in the voice step only (ep24/voice24.py),
never here. Format: the EP20 kit (ep20/make_segments.py). The journey (countdown -> povPop, the pop back at the battery bin) has NO
music (teacher, 26 Nov 2026); a soft bed returns for the world tour and drops out under the problems and the open question.
    python3 ep24/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): a neighbourhood supermarket entrance; the pupil drops a used AA battery into the battery bin, CLUNK
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "sfx": [["hum@-14", 0.0], ["door_open@-6", 0.2], ["ep03_roll@-8", 0.6], ["ep03_clank", 2.75], ["pop", 3.3]]},
  {"id": "hook", "scene": "coldOpen", "text": "When a battery runs out, we recycle what it's made of. But used fuel from a nuclear power station is different. People call it nuclear waste, yet most of its energy is still inside! So can we use it again?",
   "sfx": [["ep03_clank@-6", "recycle"], ["whoosh", "used"], ["reveal", "waste"], ["power_up@-6", "energy"], ["ping", "again"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Nuclear waste? That's glowing green goo! I saw it in a cartoon!", "sfx": [["jiggle@-6", 0.2]]},
  # ---- LAST TIME'S ANSWER (EP23's Think-about-it), Basil's idea fixed first
  {"id": "answer", "scene": "answer", "text": "Not really, Basil! Used fuel is solid: the same metal rods that went into the reactor. And last time's question: why do we call it waste? Leftover bits build up inside it, so the reactor can't use it well any more. And it gives out strong radiation, so it is stored very carefully.",
   "sfx": [["ep03_stamp@-4", "really"], ["ep03_clank", "solid"], ["ding", "question"], ["pop", "leftover"], ["pop", "build"], ["thud@-8", "stored"]]},
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll become a piece of nuclear fuel, find out what's still inside you, and see what Singapore, India and the USA do with used fuel. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are one fuel pellet (Heart soft; NATURAL SOUND ONLY)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["sea_wash@-10", 0.0], ["hum@-8", 0.0], ["whoosh", 0.9], ["space_warp", 1.5], ["sparkle", 2.4]]},
  {"id": "j1", "scene": "povRod", "soft": True, "text": "You're one tiny fuel pellet, about the size of a pencil eraser. You're made of uranium, stacked with lots of other pellets inside a long metal rod.",
   "sfx": [["hum@-12", 0.0], ["pop", "pellet"], ["pop", "eraser"], ["sparkle@-6", "uranium"], ["ep03_clink", "stacked"], ["pass_by", "rod"]]},
  {"id": "j2", "scene": "povAtom", "silent": 2.0, "sfx": [["space_warp@-6", 0.0], ["neutron_zip", 0.9]]},
  {"id": "j3", "scene": "povAtom", "soft": True, "text": "Here's an extra idea: everything is made of atoms, far too small to see. A tiny bit called a neutron hits one of your uranium atoms. It splits!",
   "sfx": [["sparkle", "atoms"], ["neutron_zip", "neutron"], ["ep03_clink", "hits"], ["jiggle@-4", "uranium"], ["split_boom@-6", "splits"]]},
  {"id": "j4", "scene": "povSplit", "silent": 2.0, "sfx": [["neutron_zip@-4", 0.15], ["neutron_zip@-4", 0.45], ["sun_whoosh@-6", 0.7]]},
  {"id": "j5", "scene": "povSplit", "soft": True, "text": "As it splits, a tiny bit of its mass turns into a lot of heat. More neutrons fly out and split more atoms: a chain reaction, kept steady and under control.", "hold": 0.4,
   "sfx": [["sun_whoosh@-6", "heat"], ["neutron_zip@-6", "fly"], ["split_boom@-10", "split"], ["ep09_tick", "chain"], ["ep09_tick", "steady"], ["click", "control"]]},
  {"id": "j6", "scene": "povPlant", "silent": 2.0, "sfx": [["bubble", 0.1], ["hiss@-6", 0.5], ["turbine_spool@-4", 0.9]]},
  {"id": "j7", "scene": "povPlant", "soft": True, "text": "Your heat turns water into steam. The steam spins a turbine, and a generator makes electricity for homes far away.",
   "sfx": [["bubble", "water"], ["hiss@-4", "steam"], ["turbine_spool@-6", "spins"], ["generator_hum@-8", "generator"], ["cable_zip", "electricity"], ["lamp_click", "homes"]]},
  {"id": "j9", "scene": "povUsed", "soft": True, "text": "After about five years, you're taken out. Now you're called used fuel. But here's the surprise: more than ninety percent of your energy is still inside you!", "hold": 0.8,
   "sfx": [["ep03_slide", "five"], ["whirr@-8", "taken"], ["ding", "used"], ["riser@-6", "surprise"], ["tada", "inside"]]},
  {"id": "j10", "scene": "povPool", "silent": 2.0, "sfx": [["whirr@-10", 0.0], ["splash", 0.7], ["underwater@-4", 1.0]]},
  {"id": "j11", "scene": "povPool", "soft": True, "text": "You also give out radiation: invisible energy that can harm living things. So first, you cool down at the bottom of a deep pool. The water blocks it.",
   "sfx": [["underwater@-8", 0.0], ["bubble@-6", "cool"], ["bubble@-6", "pool"], ["thud@-10", "blocks"]]},
  {"id": "j12", "scene": "povCask", "silent": 1.8, "sfx": [["whirr@-6", 0.0], ["thud", 1.3]]},
  {"id": "j13", "scene": "povCask", "soft": True, "text": "Years later, you move into a giant cask of steel and concrete. Workers check it all the time.",
   "sfx": [["ep03_clank", "cask"], ["thud@-6", "concrete"], ["ep09_tick", "check"], ["ep09_tick", "time"]]},
  {"id": "j14", "scene": "povChoice", "soft": True, "text": "And then, a choice. Keep you stored safely for a very long time? Or recycle you into new fuel?", "hold": 0.6,
   "sfx": [["stinger@-8", "choice"], ["thud@-8", "stored"], ["sparkle", "recycle"], ["pop", "new"]]},
  {"id": "j15", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-6", 0.0], ["pop", 0.6], ["hum@-14", 0.7]]},
  # ---- BACK AT THE BIN (music stays out)
  {"id": "pip1", "scene": "bin", "who": "pip", "text": "So it's kept behind water, steel and concrete, and only trained workers go near it!", "sfx": [["pop", "water"], ["pop", "steel"], ["pop", "concrete"]]},
  {"id": "momo1", "scene": "bin", "who": "momo", "text": "Recycle it? Then why don't we always do that?", "sfx": [["ep03_clank@-10", 0.2]]},
  # ---- THE WORLD (a soft music bed)
  {"id": "us1", "scene": "worldUS", "text": "Some places do! In the nineteen sixties, a test reactor in Idaho, in the USA, ran on its own recycled fuel. But today, the USA doesn't recycle fuel from its power stations. It stores about ninety-five thousand tonnes.",
   "sfx": [["whoosh", "places"], ["ping", "idaho"], ["sparkle", "recycled"], ["whoosh", "today"], ["thud@-6", "stores"], ["ding", "ninety-five"]]},
  {"id": "fr1", "scene": "worldFR", "text": "France has recycled used fuel into new fuel for more than fifty years.", "sfx": [["whoosh", "france"], ["ping", "france+0.4"], ["sparkle", "new"], ["ding", "fifty"]]},
  {"id": "in1", "scene": "worldIN", "text": "India has little uranium, but lots of thorium, so it planned three stages, each using fuel from the one before. In April twenty twenty-six, its new reactor at Kalpakkam, in Tamil Nadu, started its first chain reaction. Its fuel uses plutonium recovered from India's used fuel.",
   "sfx": [["whoosh", "india"], ["pop", "little"], ["pop", "lots"], ["pop", "three"], ["ping", "kalpakkam"], ["power_up@-8", "started"], ["sparkle", "recovered"]]},
  {"id": "basil2", "scene": "worldIN", "who": "basil", "text": "Then let's recycle all of it! Easy!", "sfx": [["pop", "easy"]]},
  {"id": "pip2", "scene": "worldIN", "who": "pip", "text": "Is it really that easy?", "sfx": [["click", 0.1]]},
  # ---- THE PROBLEMS (music out)
  {"id": "con1", "scene": "problems", "text": "Good question, Pip! Recycling is hard, and it has cost more than using new uranium. It separates out plutonium, which must be guarded carefully, because it could be used to make weapons. And some waste is still left, to be stored safely for a very long time.", "hold": 0.6,
   "sfx": [["ep03_coin", "cost"], ["ep03_clank@-6", "guarded"], ["thud@-8", "waste"], ["ep03_stamp@-6", "stored"]]},
  {"id": "con2", "scene": "problems", "text": "Cost and plutonium worries are why the USA stopped recycling for power stations, in the nineteen seventies and early eighties. In twenty twenty-six, the US Department of Energy is exploring places to recycle used fuel one day.",
   "sfx": [["ep03_stamp@-4", "stopped"], ["whoosh", "twenty"], ["pop", "exploring"], ["ping", "places"]]},
  {"id": "sg1", "scene": "worldSG", "text": "And Singapore? We have no nuclear power station. In twenty twenty-six, Singapore said it is studying small modular reactors, but has not decided whether to use nuclear energy. From twenty twenty-seven, international experts will check if it's ready to decide, including how it would manage radioactive waste.",
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["pop", "studying"], ["sparkle", "modular"], ["ep09_tick", "check"], ["ep09_tick", "ready"], ["click", "radioactive"]]},
  # ---- THE OPEN QUESTION (no verdict: rule 4)
  {"id": "momo2", "scene": "scale", "who": "momo", "text": "So, is recycling a good idea or not?"},
  {"id": "open", "scene": "scale", "text": "People still disagree! Some say: so much energy is still inside, let's use it. Others say: it costs a lot, and plutonium must be guarded. What do you think?", "hold": 0.6,
   "sfx": [["pop", "some"], ["ep03_clink", "use"], ["pop", "others"], ["ep03_clink", "guarded"], ["sparkle", "think"]]},
  # ---- TEXTBOOK LINKS (rule 2; rule 10)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Six, you learn that energy can be converted from one form to another. In a nuclear power station, nuclear energy in the fuel becomes heat energy. The steam spins a turbine: kinetic energy. The generator makes electrical energy.", "hold": 0.3,
   "sfx": [["ding", "six"], ["pop", "nuclear#2"], ["pop", "heat"], ["turbine_spool@-10", "turbine"], ["pop", "kinetic"], ["pop", "electrical"]]},
  {"id": "try", "scene": "try", "text": "Try this! Line up some dominoes and push the first one. It knocks the next, and the next! That's like a chain reaction: one split atom sends out neutrons that split more atoms.", "hold": 0.5,
   "sfx": [["pop", "dominoes"], ["click", "push"], ["ep09_tick", "knocks"], ["ep09_tick", "next"], ["ep09_tick", "next#2"], ["ding", "chain"], ["neutron_zip@-6", "neutrons"]]},
  {"id": "think", "scene": "think", "text": "Think about it! A nuclear power station gets energy by splitting atoms. The Sun gets its energy from atoms too, but in a different way. What happens to the atoms inside the Sun? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["pop", "splitting"], ["sun_whoosh@-4", "sun"], ["sparkle", "happens"]]},
  {"id": "close", "scene": "close", "text": "So remember. Used nuclear fuel still has most of its energy inside. Some countries recycle it. But it's costly, the plutonium must be guarded, and some waste is still left. What would you choose?", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "most"], ["pop", "countries"], ["pop", "costly"], ["sparkle", "choose"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
BEDS = [["pad_wonder", "us1", "pip2", -16], ["pad_wonder", "tb", "close", -14]]

spec = {"episode": "SAU EP24", "title": "Nuclear waste still has most of its energy?! Can we use it again?",
        "tag": "🌏 TheOneApp, Explored · EP 24 · Used nuclear fuel",
        "intro": {"goals": [["⚡", "Become a piece of nuclear fuel", "become"], ["🔋", "What's still inside?", "inside"], ["🌏", "Singapore, India and the USA", "singapore"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🔋", "Most of its energy is still inside", "most", 0, "#2d6a4f"], ["♻️", "Some countries recycle it", "countries", 0, "#3a86ff"], ["⚖️", "Costly, guarded, some waste left", "costly", 0, "#e85d04"]]},
        "kws": [["answer", "radiation", "RADIATION", "#7b2cbf"], ["j3", "neutron", "NEUTRON", "#3a86ff"], ["j5", "chain", "CHAIN REACTION", "#e85d04"],
                ["j14", "recycle", "RECYCLE", "#2d6a4f"], ["in1", "plutonium", "PLUTONIUM", "#6c757d"], ["tb", "nuclear", "NUCLEAR ENERGY", "#f4a261"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("pip1")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
json.dump(spec, open(f"{H}/ep24_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep24_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
S1 = [{"id": "q1", "scene": "qcard", "text": "Nuclear waste still has most of its energy inside. Really?", "new": True},
      ep("j0", silent=2.0, sfx=[["hum@-8", 0.0], ["whoosh", 0.4], ["space_warp", 0.9], ["sparkle", 1.6]]),
      ep("j1", id="j1s", text="You're one tiny fuel pellet, about the size of a pencil eraser.", new_cut=True, sfx=[["hum@-12", 0.0], ["pop", "pellet"], ["pop", "eraser"]]),
      ep("j4", silent=1.6, sfx=[["split_boom@-10", 0.05], ["neutron_zip@-4", 0.2], ["neutron_zip@-4", 0.5], ["sun_whoosh@-6", 0.7]]),
      ep("j5"), ep("j9"), ep("j14"), WATCH, NYK_S, SUB_S]
S2 = [{"id": "q2", "scene": "qcard", "text": "Can you recycle nuclear fuel?", "new": True},
      ep("fr1"),
      ep("in1", id="in1s", text="In April twenty twenty-six, India's new reactor at Kalpakkam, in Tamil Nadu, started its first chain reaction. Its fuel uses plutonium recovered from India's used fuel.", new_cut=True,
         sfx=[["whoosh", "india's"], ["ping", "kalpakkam"], ["power_up@-8", "started"], ["sparkle", "recovered"]]),
      ep("con1", text="Recycling is hard, and it has cost more than using new uranium. It separates out plutonium, which must be guarded carefully, because it could be used to make weapons. And some waste is still left, to be stored safely for a very long time.", new_cut=True),
      ep("open"), WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "Nuclear waste: 90%+ energy left?!", [["j5", "chain", "CHAIN REACTION", "#e85d04"], ["j14", "recycle", "RECYCLE", "#2d6a4f"]]),
                            ("short2", S2, "Can you recycle nuclear fuel?", [["in1s", "plutonium", "PLUTONIUM", "#6c757d"]])):
    json.dump({"episode": f"SAU EP24 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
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
