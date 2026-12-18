"""ep24/make_segments.py: writes ep24_segments.json, EP24 "Is Nuclear Waste Really Waste? Used Fuel Still Holds Most Of Its Energy"
(TheOneApp, Explored), plus short1_segments.json ("Is nuclear waste really waste?") and short2_segments.json ("Why is used nuclear fuel
kept under water?").

v2, 18 Dec 2026 (ep24/SCRIPT_v2_socratic.md; handbook "Rule 17 Dec 2026"): the Socratic rewrite. Heart only asks, points and names; the
buddies guess, get it wrong, test it against what they see, and say each idea themselves: last time's answer (EP23's "why do we call it
waste?"), the journey (the micro-journey in ep24/mw24.js: you and the buddies shrink into a nuclear power station, each in a glassy
bubble), the problems, the open question, the textbook link and the Try this. The world tour (facts about countries) stays Heart's, as
in EP23 v2. The Think about it is fixed by the release chain (REWORK_PLAN.md): EP25 (Christmas) answers it. EP24 goes out on
21 December 2026. Names Kokoro says wrongly are fixed in the voice step only (ep24/voice24.py), never here.

Format: the EP20 kit. "who": heart (default) | pip | momo | basil. "soft": Heart's quiet journey voice. "silent": picture-only seconds
with natural sound only. A sound can be timed on a WORD of its segment. The journey (countdown -> the pop back at the battery bin) has
NO music (teacher, 26 Nov 2026); its beds, whooshes, clicks and "aha" chimes are made by ep24/amb24.py from the timeline.
    python3 ep24/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
THINK = "Think about it! Christmas in Singapore is hot, but in New York it snows. Why? Answer next time!"

SEG = [
  # ---- 0:00 COLD OPEN (silent): a neighbourhood supermarket entrance; the pupil drops a used AA battery into the battery bin, CLUNK
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "sfx": [["hum@-14", 0.0], ["door_open@-6", 0.2], ["ep03_roll@-8", 0.6], ["ep03_clank", 2.75], ["pop", 3.3]]},
  {"id": "hook", "scene": "coldOpen", "text": "When a battery runs out, we recycle what it's made of. But used fuel from a nuclear power station is different. People call it nuclear waste. So is it really waste? And could we use it again?",
   "sfx": [["ep03_clank@-6", "recycle"], ["whoosh", "used"], ["reveal", "waste"], ["ping", "again"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Nuclear waste? That's glowing green goo! I saw it in a cartoon!", "sfx": [["jiggle@-6", 0.2]]},
  # ---- LAST TIME'S QUESTION (EP23's Think about it), worked out by the buddies: Basil's wrong idea, Pip's test against the question itself, Heart's clue, Momo's idea
  {"id": "last", "scene": "lastQ", "text": "First, last time's question! Used fuel still has lots of energy left inside. So why do we call it waste? What do you think?",
   "sfx": [["sparkle", "question"], ["power_up@-10", "energy"], ["pop", "waste"]]},
  {"id": "basilA", "scene": "lastQ", "who": "basil", "text": "Easy! Because it's all used up. Empty, like a dead battery!", "sfx": [["ep03_clank@-8", "battery"]]},
  {"id": "pipA", "scene": "lastQ", "who": "pip", "text": "But the question says lots of energy is still inside. So it can't be empty!", "sfx": [["ep03_stamp@-6", "can't"]]},
  {"id": "momoA", "scene": "lastQ", "who": "momo", "text": "Then maybe something gets in the way, so the reactor can't use it. And things we can't use, we call waste!", "hold": 0.3,
   "sfx": [["chime@-6", "way"], ["pop", "waste"]]},
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, let's shrink down into a nuclear power station, and test Momo's idea. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- THE MICRO-JOURNEY, v2 (ep24/mw24.js). Heart (soft) only asks, points and names; every idea lands on a buddy's line. NATURAL
  # SOUND ONLY, made by ep24/amb24.py from the timeline (so these lines carry no word sounds of their own).
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["sea_wash@-10", 0.0], ["hum@-8", 0.0], ["whoosh", 0.9], ["space_warp", 1.5], ["sparkle", 2.4]]},
  {"id": "j1a", "scene": "mwRod", "soft": True, "text": "We've shrunk! We're inside a nuclear power station, right beside the fuel. Basil, is it glowing green goo?"},
  {"id": "j1b", "scene": "mwRod", "who": "basil", "text": "No! It's solid. Little dark grey pellets, no bigger than a pencil eraser!"},
  {"id": "j1c", "scene": "mwRod", "who": "momo", "text": "And they're stacked inside long metal rods. Hundreds and hundreds of them!"},
  {"id": "j1d", "scene": "mwRod", "soft": True, "text": "Each pellet is made of uranium. Shall we look at its atoms?", "hold": 0.2},
  {"id": "j2", "scene": "mwAtom", "silent": 2.2},
  {"id": "j2a", "scene": "mwAtom", "soft": True, "text": "These are uranium atoms, in a model. Watch that tiny neutron. What happens when it hits?"},
  {"id": "j2b", "scene": "mwAtom", "who": "pip", "text": "The atom wobbles, and splits in two! And it's getting warmer in here."},
  {"id": "j2c", "scene": "mwAtom", "who": "momo", "text": "Look! More neutrons flew out. Now they're splitting other atoms too!"},
  {"id": "j2d", "scene": "mwAtom", "soft": True, "text": "Splitting an atom is called fission. Now watch them go, one after another. What does that remind you of?"},
  {"id": "j2e", "scene": "mwAtom", "who": "basil", "text": "Dominoes! Each one knocks over the next. It's a chain!"},
  {"id": "j3", "scene": "mwPlant", "silent": 1.8},
  {"id": "j3a", "scene": "mwPlant", "soft": True, "text": "A chain reaction! Pip, you felt it getting warmer. So where does all that heat go?"},
  {"id": "j3b", "scene": "mwPlant", "who": "momo", "text": "Into the water! It's so hot that the water boils into steam."},
  {"id": "j3c", "scene": "mwPlant", "who": "basil", "text": "And the steam pushes the turbine round and round, like wind on a pinwheel!"},
  {"id": "j3d", "scene": "mwPlant", "who": "pip", "text": "The turbine spins a generator, and that makes electricity for homes. So that's what the heat is for!", "hold": 0.3},
  {"id": "j4", "scene": "mwUsed", "silent": 2.4},
  {"id": "j4a", "scene": "mwUsed", "soft": True, "text": "Five years later, our pellet is taken out. Here it is, drawn as one hundred squares. How many have turned into leftover bits?"},
  {"id": "j4b", "scene": "mwUsed", "who": "pip", "text": "One, two, three, four. Only about four in a hundred!"},
  {"id": "j4c", "scene": "mwUsed", "who": "momo", "text": "So nearly all the fuel is still here! And the meter says more than ninety percent of its energy is left!", "hold": 0.4},
  {"id": "j4d", "scene": "mwUsed", "soft": True, "text": "Then why can't the reactor keep using it? Watch that neutron. Where does it go?"},
  {"id": "j4e", "scene": "mwUsed", "who": "basil", "text": "Into a leftover bit. Gulp! It got swallowed, and nothing split."},
  {"id": "j4f", "scene": "mwUsed", "who": "pip", "text": "So the leftover bits get in the way, like ash in a campfire. The chain can't keep going. Momo was right!", "hold": 0.3},
  {"id": "j5", "scene": "mwPool", "silent": 2.6},
  {"id": "j5a", "scene": "mwPool", "soft": True, "text": "Now we're used fuel, at the bottom of a deep pool. Read the thermometer. Are we cold?"},
  {"id": "j5b", "scene": "mwPool", "who": "basil", "text": "No, we're still hot! Look, heat is still coming off us. So the water is here to cool us down."},
  {"id": "j5c", "scene": "mwPool", "soft": True, "text": "That blue glow is real: it's called Cherenkov light. Now listen to the meter, down here, and up at the top. What do you notice?"},
  {"id": "j5d", "scene": "mwPool", "who": "pip", "text": "Down here it clicks like mad. Up at the top, it's almost quiet! Something is coming off us, and the water blocks it."},
  {"id": "j5e", "scene": "mwPool", "soft": True, "text": "It's called radiation. Now read the sign. Why must the workers stay up there?"},
  {"id": "j5f", "scene": "mwPool", "who": "momo", "text": "Radiation can harm living things, and nobody can see it or feel it. So six metres of water keeps the workers safe!", "hold": 0.3},
  {"id": "j6", "scene": "mwCask", "silent": 2.8},
  {"id": "j6a", "scene": "mwCask", "soft": True, "text": "A few years later, we've cooled enough to leave the pool, for a dry cask. What is it made of?"},
  {"id": "j6b", "scene": "mwCask", "who": "basil", "text": "Thick steel, and thick concrete! They block the radiation, just like the water did."},
  {"id": "j6c", "scene": "mwCask", "who": "pip", "text": "And air flows up the sides to carry our heat away. Listen, the worker's meter is almost quiet!"},
  {"id": "j6e", "scene": "mwCask", "who": "momo", "text": "And most of our energy is still inside. Could someone use us again one day?", "hold": 0.3},
  {"id": "jG", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-6", 0.0], ["pop", 0.6], ["hum@-14", 0.7]]},
  # ---- BACK AT THE BIN (music stays out): last time's question, answered in full by a buddy
  {"id": "pip1", "scene": "bin", "who": "pip", "text": "So that's why people call it waste! The reactor can't use it any more, and it must be locked away safely.", "sfx": [["ep03_stamp@-6", "waste"], ["thud@-8", "locked"]]},
  {"id": "momo1", "scene": "bin", "who": "momo", "text": "But most of its energy is still inside. Couldn't we recycle it?", "sfx": [["ep03_clank@-10", 0.2], ["sparkle", "recycle"]]},
  # ---- THE WORLD (a soft music bed): facts about countries, told by Heart (as EP23 v2's world tour)
  {"id": "fr1", "scene": "worldFR", "text": "Some places do! France has recycled used fuel into new fuel for more than fifty years.", "sfx": [["whoosh", "places"], ["ping", "france+0.4"], ["sparkle", "new"], ["ding", "fifty"]]},
  {"id": "us1", "scene": "worldUS", "text": "The USA doesn't recycle fuel from its power stations today. It stores more than ninety thousand tonnes, mostly at the power stations themselves.",
   "sfx": [["whoosh", "usa"], ["thud@-6", "stores"], ["ding", "ninety"]]},
  {"id": "in1", "scene": "worldIN", "text": "India has little uranium, but lots of thorium, so it planned three stages, each using fuel from the one before. In April twenty twenty-six, its new fast breeder reactor at Kalpakkam, in Tamil Nadu, started its first chain reaction. Its fuel uses plutonium recovered from India's used fuel.",
   "sfx": [["whoosh", "india"], ["pop", "little"], ["pop", "lots"], ["pop", "three"], ["ping", "kalpakkam"], ["power_up@-8", "started"], ["sparkle", "recovered"]]},
  {"id": "basil2", "scene": "worldIN", "who": "basil", "text": "Then let's recycle all of it! Easy!", "sfx": [["pop", "easy"]]},
  {"id": "pip2", "scene": "worldIN", "who": "pip", "text": "Is it really that easy?", "sfx": [["click", 0.1]]},
  # ---- THE PROBLEMS (music out): three clues the buddies read for themselves
  {"id": "con1", "scene": "problems", "text": "Good question, Pip! Here are three clues. What do you notice?", "sfx": [["pop", "three"]]},
  {"id": "conB", "scene": "problems", "who": "basil", "text": "The recycled fuel has the taller stack of coins. It costs more than new uranium!", "sfx": [["ep03_coin", "coins"], ["ep03_coin", "costs"]]},
  {"id": "conP", "scene": "problems", "who": "pip", "text": "This label says plutonium: it can make new fuel, but it could also be used to make weapons. So it must be guarded!", "sfx": [["ep03_clank@-6", "guarded"]]},
  {"id": "conM", "scene": "problems", "who": "momo", "text": "And there's still a drum of leftover bits. So recycling doesn't make all the waste go away.", "hold": 0.3, "sfx": [["thud@-8", "drum"]]},
  {"id": "con2", "scene": "problems", "text": "Cost and plutonium worries are why the USA stopped recycling for power stations, in the nineteen seventies and early eighties. In twenty twenty-six, the US Department of Energy is exploring places to recycle used fuel one day.",
   "sfx": [["ep03_stamp@-4", "stopped"], ["whoosh", "twenty"], ["pop", "exploring"], ["ping", "places"]]},
  {"id": "sg1", "scene": "worldSG", "text": "And Singapore? We have no nuclear power station. In twenty twenty-six, Singapore said it is studying small modular reactors, but has not decided whether to use nuclear energy. From twenty twenty-seven, international experts will check if it's ready to decide, including how it would manage radioactive waste.",
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["pop", "studying"], ["sparkle", "modular"], ["ep09_tick", "check"], ["ep09_tick", "ready"], ["click", "radioactive"]]},
  # ---- THE OPEN QUESTION (no verdict: rule 4): the buddies take a side each; Momo sees why people disagree
  {"id": "momo2", "scene": "scale", "who": "momo", "text": "So, is recycling a good idea or not?"},
  {"id": "open", "scene": "scale", "text": "People still disagree! Basil, Pip, what would you say?", "sfx": [["pop", "disagree"]]},
  {"id": "openB", "scene": "scale", "who": "basil", "text": "Use it! So much energy is still inside.", "sfx": [["ep03_clink", "energy"]]},
  {"id": "openP", "scene": "scale", "who": "pip", "text": "Store it! Recycling costs a lot, and plutonium must be guarded.", "sfx": [["ep03_clink", "costs"]]},
  {"id": "openM", "scene": "scale", "who": "momo", "text": "You both have good reasons. No wonder people are still deciding!", "hold": 0.5, "sfx": [["sparkle", "deciding"]]},
  # ---- TEXTBOOK LINK (rule 2; rule 10): Heart names the idea, Pip applies it to what they saw
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Six, you learn that energy can be converted from one form to another. So what happens in a nuclear power station?",
   "sfx": [["ding", "six"]]},
  {"id": "tbP", "scene": "recap", "who": "pip", "text": "Nuclear energy in the fuel becomes heat energy. The spinning turbine has kinetic energy. And the generator makes electrical energy!", "hold": 0.3,
   "sfx": [["pop", "nuclear"], ["pop", "heat"], ["turbine_spool@-10", "turbine"], ["pop", "kinetic"], ["pop", "electrical"]]},
  {"id": "try", "scene": "try", "text": "Try this! Line up some dominoes and push the first one. What happens?",
   "sfx": [["pop", "dominoes"], ["click", "push"], ["ep09_tick", "push+0.4"], ["ep09_tick", "push+0.75"], ["ep09_tick", "push+1.1"]]},
  {"id": "tryB", "scene": "try", "who": "basil", "text": "It knocks the next, and the next! Just like a chain reaction: one split atom sends out neutrons that split more atoms.", "hold": 0.5,
   "sfx": [["ep09_tick", "knocks"], ["ep09_tick", "next"], ["ding", "chain"], ["neutron_zip@-6", "neutrons"]]},
  {"id": "think", "scene": "think", "text": THINK, "hold": 0.4,
   "sfx": [["chime", 0.2], ["sun_whoosh@-8", "hot"], ["wind@-10", "snows"], ["sparkle", "answer"]]},
  {"id": "close", "scene": "close", "text": "So remember. Used nuclear fuel still has most of its energy inside. Some countries recycle it. But it's costly, the plutonium must be guarded, and some waste is still left. What would you choose?", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "most"], ["pop", "countries"], ["pop", "costly"], ["sparkle", "choose"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
BEDS = [["pad_wonder", "fr1", "pip2", -16], ["pad_wonder", "close", "close", -14]]

spec = {"episode": "SAU EP24", "title": "Is nuclear waste really waste? Used fuel still holds most of its energy",
        "tag": "🌏 TheOneApp, Explored · EP 24 · Nuclear waste",
        "intro": {"goals": [["⚛️", "Shrink into a nuclear power station", "shrink"], ["🔍", "Test Momo's idea", "idea"]]},
        "next": ["NEXT TIME", "Why is Christmas hot here,", "and snowy in New York? 🎄"], "endChip": "🌏 TheOneApp, Explored · a new episode every day",
        "close": {"rows": [["🔋", "Most of its energy is still inside", "most", 0, "#2d6a4f"], ["♻️", "Some countries recycle it", "countries", 0, "#3a86ff"], ["⚖️", "Costly, guarded, some waste left", "costly", 0, "#e85d04"]]},
        "kws": [["j2a", "neutron", "NEUTRON", "#3a86ff"], ["j2d", "fission", "FISSION", "#e85d04"], ["j3a", "chain", "CHAIN REACTION", "#d00000"],
                ["j5e", "radiation", "RADIATION", "#7b2cbf"], ["in1", "plutonium", "PLUTONIUM", "#6c757d"], ["tbP", "nuclear", "NUCLEAR ENERGY", "#f4a261"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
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
assert E0["think"]["text"] == "Think about it! Christmas in Singapore is hot, but in New York it snows. Why? Answer next time!", "EP25 (Christmas) answers this: keep it word for word"
# Heart only asks, points and names. In the journey, last time's question, the problems, the open question and the Try this, every Heart
# line must ask (a "?"); the build fails if she tells a fact there.
SOCRATIC = ("lastQ", "mwRod", "mwAtom", "mwPlant", "mwUsed", "mwPool", "mwCask", "scale", "try")
def heart_tells(segs, extra=()): return [x["id"] for x in segs if (x["scene"] in SOCRATIC or x["id"] in extra) and not x.get("who") and x.get("text") and "?" not in x["text"]]
assert not heart_tells(SEG, ("con1", "tb")), ("Heart only asks, points and names", heart_tells(SEG, ("con1", "tb")))

json.dump(spec, open(f"{H}/ep24_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep24_segments.json", len(SEG), "segments")

# ---- the Shorts (v2: Socratic too; the rule covers every video). The episode's own pictures and line ids; "new": a new sentence;
# "new_cut": a cut of an episode line. Both under 60 s.
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
# Short 1: "Is nuclear waste really waste?" (the hundred squares: only about four have split; more than 90% of the energy is left; the leftover bits swallow the neutrons)
S1 = [{"id": "q1", "scene": "qcard", "text": "Is nuclear waste really waste?", "new": True},
      ep("j4", silent=1.6),
      ep("j4a", text="After five years in a reactor, a fuel pellet is taken out. Here it is, as one hundred squares. How many are leftover bits?", new_cut=True),
      ep("j4b"),
      ep("j4c", text="So nearly all the fuel is still here! The meter says more than ninety percent of its energy is still inside!", new_cut=True),
      ep("j4d", text="So why can't the reactor keep using it? Watch that neutron.", new_cut=True),
      ep("j4e", text="A leftover bit swallowed it. Gulp! Nothing split.", new_cut=True),
      ep("j4f", text="So the leftover bits get in the way, and the chain can't keep going!", new_cut=True),
      WATCH, NYK_S, SUB_S]
# Short 2: "Why is used nuclear fuel kept under water?" (still hot; the real blue Cherenkov light; the meter down here and up at the top; the sign)
S2 = [{"id": "q2", "scene": "qcard", "text": "Why is used nuclear fuel kept under water?", "new": True},
      ep("j5", silent=1.8),
      ep("j5a", text="This is used nuclear fuel, at the bottom of a deep pool. Read the thermometer. Is it cold?", new_cut=True),
      ep("j5b", text="No, it's still hot! So the water is here to cool it down.", new_cut=True),
      ep("j5c", text="That blue glow is real: Cherenkov light. Now listen to the meter, down here, and up at the top. What do you notice?", new_cut=True),
      ep("j5d", text="Down here it clicks like mad. Up at the top, it's almost quiet! The water blocks something.", new_cut=True),
      ep("j5e", text="It's called radiation. Read the sign. Why must workers stay up there?", new_cut=True),
      ep("j5f", text="It can harm living things, and nobody can see or feel it. So the water keeps them safe!", new_cut=True),
      WATCH, NYK_S, SUB_S]
for S_ in (S1, S2):
    assert not heart_tells(S_), ("Shorts: Heart only asks, points and names", heart_tells(S_))
for n, segs, title, kws in (("short1", S1, "Is nuclear waste really waste?", [["j4f", "chain", "CHAIN REACTION", "#d00000"]]),
                            ("short2", S2, "Why is used fuel kept under water?", [["j5e", "radiation", "RADIATION", "#7b2cbf"]])):
    json.dump({"episode": f"SAU EP24 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.4, 0.5], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.35 if s.get("soft") else 2.9 if s.get("who") else 2.6
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0
    rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s) + .55
    if name == "episode": print("\n".join(rows[::6]))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate)")
