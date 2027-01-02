"""script.py: P6 EP9, v2 SOCRATIC (22 Dec 2026): new episode written the Socratic way from the 30 Nov plan. Every concept is worked out by the
buddies in 2-3 way exchanges (the teacher, 17 Dec): a buddy guesses, Heart asks them to look at or test something on screen, another buddy
notices what it shows, a buddy says the idea in plain words, and only then Heart gives the textbook word. The plan's Heart explanations (the
battery, the wires, the bulb, the handle, the turning parts, the radio, the fan, the slingshot, the arrows, the exam rule) are now questions,
and the facts have moved to Pip, Momo and Basil. The table of concepts is in SCRIPT_v2_socratic.md; the new art is in NEW_SCENES.md.

P6 EP9 "Energy Conversion: Chains, Chemical, Electrical | What Happens to the Energy in a Torch? | P6 EP9", the NEW TheOneApp, Explained episode
for P6 EP9 (Ch 2 Energy Conversion, TB pp. 29-32; Standard only). There is NO old P6 film on this topic: a new entry, no. 9 in TheOneApp, no `was`.
Kept from the plan (p6_ep09_explained_script.md, 30 Nov 2026): the cold open at the class whiteboard (Basil writes BATTERY -> LIGHT with one big
arrow; WHAT HAPPENS TO THE ENERGY? and SQUEAK! from the first frame); the pick (three chains for a battery torch: 1 chemical potential -> light,
Basil; 2 electrical -> chemical potential -> light, Momo; 3 chemical potential -> electrical -> light and heat, right: Pip); ZOOM IN! on the
torch; the ride through a hand-crank torch (Spark Zap, "zap"); SIDE BY SIDE (two torches and a radio, then a fan); the spot the mistake on PIP's
notes; the answer; THE PAYOFF (Basil rewrites the full chain on the same whiteboard); the read-along; the like and subscribe line after "Now you
know!". No GLITCH; no costumes; no guest; the buddies wear no items and never run.
THREE STATEMENTS (teacher, 1 Dec): the plan had two lines on the easel; line 3 is written here ("a hand-crank torch converts kinetic energy to
electrical energy", correct, straight from the ride). The wrong one is LINE 2 ("When you let go of a slingshot, kinetic energy is converted to
elastic potential energy." -> "Elastic potential energy is converted to kinetic energy."). Basil spots it, Momo and Basil test it; Pip stays shy
through the whole fix; Momo reads the mark sentence strip (2.8's first sentence, as the plan).
CARD READERS (as the plan): card 1 (2.15, "Energy can be converted from one form to another.") BASIL, who has just worked it out (z102f); card 2
(2.14, the forms of energy, one sentence in two breaths) BASIL, who has just counted six forms (s106e). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS, in the plan's order. Each pops where it is first said: ELECTRICAL ENERGY (the
cold open, o003), ENERGY CONVERSION (l102) and CHEMICAL POTENTIAL (l103) in the pick, CONVERTED (z102g) and LIGHT ENERGY (z105g) in the ZOOM IN!.
lib.js stands the pills in the order Heart reads them.
ONE CHANGE FOR THE TEACHER TO CHECK: the plan's radio was a battery radio. Here it is plugged in at the wall, so that its chain, ELECTRICAL ->
SOUND (the book's), really does name every form in order. A battery radio's chain would have to start with chemical potential.
SAFETY: the battery cutaway is a drawing, with an on-screen note never to open a real battery; the thermometer stands beside the bulb and nobody
touches the bulb; the fan has its cover on; the slingshot fires a soft pom-pom at a paper target with nobody in the way.
LENGTH: 147 spoken lines (unisons counted). At the pace of P5 EP18 v2 (about 3.6 s a line, holds included) that is about 8.5 to 9 minutes, over the
6-7 minute target: the built timeline decides. First cuts if it must be shorter: the fan's sound and heat (s104d to s104g), the count of the
forms (s106b, s106c), the "stays bright" guess (r106b).
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
P6 words (README, binding): "kinetic energy" for anything that moves; the kind of potential energy is named; "gains heat from"; energy is
converted, some of it to sound and heat that are not useful.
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
KEYWORDS = ["Energy conversion", "Chemical potential", "Electrical energy", "Converted", "Light energy"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 9), in the plan's order

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact. text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the class whiteboard: Basil writes BATTERY -> LIGHT with one big arrow, a torch in his other claw; WHAT HAPPENS TO
 #      THE ENERGY? and SQUEAK! from the first frame; Pip and Momo have come in (a cut); Heart arrives. Key word said here: ELECTRICAL ENERGY.
 ("scene", "board"), ("wait", .9),
 ("say", "o001", B, "Torch chain, done in one step. Battery to light. Obviously.", {"pre": .2, "post": .5, "kw": [["ochain", "chain"], ["ostep", "step"], ["obatt", "battery"], ["olight", "light"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! It is a torch, so electrical energy must come first!", o(pre=.45, post=2.0, term=["electrical energy"], kw=[["kwee", "electrical"], ["ofirst", "first"]])),
 ("say", "o004", P, "Um... I think there is a middle step.", o(pre=.45, post=.3, kw=[["omiddle", "middle"]])),
 ("scene", "boardhello"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what happens to the energy in a torch? Let's investigate!", o(pre=.3, post=.6, kw=[["henergy", "energy"], ["htorch", "torch"], ["hinv", "investigate"]])),
 # ---- the one pick: a battery torch is switched on: which energy conversion chain is right? ENERGY CONVERSION, then CHEMICAL POTENTIAL, pop
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A battery torch is switched on. Which energy conversion chain is right?", o(pre=.5, post=2.0, term=["energy conversion"], kw=[["lon", "switched"], ["kwec", "conversion"]])),
 ("say", "l103", H, "One: chemical potential to light.", o(pre=.5, post=2.0, term=["chemical potential"], kw=[["c1", "one"], ["kwcp", "chemical"]])),
 ("say", "l103b", H, "Two: electrical to chemical potential, to light.", o(pre=.4, post=.3, kw=[["c2", "two"]])),
 ("say", "l104", H, "Three: chemical potential to electrical, to light and heat.", o(pre=.5, post=.3, kw=[["c3", "three"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Momo 2, Pip 3: the plan's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. Battery straight to light. Short and sweet. Obviously.", o(pre=.2)),
 ("say", "p102", M, "Two! Electrical first. It is a torch!", o(pre=.45)),
 ("say", "p103", P, "Three. Um... the wires carry electrical energy in the middle.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive into the switched-on torch, cut away: battery, wires, bulb, the ELECTRICAL ENERGY bar on the wires.
 #      CONCEPT energy is converted: Basil's guess (the battery is full of light) -> the battery alone in the dark -> Momo (no glow), Pip (it
 #      gives energy) -> Basil says it -> Heart names ENERGY CONVERSION and CONVERTED; card 1 (Basil).
 #      CONCEPT the battery's energy: Momo's guess (electrical) -> the empty bar, the drawing of the inside -> Momo, Pip (stored in chemicals) ->
 #      Heart names CHEMICAL POTENTIAL ENERGY; Momo drops her guess.
 #      CONCEPT the middle step: Basil's guess (straight there as light) -> the wires, the bar, the gap -> Pip, Momo -> Basil says it.
 #      CONCEPT the bulb: Basil's guess (only light) -> the thermometer, 28 to 35 -> Momo, Pip -> Basil says it -> Heart names LIGHT ENERGY and
 #      HEAT ENERGY. CONCEPT the chain: Momo (a relay), Pip (three steps, in order) -> Heart names the CHAIN.
 ("scene", "torch"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN on the torch!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the switched-on torch
 ("say", "z102", H, "The torch is on. Where was its light before?", o(pre=.5, post=.3, kw=[["zon", "on"], ["zwhere", "where"]])),
 ("say", "z102b", B, "Inside the battery. It is full of light. Obviously.", o(pre=.45, post=.3, kw=[["zinside", "inside"], ["zfull", "full"]])),
 ("say", "z102c", H, "Let's test that. Here is the battery, alone in the dark.", o(pre=.5, post=.5, kw=[["ztest", "test"], ["zdark", "dark"]])),
 ("say", "z102d", M, "Ooh! It is not glowing. No light at all!", o(pre=.45, post=.3, kw=[["znoglow", "glowing"]])),
 ("say", "z102e", P, "Um... and the torch is off without it. So the battery gives it energy.", o(pre=.45, post=.3, kw=[["zoff", "off"], ["zgives", "gives"]])),
 ("say", "z102f", B, "Hmm. Energy goes in, and light comes out. It changes from one form to another!", o(pre=.45, post=.3, kw=[["zgoes", "goes"], ["zcomes", "comes"], ["zchanges", "changes"]])),
 ("say", "z102g", H, "Yes! That is energy conversion. The textbook word for changed is converted.", o(pre=.5, post=2.0, term=["converted"], kw=[["zconv", "conversion"], ["kwconv", "converted"]])),
 *card(1, "m101", "Energy can be converted from one form to another.", B),
 ("say", "z103", H, "So what form of energy does the battery store?", o(pre=.5, post=.3, kw=[["zstore", "store"]])),
 ("say", "z103b", M, "Electrical energy! It is a torch!", o(pre=.45, post=.3, kw=[["zelec", "electrical"]])),
 ("say", "z103c", H, "The switch is off. Look at the electrical energy bar.", o(pre=.5, post=.4, kw=[["zswoff", "switch"], ["zbar", "bar"]])),
 ("say", "z103d", M, "Oh. It is empty!", o(pre=.45, post=.3, kw=[["zempty", "empty"]])),
 ("say", "z103e", H, "Look inside this drawing of a battery. What do you see?", o(pre=.5, post=.4, kw=[["zdraw", "drawing"]])),
 ("say", "z103f", P, "Um... chemicals! So the energy is stored in them.", o(pre=.45, post=.3, kw=[["zchem", "chemicals"], ["zstored", "stored"]])),
 ("say", "z103g", H, "Well worked out! Your textbook calls it chemical potential energy.", o(pre=.5, post=.5, term=["chemical potential"], kw=[["zcpe", "chemical"]])),
 ("say", "z103h", M, "So the torch starts with chemical potential, not electrical!", o(pre=.45, post=.4, kw=[["zstarts", "starts"]])),
 ("say", "z104", H, "Switch on! How does the energy reach the bulb?", o(pre=.5, post=.3, kw=[["zswon", "switch"], ["zreach", "reach"]])),
 ("say", "z104b", B, "It goes straight there as light. One step. Obviously.", o(pre=.45, post=.3, kw=[["zstraight", "straight"]])),
 ("say", "z104c", H, "Look at the wires. Are they glowing?", o(pre=.5, post=.4, kw=[["zwires", "wires"]])),
 ("say", "z104d", P, "Um... no. But the electrical energy bar is full now!", o(pre=.45, post=.3, kw=[["znow", "full"]])),
 ("say", "z104e", H, "What if we make a gap in the circuit?", o(pre=.5, post=.5, kw=[["zgap", "gap"]])),
 ("say", "z104f", M, "The bar is empty, and the bulb goes off!", o(pre=.45, post=.3, kw=[["zbar2", "bar"], ["zbulboff", "bulb"]])),
 ("say", "z104g", B, "Hmm. So in the closed circuit, chemical potential energy is converted to electrical energy in the wires.", o(pre=.45, post=.5, kw=[["zclosed", "closed"], ["zinto", "electrical"], ["zinw", "wires"]])),
 ("say", "z105", H, "Now the bulb. What does it give out?", o(pre=.5, post=.3, kw=[["zbulb", "bulb"]])),
 ("say", "z105b", B, "Light. Only light. Obviously.", o(pre=.45, post=.3, kw=[["zonly", "only"]])),
 ("say", "z105c", H, "Look at the thermometer beside the bulb.", o(pre=.5, post=.6, kw=[["ztherm", "thermometer"]])),
 ("say", "z105d", M, "It was twenty-eight degrees Celsius. Now it is thirty-five!", o(pre=.45, post=.3, kw=[["zwas", "was"], ["zrise", "now"]])),
 ("say", "z105e", P, "Um... so the air gains heat from the bulb!", o(pre=.45, post=.3, kw=[["zgains", "gains"]])),
 ("say", "z105f", B, "So electrical energy is converted to light and heat. Both!", o(pre=.45, post=.3, kw=[["zlh", "light"], ["zboth", "both"]])),
 ("say", "z105g", H, "Yes! Your textbook names them light energy and heat energy.", o(pre=.5, post=2.0, term=["light energy"], kw=[["kwle", "light"], ["zheat", "heat"]])),
 ("say", "z106", M, "Ooh! Like a relay race, passing the energy on!", o(pre=.45, post=.3, kw=[["zrelay", "relay"]])),
 ("say", "z106b", P, "Um... three steps, in order, with arrows!", o(pre=.45, post=.3, kw=[["zthree", "three"], ["zorder", "order"], ["zarrows", "arrows"]])),
 ("say", "z106c", H, "Well spotted! That is called an energy conversion chain.", o(pre=.5, post=.5, kw=[["zchain", "chain"]])),
 # ---- THE RIDE THROUGH A HAND-CRANK TORCH (camera move 2): the Spark Zap shrink along its handle; the trio tiny on the turning parts.
 #      CONCEPT the handle's kinetic energy: Basil's guess (no battery, no energy) -> the turning handle -> Momo.
 #      CONCEPT kinetic to electrical: Pip's guess (the wires will spin) -> the still wires, the rising bar -> Momo -> Pip says it.
 #      CONCEPT the bulb again: Basil. CONCEPT stop turning: Momo's guess (it stays bright) -> the handle stopped -> Momo, Pip; Basil: no
 #      battery needed; the Spark Zap POP! back
 ("scene", "crank"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride through a hand-crank torch!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! The handle is whirling us round!", o(pre=.4, kw=[["rwhirl", "whirling"]])),
 ("say", "r103", H, "Can you find a battery in here?", o(pre=.5, post=.3, kw=[["rfind", "find"]])),
 ("say", "r103b", B, "No. So it cannot light up. No battery, no energy. Obviously.", o(pre=.45, post=.3, kw=[["rcannot", "cannot"]])),
 ("say", "r103c", H, "Look at the handle. What is it doing?", o(pre=.5, post=.3, kw=[["rhandle", "handle"]])),
 ("say", "r103d", M, "Turning! It moves, so it has kinetic energy!", o(pre=.45, post=.4, kw=[["rturn", "turning"], ["rke", "kinetic"]])),
 ("say", "r104", H, "What will the turning parts send into the wires?", o(pre=.5, post=.3, kw=[["rparts", "parts"], ["rwires", "wires"]])),
 ("say", "r104b", P, "Um... kinetic energy? Will the wires spin too?", o(pre=.45, post=.3, kw=[["rspin", "spin"]])),
 ("say", "r104c", H, "Look at the wires, and the bar.", o(pre=.5, post=.5, kw=[["rlook", "look"], ["rbar", "bar"]])),
 ("say", "r104d", M, "The wires are still. But the electrical energy bar is rising!", o(pre=.45, post=.3, kw=[["rstill", "still"], ["rrise", "rising"]])),
 ("say", "r104e", P, "Oh! So the turning parts convert kinetic energy to electrical energy!", o(pre=.45, post=.4, kw=[["rconvert", "convert"], ["ree", "electrical"]])),
 ("say", "r105", H, "And what happens at the bulb?", o(pre=.5, post=.4, kw=[["rbulb", "bulb"]])),
 ("say", "r105b", B, "Hmm. It lights up! Electrical energy is converted to light energy and heat energy.", o(pre=.45, post=.4, kw=[["rlights", "lights"], ["rle", "light"], ["rhe", "heat"]])),
 ("say", "r106", H, "What if we stop turning?", o(pre=.5, post=.3, kw=[["rwhatif", "stop"]])),
 ("say", "r106b", M, "It stays bright! It is already on!", o(pre=.45, post=.3, kw=[["rbright", "bright"]])),
 ("say", "r106c", H, "Stop the handle. Watch the bulb.", o(pre=.5, post=.8, kw=[["rstop", "stop"], ["rwatch", "watch"]])),
 ("say", "r106d", M, "Oh! The light is fading!", o(pre=.45, post=.3, kw=[["rfade", "fading"]])),
 ("say", "r106e", P, "Um... no kinetic energy, so there is nothing to convert.", o(pre=.45, post=.3, kw=[["rnone", "nothing"]])),
 ("say", "r107", B, "No battery needed. Just paws. Noted.", o(pre=.45, post=.3, kw=[["rpaws", "paws"]])),
 ("say", "r108", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: two torches and a radio, then a desk fan, each with its chain of chips.
 #      CONCEPT two torches, two chains: Basil's guess (the same chain) -> built chip by chip -> Momo, Pip -> Basil (a different start).
 #      CONCEPT the radio: Momo's guess (kinetic) -> look and listen -> Basil. CONCEPT the fan: Pip's idea -> the blades -> Momo; Basil's guess
 #      (nothing else) -> listen, the thermometer -> Pip -> Basil. The rule: Momo. CONCEPT different forms: Basil's guess (three) -> the chips
 #      counted -> Momo -> Basil (six); card 2 (Basil)
 ("scene", "chains"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: two torches and a radio.", o(pre=.2, post=.3, kw=[["sside", "side"], ["storches", "torches"], ["sradio", "radio"]])),
 ("say", "s102", H, "Do the two torches have the same chain?", o(pre=.5, post=.3, kw=[["ssame", "same"]])),
 ("say", "s102b", B, "Both are torches. Same chain. Obviously.", o(pre=.45, post=.3, kw=[["sboth", "both"]])),
 ("say", "s102c", H, "Can you build each one, chip by chip?", o(pre=.5, post=.3, kw=[["sbuild", "build"]])),
 ("say", "s102d", M, "Battery torch: chemical potential, to electrical, to light and heat!", o(pre=.45, post=.4, kw=[["sb1", "chemical"], ["sb2", "electrical"], ["sb3", "light"]])),
 ("say", "s102e", P, "Um... hand-crank torch: kinetic, to electrical, to light and heat.", o(pre=.45, post=.4, kw=[["sh1", "kinetic"], ["sh2", "electrical"], ["sh3", "light"]])),
 ("say", "s102f", B, "Hmm. The same ending, but a different start.", o(pre=.45, post=.4, kw=[["send", "ending"], ["sstart", "start"]])),
 ("say", "s103", H, "Now the radio, plugged in at the wall. What does it give out?", o(pre=.5, post=.3, kw=[["splug", "plugged"], ["sgive", "give"]])),
 ("say", "s103b", M, "Ooh! Kinetic energy! It makes me want to dance!", o(pre=.45, post=.3, kw=[["sdance", "dance"]])),
 ("say", "s103c", H, "Is the radio moving? Look and listen.", o(pre=.5, post=.6, kw=[["smoving", "moving"], ["slisten", "listen"]])),
 ("say", "s103d", B, "It is still. But I hear music. So electrical energy is converted to sound energy.", o(pre=.45, post=.4, kw=[["smusic", "music"], ["sr1", "electrical"], ["sr2", "sound"]])),
 ("say", "s104", P, "Um... and a fan? Electrical energy to kinetic energy?", o(pre=.45, post=.3, kw=[["sfan", "fan"], ["sf1", "electrical"], ["sf2", "kinetic"]])),
 ("say", "s104b", H, "Look at the fan's blades. Is Pip right?", o(pre=.5, post=.4, kw=[["sblades", "blades"]])),
 ("say", "s104c", M, "Yes! They are spinning, so they have kinetic energy!", o(pre=.45, post=.3, kw=[["sspin", "spinning"]])),
 ("say", "s104d", B, "And nothing else comes out. Obviously.", o(pre=.45, post=.3, kw=[["snothing", "nothing"]])),
 ("say", "s104e", H, "Listen to the fan. And look at the thermometer by its motor.", o(pre=.5, post=.6, kw=[["slisten2", "listen"], ["stherm", "thermometer"]])),
 ("say", "s104f", P, "Um... I can hear it. And it is two degrees warmer!", o(pre=.45, post=.3, kw=[["shear", "hear"], ["swarm", "warmer"]])),
 ("say", "s104g", B, "Hmm. A little sound and heat come out too. Not useful for cooling me.", o(pre=.45, post=.4, kw=[["sf3", "sound"], ["sf4", "heat"], ["snotuse", "useful"]])),
 ("say", "s105", H, "So how do we write any chain?", o(pre=.5, post=.3, kw=[["show", "how"]])),
 ("say", "s105b", M, "Ooh! Name every form, in order, with arrows!", o(pre=.45, post=.4, kw=[["severy", "every"], ["sorder", "order"], ["sarrows", "arrows"]])),
 ("say", "s106", H, "How many forms of energy are on these chains?", o(pre=.5, post=.3, kw=[["smany", "many"]])),
 ("say", "s106b", B, "Three. Obviously.", o(pre=.45, post=.3)),
 ("say", "s106c", H, "Look along every chain and count.", o(pre=.5, post=.4, kw=[["scount", "count"]])),
 ("say", "s106d", M, "Chemical potential, kinetic, electrical, light, sound and heat!", o(pre=.45, post=.3, kw=[["sk1", "chemical"], ["sk2", "kinetic"], ["sk3", "electrical"], ["sk4", "light"], ["sk5", "sound"], ["sk6", "heat"]])),
 ("say", "s106e", B, "Six different forms! And chemical potential is one kind of potential energy. Noted.", o(pre=.45, post=.4, kw=[["ssix", "six"], ["skind", "kind"]])),
 *card(2, "m102", "There are different forms of energy, such as kinetic energy, potential energy,", B, "light energy, electrical energy, sound energy and heat energy."),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, on LINE 2: the slingshot chain written backwards.
 #      CONCEPT elastic potential to kinetic: Pip's line (backwards) -> Basil spots it -> the stretched slingshot (still) -> Momo, Basil -> let
 #      go: the soft pom-pom flies to the paper target -> Momo -> Basil says the fix; Pip shy; Momo reads the strip; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes. One: a radio converts electrical energy to sound energy.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: when you let go of a slingshot, kinetic energy is converted to elastic potential energy.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: a hand-crank torch converts kinetic energy to electrical energy.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", B, "Line two. I think it is backwards.", o(pre=.2, kw=[["strike", "two"], ["nback", "backwards"]])),
 ("say", "n104b", H, "Let's check. Is this stretched slingshot moving?", o(pre=.5, post=.4, kw=[["ncheck", "check"], ["nstretch", "stretched"]])),
 ("say", "n104c", M, "No! So it has no kinetic energy yet.", o(pre=.45, post=.3, kw=[["nno", "no"]])),
 ("say", "n104d", B, "But the band is stretched. So it has elastic potential energy.", o(pre=.45, post=.3, kw=[["nband", "band"], ["nepe", "elastic"]])),
 ("say", "n104e", H, "Is anybody in the way? No? Then let the soft pom-pom go!", o(pre=.5, post=1.0, kw=[["nway", "way"], ["ngo", "go"]])),
 ("say", "n104f", M, "Ooh! It flies to the paper target! Now it has kinetic energy!", o(pre=.45, post=.3, kw=[["nflies", "flies"], ["nke", "kinetic"]])),
 ("say", "n104g", B, "So elastic potential energy is converted to kinetic energy.", o(pre=.45, post=.4, kw=[["fixw", "elastic"], ["fixm", "kinetic"]])),
 ("say", "n105", P, "Um... the arrow goes the other way. Got it.", o(pre=.5, kw=[["narrow", "arrow"]])),
 ("say", "n105b", H, "Momo, can you read the mark sentence for a stretched band?", o(pre=.5, post=.3, kw=[["nread", "read"]])),
 ("say", "n106", M, "When an object is stretched or compressed, it has potential energy.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: Basil changes his pick; card 3 lights; Basil (card 1 skips a step) and Momo (card 2, the wrong start) say why.
 #      CONCEPT the arrow: Pip's guess (and then) -> the space between two chips -> Momo (is converted to). The exam rule: Pip. YOU +1, Pip +1
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which chain is right?", o(pre=.2, post=.3)),
 ("say", "a101b", B, "Not mine. I change my answer. Card three!", o(pre=.45, post=.3, kw=[["achange", "change"]])),
 ("say", "a101c", H, "Number three: chemical potential, to electrical, to light and heat!", o(pre=.4, post=.4, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a102", H, "Look at cards one and two. What is wrong with each?", o(pre=.6, post=.3, kw=[["acards", "cards"]])),
 ("say", "a102b", B, "Card one skips electrical energy. That is the middle step.", o(pre=.45, post=.3, kw=[["askip", "skips"]])),
 ("say", "a102c", M, "Card two starts in the wrong place! The battery stores chemical potential energy.", o(pre=.45, post=.3, kw=[["astart", "starts"]])),
 ("say", "a103", H, "And what does each arrow mean?", o(pre=.5, post=.3, kw=[["aarrow", "arrow"]])),
 ("say", "a103b", P, "Um... does it just mean, and then?", o(pre=.45, post=.3)),
 ("say", "a103c", H, "Look between two chips. What happens to the energy there?", o(pre=.5, post=.4, kw=[["abetween", "between"]])),
 ("say", "a103d", M, "Ooh! It changes form! Each arrow means: is converted to.", o(pre=.45, post=.4, kw=[["aform", "form"], ["aconv", "converted"]])),
 ("say", "a104", H, "So, in the exam, how do you write a chain?", o(pre=.5, post=.3, kw=[["aexam", "exam"]])),
 ("say", "a104b", P, "Name every form, in order, with an arrow between each.", o(pre=.45, post=.4, kw=[["aevery", "every"], ["aorder", "order"], ["aeach", "each"]])),
 ("say", "a105", H, "Picked three? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", B, "Hmm. The middle step matters. Noted.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: back at the class whiteboard (a cut): Basil rubs out his one-step chain and writes the full chain, chip by chip (SQUEAK!)
 ("scene", "boardfix"), ("wait", .3), ("mark", "yta"), ("wait", 1.6),
 ("say", "y101", B, "So THAT's how! Chemical potential, to electrical, to light and heat. Every step!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["y1", "chemical"], ["y2", "electrical"], ["y3", "light"], ["yevery", "every"]])),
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
