"""ep24/make_segments.py: writes ep24_segments.json, EP24 "Is Nuclear Waste Really Waste? Used Fuel Still Holds Most Of Its Energy"
(TheOneApp, Explored), plus short1_segments.json ("Is nuclear waste really waste?") and short2_segments.json ("Why is used nuclear fuel
kept under water?").

v2, 18 Dec 2026 (ep24/SCRIPT_v2_socratic.md; handbook "Rule 17 Dec 2026"): the Socratic rewrite. Heart only asks, points and names; the
buddies guess, get it wrong, test it against what they see, and say each idea themselves: last time's answer (EP23's "why do we call it
waste?"), the journey (the micro-journey in ep24/mw24.js: you and the buddies shrink into a nuclear power station, each in a glassy
bubble), the problems, the open question, the textbook link and the Try this. v3 (18 Dec): the world tour, the textbook link and the
close too: Heart points at a map, a sign or a card and asks; a buddy reads it and says the fact. Every Heart sentence is checked below.
The Think about it is fixed by the release chain (REWORK_PLAN.md): EP25 (Christmas) answers it. EP24 goes out on 21 December 2026.
Names Kokoro says wrongly are fixed in the voice step only (ep24/voice24.py), never here.

Format: the EP20 kit. "who": heart (default) | pip | momo | basil. "soft": Heart's quiet journey voice. "silent": picture-only seconds
with natural sound only. A sound can be timed on a WORD of its segment. The journey (countdown -> the pop back at the battery bin) has
NO music (teacher, 26 Nov 2026); its beds, whooshes, clicks and "aha" chimes are made by ep24/amb24.py from the timeline.
    python3 ep24/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
THINK = "Think about it! Christmas in Singapore is hot, but in New York it snows. Why? Answer next time!"

SEG = [
  # ---- 0:00 COLD OPEN (silent): a neighbourhood supermarket entrance; the pupil drops a used AA battery into the battery bin, CLUNK
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "sfx": [["hum@-14", 0.0], ["door_open@-6", 0.2], ["ep03_clank", 2.75], ["pop", 3.3]]},
  # v3 (18 Dec): Heart only asks; Momo says what happens to a used battery herself
  {"id": "hook", "scene": "coldOpen", "text": "When a battery runs out, where does it go?", "sfx": [["pop", "go"]]},
  {"id": "hookM", "scene": "coldOpen", "who": "momo", "text": "Into the battery bin! What it's made of gets recycled, and used again.", "sfx": [["ep03_clank@-8", "bin"], ["sparkle", "used"]]},
  {"id": "hook2", "scene": "coldOpen", "text": "And used fuel from a nuclear power station? People call it nuclear waste. But is it really waste? Could we use it again?",
   "sfx": [["whoosh", "used"], ["reveal", "waste"], ["ping", "again"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Nuclear waste? That's glowing green goo! I saw it in a cartoon!", "sfx": [["jiggle@-6", 0.2]]},
  # ---- LAST TIME'S QUESTION (EP23's Think about it), worked out by the buddies: Basil's wrong idea, Pip's test against the question itself, Heart's clue, Momo's idea
  {"id": "last", "scene": "lastQ", "text": "First, last time's question! Used fuel still has lots of energy left inside, so why do we call it waste? What do you think?",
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
  {"id": "j1d", "scene": "mwRod", "soft": True, "text": "These are uranium fuel pellets. Shall we look at their atoms?", "hold": 0.2},
  {"id": "j2", "scene": "mwAtom", "silent": 2.2},
  {"id": "j2a", "scene": "mwAtom", "soft": True, "text": "These are uranium atoms, in a model. Watch that tiny neutron. What happens when it hits?"},
  {"id": "j2b", "scene": "mwAtom", "who": "pip", "text": "The atom wobbles, and splits in two! And it's getting warmer in here."},
  {"id": "j2c", "scene": "mwAtom", "who": "momo", "text": "Look! More neutrons flew out. Now they're splitting other atoms too!"},
  {"id": "j2d", "scene": "mwAtom", "soft": True, "text": "Splitting an atom is called fission. Now watch them go, one after another. What does that remind you of?"},
  {"id": "j2e", "scene": "mwAtom", "who": "basil", "text": "Dominoes! Each one knocks over the next. It's a chain!"},
  {"id": "j3", "scene": "mwPlant", "silent": 1.8},
  {"id": "j3a", "scene": "mwPlant", "soft": True, "text": "It's called a chain reaction! Pip, you felt it getting warmer, so where does all that heat go?"},
  {"id": "j3b", "scene": "mwPlant", "who": "momo", "text": "Into the water! It's so hot that the water boils into steam."},
  {"id": "j3c", "scene": "mwPlant", "who": "basil", "text": "And the steam pushes the turbine round and round, like wind on a pinwheel!"},
  {"id": "j3d", "scene": "mwPlant", "who": "pip", "text": "The turbine spins a generator, and that makes electricity for homes. So that's what the heat is for!", "hold": 0.3},
  {"id": "j4", "scene": "mwUsed", "silent": 2.4},
  {"id": "j4a", "scene": "mwUsed", "soft": True, "text": "Look at the calendar: five years later! Here's our pellet, drawn as one hundred squares. How many have turned into leftover bits?"},
  {"id": "j4b", "scene": "mwUsed", "who": "pip", "text": "One, two, three, four. Only about four in a hundred!"},
  {"id": "j4c", "scene": "mwUsed", "who": "momo", "text": "So nearly all the fuel is still here! The meter says more than ninety percent of its energy is still inside!", "hold": 0.4},
  {"id": "j4d", "scene": "mwUsed", "soft": True, "text": "Then why can't the reactor keep using it? Watch that neutron. Where does it go?"},
  {"id": "j4e", "scene": "mwUsed", "who": "basil", "text": "Into a leftover bit. Gulp! It got swallowed, and nothing split."},
  {"id": "j4f", "scene": "mwUsed", "who": "pip", "text": "So the leftover bits get in the way, like ash in a campfire. The chain can't keep going. Momo was right!"},
  # 18 Dec (checker): the main reason too, read by the buddies off the squares: the easy-to-split U-235 runs low (about 4 in 100 in new
  # fuel, about 1 in used fuel); most of what is left is U-238, which only fast reactors can use (US DOE; World Nuclear Association)
  {"id": "j4g", "scene": "mwUsed", "who": "momo", "text": "Only partly! Look at the yellow squares: the easy-to-split uranium, U two thirty-five. New fuel had about four. Now only one is left!"},
  {"id": "j4h", "scene": "mwUsed", "who": "basil", "text": "So the easy-to-split kind is running out! Most of what's left is U two thirty-eight, and only special fast reactors can use that.", "hold": 0.3},
  {"id": "j5", "scene": "mwPool", "silent": 2.6},
  {"id": "j5a", "scene": "mwPool", "soft": True, "text": "Now we're used fuel, at the bottom of a deep pool. Read the thermometer. Are we cold?"},
  {"id": "j5b", "scene": "mwPool", "who": "basil", "text": "No, we're still hot! Look, heat is still coming off us, and it's warming the water."},
  {"id": "j5g", "scene": "mwPool", "who": "momo", "text": "And see the pipes? Warm water flows out to be cooled, and cool water flows back in. So the water keeps cooling us down!"},
  {"id": "j5h", "scene": "mwPool", "who": "basil", "text": "Whoa, look! The water right next to us is glowing. It's blue light, not green goo!"},
  {"id": "j5c", "scene": "mwPool", "soft": True, "text": "It's called Cherenkov light. Now listen to the meter, down here, and up at the top. What do you notice?"},
  {"id": "j5d", "scene": "mwPool", "who": "pip", "text": "Down here it clicks like mad. Up at the top, it's almost quiet! Something is coming off us, and the water blocks it."},
  {"id": "j5e", "scene": "mwPool", "soft": True, "text": "It's called radiation. Now read the sign. Why must the workers stay up there?"},
  {"id": "j5f", "scene": "mwPool", "who": "momo", "text": "Radiation can harm living things, and nobody can see it or feel it. So six metres of water keeps the workers safe!", "hold": 0.3},
  {"id": "j6", "scene": "mwCask", "silent": 2.8},
  {"id": "j6a", "scene": "mwCask", "soft": True, "text": "Look: years later! This is a dry cask, out under the sky. What is it made of?"},
  {"id": "j6b", "scene": "mwCask", "who": "basil", "text": "Thick steel, and thick concrete! They block the radiation, just like the water did."},
  {"id": "j6c", "scene": "mwCask", "who": "pip", "text": "We're cooler now, so air is enough! It flows up the sides and carries our heat away. Listen, the worker's meter is almost quiet!"},
  {"id": "j6e", "scene": "mwCask", "who": "momo", "text": "And most of our energy is still inside. Could someone use us again one day?", "hold": 0.3},
  {"id": "jG", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-6", 0.0], ["pop", 0.6], ["hum@-14", 0.7]]},
  # ---- BACK AT THE BIN (music stays out): last time's question, answered in full by a buddy
  {"id": "pip1", "scene": "bin", "who": "pip", "text": "So that's why people call it waste! The reactor can't use it any more, and it must be locked away safely.", "sfx": [["ep03_stamp@-6", "waste"], ["thud@-8", "locked"]]},
  {"id": "momo1", "scene": "bin", "who": "momo", "text": "But most of its energy is still inside. Couldn't we recycle it?", "sfx": [["ep03_clank@-10", 0.2], ["sparkle", "recycle"]]},
  # ---- THE WORLD (a soft music bed), v3: Heart points at the evidence (a map, a sign, a card) and asks; a buddy reads it and says it
  {"id": "fr1", "scene": "worldFR", "text": "Does anyone recycle it? Look at France! What goes into this plant, and what comes out?", "sfx": [["whoosh", "anyone"], ["ping", "france+0.4"], ["pop", "plant"]]},
  {"id": "frP", "scene": "worldFR", "who": "pip", "text": "Used fuel goes in, and some new fuel comes out! And look, the sign says: recycling since the nineteen seventies!", "sfx": [["sparkle", "new"], ["ding", "nineteen"]]},
  {"id": "frM", "scene": "worldFR", "who": "momo", "text": "But the arrow doesn't go round again. The new fuel is used once, and then it's stored. So it's only recycled once!", "sfx": [["whoosh", "arrow"], ["thud@-8", "stored"], ["pop", "once#2"]]},
  {"id": "frB", "scene": "worldFR", "who": "basil", "text": "And this chart says recycled fuel makes only about one tenth of France's nuclear power. Most still comes from new uranium!", "sfx": [["pop", "chart"], ["ding", "tenth"]]},
  {"id": "us1", "scene": "worldUS", "text": "And the USA? Look at the sign by its power stations. What do you notice?", "sfx": [["whoosh", "usa"], ["pop", "sign"]]},
  {"id": "usB", "scene": "worldUS", "who": "basil", "text": "No recycling today! The used fuel just stays there, in rows and rows of casks.", "sfx": [["ep03_stamp@-8", "no"], ["thud@-6", "rows"]]},
  {"id": "usP", "scene": "worldUS", "who": "pip", "text": "And this card says more than ninety thousand tonnes are stored, mostly at the power stations!", "sfx": [["pop", "card"], ["ding", "ninety"]]},
  {"id": "in1", "scene": "worldIN", "text": "And India? Look at what it has in the ground. What do you notice?", "sfx": [["whoosh", "india"], ["pop", "ground"]]},
  {"id": "inM", "scene": "worldIN", "who": "momo", "text": "Only a little uranium, but lots and lots of thorium!", "sfx": [["pop", "little"], ["pop", "lots"]]},
  {"id": "in2", "scene": "worldIN", "text": "Here is India's plan, in three stages. Follow the arrows. What does each stage use?", "sfx": [["pop", "three"], ["whoosh", "arrows"]]},
  {"id": "inB", "scene": "worldIN", "who": "basil", "text": "Stage one uses uranium. Stage two uses fuel made in stage one. And stage three uses the thorium!", "sfx": [["pop", "uranium"], ["pop", "made"], ["sparkle", "thorium"]]},
  {"id": "in3", "scene": "worldIN", "text": "This is Kalpakkam, in Tamil Nadu. Read the card. What happened here in April twenty twenty-six?", "sfx": [["ping", "kalpakkam"], ["pop", "card"]]},
  {"id": "inP", "scene": "worldIN", "who": "pip", "text": "A new fast breeder reactor started its first chain reaction! And its fuel uses plutonium recovered from India's used fuel.",
   "sfx": [["power_up@-8", "started"], ["sparkle", "recovered"]]},
  {"id": "basil2", "scene": "worldIN", "who": "basil", "text": "Then let's recycle all of it! Easy!", "sfx": [["pop", "easy"]]},
  {"id": "pip2", "scene": "worldIN", "who": "pip", "text": "Is it really that easy?", "sfx": [["click", 0.1]]},
  # ---- THE PROBLEMS (music out): three clues the buddies read for themselves
  {"id": "con1", "scene": "problems", "text": "Good question, Pip! Here are three clues. What do you notice?", "sfx": [["pop", "three"]]},
  {"id": "conB", "scene": "problems", "who": "basil", "text": "The recycled fuel has the taller stack of coins. It costs more than new uranium!", "sfx": [["ep03_coin", "coins"], ["ep03_coin", "costs"]]},
  {"id": "conP", "scene": "problems", "who": "pip", "text": "This label says plutonium: it can make new fuel, but it could also be used to make weapons. So it must be guarded!", "sfx": [["ep03_clank@-6", "guarded"]]},
  {"id": "conM", "scene": "problems", "who": "momo", "text": "And there's still a drum of leftover bits. So recycling doesn't make all the waste go away.", "hold": 0.3, "sfx": [["thud@-8", "drum"]]},
  {"id": "con2", "scene": "problems", "text": "Now look at the USA's timeline. Why do you think it stopped recycling?", "sfx": [["whoosh", "timeline"], ["ep03_stamp@-4", "stopped"]]},
  {"id": "con2B", "scene": "problems", "who": "basil", "text": "The clues! It cost a lot, and people worried about the plutonium. So it stopped, in the nineteen seventies and early eighties.",
   "sfx": [["ep03_coin", "cost"], ["ep03_clank@-8", "plutonium"]]},
  {"id": "con3", "scene": "problems", "text": "And now, in twenty twenty-six? Read the card.", "sfx": [["whoosh", "now"], ["pop", "card"]]},
  {"id": "con3P", "scene": "problems", "who": "pip", "text": "The US Department of Energy is exploring places to recycle used fuel one day!", "sfx": [["pop", "exploring"], ["ping", "places"]]},
  {"id": "sg1", "scene": "worldSG", "text": "And Singapore? Look at the map. Can you find a nuclear power station?", "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"]]},
  {"id": "sgB", "scene": "worldSG", "who": "basil", "text": "Nope! There isn't a single one.", "sfx": [["pop", "nope"]]},
  {"id": "sg2", "scene": "worldSG", "text": "Now read this news from twenty twenty-six. What is Singapore doing?", "sfx": [["pop", "news"]]},
  {"id": "sgM", "scene": "worldSG", "who": "momo", "text": "Studying small modular reactors! But it hasn't decided whether to use nuclear energy.", "sfx": [["pop", "studying"], ["sparkle", "modular"], ["click", "decided"]]},
  {"id": "sg3", "scene": "worldSG", "text": "And from twenty twenty-seven? Read the checklist. What will the experts check?", "sfx": [["pop", "checklist"]]},
  {"id": "sgP", "scene": "worldSG", "who": "pip", "text": "If Singapore is ready to decide! They check safety, radioactive waste, and what people think.", "hold": 0.2,
   "sfx": [["ep09_tick", "safety"], ["ep09_tick", "waste"], ["ep09_tick", "think"]]},
  # ---- THE OPEN QUESTION (no verdict: rule 4): the buddies take a side each; Momo sees why people disagree
  {"id": "momo2", "scene": "scale", "who": "momo", "text": "So, is recycling a good idea or not?"},
  {"id": "open", "scene": "scale", "text": "What do you think, Basil? And you, Pip?", "sfx": [["pop", "basil"]]},
  {"id": "openB", "scene": "scale", "who": "basil", "text": "Use it! So much energy is still inside.", "sfx": [["ep03_clink", "energy"]]},
  {"id": "openP", "scene": "scale", "who": "pip", "text": "Store it! Recycling costs a lot, and plutonium must be guarded.", "sfx": [["ep03_clink", "costs"]]},
  {"id": "openM", "scene": "scale", "who": "momo", "text": "You both have good reasons. No wonder people are still deciding!", "hold": 0.5, "sfx": [["sparkle", "deciding"]]},
  # ---- TEXTBOOK LINK (rule 2; rule 10), v3: Heart names the topic and asks; Pip names each form from what he saw; Momo says the rule
  {"id": "tb", "scene": "recap", "text": "Textbook links! This is from Primary Six: energy. So what happens to the energy in a nuclear power station?",
   "sfx": [["ding", "six"]]},
  {"id": "tbP", "scene": "recap", "who": "pip", "text": "Nuclear energy in the fuel becomes heat energy. The spinning turbine has kinetic energy. And the generator makes electrical energy!", "hold": 0.3,
   "sfx": [["pop", "nuclear"], ["pop", "heat"], ["turbine_spool@-10", "turbine"], ["pop", "kinetic"], ["pop", "electrical"]]},
  {"id": "tbM", "scene": "recap", "who": "momo", "text": "So energy can be converted from one form to another!", "hold": 0.3, "sfx": [["sparkle", "converted"]]},
  {"id": "try", "scene": "try", "text": "Try this! Line up some dominoes and push the first one. What happens?",
   "sfx": [["pop", "dominoes"], ["click", "push"], ["ep09_tick", "push+0.4"], ["ep09_tick", "push+0.75"], ["ep09_tick", "push+1.1"]]},
  {"id": "tryB", "scene": "try", "who": "basil", "text": "It knocks the next, and the next! Just like a chain reaction: one split atom sends out neutrons that split more atoms.", "hold": 0.5,
   "sfx": [["ep09_tick", "knocks"], ["ep09_tick", "next"], ["ding", "chain"], ["neutron_zip@-6", "neutrons"]]},
  {"id": "think", "scene": "think", "text": THINK, "hold": 0.4,
   "sfx": [["chime", 0.2], ["sun_whoosh@-8", "hot"], ["wind@-10", "snows"], ["sparkle", "answer"]]},
  # ---- CLOSE, v3: Heart asks; each buddy gives one row of the summary
  {"id": "close", "scene": "close", "text": "So, what do we remember?", "sfx": [["ding", "remember"]]},
  {"id": "closeM", "scene": "close", "who": "momo", "text": "Used nuclear fuel still has most of its energy inside!", "sfx": [["pop", "most"]]},
  {"id": "closeP", "scene": "close", "who": "pip", "text": "Some countries recycle it, like France and India.", "sfx": [["pop", "countries"]]},
  {"id": "closeB", "scene": "close", "who": "basil", "text": "But it's costly, the plutonium must be guarded, and some waste is still left.", "hold": 0.2, "sfx": [["pop", "costly"]]},
  {"id": "close2", "scene": "close", "text": "What would you choose?", "hold": 0.4, "sfx": [["sparkle", "choose"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
BEDS = [["pad_wonder", "fr1", "pip2", -16], ["pad_wonder", "close", "close2", -14]]

spec = {"episode": "SAU EP24", "title": "Is nuclear waste really waste? Used fuel still holds most of its energy",
        "tag": "🌏 TheOneApp, Explored · EP 24 · Nuclear waste",
        "intro": {"goals": [["⚛️", "Shrink into a nuclear power station", "shrink"], ["🔍", "Test Momo's idea", "idea"]]},
        "next": ["NEXT TIME", "Why is Christmas hot here,", "and cold in New York? 🎄"], "endChip": "🌏 TheOneApp, Explored · a new episode every day",
        "close": {"rows": [["🔋", "Most of its energy is still inside", "most", 0, "#2d6a4f"], ["♻️", "Some countries recycle it", "countries", 0, "#3a86ff"], ["⚖️", "Costly, guarded, some waste left", "costly", 0, "#e85d04"]]},
        "kws": [["j2a", "neutron", "NEUTRON", "#3a86ff"], ["j2d", "fission", "FISSION", "#e85d04"], ["j3a", "chain", "CHAIN REACTION", "#d00000"],
                ["j5e", "radiation", "RADIATION", "#7b2cbf"], ["inP", "plutonium", "PLUTONIUM", "#6c757d"], ["tbP", "nuclear", "NUCLEAR ENERGY", "#f4a261"]],
        "beds": BEDS, "segments": SEG, "outro": 6.8}   # 18 Dec: 6.8 s keeps NEXT TIME up for about 3.7 s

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
for (_, _, w, *_), sid in zip(spec["close"]["rows"], ("closeM", "closeP", "closeB")):   # each row pops on its buddy's word
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
assert E0["think"]["text"] == "Think about it! Christmas in Singapore is hot, but in New York it snows. Why? Answer next time!", "EP25 (Christmas) answers this: keep it word for word"
# Heart only asks, points and names: v3 checks EVERY Heart line (the episode and both Shorts), sentence by sentence. A sentence must be a
# question, or point ("Look...", "Watch...", "Read...", "Here's..."), or name ("This is...", "It's called...", "People call it..."), or
# set the scene ("We've shrunk!"). Only the series frame (welcome, countdown, Think about it, Now you know, like and subscribe) is exempt.
# The build fails if she tells a fact anywhere, and it prints every Heart sentence that is not a question, for a person to check.
import re
FRAME = {"welcome", "ready", "think", "nyk", "sub", "watch"}
POINT = ("look", "watch", "listen", "read", "follow", "here", "now look", "now watch", "now listen", "now read", "this is", "these are",
         "try this", "line up", "textbook links", "first, last time's question", "good question", "we've shrunk", "we're", "now we're")
def sentences(x): return [p.strip() for p in re.findall(r"[^.!?]+[.!?]+", x.replace("TheOneApp, Explored", "TheOneApp Explored"))]
def tells(s): l = s.lower(); return not (l.endswith("?") or l.startswith(POINT) or re.search(r"\bcall(ed)?\b", l))
def heart_tells(segs): return [(x["id"], s) for x in segs if not x.get("who") and x.get("text") and x["id"] not in FRAME for s in sentences(x["text"]) if tells(s)]
def heart_statements(segs): return [(x["id"], s) for x in segs if not x.get("who") and x.get("text") and x["id"] not in FRAME for s in sentences(x["text"]) if not s.endswith("?")]
assert not heart_tells(SEG), ("Heart only asks, points and names", heart_tells(SEG))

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
      ep("j4a", text="Look at the calendar: five years in a reactor! Here's a used fuel pellet, drawn as one hundred squares. How many have turned into leftover bits?", new_cut=True),
      ep("j4b"),
      ep("j4c", new_cut=True),
      ep("j4d", text="So why can't the reactor keep using it? Watch that neutron.", new_cut=True),
      ep("j4e", text="A leftover bit swallowed it. Gulp! Nothing split.", new_cut=True),
      ep("j4f", text="So the leftover bits get in the way, and the chain can't keep going!", new_cut=True),
      ep("j4g", text="But look at the yellow squares: the easy-to-split uranium. New fuel had about four. Now only one is left!", new_cut=True),
      ep("j4h", text="So it's running out! And most of the rest, only special fast reactors can use.", new_cut=True),
      WATCH, NYK_S, SUB_S]
# Short 2: "Why is used nuclear fuel kept under water?" (still hot; Basil sees the blue glow and Heart names it, Cherenkov light; the meter down here and up at the top; the sign)
S2 = [{"id": "q2", "scene": "qcard", "text": "Why is used nuclear fuel kept under water?", "new": True},
      ep("j5", silent=1.8),
      ep("j5a", text="This is used nuclear fuel, at the bottom of a deep pool. Read the thermometer. Is it cold?", new_cut=True),
      ep("j5b", text="No, it's still hot! So the water is here to cool it down.", new_cut=True),
      ep("j5h", text="Whoa, look! The water right next to it is glowing blue!", new_cut=True),
      ep("j5c"),   # 18 Dec: Heart only names the glow a buddy saw
      ep("j5d", text="Down here it clicks like mad. Up at the top, it's almost quiet! The water blocks something.", new_cut=True),
      ep("j5e", text="It's called radiation. Read the sign. Why must workers stay up there?", new_cut=True),
      ep("j5f", text="It can harm living things, and nobody can see or feel it. So the water keeps them safe!", new_cut=True),
      WATCH, NYK_S, SUB_S]
for S_ in (S1, S2):
    assert not heart_tells(S_), ("Shorts: Heart only asks, points and names", heart_tells(S_))
print("Heart's sentences that are not questions (each must point, name or set the scene):")
for n_, S_ in (("ep", SEG), ("s1", S1), ("s2", S2)):
    for i_, s_ in heart_statements(S_): print(f"  {n_} {i_:7s} {s_}")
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
for name, segs, outro in (("episode", SEG, 6.8), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0
    rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s) + .55
    if name == "episode": print("\n".join(rows[::6]))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate)")
