"""v2 SOCRATIC (22 Dec 2026): new episode written the Socratic way from the 30 Nov plan. Every concept is worked out by the buddies in 2-3 way
exchanges (the teacher, 17 Dec): a buddy guesses, Heart asks them to look at or test something on screen, another buddy notices what it shows,
a buddy says the idea in plain words, and only then Heart gives the textbook word. Heart only asks, points and names. The table of concepts is
in SCRIPT_v2_socratic.md; the new scenes are in NEW_SCENES.md. 151 spoken lines (unisons counted). Target length 6-7 minutes: re-time from the
built timeline.

script.py: P6 EP8 "Forms of Energy: Light, Sound, Heat, Electrical | Where Is the Electrical Energy? | P6 EP8", the NEW TheOneApp, Explained
episode for P6 EP8 (Ch 2 Energy Conversion, TB pp. 27-29; Standard only). Written from the plan p6_ep08_explained_script.md (30 Nov 2026) in the
format of P6 EP6 script.py. There is NO old P6 film on this topic: a new entry, no. 8 in TheOneApp, no `was`.
The cold open in the void deck (Momo sets a brand-new battery on the floor BESIDE a toy robot, not in it, and waits for the robot to light up;
WHERE IS THE ELECTRICAL ENERGY? and CLICK! from the first frame; Basil and Pip have come in; Heart: "Hello, I'm Heart! Hmm... where is the
electrical energy? Let's investigate!"); the pick (1 the torch switched off: Pip; 2 the torch switched on, right: Basil; 3 the battery on its
own: Momo, the cold open's wrong idea); ZOOM IN! on the torch that is on (electrical energy all round the closed circuit; it lets devices work;
the bulb gives out light energy and heat energy); the ride round the torch circuit (Spark Zap: the battery's chemicals, switch on, switch off, the
gap); SIDE BY SIDE (light, sound and heat energy at Singapore's National Day fireworks, watched from far across the bay); the spot the mistake
on BASIL's notes, the wrong one on LINE 2 ("We see a lamp because light energy comes out of our eyes." -> "We see a lamp because its light energy
enters our eyes."); Pip reads the mark sentence strip (2.10); THE ANSWER (the switched-on torch; chemical potential energy is converted to
electrical energy); THE PAYOFF (the same void deck: Momo puts the battery in and switches on: "So THAT's how! Battery in, switch on, a closed
circuit. Hello, robot!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest; the buddies wear no items.
TWO CHANGES FROM THE PLAN, for the teacher to check:
(1) Basil's notes have THREE statements, not two (teacher, 1 Dec: three options, so there is less guessing; as built in EP6). Lines 1 and 2 are
the plan's. Line 3 is new, correct and taught in the beat before: "Heat energy is related to changes in temperature."
(2) Card 1 now comes after the devices exchange, not before it: its second sentence ("It allows electrical devices to work.") has to be worked
out by the buddies before it is read. It is still in the ZOOM IN!, alone, before the bulb.
CARD READERS: MOMO reads all three cards, as the plan. In this version she also says each idea in her own words just before she reads it: card 1
(2.11, two breaths; z102i, z103g), card 2 (2.12; s102e), card 3 (2.13; s104i). Never Heart, never back to back.
THE ENERGY VIEW (the screen key, the same in every scene): YELLOW GLOW = ELECTRICAL ENERGY; GREEN CHIPS = CHEMICALS in the battery. The key stays
on screen whenever a buddy uses it as evidence. Yellow is seen only in a closed circuit, never in a battery on its own.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (spell-words.js P6 no. 8). Each pops where it is first said: ELECTRICAL ENERGY
(Momo's cold-open line o001), CLOSED CIRCUIT (Basil's pick, p103), LIGHT ENERGY (z104g), HEAT ENERGY (z105f), SOUND ENERGY (s102f). The shelf
slides aside for the ride, the cards and the countdowns.
FOR VIEWERS OUTSIDE SINGAPORE: the first torch label on the table reads TORCH (FLASHLIGHT); the fireworks panel names Singapore's National Day.
SAFE: battery torches and battery toys only; Pip's paw is near the bulb, never touching; the fireworks are far off over the bay, and the
thermometer is a picture on the panel (nobody goes near a burst); no sockets.
BASIL AT THE EASEL: shy from the strike to the end of the score (the corrected buddy stays shy through the whole fix).
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
P6 words (README, binding): the kind of potential energy is always named (chemical potential energy); "gains heat", "loses heat to"; "converted
to"; a gap means no electrical energy reaches the bulb.
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name)."""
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
KEYWORDS = ["Electrical energy", "Closed circuit", "Light energy", "Heat energy", "Sound energy"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 8), in the order first said (= the pop order)

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # text2: the card's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck: Momo sets a brand-new battery on the floor beside a toy robot (not in it) and waits for the robot to
 #      light up; WHERE IS THE ELECTRICAL ENERGY? and CLICK! from the first frame; Basil and Pip have come in (a cut); Heart arrives.
 #      Key word said here: ELECTRICAL ENERGY (Momo).
 ("scene", "robothook"), ("wait", .9),
 ("say", "o001", M, "A brand-new battery, full of electrical energy! Just sit next to it, robot!", {"pre": .2, "post": 1.2, "kw": [["obatt", "battery"], ["kwee", "electrical"], ["onext", "next"], ["orobot", "robot"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... maybe the robot is saving its energy for later?", o(pre=.45, kw=[["osaving", "saving"]])),
 ("say", "o004", B, "A battery needs to be in a circuit, Momo. Obviously.", o(pre=.45, post=.3, kw=[["ocircuit", "circuit"]])),
 ("scene", "robotwelcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... where is the electrical energy? Let's investigate!", o(pre=.3, post=.6, kw=[["hwhere", "where"], ["hinv", "investigate"]])),
 # ---- the one pick: a torch switched off, a torch switched on, a battery on its own: in which one is there electrical energy?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("scene", "torchtable"), ("wait", .2),
 ("say", "l102", H, "Three things on a table: a torch switched off, a torch switched on, and a battery on its own.", o(pre=.2, post=.4, kw=[["lthree", "three"], ["loff", "off"], ["lbatt", "battery"]])),
 ("say", "l103", H, "In which one is there electrical energy?", o(pre=.5, post=.4, kw=[["lwhich", "which"], ["lee", "electrical"]])),
 ("say", "l104", H, "The torch switched off, the torch switched on, or the battery on its own?", o(pre=.5, post=.4, kw=[["c1", "off"], ["c2", "on"], ["c3", "battery"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 3, Pip 1, Basil 2: the plan's order). CLOSED CIRCUIT pops on Basil's line
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "Three! A new battery is full of electrical energy!", o(pre=.2)),
 ("say", "p102", P, "One. Um... the switched-off torch is saving it up?", o(pre=.45)),
 ("say", "p103", B, "Two. Switched on, it is a closed circuit. Obviously.", o(pre=.45, post=2.0, term=["closed circuit"], kw=[["kwcc", "closed"]])),
 # ---- ZOOM IN! (camera move 1): the dive into the torch that is switched on; its circuit cut away.
 #      CONCEPT electrical energy is present in a closed circuit: Basil's guess (only in the bulb) -> the energy view (yellow = electrical
 #      energy) -> Pip (all the way round), Basil (nothing is missing: the whole closed circuit) -> Momo says it -> Heart names PRESENT.
 #      CONCEPT it lets devices work: Pip's guess (the torch works by itself) -> four battery devices, circuits closed, then open -> Momo, Pip
 #      -> Momo says it -> Heart names ELECTRICAL DEVICES; card 1 (Momo).
 #      CONCEPT light energy: Basil's guess (the bulb gives out electrical energy) -> the table before and after -> Momo, Basil -> Pip says it
 #      -> Heart names LIGHT ENERGY. CONCEPT heat energy from the bulb: Momo's guess (only light) -> Pip's paw near the bulb -> Pip -> Momo
 #      says it -> Heart names HEAT ENERGY.
 ("scene", "torchzoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN on the torch that is on!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the glowing torch
 ("say", "z102", H, "Look inside. What do you notice?", o(pre=.4, post=.3, kw=[["zinside", "inside"]])),
 ("say", "z102b", M, "Ooh! A battery, a switch and a bulb, all joined up!", o(pre=.45, post=.3, kw=[["zbatt", "battery"], ["zswitch", "switch"], ["zbulb", "bulb"]])),
 ("say", "z102c", H, "Where do you think the electrical energy is?", o(pre=.45, post=.3)),
 ("say", "z102d", B, "In the bulb. Only the bulb is glowing. Obviously.", o(pre=.45, post=.3, kw=[["zonly", "only"]])),
 ("say", "z102e", H, "Let's turn on our energy view. Yellow marks electrical energy. Where is it?", o(pre=.45, post=.4, kw=[["zview", "view"], ["zyellow", "yellow"]])),
 ("say", "z102f", P, "Um... it goes all the way round! Battery, switch, bulb, and back again.", o(pre=.45, post=.3, kw=[["zround", "round"], ["zback", "back"]])),
 ("say", "z102g", H, "Trace the loop with your finger. Is any part missing?", o(pre=.45, post=.5, kw=[["ztrace", "trace"], ["zmissing", "missing"]])),
 ("say", "z102h", B, "Nothing is missing. Hmm. It is the whole closed circuit, not only the bulb.", o(pre=.45, post=.3, kw=[["zwhole", "whole"]])),
 ("say", "z102i", M, "So electrical energy is there, all round the closed circuit!", o(pre=.45, post=.3, kw=[["zthere", "there"]])),
 ("say", "z102j", H, "Well spotted! Your textbook word for being there is present.", o(pre=.45, post=.4, kw=[["zpresent", "present"]])),
 ("say", "z103", H, "So what does electrical energy do for the torch?", o(pre=.45, post=.3, kw=[["zdo", "do"]])),
 ("say", "z103b", P, "Um... nothing much? Maybe the torch works by itself.", o(pre=.45, post=.3, kw=[["zitself", "itself"]])),
 ("say", "z103c", H, "Look at these four. What happens when each circuit closes?", o(pre=.45, post=.4, kw=[["zfour", "four"], ["zcloses", "closes"]])),
 ("say", "z103d", M, "Ooh! The torch lights, the fan spins, the robot waves, the phone wakes up!", o(pre=.45, post=.3, kw=[["ztorch", "torch"], ["zfan", "fan"], ["zrobot", "robot"], ["zphone", "phone"]])),
 ("say", "z103e", H, "And with no electrical energy?", o(pre=.45, post=.4, kw=[["znoee", "no"]])),
 ("say", "z103f", P, "Um... they all stop. So they cannot work by themselves!", o(pre=.45, post=.3, kw=[["zstop", "stop"]])),
 ("say", "z103g", M, "Electrical energy lets them all work!", o(pre=.45, post=.3, kw=[["zlets", "lets"]])),
 ("say", "z103h", H, "Well reasoned! Your textbook calls these things electrical devices.", o(pre=.45, post=.4, kw=[["zdevices", "devices"]])),
 *card(1, "m101", "Electrical energy is a form of energy present in a closed circuit.", M, "It allows electrical devices to work."),
 ("say", "z104", H, "Now look at the bulb. What does it give out?", o(pre=.4, post=.3, kw=[["zgive", "give"]])),
 ("say", "z104b", B, "Electrical energy. It goes in, so it comes out. Obviously.", o(pre=.45, post=.3, kw=[["zout", "out"]])),
 ("say", "z104c", H, "Look at the table before the torch was on, and after.", o(pre=.45, post=.4, kw=[["zbefore", "before"], ["zafter", "after"]])),
 ("say", "z104d", M, "Before, it was all dark. Now I can see the table!", o(pre=.45, post=.3, kw=[["zdark", "dark"], ["zsee", "see"]])),
 ("say", "z104e", B, "Hmm. Not electrical energy, then. The bulb gives out light.", o(pre=.45, post=.3, kw=[["zlight", "light"]])),
 ("say", "z104f", P, "Um... and light lets us see things!", o(pre=.45, post=.3, kw=[["zthings", "things"]])),
 ("say", "z104g", H, "Yes! Your textbook calls it light energy.", o(pre=.45, post=2.0, term=["light energy"], kw=[["kwle", "light"]])),
 ("say", "z105", H, "Is light all that the bulb gives out?", o(pre=.45, post=.3, kw=[["zall", "all"]])),
 ("say", "z105b", M, "Yes! Just light. Bright, lovely light!", o(pre=.45, post=.3, kw=[["zjust", "just"]])),
 ("say", "z105c", H, "Pip, hold a paw near it. Near, not touching. What do you notice?", o(pre=.45, post=.5, kw=[["zpaw", "paw"], ["znot", "not"]])),
 ("say", "z105d", P, "Um... the bulb feels warm too.", o(pre=.45, post=.3, kw=[["zwarm", "warm"]])),
 ("say", "z105e", M, "Ooh! So it gives out heat as well as light!", o(pre=.45, post=.3, kw=[["zheat", "heat"]])),
 ("say", "z105f", H, "That's it! Your textbook calls it heat energy.", o(pre=.45, post=2.0, term=["heat energy"], kw=[["kwhe", "heat"]])),
 # ---- THE RIDE ROUND THE TORCH CIRCUIT (camera move 2): the Spark Zap shrink along a copper wire into the torch; the torch is switched off as
 #      they arrive, so the loop is dark.
 #      CONCEPT a battery on its own stores chemical potential energy: Momo's guess (full of electrical energy) -> look for yellow: Pip (none),
 #      Momo (green chips: chemicals) -> Basil says it -> Heart names CHEMICAL POTENTIAL ENERGY.
 #      CONCEPT switch on: Pip's guess (only the part near the battery) -> the whole loop glows -> Momo -> Basil says it.
 #      CONCEPT switch off: Basil's guess (the bulb stays on for a while) -> the loop goes dark -> Pip, Momo -> Basil says it -> Heart names a GAP.
 ("scene", "torchride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride into the torch's circuit!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Whoa! Zipping along the wire!", o(pre=.4, kw=[["rwire", "wire"]])),
 ("say", "r103", H, "The torch is off for now. Here is the battery. What is stored inside?", o(pre=.45, post=.3, kw=[["rofffirst", "off"], ["rbatt", "battery"], ["rstored", "stored"]])),
 ("say", "r103b", M, "Electrical energy! It is new, so it is full of it!", o(pre=.45, post=.3, kw=[["rfull", "full"]])),
 ("say", "r103c", H, "Yellow marks electrical energy. Can you see any in here?", o(pre=.45, post=.5, kw=[["ryellow", "yellow"], ["rany", "any"]])),
 ("say", "r103d", P, "Um... no. No yellow in the battery, and none in the wire.", o(pre=.45, post=.3, kw=[["rnone", "none"]])),
 ("say", "r103e", M, "Ooh! But there are green chips everywhere. They say chemicals!", o(pre=.45, post=.3, kw=[["rgreen", "green"], ["rchem", "chemicals"]])),
 ("say", "r103f", B, "So the battery stores energy in its chemicals. Not electrical energy.", o(pre=.45, post=.3, kw=[["rstores", "stores"]])),
 ("say", "r103g", H, "Yes! Your textbook calls it chemical potential energy.", o(pre=.45, post=.9, kw=[["rcpe", "chemical"]])),
 ("say", "r104", H, "Now the switch will close. What will happen to the wire?", o(pre=.45, post=.3, kw=[["rclose", "close"]])),
 ("say", "r104b", P, "Um... only the part near the battery will glow?", o(pre=.45, post=.3, kw=[["rnear", "near"]])),
 ("say", "r104c", H, "Watch the whole loop. Switch on!", o(pre=.45, post=.8, kw=[["rloop", "loop"], ["rswitchon", "on"]])),
 ("say", "r104d", M, "Ooh! It all glows at once! And the bulb lights up!", o(pre=.45, post=.3, kw=[["rglows", "glows"], ["rlights", "lights"]])),
 ("say", "r104e", B, "The switch closed the circuit, so there is electrical energy all round it.", o(pre=.45, post=.4, kw=[["rclosed", "closed"], ["rround", "round"]])),
 ("say", "r105", H, "Next, the switch will open. What will the bulb do?", o(pre=.45, post=.3, kw=[["ropen", "open"]])),
 ("say", "r105b", B, "Stay on for a while. There is plenty left in the wire. Obviously.", o(pre=.45, post=.3, kw=[["rstay", "stay"], ["rleft", "left"]])),
 ("say", "r105c", H, "Watch the wire and the bulb. Switch off!", o(pre=.45, post=.8, kw=[["rwatch", "watch"], ["rswitchoff", "off"]])),
 ("say", "r105d", P, "Um... dark. The wire and the bulb, both at once!", o(pre=.45, post=.3, kw=[["rdark", "dark"], ["rboth", "both"]])),
 ("say", "r105e", M, "Look at the switch! The metal parts are not touching!", o(pre=.45, post=.3, kw=[["rmetal", "metal"]])),
 ("say", "r105f", B, "Hmm. So the loop is broken. No electrical energy reaches the bulb.", o(pre=.45, post=.3, kw=[["rbroken", "broken"], ["rreaches", "reaches"]])),
 ("say", "r105g", H, "Yes! The circuit word for that break is a gap.", o(pre=.45, post=.5, kw=[["rgap", "gap"]])),
 ("say", "r106", M, "Ooh. So my battery on its own was just waiting!", o(pre=.45, post=.3, kw=[["rwaiting", "waiting"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: three panels of Singapore's National Day fireworks, watched from far across the bay.
 #      Panel 1, light energy: Pip uses what he worked out at the bulb. CONCEPT sound energy: Basil's guess (only light) -> eyes closed, listen
 #      -> Pip (still hears them) -> Momo says it -> Heart names SOUND ENERGY; card 2 (Momo). CONCEPT heat energy and temperature: Pip's guess
 #      (nothing happens to the air) -> the thermometer picture, up, then down -> Momo, Basil (gains heat), Pip (loses heat to) -> Momo says it
 #      -> Heart names RELATED TO; card 3 (Momo)
 ("scene", "fireworks"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: Singapore's National Day fireworks, seen from far across the bay.", o(pre=.2, post=.3, kw=[["sside", "side"], ["sfar", "far"]])),
 ("say", "s101b", H, "Which form of energy is in the first picture?", o(pre=.45, post=.3, kw=[["sfirst", "first"]])),
 ("say", "s101c", P, "Um... light energy. It lets us see the bursts of colour.", o(pre=.45, post=.3, kw=[["slight", "light"], ["scolour", "colour"]])),
 ("say", "s102", H, "Is light energy the only form of energy here?", o(pre=.45, post=.3, kw=[["sonly", "only"]])),
 ("say", "s102b", B, "Yes. Fireworks are just for looking at. Obviously.", o(pre=.45, post=.3, kw=[["slooking", "looking"]])),
 ("say", "s102c", H, "Let's test that. Close your eyes, everyone, and listen.", o(pre=.45, post=.2, kw=[["sclose", "close"]])),
 ("mark", "listen"), ("wait", 1.8),                                 # the picture dims; the far-off bursts are heard on their own
 ("say", "s102d", P, "Um... I can still hear them! They are so loud!", o(pre=.3, post=.3, kw=[["shear", "hear"]])),
 ("say", "s102e", M, "Ooh! So there is another form of energy, and it lets us hear!", o(pre=.45, post=.3, kw=[["sanother", "another"]])),
 ("say", "s102f", H, "Well reasoned! Your textbook calls it sound energy.", o(pre=.45, post=2.0, term=["sound energy"], kw=[["kwse", "sound"]])),
 *card(2, "m102", "Sound energy is energy that allows us to hear.", M),
 ("say", "s103", B, "Hmm. Light and sound. I missed one. Noted.", o(pre=.3, post=.3, kw=[["smissed", "missed"]])),
 ("say", "s104", H, "Is there a third? What happens to the air near a burst?", o(pre=.45, post=.3, kw=[["sthird", "third"], ["sair", "air"]])),
 ("say", "s104b", P, "Um... nothing? It is only air.", o(pre=.45, post=.3, kw=[["snothing", "nothing"]])),
 ("say", "s104c", H, "Look at the thermometer on screen, for the air near one burst.", o(pre=.45, post=.6, kw=[["stherm", "thermometer"]])),
 ("say", "s104d", M, "Ooh! The red line is going up! The air is hotter!", o(pre=.45, post=.3, kw=[["sup", "up"], ["shotter", "hotter"]])),
 ("say", "s104e", B, "So the air near the burst gains heat.", o(pre=.45, post=.3, kw=[["sgains", "gains"]])),
 ("say", "s104f", H, "And when the burst fades?", o(pre=.45, post=.6, kw=[["sfades", "fades"]])),
 ("say", "s104g", P, "Um... the line goes down. The air loses heat to the cooler air around it.", o(pre=.45, post=.3, kw=[["sdown", "down"], ["sloses", "loses"]])),
 ("say", "s104h", H, "So what changes when the air gains heat or loses heat?", o(pre=.45, post=.3, kw=[["schanges", "changes"]])),
 ("say", "s104i", M, "Its temperature! Heat energy and changes in temperature go together!", o(pre=.45, post=.3, kw=[["stemp", "temperature"], ["stogether", "together"]])),
 ("say", "s104j", H, "Yes! Your textbook words for go together are related to.", o(pre=.45, post=.4, kw=[["srelated", "related"]])),
 *card(3, "m103", "Heat energy is the form of energy related to changes in temperature.", M),
 ("say", "s105", H, "Light, sound and heat. How can we notice each one?", o(pre=.4, post=.3, kw=[["snotice", "notice"]])),
 ("say", "s105b", M, "Ooh! See it, hear it, feel it!", o(pre=.45, post=.3, kw=[["ssee", "see"], ["shearit", "hear"], ["sfeel", "feel"]])),
 ("say", "s105c", P, "Um... and fireworks only from far away, please!", o(pre=.45, post=.4, kw=[["saway", "away"]])),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, on LINE 2: "We see a lamp because light energy
 #      comes out of our eyes." CONCEPT light energy enters our eyes: Basil's guess (his note) -> the drawing on the easel tested: the lamp off
 #      in a dark room, then on, with its arrows -> Basil (sees nothing), Momo (we could see in the dark), Pip (into our eyes) -> Heart names
 #      ENTERS -> Basil fixes his own line; Pip reads the strip
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: sound energy allows us to hear.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: we see a lamp because light energy comes out of our eyes.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: heat energy is related to changes in temperature.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Um... line two? My eyes do not shine.", o(pre=.2, kw=[["strike", "two"]])),
 ("say", "n104b", B, "But I look at the lamp, and then I see it.", o(pre=.45, post=.3, kw=[["nlook", "look"]])),
 ("say", "n104c", H, "Let's test it. A dark room, the lamp off, eyes open. What do you see?", o(pre=.45, post=.4, kw=[["ndark", "dark"], ["noff", "off"], ["nopen", "open"]])),
 ("say", "n104d", B, "Nothing at all. Hmm.", o(pre=.45, post=.3)),
 ("say", "n104e", M, "If light came out of our eyes, we could see in the dark!", o(pre=.45, post=.3, kw=[["ncame", "came"]])),
 ("say", "n104f", H, "Now the lamp is on. Look at the arrows. Which way do they go?", o(pre=.45, post=.4, kw=[["non", "on"], ["narrows", "arrows"]])),
 ("say", "n104g", P, "Um... out of the lamp, and into our eyes!", o(pre=.45, post=.3, kw=[["ninto", "into"]])),
 ("say", "n104h", H, "Yes! Another word for goes into is enters. Basil, can you fix it?", o(pre=.45, post=.3, kw=[["nenters", "enters"]])),
 ("say", "n105", B, "We see a lamp because its light energy enters our eyes.", o(pre=.45, post=.3, kw=[["fixw", "enters"]])),
 ("say", "n105b", B, "Hmm. Into the eyes. Noted.", o(pre=.4)),
 ("say", "n106", P, "Light energy is a form of energy that allows us to see.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the three things again. Pip and Momo drop their own picks; Basil says why card 2 is right; Heart lights card 2.
 #      CONCEPT chemical potential energy is converted to electrical energy: Basil's guess (the switch makes it) -> the battery in the closed
 #      circuit, green chips into yellow glow -> Pip -> Momo says it; Basil drops his guess -> Heart names CONVERTED -> Pip says the whole
 #      sentence. YOU +1, Basil +1
 ("scene", "torchanswer"), ("wait", .25),
 ("say", "a101", H, "So, where is the electrical energy? Look at all three again.", o(pre=.2, post=.4, kw=[["athree", "three"]])),
 ("say", "a101b", P, "Um... not in the switched-off torch. It has a gap. I change my answer.", o(pre=.45, post=.3, kw=[["agap", "gap"], ["achange", "change"]])),
 ("say", "a101c", H, "What about the battery on its own, Momo?", o(pre=.45, post=.3, kw=[["abatt", "battery"]])),
 ("say", "a101d", M, "It stores chemical potential energy. It needs a closed circuit too!", o(pre=.45, post=.3, kw=[["acpe", "chemical"], ["aneeds", "needs"]])),
 ("say", "a101e", B, "So only the torch that is switched on. It is a closed circuit.", o(pre=.45, post=.3, kw=[["aonly", "only"], ["aclosed", "closed"]])),
 ("say", "a102", H, "Number two: the torch that is switched on!", o(pre=.4, post=.4, kw=[["anumber", "number"], ["a2", "two"]])),
 ("say", "a103", H, "One more puzzle. Where does the torch's electrical energy come from?", o(pre=.5, post=.3, kw=[["apuzzle", "puzzle"], ["afrom", "from"]])),
 ("say", "a103b", B, "From the switch. The switch makes it. Obviously.", o(pre=.45, post=.3, kw=[["aswitch", "switch"]])),
 ("say", "a103c", H, "Look at the battery in the closed circuit. What do you notice?", o(pre=.45, post=.5, kw=[["alook", "look"]])),
 ("say", "a103d", P, "Um... green in the battery, then yellow in the wire. Nothing comes from the switch.", o(pre=.45, post=.3, kw=[["agreen", "green"], ["ayellow", "yellow"], ["anothing", "nothing"]])),
 ("say", "a103e", M, "Ooh! The chemical potential energy is changing into electrical energy!", o(pre=.45, post=.3, kw=[["achanging", "changing"]])),
 ("say", "a103f", B, "Hmm. So the switch only closes the gap.", o(pre=.45, post=.3, kw=[["acloses", "closes"]])),
 ("say", "a103g", H, "Well reasoned! Your textbook word for changed is converted.", o(pre=.45, post=.4, kw=[["aconv", "converted"]])),
 ("say", "a103h", P, "So, in a closed circuit, chemical potential energy is converted to electrical energy.", o(pre=.45, post=.5, kw=[["achem", "chemical"], ["ato", "electrical"]])),
 ("say", "a104", H, "Picked two? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", M, "Ooh. Only in a closed circuit. Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: back in the void deck (a cut): Momo puts the battery into the robot's holder and slides its switch on (CLICK!); the robot's
 #      eyes light up
 ("scene", "robotpayoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.6),
 ("say", "y101", M, "So THAT's how! Battery in, switch on, a closed circuit. Hello, robot!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ybatt", "battery"], ["yswitch", "switch"], ["yclosed", "closed"], ["yhello", "hello"]])),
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
