"""script.py: P6 EP11, v2 SOCRATIC (22 Dec 2026): new episode written the Socratic way from the 30 Nov plan.
Every concept is worked out by the buddies in 2-3 way exchanges (the teacher, 17 Dec): a buddy guesses, Heart asks them to look at or test
something on screen, another buddy notices what it shows, a buddy says the idea in plain words, and only then Heart gives the textbook word.
The plan's Heart lines on natural gas, fossil fuels, photosynthesis, the buried remains, non-renewable, the solar panel, wind and moving water,
and the switch are now questions, and the facts have moved to Pip, Momo and Basil. 154 spoken lines (unisons counted). The table of concepts
is in SCRIPT_v2_socratic.md; the new settings are in NEW_SCENES.md.

P6 EP11 "Energy Sources: Fossil Fuels, Renewable | Where Does the Energy in Your Fan Come From? | P6 EP11", the TheOneApp, Explained episode
for P6 EP11 (Ch 2 Energy Conversion, TB pp. 32-35; Standard only). Plan: vault Plans/videos/P6-new/p6_ep11_explained_script.md. It takes over
the old P6 no. 5 entry in TheOneApp in place (was: 'JSEYGYhemX8'); the old film stays on YouTube.
KEPT FROM THE PLAN: the cold open at home (Momo presses the switch on a standing fan and thanks it, a THANK YOU, SWITCH! note beside it; WHERE
DOES THE ENERGY COME FROM? from the first frame); the pick (1 the switch: Momo, the cold open's wrong idea; 2 the power station: Basil; 3 the
Sun: Pip, right); ZOOM IN! (along the wire to a power station by the sea, then the rock layers); the ride back in time (Spark Zap, "zap"); side
by side (fossil fuels, the floating solar farm on Tengeh Reservoir, wind and moving water); the spot the mistake on PIP's notes; the answer
(the chain back to the Sun; the switch only closes the circuit); the payoff ("Thank you, Sun!"); the close and the like and subscribe line.
CHANGED FROM THE PLAN: no character speaks a sound word, so the switch sound is left to the sound effect and the word in the air (o001, p101).
"Directly or indirectly" (card 2) is now worked out first, with wet clothes in the sunshine and the fan (scene sunpaths). Pip's mistake is now
tested on screen (a warm pack in the dark, then a bright, cool lamp) before the fix is written.
SPOT THE MISTAKE: THREE statements (teacher, 1 Dec), the wrong one on LINE 2: "Solar panels convert heat energy to electrical energy." ->
"Solar panels convert light energy to electrical energy."; line 1 is the plan's; line 3 is new and correct ("Fossil fuels take millions of
years to form.", from card 3). Basil reads the mark sentence strip (2.20). Pip stays shy through the whole fix; YOU +1, the buddies nothing.
CARD READERS (as the plan): MOMO reads all three, and she says the idea in her own words just before each one: card 1 (2.16) after z106c; card
2 (2.18) after r108f; card 3 (2.17) after s102f. Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (spell-words.js P6 comb no. 11), in the order first said: NATURAL GAS
(z102f), FOSSIL FUELS (z106d), NON-RENEWABLE (s102g), SOLAR PANEL (s104h), RENEWABLE (s106f). None is said in the cold open or the pick.
THE 95% CHIP: the figure is on screen only (TB p. 33); the buddies say "almost full" and "most", so only the chip changes if the figure does.
SAFE: the fan is switched on at its own switch; nobody touches a socket or a plug; the power station is seen from outside only; the switch is
tested in a circuit drawing; Heart sets up the warm pack and the lamp; no animal is shown being eaten; nobody looks straight at the Sun.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line. No GLITCH; no costumes; no guest; the buddies wear no items and never run.
P6 words (README, binding): energy is converted, never made by a switch or a power station and never "used up"; "gains heat from"; "kinetic
energy", never "moving energy"; no particles; nothing above the syllabus.
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name) · ("hold", mark, s, gap)."""
import re
H, P, B, M, G = "heart", "pip", "basil", "momo", "glitch"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used; make_voice imports them
PRON = {}
D = {"pre": .45, "post": .35}
def o(**k): return {**D, **k}

RIDE = {"speed": .88, "soft": True, "gap": .6}
slug = lambda w: re.sub(r"[^a-z]+", "_", w.lower()).strip("_")
def kwrecap(words):
    out = [("scene", "kwrecap"), ("say", "h860", H, "Let's read today's key words together! Ready?", {"pre": .7, "post": .5})]
    for w in words:
        k = slug(w)
        out += [("say", "hk_" + k, H, w + ".", {"pre": 0}), ("unison", "uk_" + k, w + ".", {"pre": .25, "post": .4, "quiet": True})]
    return out + [("say", "h864", H, "Well done!", {"pre": .2, "post": .7})]
NYK = [("scene", "nyk"),
 ("unison", "u1300", "Say it with us!", {"pre": .7}), ("wait", .8),
 ("say", "h1304a", H, "Ready?", {"pre": 0}),
 ("say", "h1304o", H, "One!", {"pre": .45}),
 ("say", "h1304t", H, "two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 # the teacher, 30 Nov ("yes, add the subscribe line", then "do some amazing animation for the like and subscribe line too"): one Heart line to
 #   the grown-ups under the shared LIKE / bell / SUBSCRIBE beat (../subscribe_end.js, ../SUBSCRIBE.md)
 ("say", "h1306", H, "Grown-ups, if this helped, like and subscribe for the next adventure!", {"pre": 2.0, "post": .3, "kw": [["klike", "like"], ["ksub", "subscribe"]]}),
 ("wait", 2.6)]
KEYWORDS = ["Natural gas", "Fossil fuels", "Non-renewable", "Solar panel", "Renewable"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 11), in the order first said (= the pop order)

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the plan: Momo reads all three. text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a hot afternoon at home: Momo presses the switch on a standing fan, pats it and beams at it, a THANK YOU, SWITCH!
 #      note beside it; WHERE DOES THE ENERGY COME FROM? from the first frame; Basil and Pip have come in (a cut); Heart arrives. No key word.
 ("scene", "fanhook"), ("wait", .9),
 ("say", "o001", M, "Thank you, switch! You make all the energy for my fan!", {"pre": .2, "post": .9, "kw": [["oswitch", "switch"], ["oenergy", "energy"], ["ofan", "fan"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "The power station makes it. Done. Obviously.", o(pre=.45, kw=[["opower", "power"], ["oobv", "obviously"]])),
 ("say", "o004", P, "Um... I think it comes from even further away.", o(pre=.45, post=.3, kw=[["ofurther", "further"]])),
 ("scene", "fanwelcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... where does the energy in your fan come from? Let's investigate!", o(pre=.3, post=.6, kw=[["henergy", "energy"], ["hfan", "fan"], ["hinv", "investigate"]])),
 # ---- the one pick: trace the fan's energy back: the switch, the power station, or the Sun?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "What kind of energy runs this fan?", o(pre=.5, post=.3, kw=[["lkind", "kind"], ["lfan", "fan"]])),
 ("say", "l102b", B, "Electrical energy. Obviously.", o(pre=.45, post=.3, kw=[["lelec", "electrical"]])),
 ("say", "l103", H, "Trace it back, step by step. Where did that energy first come from?", o(pre=.5, post=.3, kw=[["ltrace", "trace"], ["lfirst", "first"]])),
 ("say", "l104", H, "The switch, the power station, or the Sun?", o(pre=.5, post=.3, kw=[["c1", "switch"], ["c2", "power"], ["c3", "sun"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Basil 2, Pip 3: the plan's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! The switch makes it. I pressed it, and the fan started!", o(pre=.2)),
 ("say", "p102", B, "Two. The power station. That is where energy is made. Obviously.", o(pre=.45)),
 ("say", "p103", P, "Three. Um... the Sun? Food goes back to the Sun, so maybe this does too.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the trio by the fan; the dive along the power lines to a power station by the sea, seen from outside.
 #      CONCEPT natural gas: Basil's guess (energy from nothing) -> the pipe and its sign -> Momo sees it -> Pip says it -> Heart names NATURAL
 #      GAS. CONCEPT converts: the same guess (energy is made there) -> the arrows in and out -> Basil changes his mind -> Heart names CONVERTS.
 #      CONCEPT most of Singapore's electricity: Momo's guess (half) -> the bar with the 95% chip -> Pip says it.
 ("scene", "zoomwire"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Follow the wire. ZOOM IN!", o(pre=.2, post=.1, kw=[["zwire", "wire"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive along the power lines to the power station
 ("say", "z102", H, "Here is a power station. What does it do?", o(pre=.5, post=.3, kw=[["zstation", "station"]])),
 ("say", "z102b", B, "It makes energy from nothing. Obviously.", o(pre=.45, post=.3, kw=[["znothing", "nothing"]])),
 ("say", "z102c", H, "Look at the side of the building. What do you notice?", o(pre=.5, post=.4, kw=[["zside", "side"]])),
 ("say", "z102d", M, "Ooh! A pipe goes in! Its sign says gas, with a flame!", o(pre=.45, post=.3, kw=[["zpipe", "pipe"], ["zgas", "gas"], ["zflame", "flame"]])),
 ("say", "z102e", P, "Um... so it burns gas. It does not get energy from nothing!", o(pre=.45, post=.3, kw=[["zburns", "burns"]])),
 ("say", "z102f", H, "Yes! This fuel is called natural gas.", o(pre=.5, post=2.2, term=["natural gas"], kw=[["kwng", "natural"]])),
 ("say", "z103", H, "Now look at the two arrows. What goes in, and what comes out?", o(pre=.5, post=.3, kw=[["zarrows", "arrows"], ["zin", "in"], ["zout", "out"]])),
 ("say", "z103b", B, "Energy in the gas goes in. Electrical energy comes out. Hmm. It only changes form.", o(pre=.45, post=.3, kw=[["zelec", "electrical"], ["zform", "form"]])),
 ("say", "z103c", H, "Yes! The science word for that is converts.", o(pre=.5, post=.4, kw=[["zconv", "converts"]])),
 ("say", "z104", H, "How much of Singapore's electricity comes from natural gas?", o(pre=.5, post=.3, kw=[["zmuch", "much"]])),
 ("say", "z104b", M, "Ooh! Maybe half?", o(pre=.45, post=.3, kw=[["zhalf", "half"]])),
 ("say", "z104c", H, "Watch the bar fill up. Is it half?", o(pre=.5, post=.5, kw=[["zbar", "bar"]])),
 ("say", "z104d", P, "Um... it is almost full! Most of Singapore's electricity comes from burning natural gas!", o(pre=.45, post=.4, kw=[["zfull", "full"], ["zmost", "most"]])),
 # ---- THE ROCK LAYERS: CONCEPT fossil fuels: Basil's guess (a factory) -> the ground cut away -> Pip (deep between the rocks), Momo (a leaf
 #      and a fish pressed into the rock) -> the sign -> Basil (millions of years ago: no factory) -> Momo says it -> Heart names REMAINS and
 #      FOSSIL FUELS; card 1 (Momo). Then Basil's guess (the soil) sends them on the ride.
 ("scene", "rocklayers"), ("wait", .25),
 ("say", "z105", H, "Here are natural gas, coal and petroleum. Where do these fuels come from?", o(pre=.2, post=.3, kw=[["zng", "natural"], ["zcoal", "coal"], ["zpet", "petroleum"]])),
 ("say", "z105b", B, "A factory. People make them. Obviously.", o(pre=.45, post=.3, kw=[["zfactory", "factory"]])),
 ("say", "z105c", H, "Let's cut away the ground and look.", o(pre=.5, post=.6, kw=[["zcut", "cut"]])),
 ("say", "z105d", P, "Um... they are deep down, between layers of rock!", o(pre=.45, post=.3, kw=[["zdeep", "deep"], ["zlayers", "layers"]])),
 ("say", "z105e", M, "Ooh! And I see a leaf shape and a fish shape, pressed into the rock!", o(pre=.45, post=.3, kw=[["zleaf", "leaf"], ["zfish", "fish"]])),
 ("say", "z106", H, "When did they live? Read the sign.", o(pre=.5, post=.3, kw=[["zsign", "sign"]])),
 ("say", "z106b", B, "Millions of years ago. Hmm. So no factory made these.", o(pre=.45, post=.3, kw=[["zmill", "millions"], ["zno", "no"]])),
 ("say", "z106c", M, "So what was left of those old plants and animals became fuels!", o(pre=.45, post=.3, kw=[["zleft", "left"], ["zbecame", "became"]])),
 ("say", "z106d", H, "Yes! What was left is called remains. The fuels are called fossil fuels.", o(pre=.5, post=2.2, term=["fossil fuels"], kw=[["zrem", "remains"], ["kwff", "fossil"]])),
 *card(1, "m101", "Fossil fuels are formed from the remains of plants and animals", M, "that lived millions of years ago."),
 ("say", "z107", B, "Millions of years. Long wait. Noted.", o(pre=.3, post=.3, kw=[["zwait", "wait"]])),
 ("say", "z108", H, "So, where did those plants get their energy?", o(pre=.5, post=.3, kw=[["zwhere", "where"]])),
 ("say", "z108b", B, "From the soil, through their roots. Obviously.", o(pre=.45, post=.4, kw=[["zsoil", "soil"]])),
 # ---- THE RIDE BACK IN TIME (camera move 2): the Spark Zap shrink along the wire into an ancient swamp; the trio tiny among giant ferns.
 #      CONCEPT photosynthesis: Basil's guess (the soil, z108b) -> the light on the leaves -> Pip sees it -> Basil says it -> Heart names it.
 #      CONCEPT the animals' energy: Basil's guess (lying in the sunshine) -> the bite marks -> Pip says it.
 #      CONCEPT buried for millions of years: Momo's guess (they disappear) -> the time-lapse and the year counter -> Basil, Momo.
 #      CONCEPT the energy in natural gas came from the Sun: the glowing line -> Pip follows it -> Basil says it; the Spark Zap POP! back
 ("scene", "swamp"), ("wait", .25),
 ("say", "r101", H, "Hold on tight! Shrink down, and ride back along the wire, millions of years!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rback", "back"], ["ryears", "years"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! A swamp full of giant plants!", o(pre=.4, kw=[["rswamp", "swamp"], ["rgiant", "giant"]])),
 ("say", "r103", H, "Look up. What is landing on the leaves?", o(pre=.5, post=.4, kw=[["rlook", "look"], ["rleaves", "leaves"]])),
 ("say", "r103b", P, "Um... light from the Sun! And food is forming inside the leaves!", o(pre=.45, post=.3, kw=[["rlight", "light"], ["rfood", "food"]])),
 ("say", "r103c", B, "Hmm. So it is not the soil. Plants use light to make food.", o(pre=.45, post=.3, kw=[["rnot", "not"], ["ruse", "use"]])),
 ("say", "r103d", H, "Yes! Your textbook calls that photosynthesis.", o(pre=.5, post=.4, kw=[["rphoto", "photosynthesis"]])),
 ("say", "r104", H, "And how did the animals here get their energy?", o(pre=.5, post=.3, kw=[["ranimals", "animals"]])),
 ("say", "r104b", B, "They lie in the sunshine. Like me. Obviously.", o(pre=.45, post=.3, kw=[["rlie", "lie"]])),
 ("say", "r104c", H, "Look at the leaves by the water. What has changed?", o(pre=.5, post=.3, kw=[["rwater", "water"]])),
 ("say", "r104d", P, "Um... bite marks! The animals got their energy by eating the plants!", o(pre=.45, post=.3, kw=[["rbite", "bite"], ["reating", "eating"]])),
 ("say", "r105", H, "What happened to these plants and animals after they died?", o(pre=.5, post=.3, kw=[["rdied", "died"]])),
 ("say", "r105b", M, "Did they just disappear?", o(pre=.45, post=.3, kw=[["rdis", "disappear"]])),
 ("say", "r105c", H, "Watch the ground, and watch the year counter.", o(pre=.5, post=1.0, kw=[["rground", "ground"], ["rcounter", "counter"]])),
 ("say", "r105d", B, "Mud covers their remains. Then rock. The counter says millions of years!", o(pre=.45, post=.3, kw=[["rmud", "mud"], ["rrock", "rock"], ["rmill", "millions"]])),
 ("say", "r105e", M, "Ooh! They did not disappear! Buried deep down, they became fossil fuels!", o(pre=.45, post=.3, kw=[["rburied", "buried"], ["rfossil", "fossil"]])),
 ("say", "r106", H, "Follow the glowing line up from the natural gas. Where does it lead?", o(pre=.5, post=.4, kw=[["rglow", "glowing"], ["rlead", "lead"]])),
 ("say", "r106b", P, "Um... to the ancient plants. Then all the way up to the Sun!", o(pre=.45, post=.3, kw=[["rancient", "ancient"], ["rsun", "sun"]])),
 ("say", "r106c", B, "So the energy in natural gas came from the Sun, long, long ago.", o(pre=.45, post=.3, kw=[["rcame", "came"], ["rlong", "long"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- TWO PATHS FROM THE SUN: CONCEPT directly or indirectly: Momo's guess (the Sun shines straight on both) -> the two paths -> Basil (the
 #      clothes: a short path), Pip (the fan: a long path) -> Momo says it -> Heart names DIRECTLY and INDIRECTLY; card 2 (Momo)
 ("scene", "sunpaths"), ("wait", .25),
 ("say", "r108", H, "Wet clothes in the sunshine, and your fan. Which gets energy straight from the Sun?", o(pre=.2, post=.3, kw=[["rclothes", "clothes"], ["rfan", "fan"], ["rstraight", "straight"]])),
 ("say", "r108b", M, "Ooh! Both! The Sun shines on everything!", o(pre=.45, post=.3, kw=[["rboth", "both"]])),
 ("say", "r108c", H, "Trace the two paths. What do you notice?", o(pre=.5, post=.5, kw=[["rpaths", "paths"]])),
 ("say", "r108d", B, "The clothes have a short path. They gain heat straight from the Sun.", o(pre=.45, post=.3, kw=[["rshort", "short"], ["rheat", "heat"]])),
 ("say", "r108e", P, "Um... the fan has a long path. Plants, natural gas, power station, wire, fan.", o(pre=.45, post=.3, kw=[["rlongp", "long"], ["rplants", "plants"], ["rgas", "gas"], ["rstation", "station"], ["rwire", "wire"]])),
 ("say", "r108f", M, "So one goes straight, and one goes the long way. But both start at the Sun!", o(pre=.45, post=.3, kw=[["rone", "one"], ["rstart", "start"]])),
 ("say", "r108g", H, "Yes! Going straight is called directly. The long way is called indirectly.", o(pre=.5, post=.4, kw=[["rdir", "directly"], ["rindir", "indirectly"]])),
 *card(2, "m102", "The energy that we use comes directly or indirectly from the Sun.", M),
 # ---- SIDE BY SIDE: CONCEPT non-renewable and limited: Basil's guess (we just make more) -> the fuel gauge falling -> Pip sees it -> the year
 #      counter -> Momo says it -> Heart names LIMITED and NON-RENEWABLE; card 3 (Momo)
 ("scene", "fuelgauge"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: fossil fuels and other sources.", o(pre=.2, post=.3, kw=[["sside", "side"], ["sfossil", "fossil"], ["sother", "other"]])),
 ("say", "s102", H, "Could we ever run out of fossil fuels?", o(pre=.5, post=.3, kw=[["srun", "run"]])),
 ("say", "s102b", B, "No. We just make more. Obviously.", o(pre=.45, post=.3, kw=[["smake", "make"]])),
 ("say", "s102c", H, "Watch the fuel gauge as the power station burns them.", o(pre=.5, post=.6, kw=[["sgauge", "gauge"], ["sburns", "burns"]])),
 ("say", "s102d", P, "Um... it is going down! And nothing is filling it up.", o(pre=.45, post=.3, kw=[["sdown", "down"], ["sfill", "filling"]])),
 ("say", "s102e", H, "How long would new ones take to form? Check the year counter.", o(pre=.5, post=.4, kw=[["slong", "long"], ["scounter", "counter"]])),
 ("say", "s102f", M, "Millions of years! So there is only so much. Once burnt, we cannot replace it!", o(pre=.45, post=.3, kw=[["smill", "millions"], ["sonly", "only"], ["sreplace", "replace"]])),
 ("say", "s102g", H, "Yes! Your textbook words are limited and non-renewable.", o(pre=.5, post=2.2, term=["non-renewable"], kw=[["slimited", "limited"], ["kwnr", "non-renewable"]])),
 *card(3, "m103", "Fossil fuels take millions of years to form and hence are limited.", M, "They are a non-renewable source of energy."),
 # ---- TENGEH RESERVOIR: CONCEPT solar panel: Basil's guess (flat boats) -> the wires -> Pip (electricity comes out) -> the meter as a cloud
 #      passes -> Momo sees it -> Basil says it -> Heart names SOLAR PANEL
 ("scene", "tengeh"), ("wait", .25),
 ("say", "s104", H, "This is Tengeh Reservoir in Singapore. What is floating on the water?", o(pre=.2, post=.3, kw=[["stengeh", "reservoir"], ["sfloat", "floating"]])),
 ("say", "s104b", B, "Flat boats. Obviously.", o(pre=.45, post=.3, kw=[["sboats", "boats"]])),
 ("say", "s104c", H, "Look closer. What is joined to them?", o(pre=.5, post=.3, kw=[["scloser", "closer"]])),
 ("say", "s104d", P, "Um... wires! They are not boats. Electricity comes out of them!", o(pre=.45, post=.3, kw=[["swires", "wires"], ["selec", "electricity"]])),
 ("say", "s104e", H, "So what goes in? Watch the meter as a cloud passes.", o(pre=.5, post=1.0, kw=[["smeter", "meter"], ["scloud", "cloud"]])),
 ("say", "s104f", M, "Ooh! Less light, and the reading drops. More light, and it jumps up!", o(pre=.45, post=.3, kw=[["sless", "less"], ["sdrops", "drops"], ["smore", "more"], ["sjumps", "jumps"]])),
 ("say", "s104g", B, "So light goes in. They convert light energy to electrical energy.", o(pre=.45, post=.3, kw=[["slight", "light"], ["sconv", "convert"], ["selecen", "electrical"]])),
 ("say", "s104h", H, "Well reasoned! Each one is called a solar panel.", o(pre=.5, post=2.2, term=["solar panel"], kw=[["kwsp", "solar"]])),
 # ---- WIND AND MOVING WATER: CONCEPT other sources: Basil's guess (a giant fan that makes the wind) -> the grass, then the blades -> Pip,
 #      Momo -> Basil says it. CONCEPT renewable: Momo's guess (everything runs out) -> the four gauges -> Pip sees it -> Basil says it ->
 #      Heart names RENEWABLE -> Momo cheers
 ("scene", "windwater"), ("wait", .25),
 ("say", "s105", H, "Here is a wind turbine. What does it do?", o(pre=.2, post=.3, kw=[["sturb", "turbine"]])),
 ("say", "s105b", B, "It is a giant fan. It makes the wind. Obviously.", o(pre=.45, post=.3, kw=[["sgiant", "giant"]])),
 ("say", "s105c", H, "Watch the grass and the blades. Which moves first?", o(pre=.5, post=.8, kw=[["sgrass", "grass"], ["sblades", "blades"]])),
 ("say", "s105d", P, "Um... the grass bends first. So the wind comes first, and it turns the blades!", o(pre=.45, post=.3, kw=[["sbends", "bends"], ["swind", "wind"], ["sturns", "turns"]])),
 ("say", "s105e", M, "Ooh! And the river turns that water wheel! Both lamps are shining!", o(pre=.45, post=.3, kw=[["sriver", "river"], ["swheel", "wheel"], ["slamps", "lamps"]])),
 ("say", "s105f", B, "So we can get electrical energy from wind and moving water too.", o(pre=.45, post=.3, kw=[["sget", "get"], ["smoving", "moving"]])),
 ("say", "s106", H, "Will sunlight, wind and moving water run out, like natural gas?", o(pre=.5, post=.3, kw=[["ssunl", "sunlight"], ["swind2", "wind"], ["swater2", "water"], ["sgas2", "gas"]])),
 ("say", "s106b", M, "Ooh, maybe! Everything runs out. My snacks always do!", o(pre=.45, post=.3, kw=[["ssnacks", "snacks"]])),
 ("say", "s106c", H, "Compare the four gauges. What do you notice?", o(pre=.5, post=.6, kw=[["sfour", "four"], ["sgauges", "gauges"]])),
 ("say", "s106d", P, "Um... the natural gas one is falling. The other three stay full!", o(pre=.45, post=.3, kw=[["sfalling", "falling"], ["sthree", "three"]])),
 ("say", "s106e", B, "So sunlight, wind and moving water do not run out. Hmm. Noted.", o(pre=.45, post=.3, kw=[["snot", "not"]])),
 ("say", "s106f", H, "Yes! Your textbook calls sources like these renewable.", o(pre=.5, post=2.2, term=["renewable"], kw=[["kwre", "renewable"]])),
 ("say", "s106g", M, "Ooh! Sunshine, wind and water! Renewable!", o(pre=.45, post=.5, kw=[["ssun3", "sunshine"], ["swind3", "wind"], ["swater3", "water"]])),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, on LINE 2: "Solar panels convert heat energy to
 #      electrical energy."; Momo spots it; Pip asks if it is the heat; the test (a warm pack in the dark, then a bright, cool lamp) -> Basil
 #      and Momo see it -> Basil says the fix; Pip stays shy to the end; Basil reads the strip
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes. One: coal, petroleum and natural gas are fossil fuels.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: solar panels convert heat energy to electrical energy.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: fossil fuels take millions of years to form.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", M, "Line two! At the reservoir, the reading followed the light!", o(pre=.2, kw=[["strike", "two"], ["nlight", "light"]])),
 ("say", "n104b", P, "Um... but sunshine feels hot. Is it not the heat?", o(pre=.45, post=.3, kw=[["nhot", "hot"]])),
 ("say", "n104c", H, "Let's test it. Here is a warm pack on a solar panel, in the dark.", o(pre=.5, post=.6, kw=[["ntest", "test"], ["nwarm", "warm"], ["ndark", "dark"]])),
 ("say", "n104d", B, "It is warm, but the meter says zero.", o(pre=.45, post=.3, kw=[["nzero", "zero"]])),
 ("say", "n104e", H, "And with a bright, cool lamp?", o(pre=.5, post=.6, kw=[["nlamp", "lamp"]])),
 ("say", "n104f", M, "Ooh! Now the reading goes up!", o(pre=.45, post=.3, kw=[["nup", "up"]])),
 ("say", "n104g", B, "So it is the light. Solar panels convert light energy to electrical energy.", o(pre=.45, post=.4, kw=[["fixw", "convert"]])),
 ("say", "n105", P, "Um... light, not heat. Got it.", o(pre=.5)),
 ("say", "n105b", H, "And what is energy from sunlight, wind and moving water called? Basil, read it for us?", o(pre=.5, post=.3, kw=[["nsun", "sunlight"], ["nread", "read"]])),
 ("say", "n106", B, "Renewable energy is the energy that comes from sources that do not run out.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: CONCEPT the chain back to the Sun: Momo, Basil (he drops his pick), Pip, link by link -> Heart: number three.
 #      CONCEPT the switch: Momo's guess (it makes a little) -> the circuit drawing -> Pip (it joins the gap) -> the power station taken out
 #      -> Basil (the fan does not turn) -> Momo says it -> Heart names CLOSES THE CIRCUIT; YOU +1, Pip +1
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, where did the fan's energy first come from? Trace it back!", o(pre=.2, post=.3, kw=[["atrace", "trace"]])),
 ("say", "a101b", M, "From the fan, along the wire, to the power station!", o(pre=.45, post=.3, kw=[["afan", "fan"], ["awire", "wire"], ["astation", "station"]])),
 ("say", "a101c", B, "I stopped there. But it does not make energy. It burns natural gas.", o(pre=.45, post=.3, kw=[["astopped", "stopped"], ["agas", "gas"]])),
 ("say", "a101d", P, "Um... the gas came from ancient plants, and they used light from the Sun!", o(pre=.45, post=.3, kw=[["aplants", "plants"], ["asun", "sun"]])),
 ("say", "a102", H, "Number three: the Sun!", o(pre=.4, post=.4, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a103", H, "But Momo, does your switch make any energy?", o(pre=.5, post=.3, kw=[["aswitch", "switch"]])),
 ("say", "a103b", M, "Maybe a little? The fan only runs when I press it.", o(pre=.45, post=.3, kw=[["alittle", "little"]])),
 ("say", "a103c", H, "Look at this circuit drawing. What does the switch do?", o(pre=.5, post=.5, kw=[["adraw", "drawing"], ["ado", "do"]])),
 ("say", "a103d", P, "Um... it joins up the gap in the wire.", o(pre=.45, post=.3, kw=[["ajoins", "joins"], ["agap", "gap"]])),
 ("say", "a103e", H, "Now take the power station out of the drawing. Will the switch run the fan?", o(pre=.5, post=.6, kw=[["atake", "take"], ["awill", "will"]])),
 ("say", "a103f", B, "No. The switch is on, but the fan does not turn.", o(pre=.45, post=.3, kw=[["aon", "on"], ["aturn", "turn"]])),
 ("say", "a103g", M, "So the switch only joins the wire. It does not make the energy!", o(pre=.45, post=.3, kw=[["aonly", "only"], ["anot", "not"]])),
 ("say", "a103h", H, "Yes! In science, we say the switch closes the circuit.", o(pre=.5, post=.4, kw=[["acloses", "closes"]])),
 ("say", "a104", H, "Picked three? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", M, "Ooh. Not the switch. The Sun! Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: the same room at home (a cut): Momo switches the fan on, peels off her THANK YOU, SWITCH! note, turns to the sunny window
 #      (the Sun a soft glow outside, never looked at directly) and waves
 ("scene", "fanpayoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.8),
 ("say", "y101", M, "So THAT's how! Fan, power station, natural gas, ancient plants, the Sun. Thank you, Sun!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yfan", "fan"], ["ystation", "station"], ["ygas", "gas"], ["yplants", "plants"], ["ysun", "sun"], ["ythank", "thank"]])),
 # ---- THE CLOSE (the P3 ritual)
 ("scene", "home"), ("wait", .2),
 ("say", "c901", H, "Tell someone at home!", o(pre=.2, post=.5)),
 *kwrecap(KEYWORDS),
 *NYK,
]
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G)})
