"""v2 SOCRATIC (22 Dec 2026): new episode written the Socratic way from the 30 Nov plan.

script.py: P6 EP7 "Potential Energy: Gravitational, Elastic, Chemical | What Is Hiding in a Wound-Up Toy? | P6 EP7", the NEW TheOneApp,
Explained episode for P6 EP7. Written from the plan (vault Plans/videos/P6-new/p6_ep07_explained_script.md, 30 Nov 2026, v6 format) on the P6 EP6
v2 template. From the ZOOM IN! to the answer, every concept is worked out by the buddies in 2-3 way exchanges (the teacher, 17 Dec): a buddy
guesses, Heart asks them to look at or test something on screen, another buddy notices what it shows, a buddy says the idea in plain words, and
only then Heart gives the textbook word. The plan's Heart lines that explained something are now questions; the facts have moved to Pip, Momo and
Basil. About 150 spoken lines (unisons counted). The table of concepts is in SCRIPT_v2_socratic.md, the new sets are in NEW_SCENES.md.
LENGTH: the target is 6-7 minutes, but the time must be read from the built timeline: 150 lines with their pauses may run longer. If it needs a
trim, take out a103h / a103i (the falling durian again) and n106b / n106c (which kind) first: no concept is lost.

THE BEATS (the plan's order): the cold open in the void deck (Pip holds a wound-up toy car still and pats it as if it were asleep; WHAT IS HIDING
IN THIS TOY? from the first frame; Basil and Momo have come in; Heart's welcome); the pick (a toy car wound up, then held still: 1 no energy
(Pip), 2 kinetic energy (Basil), 3 elastic potential energy (right: Momo)); ZOOM IN! (the wound spring; then a rubber band and a pressed
spring); the ride into a battery (Spark Zap, "zap"); SIDE BY SIDE (a durian high and a durian low; the sand test; a bigger durian at the same
height); the spot the mistake on MOMO's notes; the answer and letting go; THE PAYOFF (Pip lets go and his toy zooms off); the close, the
key-word read-along and the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest; the buddies wear no items and
never run.
SPOT THE MISTAKE has THREE statements (teacher, 1 Dec: 3 options, so there is less guessing; the 30 Nov plan had two). Lines 1 and 2 are the
plan's; the wrong one stays on LINE 2 ("a durian high up on its tree has gravitational energy." -> "A durian high up on its tree has
gravitational potential energy."); line 3 is new and correct, from the ride ("a battery stores chemical potential energy"). Pip reads the mark
sentence strip (2.7's first sentence, as the plan).
CARD READERS: BASIL reads all three cards, as the plan. In v2 he says the idea in his own words before each one: card 1 (2.5) after z103e and
z104c; card 2 (2.9) after r104g; card 3 (2.6) after s103. Never Heart, never back to back. Card 1 leaves him with a question (z105: how can
position store energy?), which he answers himself at the durians (s103).
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (spell-words.js P6 comb no. 7), in the plan's order: KINETIC ENERGY,
POTENTIAL ENERGY, ELASTIC, GRAVITATIONAL, CHEMICAL POTENTIAL. lib.js stands the pills in the order Heart reads them. The pops: KINETIC ENERGY in
the cold open (o004), POTENTIAL ENERGY and ELASTIC in the pick (l104, l104b, with a "hold" between them so the first pop lands on the shelf).
CHANGED from the plan: CHEMICAL POTENTIAL pops in the ride (r103d) and GRAVITATIONAL at the durians (s103b), not at the end of the ZOOM IN!,
because Heart may only name a word after a buddy has worked it out.
SAFETY: nobody stands under the durian tree. The orchard is fenced and empty, the buddies watch from behind the fence, and the durians land in
sand, far from everyone. The paper ball flies into an empty box, away from everyone.
NUMBERS ON SCREEN (said as they are seen): the durians hang at 8 m and 2 m; the dents in the sand are 4 cm and 1 cm; the last two durians are
1000 g and 2000 g at the same height, with the energy bar of the 2000 g one twice as tall.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
P6 words (README, binding): "kinetic energy" in full; always name the kind of potential energy (gravitational, elastic or chemical); "wound,
stretched or compressed" for springs; mass in grams, never weight. The strip keeps the textbook's own "potential energy", so Heart asks
which kind it is.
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
KEYWORDS = ["Kinetic energy", "Potential energy", "Elastic", "Gravitational", "Chemical potential"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 7), in the plan's shelf and read-along order

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck: Pip holds a wound-up toy car still on the floor, its key turned all the way, and pats it as if it
 #      were asleep; WHAT IS HIDING IN THIS TOY? and CLICK-CLICK! from the first frame; Basil and Momo have come in (a cut); Heart arrives.
 #      Key word said here: KINETIC ENERGY (Basil).
 ("scene", "hook_toy"), ("wait", .9),
 ("say", "o001", P, "All wound up, but not moving. Um... so it has no energy at all!", {"pre": .2, "post": .7, "kw": [["owound", "wound"], ["onot", "not"], ["onone", "no"]]}),
 ("say", "o002", B, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh, but it looks like it wants to zoom off!", o(pre=.45, kw=[["ozoom", "zoom"]])),
 ("say", "o004", B, "It is full of kinetic energy, just waiting. Obviously.", o(pre=.45, post=2.0, term=["kinetic"], kw=[["kwke", "kinetic"], ["owait", "waiting"]])),
 ("scene", "welcome_toy"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what is hiding in a wound-up toy? Let's investigate!", o(pre=.3, post=.6, kw=[["hhide", "hiding"], ["hinv", "investigate"]])),
 # ---- the one pick: a toy car wound up, then held still: what energy does it have? POTENTIAL ENERGY pops on l104, ELASTIC on l104b
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A toy car is wound up, then held still. It is not moving at all.", o(pre=.5, post=.4, kw=[["lwound", "wound"], ["lheld", "held"], ["lnot", "not"]])),
 ("say", "l103", H, "What energy does it have?", o(pre=.5, post=.3, kw=[["lwhat", "what"]])),
 ("say", "l104", H, "No energy, kinetic energy, or elastic potential energy?", o(pre=.5, post=.4, term=["potential"], kw=[["c1", "no"], ["c2", "kinetic"], ["c3", "elastic"], ["kwpe", "potential"]])),
 ("hold", "kwpe", 2.75, .35),                                       # the POTENTIAL ENERGY pop lands on the shelf before ELASTIC pops
 ("say", "l104b", H, "New to elastic potential energy? Just take a guess!", o(pre=.1, post=1.4, term=["elastic"], kw=[["kwela", "elastic"], ["lguess", "guess"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 2, Momo 3: the plan's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... no energy. It is not doing anything.", o(pre=.2)),
 ("say", "p102", B, "Two. Kinetic energy. It is ready to zoom. Obviously.", o(pre=.45)),
 ("say", "p103", M, "Three! The wound-up spring is storing it!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive through the toy's clear back to its spring.
 #      CONCEPT stored energy: Basil's guess (kinetic energy) -> nothing is moving -> Pip's guess (then no energy at all) -> TEST: the toy held
 #      up, the key let go for a moment -> Momo (the wheels spin) -> Pip (the energy came from the spring) -> Basil (stored all along) -> Heart
 #      names POTENTIAL ENERGY. CONCEPT state: the loose spring and the wound spring -> Momo -> Basil -> Heart names STATE; card 1 (Basil);
 #      Basil's question about position waits for the durians.
 ("scene", "zoom_spring"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive through the toy's clear back to its spring
 ("say", "z102", H, "Look inside the toy. What do you notice?", o(pre=.4, post=.3, kw=[["zlook", "look"]])),
 ("say", "z102b", M, "Ooh! A coiled spring! It is wound up so tight!", o(pre=.45, post=.3, kw=[["zspring", "spring"], ["ztight", "tight"]])),
 ("say", "z102c", B, "And it is full of kinetic energy. Obviously.", o(pre=.45, post=.3, kw=[["zfull", "full"]])),
 ("say", "z102d", H, "Look again. Is anything moving?", o(pre=.5, post=.4, kw=[["zmoving", "moving"]])),
 ("say", "z102e", P, "Um... no. The spring is still, and so are the wheels.", o(pre=.45, post=.3, kw=[["zstill", "still"], ["zwheels", "wheels"]])),
 ("say", "z102f", B, "Hmm. Only moving objects have kinetic energy. So it has none.", o(pre=.45, post=.3, kw=[["zonly", "only"], ["znone", "none"]])),
 ("say", "z102g", P, "Then I was right! Not moving, so no energy at all.", o(pre=.45, post=.3, kw=[["zright", "right"]])),
 ("say", "z103", H, "Let's test that. Hold the toy up, and let the key go for a moment.", o(pre=.5, post=1.2, kw=[["ztest", "test"], ["zhold", "hold"], ["zkey", "key"]])),
 ("say", "z103b", M, "Ooh! The spring loosens a little, and the wheels spin!", o(pre=.45, post=.3, kw=[["zloosens", "loosens"], ["zspin", "spin"]])),
 ("say", "z103c", H, "Did anyone push the wheels?", o(pre=.5, post=.3, kw=[["zpush", "push"]])),
 ("say", "z103d", P, "Um... no. So the energy came from the spring!", o(pre=.45, post=.3, kw=[["zcame", "came"]])),
 ("say", "z103e", B, "It was in there all along, even when the toy was still. Stored!", o(pre=.45, post=.3, kw=[["zalong", "along"], ["zstored", "stored"]])),
 ("say", "z103f", H, "Yes! Your textbook calls stored energy potential energy.", o(pre=.5, post=.6, term=["potential"], kw=[["zse", "stored"], ["zpe", "potential"]])),
 ("say", "z104", H, "What changed when Pip wound up the toy? Compare the two springs.", o(pre=.5, post=.4, kw=[["zchanged", "changed"], ["zcompare", "compare"]])),
 ("say", "z104b", M, "Before, the spring was loose. Now it is wound tight!", o(pre=.45, post=.3, kw=[["zloose", "loose"], ["zwound", "wound"]])),
 ("say", "z104c", B, "So it stores energy because of the way it is now. Wound tight.", o(pre=.45, post=.3, kw=[["zbecause", "because"]])),
 ("say", "z104d", H, "Well reasoned! The way an object is, like wound tight, is called its state.", o(pre=.5, post=.4, kw=[["zstate", "state"]])),
 *card(1, "m101", "Potential energy is a form of energy that an object has", B, "because of its position or state."),
 ("say", "z105", B, "Hmm. State, yes. But position? How can being somewhere store energy?", o(pre=.4, post=.3, kw=[["zposition", "position"]])),
 ("say", "z105b", H, "Great question! Hold on to it, Basil.", o(pre=.45, post=.3, kw=[["zquestion", "question"]])),
 ("say", "z106", P, "Um... so energy can wait inside things?", o(pre=.45, post=.3, kw=[["zinside", "inside"]])),
 # ---- THE THREE IN A ROW: the wound spring, a rubber band, a pressed spring on the bench.
 #      CONCEPT elastic potential energy: Basil's guess (a rubber band has no spring, so none) -> TEST: a loose band, then a stretched band, with
 #      a paper ball; then a spring pressed down -> Pip, Momo see the ball fly and jump -> Pip (we changed their shapes) -> Basil changes his
 #      mind -> Heart names STRETCHED, COMPRESSED, ELASTIC POTENTIAL ENERGY -> Momo says the whole rule
 ("scene", "springs_row"), ("wait", .25),
 ("say", "z107", M, "Ooh! Like a stretched rubber band!", o(pre=.2, post=.3, kw=[["zband", "band"]])),
 ("say", "z107b", B, "No. A rubber band has no coiled spring, so no stored energy. Obviously.", o(pre=.45, post=.3, kw=[["znospring", "spring"]])),
 ("say", "z107c", H, "Let's test it. First a loose band, then a stretched one. Watch the paper ball.", o(pre=.5, post=1.2, kw=[["zlband", "loose"], ["zsband", "stretched"], ["zball", "ball"]])),
 ("say", "z107d", P, "Um... the loose band did nothing. The stretched one sent the ball flying!", o(pre=.45, post=.3, kw=[["znothing", "nothing"], ["zflying", "flying"]])),
 ("say", "z107e", H, "Now press this spring down, and let go. What do you see?", o(pre=.5, post=1.0, kw=[["zpress", "press"], ["zlet", "let"]])),
 ("say", "z107f", M, "Ooh! The ball on top jumps right up!", o(pre=.45, post=.3, kw=[["zjumps", "jumps"]])),
 ("say", "z108", H, "So what did we do to each one to store energy?", o(pre=.5, post=.3, kw=[["zeach", "each"]])),
 ("say", "z108b", P, "Um... we wound one, pulled one and pressed one. We changed their shapes!", o(pre=.45, post=.3, kw=[["zwone", "wound"], ["zpone", "pulled"], ["zcone", "pressed"], ["zshapes", "shapes"]])),
 ("say", "z108c", B, "Hmm. So a rubber band can store energy too. No coil needed.", o(pre=.45, post=.3, kw=[["ztoo", "too"]])),
 ("say", "z108d", H, "Yes! The textbook words for pulled and pressed are stretched and compressed.", o(pre=.5, post=.3, kw=[["zstretched", "stretched"], ["zcompressed", "compressed"]])),
 ("say", "z108e", H, "And energy stored this way is called elastic potential energy.", o(pre=.45, post=.6, term=["elastic"], kw=[["zepe", "elastic"]])),
 ("say", "z108f", M, "So a spring that is wound, stretched or compressed has elastic potential energy!", o(pre=.45, post=.4, kw=[["zrule", "spring"]])),
 ("say", "z109", H, "Can energy be stored with no spring and no rubber band? Come and see!", o(pre=.5, post=.4, kw=[["zcan", "can"], ["zcome", "come"]])),
 # ---- THE RIDE INTO A BATTERY (camera move 2): the Spark Zap shrink along a copper wire into the battery; the trio tiny among the glowing
 #      chemical chips. CONCEPT chemical potential energy: Basil's guess (a tiny wound spring inside) -> only chemicals in there -> TEST: the
 #      switch closes, the lamp lights -> Pip (the chemicals were storing the energy) -> Heart names CHEMICAL POTENTIAL ENERGY.
 #      CONCEPT food and fuels: Pip's guess (petrol just sits there) -> the car, the food, the stove -> Momo, Pip -> Heart names FUELS -> Basil
 #      says where the energy is; the Spark Zap POP! back; card 2 (Basil)
 ("scene", "ride_battery"), ("wait", .25),
 ("say", "r101", H, "This battery lies still. Where could it be storing energy?", o(pre=.2, post=.3, kw=[["rbatt", "battery"], ["rwhere", "where"]])),
 ("say", "r101b", B, "In a tiny wound spring inside. Obviously.", o(pre=.45, post=.3, kw=[["rtiny", "tiny"]])),
 ("say", "r101c", H, "Shrink down, everyone, and ride into a battery!", o(pre=.5, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! It's full of chemicals in here!", o(pre=.4, post=.3, kw=[["rchem", "chemicals"]])),
 ("say", "r102b", B, "And no spring anywhere. Hmm.", o(pre=.45, post=.3, kw=[["rnospring", "spring"]])),
 ("say", "r103", H, "Look along the wire. What happens when the switch closes?", o(pre=.5, post=1.0, kw=[["rwire", "wire"], ["rswitch", "switch"]])),
 ("say", "r103b", M, "Ooh! The lamp lights up!", o(pre=.45, post=.3, kw=[["rlamp", "lamp"]])),
 ("say", "r103c", P, "Um... the lamp needs energy, and there are only chemicals here. So the chemicals were storing it!", o(pre=.45, post=.3, kw=[["rneeds", "needs"], ["rstoring", "storing"]])),
 ("say", "r103d", H, "Yes! Your textbook calls it chemical potential energy.", o(pre=.5, post=2.4, term=["chemical potential"], kw=[["kwchem", "chemical"]])),
 ("say", "r104", H, "Here come food, petrol and natural gas. Do they store energy too?", o(pre=.5, post=.3, kw=[["rfood", "food"], ["rpetrol", "petrol"], ["rgas", "gas"]])),
 ("say", "r104b", P, "Um... petrol just sits in the tank. So maybe not?", o(pre=.45, post=.3, kw=[["rsits", "sits"]])),
 ("say", "r104c", H, "Look at the car. What does the petrol let it do?", o(pre=.5, post=.3, kw=[["rcar", "car"]])),
 ("say", "r104d", M, "It makes the car go! And food keeps me jumping and playing!", o(pre=.45, post=.3, kw=[["rgo", "go"], ["rplay", "playing"]])),
 ("say", "r104e", P, "Oh! And natural gas burns on the stove to cook food. They all store energy!", o(pre=.45, post=.3, kw=[["rstove", "stove"], ["rall", "all"]])),
 ("say", "r104f", H, "We call petrol and natural gas fuels. So where is their energy stored?", o(pre=.5, post=.3, kw=[["rfuels", "fuels"]])),
 ("say", "r104g", B, "Like the battery. Batteries, food, fuels. Energy in chemicals. Noted.", o(pre=.45, post=.3, kw=[["rlist", "batteries"], ["rinchem", "chemicals"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rtime", "time"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(2, "m102", "The energy stored in chemicals is called chemical potential energy.", B),
 # ---- SIDE BY SIDE: a durian high (8 m) and a durian low (2 m), the same mass, in a fenced, empty orchard; the trio behind the fence.
 #      CONCEPT gravitational potential energy: Basil's guess (only chemical, because it is food) -> what if a stalk snaps? -> Pip (it falls, so
 #      it has kinetic energy) -> Momo (stored from being up high) -> the durian on the ground -> Pip (it needs height) -> Basil answers his own
 #      question from card 1 (position) -> Heart names GRAVITATIONAL POTENTIAL ENERGY; card 3 (Basil)
 ("scene", "side_durian"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: two durians of the same mass. What is different?", o(pre=.2, post=.3, kw=[["sside", "side"], ["ssame", "same"], ["sdiff", "different"]])),
 ("say", "s101b", M, "Ooh! Spiky fruits! One hangs eight metres high, and the other only two.", o(pre=.45, post=.3, kw=[["sspiky", "spiky"], ["seight", "eight"], ["stwo", "two"]])),
 ("say", "s102", H, "They are not moving. What stored energy could they have?", o(pre=.5, post=.3, kw=[["scould", "could"]])),
 ("say", "s102b", B, "Only chemical potential energy, because a durian is food. Obviously.", o(pre=.45, post=.3, kw=[["sfood", "food"]])),
 ("say", "s102c", H, "Is that all? What would happen if a stalk snapped?", o(pre=.5, post=.3, kw=[["sstalk", "stalk"]])),
 ("say", "s102d", P, "Um... the durian would fall. Then it is moving, so it has kinetic energy!", o(pre=.45, post=.3, kw=[["sfall", "fall"], ["ske", "kinetic"]])),
 ("say", "s102e", H, "Nobody pushes it. So where does that energy come from?", o(pre=.5, post=.3, kw=[["snobody", "nobody"]])),
 ("say", "s102f", M, "From being up high! It was stored, just waiting!", o(pre=.45, post=.3, kw=[["shigh", "high"], ["sstored", "stored"]])),
 ("say", "s102g", H, "And what about a durian lying on the ground?", o(pre=.5, post=.3, kw=[["sground", "ground"]])),
 ("say", "s102h", P, "Um... it cannot fall any lower. So it needs height above the ground!", o(pre=.45, post=.3, kw=[["slower", "lower"], ["sheight", "height"]])),
 ("say", "s103", B, "Hmm. So being up high stores energy. That is the position on my card!", o(pre=.45, post=.3, kw=[["spos", "position"]])),
 ("say", "s103b", H, "You answered your own question! It is called gravitational potential energy.", o(pre=.5, post=2.4, term=["gravitational"], kw=[["kwgrav", "gravitational"]])),
 *card(3, "m103", "The potential energy that an object has due to its height above the ground", B, "is also known as gravitational potential energy."),
 # ---- THE SAND TEST. CONCEPT higher, so more: Pip's guess (the same mass, so the same) -> TEST: both durians drop into soft sand in the empty
 #      orchard, the trio behind the fence -> Basil reads the dents (4 cm and 1 cm) -> Pip says the rule
 ("scene", "sand_durian"), ("wait", .25),
 ("say", "s104", H, "Which durian has more gravitational potential energy?", o(pre=.2, post=.3, kw=[["swhich", "which"]])),
 ("say", "s104b", P, "Um... the same? They have the same mass.", o(pre=.45, post=.3, kw=[["smass", "mass"]])),
 ("say", "s104c", H, "Let's test it. The orchard is empty, and we stay behind the fence.", o(pre=.5, post=.3, kw=[["stest", "test"], ["sempty", "empty"], ["sfence", "fence"]])),
 ("say", "s104d", M, "Ooh! Stand well back from the high one!", o(pre=.45, post=.3, kw=[["sback", "back"]])),
 ("say", "s104e", H, "Watch both durians drop into soft sand. Which dent is deeper?", o(pre=.5, post=1.6, kw=[["sdrop", "drop"], ["ssand", "sand"], ["sdent", "dent"]])),
 ("say", "s104f", B, "The high durian made it. Four centimetres. The low durian made only one.", o(pre=.45, post=.3, kw=[["sfour", "four"], ["slow", "low"]])),
 ("say", "s104g", P, "Oh! So the higher it is, the more gravitational potential energy it has!", o(pre=.45, post=.4, kw=[["shigher", "higher"], ["smore", "more"]])),
 # ---- THE SAME HEIGHT, A BIGGER DURIAN. CONCEPT mass matters as well: Momo's guess (the same height, so the same) -> the masses and the bars ->
 #      Basil reads them -> Momo says it
 ("scene", "mass_durian"), ("wait", .25),
 ("say", "s105", H, "What if two durians hang at the same height, but one is bigger?", o(pre=.2, post=.3, kw=[["ssameh", "same"], ["sbigger", "bigger"]])),
 ("say", "s105b", M, "Ooh, same height, so the same energy!", o(pre=.45, post=.3)),
 ("say", "s105c", H, "Look at their masses, and then at their energy bars.", o(pre=.5, post=.5, kw=[["smasses", "masses"], ["sbars", "bars"]])),
 ("say", "s105d", B, "The two thousand gram durian has the taller bar.", o(pre=.45, post=.3, kw=[["sthousand", "thousand"], ["staller", "taller"]])),
 ("say", "s105e", M, "So mass matters as well! More mass, more gravitational potential energy!", o(pre=.45, post=.4, kw=[["smatters", "matters"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, on LINE 2: "a durian high up on its tree has
 #      gravitational energy."; Pip spots it, Basil finds the missing word by comparing the three names, Pip says the fixed line; Pip reads
 #      the strip; Momo names the kind. Momo stays shy to the end of the score; the buddies score nothing on a buddy's mistake
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: a stretched rubber band has elastic potential energy.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: a durian high up on its tree has gravitational energy.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: a battery stores chemical potential energy.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Um... line two! A word is missing!", o(pre=.2, kw=[["strike", "two"]])),
 ("say", "n104b", H, "Compare the three names. Which word is it?", o(pre=.5, post=.3, kw=[["nnames", "names"]])),
 ("say", "n104c", B, "Potential! Lines one and three both have it. Always say the full name.", o(pre=.45, post=.3, kw=[["npot", "potential"], ["nfull", "full"]])),
 ("say", "n104d", P, "A durian high up on its tree has gravitational potential energy.", o(pre=.45, post=.4, kw=[["fixw", "potential"]])),
 ("say", "n105", M, "Ooh... the full name. Got it.", o(pre=.5)),
 ("say", "n105b", H, "Pip, can you read the mark sentence for us?", o(pre=.5, post=.3, kw=[["nread", "read"]])),
 ("say", "n106", P, "The higher an object is above the ground, the more potential energy it has.", o(pre=.5, post=.8)),
 ("say", "n106b", H, "Which kind of potential energy is that, Momo?", o(pre=.5, post=.3, kw=[["nkind", "kind"]])),
 ("say", "n106c", M, "Gravitational potential energy. The full name this time!", o(pre=.45, post=.4, kw=[["ngrav", "gravitational"]])),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: Pip changes his pick; card 3 lights; Basil says where the energy is, and drops his own pick (kinetic energy)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what energy does the wound-up toy have?", o(pre=.2, post=.3)),
 ("say", "a101b", P, "Um... I change my answer. It has elastic potential energy!", o(pre=.45, post=.3, kw=[["achange", "change"]])),
 ("say", "a101c", H, "Number three: elastic potential energy!", o(pre=.4, post=.3, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a102", H, "Look at the still toy. Where is that energy?", o(pre=.6, post=.3, kw=[["awhere", "where"]])),
 ("say", "a102b", B, "Stored in the wound spring. No kinetic energy yet, because it is still.", o(pre=.45, post=.4, kw=[["aspring", "spring"], ["ayet", "yet"]])),
 # ---- LETTING GO. CONCEPT elastic potential energy changes into kinetic energy: Basil's guess (it stays in the spring) -> TEST: let go and
 #      watch the two bars -> Momo sees one go down and one go up -> Basil sees the spring come loose -> Pip says it -> Heart names ENERGY
 #      CONVERSION; Basil uses it on the falling durian; Momo says what potential energy is; YOU +1, Momo +1; Pip: still, but full of energy
 ("scene", "letgo_toy"), ("wait", .25),
 ("say", "a103", H, "What will happen to that stored energy when we let go?", o(pre=.2, post=.3, kw=[["ahappen", "happen"]])),
 ("say", "a103b", B, "Nothing. It stays in the spring. The toy just moves. Obviously.", o(pre=.45, post=.3, kw=[["astays", "stays"]])),
 ("say", "a103c", H, "Let go, and watch both energy bars.", o(pre=.5, post=1.6, kw=[["alet", "go"], ["abars", "bars"]])),
 ("say", "a103d", M, "Ooh! The elastic potential energy goes down, and the kinetic energy goes up!", o(pre=.45, post=.3, kw=[["adown", "down"], ["aup", "up"]])),
 ("say", "a103e", B, "And the spring is coming loose. So the energy does not stay there.", o(pre=.45, post=.3, kw=[["aloose", "loose"]])),
 ("say", "a103f", P, "Um... so the stored energy changes into kinetic energy, and the toy moves!", o(pre=.45, post=.3, kw=[["achanges", "changes"], ["ake", "kinetic"]])),
 ("say", "a103g", H, "Yes! That change is called an energy conversion.", o(pre=.5, post=.4, kw=[["aconv", "conversion"]])),
 ("say", "a103h", H, "What about the falling durian?", o(pre=.5, post=.3, kw=[["afalling", "falling"]])),
 ("say", "a103i", B, "Its gravitational potential energy changes into kinetic energy as it falls.", o(pre=.45, post=.3, kw=[["agrav", "gravitational"], ["afalls", "falls"]])),
 ("say", "a104", H, "So what is potential energy, in your own words?", o(pre=.5, post=.3, kw=[["awords", "words"]])),
 ("say", "a104b", M, "Stored energy! It waits until something lets it go.", o(pre=.45, post=.4, kw=[["astored", "stored"], ["awaits", "waits"]])),
 ("say", "a105", H, "Picked three? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", P, "Um... still, but full of energy. Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: back in the void deck (a cut), the same place and the same toy: Pip lets go on "go!" and the toy car zooms across the floor
 #      (WHIRR!); the mark yta is the moment it leaves his paw
 ("scene", "payoff_toy"), ("wait", .3),
 ("say", "y101", P, "So THAT's how! Elastic potential energy, waiting in the spring. Ready... go!", o(pre=.5, post=.1, kw=[["yhow", "how"], ["yela", "elastic"], ["yspring", "spring"], ["yready", "ready"], ["ygo", "go"]])),
 ("mark", "yta"), ("wait", 2.6),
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
