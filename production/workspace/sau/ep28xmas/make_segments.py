"""ep28xmas/make_segments.py: writes ep28x_segments.json, TheOneApp, Explored EP25 "Why Is Christmas Hot In Singapore But Cold In New York?"
(v2, Socratic, 17 Dec 2026), plus short1_segments.json ("Why is Christmas hot in Singapore, but cold in New York?") and short2_segments.json
("Which place gets Christmas Day first?").

v2 (17 Dec 2026; handbook Rule 17 Dec 2026; REWORK_PLAN.md): renumbered EP25 (release order: goes public Tue 22 Dec 2026, 00:00Z). Words
exactly as ep28xmas/SCRIPT_v2_socratic.md. Every science idea is worked out by the buddies (a guess, a wrong idea tested against what they
see, the idea said by a buddy); Heart only asks, points and names. The opening answers EP24's new Think-about-it ("Christmas in Singapore
is hot, but in New York it snows. Why?"); the end asks EP26's question (the atoms inside the Sun). The folder and file names stay ep28xmas /
ep28x (the upload ids sau-ep28x*), only what viewers see says EP25.

Format: the EP20 kit. "who": heart (default) | pip | momo | basil. "soft": Heart's quiet BE THE THING voice. "silent": picture-only seconds.
Sounds on words (["ding", "video"], "word#2", "word+0.2", "name@-6"); "beds" lay a soft music bed. The micro-journey (countdown -> the pop
back at Orchard Road, scenes mx* in ep28xmas/mx25.js) has NO music and no per-word sounds: its layered beds, whooshes and "aha" chimes are
made by ep28xmas/amb25.py from the timeline.
    python3 ep28xmas/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): three pictures of "Christmas" side by side: Pip in snow, Basil on a sunny beach, Momo under the lights
  {"id": "c0", "scene": "coldOpen", "silent": 1.5, "sfx": [["wind@-8", 0.0], ["whoosh", 0.0], ["sea_wash@-8", 0.1], ["whoosh", 0.12], ["sparkle", 0.5], ["chime@-6", 0.55], ["pop", 0.95]]},   # FIX 17 Dec (checker): a tighter opening, the first voice at about 2.5 s
  {"id": "pip1", "scene": "coldOpen", "who": "pip", "text": "Christmas means snow!", "sfx": [["wind@-10", 0.0]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "No way! Christmas means the beach!", "sfx": [["sea_wash@-10", 0.0]]},
  {"id": "momo1", "scene": "coldOpen", "who": "momo", "text": "Christmas means lights! Lots and lots of lights!", "sfx": [["sparkle", 0.2], ["lamp_click", "lights#2"]]},
  # ---- HOOK (the one question inside 20 s)
  {"id": "hook", "scene": "hook", "text": "Same day: the twenty-fifth of December. So why is it winter in New York, summer in Sydney, and warm all year in Singapore? And who gets Christmas first?",
   "sfx": [["ep03_stamp", "same"], ["whoosh", "winter"], ["wind@-8", "new"], ["sun_whoosh", "summer"], ["ping", "singapore"], ["ep09_tick", "who"], ["ding", "first"]]},
  # ---- LAST TIME: EP24's new Think-about-it, asked again; two guesses to test (the answer comes from the buddies in the journey)
  {"id": "last", "scene": "answer", "text": "Last time, I asked: Christmas in Singapore is hot, but in New York it snows. Why?",
   "sfx": [["chime", 0.1], ["sun_whoosh@-4", "hot"], ["wind@-8", "snows"], ["ep09_tick", "why"]]},
  {"id": "last2", "scene": "answer", "who": "basil", "text": "Easy! New York is further away from the Sun!", "sfx": [["whoosh@-4", "further"]]},
  {"id": "last3", "scene": "answer", "who": "momo", "text": "Hmm. Or maybe the sunlight lands differently there?", "sfx": [["sparkle@-4", "sunlight"]]},
  {"id": "last4", "scene": "answer", "text": "Two good ideas! Let's go and test them!", "sfx": [["pop", "two"], ["pop", "ideas"], ["whoosh", "test"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today: why Christmas is hot in some places and cold in others, how Singapore, India and the USA celebrate, and who gets Christmas first. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING (v2, Socratic): you and the three buddies are tiny bits of sunlight, each buddy in their own glowing bubble of light.
  # Heart only asks, points and names; every idea lands on a buddy's line. NATURAL SOUND ONLY (ep28xmas/amb25.py), no music.
  {"id": "j0", "scene": "mxDive", "silent": 3.2, "sfx": [["sun_whoosh", 0.05], ["roar@-14", 0.3], ["sparkle", 1.3], ["pop", 1.7], ["pop", 2.0], ["pop", 2.3]]},
  {"id": "j1a", "scene": "mxSpace", "soft": True, "text": "We're tiny bits of sunlight, racing away from the Sun. Look ahead. What can you see?"},
  {"id": "j1b", "scene": "mxSpace", "who": "pip", "text": "The Earth! It's just a tiny blue dot!"},
  {"id": "j1c", "scene": "mxSpace", "soft": True, "text": "Find Singapore and New York on it."},
  {"id": "j1d", "scene": "mxSpace", "who": "momo", "text": "They're both on the same tiny ball. So they're almost the same distance from the Sun!"},
  {"id": "j1e", "scene": "mxSpace", "who": "basil", "text": "Hmm. Then being far away can't be the whole answer.", "hold": 0.4},
  {"id": "j2", "scene": "mxSG", "silent": 2.6},
  {"id": "j3a", "scene": "mxSG", "who": "momo", "text": "Whee! We're coming down almost straight!"},
  {"id": "j3b", "scene": "mxSG", "soft": True, "text": "Look at the patch of ground our light lands on."},
  {"id": "j3c", "scene": "mxSG", "who": "pip", "text": "It's small, and really bright! All our light is squeezed onto one little spot."},
  {"id": "j3d", "scene": "mxSG", "who": "basil", "text": "And it's hot down here! Like the school field at noon!", "hold": 0.3},
  {"id": "j4", "scene": "mxNY", "silent": 2.4},
  {"id": "j5a", "scene": "mxNY", "who": "basil", "text": "Whoa! We're coming in sideways! Our light is all stretched out!"},
  {"id": "j5b", "scene": "mxNY", "soft": True, "text": "Is our light any weaker than in Singapore, or the same? Then why is it so cold here?"},   # FIX 17 Dec (checker): Heart asks
  {"id": "j5c", "scene": "mxNY", "who": "momo", "text": "Hmm. It's like spreading kaya on toast. Spread it over a bigger slice, and each bite gets less!"},
  {"id": "j5d", "scene": "mxNY", "who": "pip", "text": "So the same light, spread over about twice as much ground, warms each bit less. That's why New York is colder!", "hold": 0.5},
  {"id": "j6", "scene": "mxTilt", "silent": 2.6},
  {"id": "j7a", "scene": "mxTilt", "soft": True, "text": "But why does the light hit New York at a slant? Look at the whole Earth."},
  {"id": "j7b", "scene": "mxTilt", "who": "pip", "text": "It's leaning! The Earth isn't standing up straight!"},
  {"id": "j7c", "scene": "mxTilt", "who": "basil", "text": "And the top half, where New York is, leans away from the Sun."},
  {"id": "j7d", "scene": "mxTilt", "who": "momo", "text": "So the light reaches New York at a low slant. But Sydney, down south, leans towards the Sun. It's summer there!"},
  {"id": "j7e", "scene": "mxTilt", "soft": True, "text": "That lean is called the Earth's tilt.", "hold": 0.3},
  {"id": "j8", "scene": "mxOrbit", "silent": 2.2},
  {"id": "j9a", "scene": "mxOrbit", "who": "pip", "text": "Look! The Earth travels around the Sun, and the months tick by. One trip takes a whole year!"},   # FIX 17 Dec (checker): a buddy sees it
  {"id": "j9b", "scene": "mxOrbit", "who": "basil", "text": "It keeps leaning the same way, all the way round!"},
  {"id": "j9c", "scene": "mxOrbit", "who": "momo", "text": "So in June, on the other side of the Sun, the top half leans towards the Sun!"},
  {"id": "j9d", "scene": "mxOrbit", "who": "pip", "text": "Then it's summer in New York, and winter in Sydney. The seasons swap!"},
  {"id": "j9e", "scene": "mxOrbit", "soft": True, "text": "Basil, let's test your idea. In early January, the Earth is at its closest to the Sun."},
  {"id": "j9f", "scene": "mxOrbit", "who": "basil", "text": "Closest?! But that's when New York is coldest! So distance isn't the reason."},
  {"id": "j9g", "scene": "mxOrbit", "who": "pip", "text": "And Sydney has summer at the same time. If distance made winter, the whole Earth would be cold at once!", "hold": 0.4},
  {"id": "j10", "scene": "mxEq", "silent": 2.0},
  {"id": "j11a", "scene": "mxEq", "soft": True, "text": "And Singapore? Watch the noon Sun over Singapore through a whole year."},
  {"id": "j11b", "scene": "mxEq", "who": "momo", "text": "It stays high in the sky all year! We're so close to the equator."},
  {"id": "j11c", "scene": "mxEq", "who": "pip", "text": "So our sunlight always lands nearly straight down. That's why Singapore is warm all year!"},
  {"id": "j11d", "scene": "mxEq", "who": "basil", "text": "So that's the answer to last time's question. Not the distance. The tilt!", "hold": 0.6},
  {"id": "j12", "scene": "mxPop", "silent": 2.0, "sfx": [["sparkle", 0.1], ["pop", 0.45], ["whoosh", 0.5], ["lamp_click", 1.2], ["sparkle", 1.3]]},
  {"id": "pip2", "scene": "mxPop", "who": "pip", "text": "So no snowy Christmas for Singapore!"},
  {"id": "momo2", "scene": "mxPop", "who": "momo", "text": "That's okay. We have lights!", "sfx": [["lamp_click", "lights"], ["sparkle", "lights+0.1"]]},
  # ---- SINGAPORE (a soft music bed returns for the world tour)
  {"id": "sg1", "scene": "orchard", "text": "Christmas is a Christian festival that celebrates the birth of Jesus. In Singapore, people of every race and religion enjoy the lights, and Christmas Day is a public holiday.",
   "sfx": [["chime@-6", "christmas"], ["sparkle", "singapore"], ["ep05_kids@-14", "people"], ["ding@-6", "holiday"]]},
  {"id": "momo3", "scene": "orchard", "who": "momo", "text": "How do all those lights work?"},
  # ---- THE CLOSED CIRCUIT (P5), worked out by the buddies
  {"id": "circ1", "scene": "circuit", "text": "Here's one string of lights. What happens if I open the switch?", "sfx": [["power_up@-8", "string"], ["sparkle", "lights"], ["click", "open+0.7"], ["thud@-10", "switch+0.4"]]},
  {"id": "circ2", "scene": "circuit", "who": "basil", "text": "Only the light next to the switch goes out!", "sfx": [["pop@-4", "only"]]},
  {"id": "circ3", "scene": "circuit", "who": "pip", "text": "No, look! They all went out! The switch made a gap, so the current can't flow all the way round.", "sfx": [["ep09_tick", "all"], ["pop", "gap"]]},
  {"id": "circ4", "scene": "circuit", "who": "momo", "text": "Close it again, and they all glow! The current needs a closed circuit!", "hold": 1.6, "sfx": [["click", "close"], ["power_up@-6", "glow"], ["sparkle", "glow+0.2"]]},   # FIX 17 Dec: the key word lands before the cut
  # ---- INDIA (most viewers)
  {"id": "in1", "scene": "india", "text": "In India, Christmas Day is a holiday too. In Kerala, a bright Christmas star glows in front of many homes.",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["ping", "kerala"], ["sparkle", "star"], ["sparkle", "homes"]]},
  {"id": "in2", "scene": "india", "text": "In parts of South India, some families decorate a banana or a mango tree!", "sfx": [["pop", "banana"], ["pop", "mango"], ["sparkle", "tree"]]},
  {"id": "basil2", "scene": "mango", "who": "basil", "text": "A mango tree? Now that's my kind of Christmas tree!", "sfx": [["ep08_hop", "tree#2+0.3"]]},
  # ---- THE USA: New York's cold Christmas (v2: the Thanksgiving beat is cut for length; the USA's Christmas food is on the table below)
  {"id": "ny0", "scene": "newYork", "who": "momo", "text": "Brr! It's only half past four, and it's already getting dark!",   # FIX 17 Dec (checker): the short days of a northern December
   "sfx": [["footsteps@-8", 0.0], ["wind@-10", 0.2], ["ep09_tick", "half"], ["lamp_click", "dark"]]},
  # FIX 17 Dec (round 2, checker): Heart only asks; Basil reads the thermometer, Pip reads ten real Christmas mornings in Central Park
  # (2015-2024: snow on the ground only in 2024, the first white Christmas there since 2009; NWS New York)
  {"id": "ny1", "scene": "newYork", "text": "Look at the thermometer. How cold is it?",
   "sfx": [["wind@-8", "look"], ["ping", "thermometer"], ["ep09_tick", "cold"]]},
  {"id": "ny1b", "scene": "newYork", "who": "basil", "text": "Zero degrees! That's freezing!", "sfx": [["ping", "zero"], ["wind@-10", "freezing"]]},
  {"id": "ny1c", "scene": "newYork", "text": "So does New York get snow every Christmas Day? Here are ten Christmas mornings.",
   "sfx": [["whoosh", "here"], ["pop", "ten"], ["pop", "mornings"]]},
  {"id": "pip4", "scene": "newYork", "who": "pip", "text": "Only one had snow?! So a snowy Christmas is rare!", "sfx": [["sparkle", "one"], ["ep03_stamp@-4", "rare"]]},
  # ---- ADAPTATIONS (P6), worked out by the buddies: the fir in a New York home, then the reindeer
  {"id": "fir1", "scene": "fir", "text": "Many families put up a fir tree. Look out of the window. What's different about the trees?", "sfx": [["sparkle", "fir"], ["ep05_bell@-14", "tree"], ["whoosh@-6", "window"]]},
  {"id": "fir2", "scene": "fir", "who": "basil", "text": "The big tree lost all its leaves. But the fir is still green!", "sfx": [["wind@-12", "lost"], ["pop", "green"]]},
  {"id": "fir3", "scene": "fir", "who": "pip", "text": "Its leaves are thin like needles, and shiny like wax.", "sfx": [["whoosh", "leaves"], ["sparkle", "shiny"]]},
  {"id": "fir4", "scene": "fir", "who": "basil", "text": "Look under the snow! In winter, the ground freezes, so the roots can hardly get water!", "sfx": [["ep03_stamp@-8", "freezes"], ["drip@-6", "water"]]},   # FIX 17 Dec (checker): Basil reads the cut-away
  {"id": "fir4b", "scene": "fir", "text": "So how do waxy needles help?", "sfx": [["ep09_tick", "how"]]},
  {"id": "fir5", "scene": "fir", "who": "momo", "text": "It's like a raincoat! The wax keeps the water in, so the tree doesn't dry out!", "sfx": [["sparkle", "raincoat"], ["drip@-6", "water"]]},
  {"id": "rein1", "scene": "reindeer", "text": "Reindeer, from the Santa story, are real animals of the far north. Look closely at one hair.",
   "sfx": [["sparkle", "story"], ["wind@-10", "north"], ["whoosh", "closely"]]},
  {"id": "rein2", "scene": "reindeer", "who": "momo", "text": "It's hollow, and full of air! Like a puffy winter jacket!", "sfx": [["pop", "hollow"], ["bubble", "air"]]},
  {"id": "rein3", "scene": "reindeer", "who": "pip", "text": "The trapped air keeps the warmth in!", "sfx": [["sparkle", "warmth"]]},
  {"id": "rein4", "scene": "reindeer", "who": "basil", "text": "And those wide hooves spread out like snowshoes, so they don't sink in the snow!", "sfx": [["footsteps@-6", "hooves"], ["pop", "snowshoes"]]},
  {"id": "rein5", "scene": "reindeer", "text": "These are called structural adaptations.", "hold": 0.3, "sfx": [["ep03_stamp", "structural"]]},
  # ---- AUSTRALIA, then the Christmas table (real Christmas food of the four countries shown)
  {"id": "feast1", "scene": "feast", "text": "And what's on the Christmas table? Each country has its own favourites.", "sfx": [["ep03_clink", "table"], ["sparkle", "favourites"]]},
  {"id": "feast2", "scene": "feast", "who": "momo", "text": "In Singapore, a log cake and roast turkey! And in Kerala, in India, a rich plum cake!", "sfx": [["pop", "log"], ["pop", "turkey"], ["pop", "plum"]]},
  {"id": "feast3", "scene": "feast", "who": "pip", "text": "In the USA: roast ham or turkey, and gingerbread cookies!", "sfx": [["pop", "ham"], ["pop", "gingerbread"]]},
  {"id": "feast4", "scene": "feast", "who": "basil", "text": "And in Sydney: cold prawns, pavlova and mangoes. Cool food for a summer Christmas!", "hold": 0.3, "sfx": [["pop", "prawns"], ["pop", "pavlova"], ["pop", "mangoes"], ["sparkle", "summer"]]},
  # ---- THE SPIN (P3 day and night), worked out by the buddies; who gets Christmas first
  {"id": "spin0", "scene": "spin", "silent": 2.2, "sfx": [["whoosh", 0.05], ["coil_spin@-6", 0.3], ["ep09_tick", 1.2], ["ep09_tick", 1.6], ["ding", 2.0]]},
  {"id": "spin1", "scene": "spin", "text": "So who gets Christmas Day first? Watch the Earth spin.", "sfx": [["ding", "first"], ["coil_spin@-6", "spin"]]},
  {"id": "spin2", "scene": "spin", "who": "momo", "text": "Everyone at the same time? It's the same date!", "sfx": [["ep09_tick", "same"]]},
  {"id": "spin3", "scene": "spin", "who": "pip", "text": "No, look! As the Earth spins, midnight sweeps around the world, one place after another.", "sfx": [["coil_spin@-6", "spins"], ["whoosh", "sweeps"], ["ep09_tick", "one"], ["ep09_tick", "another"]]},
  {"id": "spin4", "scene": "spin", "who": "basil", "text": "So day and night come from the Earth spinning! One whole spin takes twenty-four hours.", "sfx": [["sparkle", "day"], ["ep09_tick", "twenty-four"]]},
  # FIX 17 Dec (round 2, checker): Heart only asks; Momo reads the first place off the globe, Pip and Basil read the clocks and work out the gaps
  {"id": "kir1", "scene": "kiribati", "text": "So, which place did midnight reach first?", "sfx": [["whoosh", "which"], ["ep09_tick", "midnight"]]},
  {"id": "kir1b", "scene": "kiribati", "who": "momo", "text": "Kiritimati, in Kiribati! Hey, that sounds like Christmas!",
   "sfx": [["ping", "kiritimati"], ["sea_wash@-10", "kiribati"], ["jiggle@-6", "sounds"]]},
  {"id": "kir1c", "scene": "kiribati", "text": "It is! Its name means Christmas.", "sfx": [["tada@-4", "means"]]},
  {"id": "kir2", "scene": "kiribati", "text": "At that moment, what time is it in Singapore and New York?", "sfx": [["ep09_tick", "time"], ["pop", "singapore"], ["pop", "york"]]},
  {"id": "kir3", "scene": "kiribati", "who": "pip", "text": "Singapore's clock says six in the evening. Six more hours to midnight!",
   "sfx": [["ep09_tick", "evening"], ["coil_spin@-8", "hours"], ["ding", "midnight"]]},
  {"id": "kir4", "scene": "kiribati", "who": "basil", "text": "New York's says five in the morning. Seven hours to noon, then twelve more. Nineteen hours!", "hold": 0.3,
   "sfx": [["ep09_tick", "morning"], ["coil_spin@-8", "seven"], ["coil_spin@-8", "twelve"], ["ding", "nineteen"]]},
  # ---- THE TURN: who was right? (the buddies say both ideas)
  {"id": "momo4", "scene": "turn", "who": "momo", "text": "So who was right about Christmas?", "sfx": [["ep09_tick", "right"]]},
  {"id": "turn", "scene": "turn", "text": "You all were!", "sfx": [["tada", "all"]]},
  {"id": "turn2", "scene": "turn", "who": "pip", "text": "Same date, different weather. That's the tilt!", "sfx": [["whoosh", "tilt"]]},
  {"id": "turn3", "scene": "turn", "who": "basil", "text": "Different times. That's the spin!", "hold": 0.3, "sfx": [["coil_spin@-6", "spin"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row)
  {"id": "tb", "scene": "recap", "text": "Now for the textbook links! In Primary Three: day and night happen because the Earth rotates, once every twenty-four hours. In Primary Five: a closed circuit lets the current flow. In Primary Six: structural adaptations help the fir and the reindeer cope with the cold.", "hold": 0.3,
   "sfx": [["ding", "three"], ["coil_spin@-8", "rotates"], ["ding", "five"], ["click", "closed"], ["ding", "six"], ["pop", "fir"], ["pop", "reindeer"]]},
  # ---- TRY THIS (safe, cheap, clear)
  {"id": "try", "scene": "try", "text": "Try this with a grown-up! In a dark room, shine a torch straight down at some paper, then at a slant. Trace both spots. Which one is bigger, and dimmer?", "hold": 0.6,
   "sfx": [["lamp_click", "dark"], ["click", "torch"], ["whoosh", "slant"], ["pop", "trace"], ["pop", "bigger"], ["sparkle", "dimmer"]]},
  # ---- THINK ABOUT IT (answered by EP26, the Sun)
  {"id": "think", "scene": "think", "text": "Think about it! A nuclear power station splits atoms. The Sun gets energy from atoms in a different way. What happens to the atoms inside the Sun? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["pop", "station"], ["split_boom@-12", "splits+0.3"], ["sun_whoosh@-4", "sun"], ["sparkle", "energy"], ["ep09_tick", "what"], ["ding", "next"]]},
  # ---- CLOSE (back to the opening picture: the three Christmases)
  {"id": "close", "scene": "close", "text": "So remember. Christmas is on the same date everywhere. As the tilted Earth travels around the Sun, it's winter in New York and summer in Sydney. Its spin brings Christmas Day to Kiritimati first. And Singapore, near the equator, stays warm all year!", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "tilted"], ["pop", "spin"], ["pop", "equator"], ["sparkle", "year"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: none in the journey; a soft wonder bed for the world tour (Singapore to Sydney), a soft bed under the turn and the close
BEDS = [["pad_wonder", "sg1", "basil2", -16], ["pad_wonder", "feast1", "feast4", -16], ["pad_wonder", "turn", "close", -14]]

spec = {"episode": "SAU EP25", "title": "Why is Christmas hot in Singapore but cold in New York?",
        "tag": "🌏 TheOneApp, Explored · EP 25 · Christmas around the world",
        "intro": {"goals": [["☀️", "Why hot or cold?", "hot"], ["🎄", "Singapore, India and the USA", "singapore"], ["🌏", "Who gets Christmas first?", "first"]]},
        "next": ["NEXT TIME", "What happens to", "the atoms inside", "the Sun? ☀️"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🌍", "The tilt: winter or summer", "tilted", 0, "#3a86ff"], ["🔄", "The spin: who's first", "spin", 0, "#7b2cbf"], ["☀️", "Near the equator: warm all year", "equator", 0, "#e85d04"]]},
        "kws": [["j7e", "tilt", "TILT", "#3a86ff"], ["j9a", "around", "ORBIT", "#06a77d"], ["circ4", "closed", "CLOSED CIRCUIT", "#2d6a4f"],
                ["rein5", "structural", "STRUCTURAL ADAPTATION", "#7b2cbf"], ["spin4", "spinning", "ROTATION", "#e85d04"]],
        "beds": BEDS, "segments": SEG, "outro": 7.6, "gaps": [0.45, 0.6]}   # FIX 17 Dec (checker): the NEXT TIME card holds over 4 s   # v2: tighter gaps (the Socratic lines run longer)

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("sg1")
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
# the Socratic rule (17 Dec 2026): in the journey Heart only asks, points and names (no line of hers ends a concept); a buddy says each idea
for s in SEG[j0 + 1:j1]:
    if s.get("text") and s.get("who", "heart") == "heart": assert s.get("soft"), ("journey Heart lines are soft", s["id"])

json.dump(spec, open(f"{H}/ep28x_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep28x_segments.json", len(SEG), "segments")

# ---- the Shorts: the episode's own words (the same line ids, so the same voices and lip-sync); "new": a new sentence
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "subs", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}     # as EP17, EP19 and EP20's Shorts
# Short 1 (the journey): Singapore's small bright spot, New York's stretched one, and the tilt that makes the slant
S1 = [{"id": "q1", "scene": "qcard", "text": "Why is Christmas hot in Singapore, but cold in New York?", "new": True},
      ep("j2", silent=2.0), ep("j3a"), ep("j3c"), ep("j4", silent=1.8), ep("j5a"), ep("j5d"),
      ep("j6", silent=1.6), ep("j7b"), ep("j7c"), ep("j7d"), WATCH, NYK_S, SUB_S]
# Short 2 (a different angle): who gets Christmas Day first? the spin; Kiritimati
S2 = [{"id": "q2", "scene": "qcard", "text": "Which place gets Christmas Day first?", "new": True},
      ep("spin0"), ep("spin2"), ep("spin3"), ep("spin4"), ep("kir1"), ep("kir1b"), ep("kir1c"), ep("kir2"), ep("kir3"), ep("kir4"), WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "Hot in Singapore, cold in New York?", [["j7b", "leaning", "TILT", "#3a86ff"]]),
                            ("short2", S2, "Who gets Christmas Day first?", [["spin4", "spinning", "ROTATION", "#e85d04"]])):
    json.dump({"episode": f"SAU EP25 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (EP19/EP20's measured rates: Heart 2.6 words/s, soft 2.35, buddies 2.9, countdown 4.7 s)
def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.35 if s.get("soft") else 2.9 if s.get("who") else 2.6
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 7.6), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0; rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s) + .55
    if name == "episode": print("\n".join(rows[::4]))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
