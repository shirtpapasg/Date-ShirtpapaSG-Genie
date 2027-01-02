"""ep23/make_segments.py: writes ep23_segments.json, EP23 "Why Does Ice Float? Density, And How Fish Survive A Frozen Lake" (TheOneApp,
Explored), plus short1_segments.json ("Why don't fish freeze under a frozen lake?") and short2_segments.json ("Ice is a solid. So why does
it float?").

v2, 17 Dec 2026 (ep23/SCRIPT_v2_socratic.md; handbook "Rule 17 Dec 2026"): the Socratic rewrite. Heart only asks, points and names; the
buddies guess, get it wrong, test it against what they see, and say each idea themselves: last time's answer (EP22's "Why does ice
float?"), the journey (now the micro-journey in ep23/mw23.js: you and the buddies are tiny bits of lake water, each in a glassy droplet),
the density beat (a fair sink/float test the buddies try: scenes "fair" and "blocks"), the turn and the Try this. Everything else is v1 as in
ep23/SCRIPT.md section 2 (draft 1 of 11 Dec 2026, the vault copy Plans/videos/Explored-EP23-frozen-lake.md). The Think about it stays
exactly as written (EP24, Nuclear, answers it). EP23 goes out on 20 December 2026. v2 never says "particles". Names Kokoro says wrongly
are fixed in the voice step only (ep23/voice23.py), never here. "10,000" is written "ten thousand" here; the captions show "10,000".
The Shorts are Socratic too (v2b, 18 Dec): v1's pictures, new lines (OLD below).

Format: the EP20 kit (ep20/make_segments.py). "who": heart (default) | pip | momo | basil. "soft": Heart's quiet BE THE THING voice.
"silent": picture-only seconds with natural sound only. A sound can be timed on a WORD of its segment (["ding", "ice"], "word#2",
"word+0.2"), carry a level ("wind@-10" = 10 dB quieter), and "beds" lays a soft music bed from one segment to another
(ep23/build_tl23.py). The journey (countdown -> back to normal size on the shore) has NO music (teacher, 26 Nov 2026); the music returns
softly for the world tour, and there is none under the density test or the turn ("imagine ice was denser").
    python3 ep23/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): a Singapore hawker centre; an iced Milo is set down, CLINK!; the cubes bob and float, ~9/10 under
  {"id": "c0", "scene": "coldOpen", "silent": 3.4, "sfx": [["ep05_kids@-16", 0.0], ["ep06_clink@-2", 0.75], ["ep03_clink@-6", 0.8], ["ep06_plop@-8", 1.0], ["hiss@-18", 1.6], ["bubble@-14", 2.2]]},
  # ---- HOOK (the one question inside 20 s; India and the USA named in the first 10 s)
  {"id": "hook", "scene": "coldOpen", "text": "Ice floats in your drink. In winter, it floats on lakes too, from Kashmir, India, to Minnesota, USA. And under the ice, fish are still alive! So why does ice float, and how do the fish survive?",
   "sfx": [["ep03_clink@-8", "drink"], ["wind@-10", "winter"], ["whoosh", "kashmir"], ["ping", "india"], ["whoosh", "minnesota"], ["ping", "usa"], ["underwater@-10", "under"], ["bubble@-8", "alive"], ["whoosh", "so"]]},
  # ---- LAST TIME'S ANSWER (v2: EP22's "Think about it", worked out by the buddies: Basil's wrong idea, Pip's test, Momo's idea)
  {"id": "last", "scene": "lastQ", "text": "First, last time's question! Lakes freeze in winter, but the ice stays on top. Why does ice float? What do you think?",
   "sfx": [["sparkle", "question"], ["crackle@-8", "freeze"], ["ep06_plop@-6", "float"]]},
  {"id": "basilA", "scene": "lastQ", "who": "basil", "text": "Easy! Ice floats because it's light. Look, a little ice cube!", "sfx": [["ep03_clink@-4", "little"]]},
  {"id": "pipA", "scene": "lastQ", "who": "pip", "text": "But an iceberg is as big as a building, Basil, and it floats! And a tiny pebble sinks.",
   "sfx": [["whoosh@-6", "iceberg"], ["sea_wash@-10", "building"], ["ep06_plop@-4", "pebble"], ["thud@-10", "sinks+0.3"]]},
  {"id": "momoA", "scene": "lastQ", "who": "momo", "text": "So it isn't about how heavy the whole thing is. Ice must be lighter than water for its size!", "sfx": [["ep03_stamp@-4", "lighter"], ["chime@-6", "size"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today: be a tiny bit of lake water in winter, and learn a bonus science word: density!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING, v2 (ep23/SCRIPT_v2_socratic.md): the Socratic micro-journey (ep23/mw23.js). You and the buddies are tiny bits of
  # lake water; Heart (soft) only asks, points and names; every idea lands on a buddy's line. NATURAL SOUND ONLY: the layered beds per
  # place (wind and lapping, the muffled deep, the freeze, under the ice), whooshes and the "aha" chimes are made by ep23/amb23.py from
  # the timeline, so these lines carry no word sounds of their own.
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["wind@-12", 0.0], ["sea_wash@-12", 0.1], ["whoosh", 0.9], ["splash@-4", 1.4], ["sparkle", 1.7], ["underwater@-8", 1.9]]},
  {"id": "j1a", "scene": "mwTop", "soft": True, "text": "We've shrunk! We're tiny bits of water at the top of Dal Lake, in Kashmir. Winter is coming. Which way is the heat going?"},
  {"id": "j1b", "scene": "mwTop", "who": "momo", "text": "Up, out of the water and into the cold air! We're losing heat."},
  {"id": "j1c", "scene": "mwTop", "who": "basil", "text": "Brr! And we're all squeezing closer together!"},
  {"id": "j1d", "scene": "mwTop", "soft": True, "text": "The same water, in less space. So is it heavier or lighter for its size?"},
  {"id": "j1e", "scene": "mwTop", "who": "pip", "text": "Heavier for its size. Uh-oh. That means we sink!", "hold": 0.5},
  {"id": "j2a", "scene": "mwSink", "who": "basil", "text": "Whee! But look, that water is going up!"},
  {"id": "j2c", "scene": "mwSink", "who": "momo", "text": "We're at six degrees. They're at eight. So warmer water rises, and colder water sinks!", "hold": 0.3},
  {"id": "j3", "scene": "mwTurn", "silent": 1.6},
  {"id": "j3a", "scene": "mwTurn", "soft": True, "text": "Here's the whole lake. Watch the water. What is it doing?"},
  {"id": "j3b", "scene": "mwTurn", "who": "pip", "text": "Going round and round! Now it's four degrees Celsius, from top to bottom.", "hold": 0.3},
  {"id": "j4a", "scene": "mwCold", "soft": True, "text": "Now the top gets colder still. Three degrees. Two. One. Basil, what will happen to us?"},
  {"id": "j4b", "scene": "mwCold", "who": "basil", "text": "We're colder, so we'll sink again! Ready... huh? We're not sinking!"},
  {"id": "j4c", "scene": "mwCold", "who": "momo", "text": "Look closely! This time we're not squeezing together. We're spreading out!"},
  {"id": "j4d", "scene": "mwCold", "who": "pip", "text": "More space means lighter for its size. So the coldest water stays on top!", "hold": 0.3},
  {"id": "j5", "scene": "mwFreeze", "silent": 2.8},
  {"id": "j5a", "scene": "mwFreeze", "soft": True, "text": "Zero degrees. We've frozen into ice, a solid! Look at the pattern. What do you see?"},
  {"id": "j5b", "scene": "mwFreeze", "who": "momo", "text": "Rings with six sides, like a honeycomb! And every ring has a gap in the middle."},
  {"id": "j5c", "scene": "mwFreeze", "who": "pip", "text": "All those gaps take up space. So when water freezes, it expands!", "hold": 0.3},
  {"id": "j5d", "scene": "mwFreeze", "soft": True, "text": "Here's a clue: candle wax. Watch it turn solid. What does it do?"},
  {"id": "j5e", "scene": "mwFreeze", "who": "basil", "text": "It shrinks! There's a dip in the middle. And the solid wax sinks!"},
  {"id": "j5g", "scene": "mwFreeze", "who": "momo", "text": "Wax shrinks, and so do most things when they freeze. But water expands. Water is unusual!", "hold": 0.4},
  {"id": "j6a", "scene": "mwLid", "soft": True, "text": "So now we take up more space than the water below. Do we sink, or float?"},
  {"id": "j6b", "scene": "mwLid", "who": "basil", "text": "We float! Ice is lighter for its size than water. We're a lid on the lake!", "hold": 0.3},
  {"id": "j6c", "scene": "mwLid", "soft": True, "text": "Now read two thermometers: the air, and the water under the ice."},
  {"id": "j6d", "scene": "mwLid", "who": "pip", "text": "The air is minus ten degrees. But the water under the ice is still liquid!"},
  {"id": "j6e", "scene": "mwLid", "who": "momo", "text": "The ice is like a blanket! It slows the heat getting out, so the water below doesn't freeze.", "hold": 0.3},
  {"id": "j7a", "scene": "mwUnder", "who": "momo", "text": "Look, fish! Are they frozen?"},
  {"id": "j7b", "scene": "mwUnder", "who": "basil", "text": "No! They're swimming, in liquid water!"},
  {"id": "j7c", "scene": "mwUnder", "soft": True, "text": "Read the thermometer down here, at the bottom."},
  {"id": "j7d", "scene": "mwUnder", "who": "pip", "text": "Four degrees! The heaviest water for its size sank down here, so the bottom is the warmest place in the lake.", "hold": 0.3},
  {"id": "j7e", "scene": "mwUnder", "soft": True, "text": "Now watch the fish. How are they moving?"},
  {"id": "j7f", "scene": "mwUnder", "who": "momo", "text": "Very slowly!"},
  {"id": "j7g", "scene": "mwUnder", "who": "basil", "text": "Like me on a cold day! Fish are cold-blooded: their bodies are as cold as the water."},
  {"id": "j7h", "scene": "mwUnder", "who": "pip", "text": "So they use less energy, and need less food. They're resting until spring.", "hold": 0.4},
  {"id": "jG", "scene": "povGrow", "silent": 2.2, "sfx": [["space_warp@-4", 0.0], ["sparkle", 0.5], ["splash@-8", 0.9], ["wind@-12", 1.2]]},
  # ---- DENSITY, v2: the sink/float test the buddies try themselves (no music: the plops and the scale are the sound); Heart names the word last
  {"id": "k0", "scene": "fair", "who": "basil", "text": "But wait. A big block of ice is heavy! And heavy things sink, don't they?", "sfx": [["wind@-16", 0.0], ["ep03_stamp@-6", "sink"]]},
  {"id": "k4", "scene": "fair", "who": "momo", "text": "Hmm. Let's do a fair test, with blocks of the same size!", "hold": 0.2, "sfx": [["ding", "fair"], ["pop", "same"]]},
  {"id": "k5", "scene": "blocks", "text": "Four blocks, all the same size: wood, ice, water and steel. Pip, what does the scale say?",
   "sfx": [["pop", "wood"], ["ep03_clink", "ice"], ["drip", "water"], ["ep03_clank@-4", "steel"]]},
  {"id": "k6", "scene": "blocks", "who": "pip", "text": "Wood, fifty grams. Ice, ninety-two. Water, one hundred. Steel, seven hundred and eighty! Same size, different mass.",
   "sfx": [["ep09_tick", "fifty"], ["ep09_tick", "ninety-two"], ["ep09_tick", "hundred"], ["thud@-4", "seven"], ["ding", "different"]]},
  {"id": "k7", "scene": "blocks", "text": "Now drop the wood, the ice and the steel into the water. What do you see?",
   "sfx": [["ep06_plop@-2", "wood+0.25"], ["splash@-8", "ice+0.25"], ["splash@-3", "steel+0.25"], ["thud@-6", "steel+0.9"]]},
  {"id": "k8", "scene": "blocks", "who": "momo", "text": "Wood and ice float. Steel sinks. Oh! The floaters are lighter than the same-size water, and the sinker is heavier!", "hold": 0.2,
   "sfx": [["bubble@-8", "float"], ["thud@-8", "sinks"], ["chime@-4", "oh"], ["pop", "lighter"], ["pop", "heavier"]]},
  {"id": "k9", "scene": "blocks", "text": "Scientists have a word for how much mass is packed into a space: density.", "sfx": [["squeeze@-6", "packed"], ["reveal", "density"]]},
  {"id": "k10", "scene": "blocks", "who": "basil", "text": "So ice floats because it's less dense than water. Even a giant iceberg!",
   "sfx": [["ep03_stamp", "less"], ["sea_wash@-10", "iceberg"]]},
  {"id": "k11", "scene": "blocks", "who": "pip", "text": "And four-degree water is the densest water of all. That's why it sank to the bottom of the lake!", "hold": 0.4,
   "sfx": [["pop", "densest"], ["whoosh@-6", "sank"], ["chime@-6", "lake"]]},
  # ---- THE TURN, v2: what if ice was denser? (the buddies work it out; no music; a breath; a soft chime)
  {"id": "t1", "scene": "whatIf", "text": "Now imagine ice was denser than water. What would happen to it?", "sfx": [["riser@-10", "imagine"]]},
  {"id": "t1b", "scene": "whatIf", "who": "pip", "text": "It would sink! Each winter, more ice would pile up on the bottom, and the whole lake could freeze solid!", "sfx": [["thud@-6", "sink"], ["thud@-6", "pile"], ["thud@-6", "bottom"], ["crackle@-6", "solid"]]},
  {"id": "t2", "scene": "whatIf", "silent": 1.4, "sfx": [["buzz@-10", 0.1], ["ep03_crunch@-6", 0.7]]},
  {"id": "t3", "scene": "lakeBack", "who": "basil", "text": "Phew! Good thing ice floats. The lid stays on top, and the fish rest safely below.", "hold": 0.2, "sfx": [["chime", "lid"], ["bubble@-10", "fish"]]},
  # ---- THE WORLD: India, the USA, Singapore (real maps; a soft music bed)
  {"id": "w1", "scene": "worldIN", "text": "In Kashmir, India, Chillai Kalan, the harshest forty days of winter, starts on the twenty-first of December. In January twenty twenty-six, parts of Dal Lake froze.",
   "sfx": [["whoosh", "kashmir"], ["ping", "india"], ["wind@-8", "harshest"], ["pop", "forty"], ["ding", "twenty-first"], ["whoosh", "january"], ["crackle@-6", "froze"]]},
  {"id": "w2", "scene": "worldUS", "text": "In Minnesota, USA, more than eleven thousand lakes freeze over in winter, and people fish through holes in the ice.",
   "sfx": [["whoosh", "minnesota"], ["ping", "usa"], ["ding", "eleven"], ["wind@-10", "winter"], ["splash@-10", "holes"]]},
  {"id": "basil3", "scene": "worldUS", "who": "basil", "text": "Ooh! Let's go skating on the lake!", "sfx": [["whoosh@-6", "skating"]]},
  {"id": "pip2", "scene": "worldUS", "who": "pip", "text": "Not so fast! Only grown-ups who check the ice say when it's safe.", "sfx": [["thud@-8", "fast"]]},
  {"id": "w3", "scene": "worldUS", "text": "Right, Pip! No ice is ever one hundred percent safe.", "sfx": [["ep03_stamp@-4", "hundred"]]},
  {"id": "w4", "scene": "worldSG", "text": "And Singapore? The coldest it has ever been here is nineteen degrees, so our reservoirs never freeze. Here, the ice that floats is in your drink!", "hold": 0.3,
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["ding", "nineteen"], ["ep08_lap@-8", "reservoirs"], ["ep03_clink", "drink"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row; density kept off the syllabus rows)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Three: some materials float, and some sink. In Primary Four: water can be a solid, a liquid or a gas, and matter has mass and occupies space. And when things lose heat, what happens?",
   "sfx": [["ding", "three"], ["ep06_plop@-6", "float"], ["ep03_clank@-6", "sink"], ["ding", "four"], ["pop", "solid"], ["pop", "liquid"], ["pop", "gas"]]},
  {"id": "tbM", "scene": "recap", "who": "momo", "text": "Most things contract. But water expands when it freezes!", "sfx": [["pop", "contract"], ["pop", "expands"]]},
  {"id": "tb5", "scene": "recap", "text": "In Primary Five: water freezes at zero degrees Celsius.", "hold": 0.3, "sfx": [["ding", "five"], ["crackle@-8", "zero"]]},
  # ---- TRY THIS, v2 (plastic cups only): Heart sets it up; the buddies see the result and explain it
  {"id": "try", "scene": "try", "text": "Try this with a grown-up! Pour the same amount of water into two plastic cups, and mark the level. Weigh one, then freeze it. Leave the other out. Plastic cups only, never glass! What do you see the next day?", "hold": 0.2,
   "sfx": [["drip", "pour"], ["click", "mark"], ["ep09_tick", "weigh"], ["door_open@-4", "freeze"], ["ep03_stamp@-4", "plastic"], ["ep09_tick", "next"]]},
  {"id": "tryB", "scene": "try", "who": "basil", "text": "The ice is above the line! It grew!", "sfx": [["pop", "above"]]},
  {"id": "tryP", "scene": "try", "who": "pip", "text": "But the scale shows the same mass as before.", "sfx": [["ep09_tick", "scale"], ["ding", "same"]]},
  {"id": "tryM", "scene": "try", "who": "momo", "text": "Same mass, more space. So ice is less dense than water!", "hold": 0.4, "sfx": [["pop", "mass"], ["pop", "space"], ["chime@-4", "less"]]},
  # ---- THINK ABOUT IT (leads to EP24)
  {"id": "think", "scene": "think", "text": "Think about it! Used fuel from a nuclear power station still has lots of energy left inside. So why do we call it waste? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["hum@-14", "station"], ["power_up@-8", "energy"], ["pop", "waste"], ["sparkle", "answer"]]},
  # ---- CLOSE (back to the opening image: the iced Milo at the hawker centre; then the frozen lake and a resting carp)
  {"id": "close", "scene": "close", "text": "So remember. When water freezes, it spreads out. Ice is less dense, so it floats and makes a lid on the lake. And below it, the fish rest till spring.", "hold": 0.4,
   "sfx": [["ep03_clink", "remember"], ["pop", "spreads"], ["pop", "less"], ["pop", "lid"], ["bubble@-8", "fish"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# The Shorts, v2b (18 Dec 2026): Socratic too (the teacher's rule covers every video). They keep v1's pictures (povFreeze, lakeLid,
# underIce, shore, density) and v1's line ids where a picture is timed on them, but Heart only asks, points and names, and a buddy
# reaches each idea. "Particles" is never said or shown.
OLD = [
  {"id": "j7", "scene": "povFreeze", "soft": True, "text": "Watch the thermometer. What happens to us at zero degrees?", "sfx": [["crackle@-10", "zero"]]},
  {"id": "j7p", "scene": "povFreeze", "who": "pip", "text": "We freeze into ice, a solid!", "sfx": [["crackle@-6", "freeze"], ["ep09_plink", "solid"], ["sparkle", "solid+0.4"]]},
  {"id": "j7q", "scene": "povFreeze", "soft": True, "text": "So do we sink, or float?"},
  {"id": "j8", "scene": "lakeLid", "who": "basil", "text": "We float! The ice makes a lid on the lake.", "sfx": [["ep06_plop@-6", "float"], ["crackle@-10", "lid"]]},
  {"id": "j8b", "scene": "lakeLid", "soft": True, "text": "And what does a lid do for the water below?"},
  {"id": "j8c", "scene": "lakeLid", "who": "pip", "text": "It's like a blanket! It slows the heat getting out, so the water stays liquid.", "sfx": [["wind@-12", "blanket"]]},
  {"id": "momo2", "scene": "underIce", "who": "momo", "text": "Look, fish! Are they frozen?", "sfx": [["underwater@-10", 0.0], ["bubble@-6", 0.4]]},
  {"id": "j9", "scene": "underIce", "who": "basil", "text": "No! They're swimming, in liquid water!", "sfx": [["underwater@-12", 0.0], ["bubble@-8", "liquid"]]},
  {"id": "j9b", "scene": "underIce", "soft": True, "text": "Watch them. How are they moving?", "sfx": [["underwater@-12", 0.0]]},
  {"id": "j10", "scene": "underIce", "who": "momo", "text": "Very slowly! Fish are cold-blooded: in cold water they slow down, move less and need less food.",
   "sfx": [["underwater@-12", 0.0], ["bubble@-10", "slow"]]},
  {"id": "j10b", "scene": "underIce", "who": "pip", "text": "They're resting, not asleep!", "sfx": [["bubble@-12", "resting"], ["chime@-8", "asleep"]]},
  {"id": "basil1", "scene": "shore", "who": "basil", "text": "Wait! Ice is a solid. And solids sink, don't they?", "sfx": [["wind@-16", 0.0], ["ep03_stamp@-6", "sink+0.3"]]},
  {"id": "pip1", "scene": "shore", "who": "pip", "text": "Then why does it float in my iced Milo?", "sfx": [["ep03_clink", "iced"], ["ep06_plop@-8", "milo"]]},
  {"id": "d2", "scene": "density", "text": "Let's test it! Two blocks, the same size: water and ice. Which has more mass?",
   "sfx": [["pop", "two"], ["pop", "water"], ["ep03_clink", "ice"]]},
  {"id": "d2b", "scene": "density", "who": "momo", "text": "The water! It's the same size, but more mass is packed in.", "sfx": [["thud@-6", "water"], ["ding", "more"]]},
  {"id": "d1", "scene": "density", "text": "Scientists call that density. So what can you say about ice?", "sfx": [["reveal", "density"]]},
  {"id": "d4", "scene": "density", "who": "basil", "text": "Ice is less dense than water. That's why it floats!", "sfx": [["ep03_stamp", "less"], ["chime@-6", "floats"]]},
  {"id": "d4b", "scene": "density", "who": "pip", "text": "For most things, the solid is denser, so it sinks. Water is unusual!", "sfx": [["pop", "denser"], ["sparkle", "unusual"]]},
]
# music: a soft wonder bed under the world tour and the textbook links, and under the close (none in the journey, the density test, the
# turn or the Try this)
BEDS = [["pad_wonder", "w1", "tb5", -13], ["pad_wonder", "close", "close", -13]]

spec = {"episode": "SAU EP23", "title": "Why does ice float? Density, and how fish survive a frozen lake",
        "tag": "🌏 TheOneApp, Explored · EP 23 · Why does ice float?",
        "intro": {"goals": [["💧", "Be lake water in winter", "lake"], ["⚖️", "Bonus word: DENSITY", "density"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🧊", "Water spreads out when it freezes", "spreads", 0, "#0077b6"], ["⚖️", "Ice is less dense, so it floats", "floats", 0, "#7b2cbf"],
                           ["🐟", "A lid on the lake; fish rest below", "fish", 0, "#2d6a4f"]]},
        "kws": [["j5a", "frozen", "FREEZE", "#0077b6"], ["j5a", "solid", "SOLID", "#457b9d"], ["j5c", "expands", "EXPAND", "#e85d04"], ["j6b", "float", "FLOAT", "#06d6a0"],
                ["k9", "density", "DENSITY · BONUS WORD", "#7b2cbf"], ["k10", "less", "LESS DENSE · BONUS WORD", "#9d4edd"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("k0")      # v2: the journey ends back at normal size on the shore (k0)
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
assert not any(ids.index(b[1]) <= ids.index(t) <= ids.index(b[2]) for b in BEDS for t in ("t1", "t1b", "t2", "t3")), "no music under the turn"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
assert "plastic" in E0["try"]["text"].lower() and "never glass" in E0["try"]["text"].lower()
assert E0["think"]["text"] == "Think about it! Used fuel from a nuclear power station still has lots of energy left inside. So why do we call it waste? Answer next time!", "EP24 (Nuclear) answers this: keep it word for word"
assert not any("particle" in x.get("text", "").lower() for x in SEG), "v2 never says particles"
HEART_TELLS = [x["id"] for x in SEG if x["id"].startswith("j") and not x.get("who") and x.get("text") and "?" not in x["text"] and x["id"] not in ("j6c", "j7c")]
assert not HEART_TELLS, ("in the journey Heart only asks, points and names", HEART_TELLS)

json.dump(spec, open(f"{H}/ep23_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep23_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6; SHORTS_BRIEF): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}; E.update({x["id"]: x for x in OLD})     # the Shorts cut from v1's lines (OLD)
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}     # as EP17, EP19 and EP20's Shorts
# Short 1 (the journey): "Why don't fish freeze under a frozen lake?" (ice floats and makes a lid; cold-blooded fish rest in the liquid water below)
S1 = [{"id": "q1", "scene": "qcard", "text": "Why don't fish freeze under a frozen lake?", "new": True},
      ep("j0", silent=2.0, sfx=[["wind@-12", 0.0], ["whoosh", 0.45], ["splash@-4", 0.8], ["sparkle", 1.1], ["underwater@-8", 1.3]]),
      ep("j7"), ep("j7p"), ep("j7q"), ep("j8"), ep("j8b"), ep("j8c"), ep("momo2"), ep("j9"), ep("j9b"), ep("j10"), ep("j10b"), WATCH, NYK_S, SUB_S]
# Short 2 (the density angle, Singapore): "Ice is a solid. So why does it float?" (a fair test on a balance; Heart names density; the buddies say the rest)
S2 = [{"id": "q2", "scene": "qcard", "text": "Ice is a solid. So why does it float?", "new": True},
      ep("c0", silent=2.0, sfx=[["ep05_kids@-16", 0.0], ["ep06_clink@-2", 0.3], ["ep03_clink@-6", 0.35], ["ep06_plop@-8", 0.55], ["bubble@-14", 1.2]]),
      ep("basil1"), ep("pip1"), ep("d2"), ep("d2b"), ep("d1"), ep("d4"), ep("d4b"), WATCH, NYK_S, SUB_S]
for S_ in (S1, S2):
    assert not any("particle" in x.get("text", "").lower() for x in S_)
    assert not [x["id"] for x in S_ if x["scene"] in ("povFreeze", "lakeLid", "underIce", "density") and not x.get("who") and x.get("text") and "?" not in x["text"]], "Shorts: Heart only asks"
for n, segs, title, kws in (("short1", S1, "Why don't fish freeze under a frozen lake?", [["j7p", "freeze", "FREEZE", "#0077b6"], ["j8", "float", "FLOAT", "#06d6a0"]]),
                            ("short2", S2, "Ice is a solid. So why does it float?", [["d1", "density", "DENSITY", "#7b2cbf"], ["d4", "less", "LESS DENSE", "#9d4edd"]])):
    json.dump({"episode": f"SAU EP23 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (EP20's measured rates: Heart 2.6 words/s, soft 2.35, buddies 2.9, countdown 4.7 s)
def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.35 if s.get("soft") else 2.9 if s.get("who") else 2.6
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0; rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s) + .55
    if name == "episode": print("\n".join(rows))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
