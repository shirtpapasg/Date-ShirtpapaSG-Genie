"""v2 SOCRATIC REWRITE (19 Dec 2026): from the zoom to the safety beat every concept is now worked out by the buddies in 2-3 way exchanges: a
buddy guesses (often wrongly), Heart asks them to look at or test something on screen, another buddy notices what it shows, a buddy says the
idea, and only then Heart names the textbook word (the teacher, 17 Dec: "ALL scientific concepts are to be self-realised instead of told
directly by Heart"). What changed: the ZOOM (the gap in the tester; "thin things work" and "heavy things work" are tested and dropped; only the
metal ones light the bulb), the RIDE (the electricity goes right round the loop; the plastic spoon stops it everywhere at once), the SIDE BY
SIDE (why a wire is metal inside and plastic outside), the reason in the SPOT THE MISTAKE (Pip and Basil use the shiny glass marble, Momo fixes
her own line), the ANSWER (the buddies ask "is it metal?", test the foil, and see why the circuit must be closed) and SAFE HANDS. What stayed:
the cold open, the pick, the picks, the three cards and their readers, the three MY NOTES statements, the payoff, the key words, the shelf order
and the ending. The scenes, the marks and the kw keys are all from v1 (no new scene, mark or key); only the lines that carry the keys changed.
Two groups of keys now fire in a new order: kwct comes after zbatt, zbulb, zwires, zgap, zclip, zlights and zflows (the word is named after the
idea), and rcannot comes before kwins (same reason). 150 spoken lines (v1: 82). See SCRIPT_v2_socratic.md.

v1: P5 EP23 "Electrical Conductors and Insulators: Metal, Rubber | Which Spoon Lights the Bulb? | P5 EP23", the NEW TheOneApp,
Explained episode for P5 EP23 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 23; P4 no. 21 "Why Your Pot Has A Plastic
Handle", mapO3vt31GQ, teaches conductors of HEAT and stays as it is): a NEW upload, and in the app a NEW entry no: 23 right after no. 22 on
the 'Electrical Systems' shelf (never an 'NB' entry). Built from the build-ready script (vault
Plans/videos/P5-new/p5_ep23_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at the void deck
Help Desk (Pip clips a wooden ice-cream stick into the gap of a battery circuit, CLIP!; a steel spoon and a plastic spoon from the canteen on
a tray; WHICH SPOON LIGHTS THE BULB? from the first frame; Momo and Basil have come in (a cut); Heart: "Hello, I'm Heart! Hmm... which spoon
will light the bulb? Let's investigate!"); THREE Mark Sentence cards, each ALONE (card 1 after the ride, card 2 after the side by side, card 3
after the answer); the spot the mistake on MOMO's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 2 this time (EP21 line 3):
"A shiny object is always an electrical conductor." -> "A metal object is an electrical conductor."; line 1 the script's ("materials such as
metal are electrical conductors"), line 3 written at build time from the side by side ("the plastic coating of a wire is an electrical
insulator": it gives nothing of the pick away); Basil reads the mark sentence strip (5.8's first sentence, as the script); the SAFE HANDS
beat after card 3 (README EP22-EP28: a battery tester only, never a socket at home; water and electricity don't mix); THE PAYOFF (the Help
Desk again: Pip clips the canteen's steel spoon into the gap, CLINK!, the bulb glows, GLOW!: "So THAT's how! The steel spoon is metal, so the
bulb lights!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest; the buddies wear no items. The ride uses
the shared SHRINK / POP! transition kit (../transitions.js), style "zap" (Spark Zap: the theme map's style for electrical systems).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Pip read all three):
card 1 (5.6, "Materials can be electrical conductors or insulators.") BASIL (he picked the rubber eraser and found in the ride that the
plastic spoon lets nothing through: "No way through. Noted."); card 2 (5.7, "Materials that do not allow current to flow through them are
called electrical insulators.") MOMO ("Metal inside, plastic outside!"); card 3 (5.6, "Electrical conductors allow current to flow through
them in a closed circuit.") PIP (his stick was wrong; just before the card he works out that a loose end of foil opens the circuit). Never
Heart, never back to back.
THE SHELF AND THE COMB are the vault script's P5 list 23 (circuit tester, electrical conductor, electrical insulator, metal, plastic,
rubber), popping in the order first said: RUBBER (l104, the pick), CIRCUIT TESTER (z102d), PLASTIC (z106), METAL (z107, Pip), ELECTRICAL
CONDUCTOR (z108), ELECTRICAL INSULATOR (r105). No key word is said in the cold open. The read-along reads the script's order.
ELECTRICITY WORDS (README, binding): "electricity flows" first (z102c), then "electric current" (z108b); always "electrical conductor" /
"electrical insulator" in full; no electrons, voltage, resistance or "energy"; flow dashes only in a closed circuit, stopping everywhere at
once when the plastic spoon opens it (so the guess about the plastic spoon, r104b, comes BEFORE the swap, r104c).
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
"aluminium" is left to Kokoro (the approved British "al-yoo-MIN-ee-um", PRONUNCIATION.md P3 EP19 / EP22); the aligner gets "ice-cream",
"it'll", "tyres" and "aluminium" in EXTRA.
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
KEYWORDS = ["Circuit tester", "Electrical conductor", "Electrical insulator", "Metal", "Plastic", "Rubber"]   # = the P5 spelling list 23 (the vault script's comb), read in the SCRIPT's read-along order;
# the shelf pops them in the order first said (RUBBER, CIRCUIT TESTER, PLASTIC, METAL, ELECTRICAL CONDUCTOR, ELECTRICAL INSULATOR: s3.js KW) and the
# read-along pills stand in the order Heart reads them (lib.js shelf(): rank by read time), so both orders hold

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck Help Desk: Pip clips a wooden ice-cream stick into the gap of a battery circuit (CLIP!); a steel spoon
 #      and a plastic spoon from the canteen on a tray; WHICH SPOON LIGHTS THE BULB? from the first frame; Momo and Basil have come in (a cut);
 #      Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", P, "This stick is thin, like a wire. So it'll carry the electricity. Easy!", {"pre": .2, "post": .5, "kw": [["othin", "thin"], ["owire", "wire"], ["oeasy", "easy"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Try my eraser. Tyres carry cars, so it'll carry electricity.", o(pre=.45, kw=[["oeraser", "eraser"], ["otyres", "tyres"]])),
 ("say", "o004", M, "Hmm. A stick and an eraser?", o(pre=.45, post=.3)),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... which spoon will light the bulb? Let's investigate!", o(pre=.3, post=1.2, kw=[["hspoon", "spoon"], ["hinv", "investigate"]])),
 # ---- the one pick: foil, a rubber eraser or a wooden ice-cream stick in the gap: which one lights the bulb?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Three new objects, and one gap in a circuit.", o(pre=.5, post=.4, kw=[["lthree", "three"], ["lgap", "gap"]])),
 ("say", "l103", H, "Which one will light the bulb when it fills the gap?", o(pre=.5, post=.4, kw=[["lbulb", "bulb"]])),
 ("say", "l104", H, "A strip of aluminium foil, a rubber eraser, or a wooden ice-cream stick?", o(pre=.5, post=2.4, term=["rubber"], kw=[["c1", "foil"], ["kwrub", "rubber"], ["c2", "eraser"], ["c3", "stick"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Momo 1, Basil 2: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. Um... the stick? It's thin, like a wire.", o(pre=.2)),
 ("say", "p102", M, "One! The foil! It's shiny, like a spoon!", o(pre=.45)),
 ("say", "p103", B, "Two. Tyres carry cars, so rubber carries electricity. Obviously.", o(pre=.45, post=.4)),
 # ---- v2 SOCRATIC (19 Dec 2026). ZOOM IN! (camera move 1). CONCEPT the tester: Momo names the parts -> Basil's guess (a flat battery) -> Pip sees
 #      the gap -> Momo and Pip work out how to use it -> Heart names CIRCUIT TESTER. CONCEPT the steel spoon: Basil's guess (nothing happens) ->
 #      the test -> Momo (it lights) -> Pip (electricity flows through it); Basil drops the flat battery. CONCEPT which objects: Pip's guess (thin
 #      things) -> the plastic spoon (PLASTIC pops), rubber, wood, cloth, glass: dark -> Pip drops it; Basil's guess (heavy things) -> Momo (the
 #      paper clip) -> Pip: only the metal ones (METAL pops) -> Momo (it flows right through) -> Heart names ELECTRICAL CONDUCTORS, electric current.
 #      Nobody talks about shine here: that is kept for the spot the mistake.
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Look at this. What parts can you see?", o(pre=.2, post=.3)),
 ("say", "z101b", M, "Ooh! A battery, a bulb and some wires!", o(pre=.45, post=.3, kw=[["zbatt", "battery"], ["zbulb", "bulb"], ["zwires", "wires"]])),
 ("say", "z101c", B, "But the bulb is dark. The battery is flat. Obviously.", o(pre=.45, post=.3)),
 ("say", "z101d", H, "Look along the wires. What do you notice?", o(pre=.5, post=.3)),
 ("say", "z101e", P, "Um... there's a gap! Electricity can't get across it.", o(pre=.45, post=.3, kw=[["zgap", "gap"]])),
 ("say", "z102", H, "So how could we use this to test an object?", o(pre=.5, post=.3)),
 ("say", "z102b", M, "Clip the object into the gap!", o(pre=.45, post=.3, kw=[["zclip", "clip"]])),
 ("say", "z102c", P, "Um... and if the bulb lights, electricity flows through the object!", o(pre=.45, post=.3, kw=[["zlights", "lights"], ["zflows", "flows"]])),
 ("say", "z102d", H, "Well worked out! This is called a circuit tester.", o(pre=.5, post=2.4, term=["circuit", "tester"], kw=[["kwct", "circuit"]])),
 ("say", "z103", H, "Let's test the canteen spoons. ZOOM IN!", o(pre=.5, post=.1, kw=[["zspoons", "spoons"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the test gap
 ("say", "z104", H, "Basil, will the first spoon light the bulb?", o(pre=.4, post=.3)),
 ("say", "z104b", B, "No. Spoons are for soup. Obviously.", o(pre=.45, post=.3)),
 ("say", "z104c", H, "Watch the bulb. In goes the steel spoon!", o(pre=.45, post=.2, kw=[["zsteel", "steel"]])),
 ("say", "z104d", M, "Ooh! It lights up!", o(pre=.3, post=.4, kw=[["zup", "up"]])),
 ("say", "z104e", P, "Um... so electricity flows through the steel spoon!", o(pre=.45, post=.3)),
 ("say", "z104f", B, "And the battery was never flat. Noted.", o(pre=.45, post=.3)),
 ("say", "z105", H, "Now a copper wire, an iron nail and a paper clip. What do you see?", o(pre=.5, post=.3, kw=[["zcopper", "copper"], ["ziron", "iron"], ["zpaper", "paper"]])),
 ("say", "z105b", M, "Ooh! They all light it too!", o(pre=.4, post=.3, kw=[["ztoo", "too"]])),
 ("say", "z105c", P, "Um... they're all thin. So thin things let electricity through!", o(pre=.45, post=.3)),
 ("say", "z105d", H, "Is thin the secret? Let's test some more objects.", o(pre=.5, post=.3)),
 ("say", "z106", H, "Next, the plastic spoon. Watch the bulb.", o(pre=.5, post=2.0, term=["plastic"], kw=[["kwpl", "plastic"]])),
 ("say", "z106b", M, "It stays dark!", o(pre=.3, post=.3, kw=[["zdark", "dark"]])),
 ("say", "z106c", H, "Now rubber, wood, cloth and glass. What do you see?", o(pre=.5, post=.3, kw=[["zrub", "rubber"], ["zwood", "wood"], ["zcloth", "cloth"], ["zglass", "glass"]])),
 ("say", "z106d", P, "Um... all dark. Even the thin wooden stick! So thin is not the secret.", o(pre=.45, post=.3, kw=[["zall", "all"]])),
 ("say", "z106e", H, "Look at both trays. What is the same about the objects that lit the bulb?", o(pre=.5, post=.3)),
 ("say", "z106f", B, "They're all heavy. Obviously.", o(pre=.45, post=.3)),
 ("say", "z106g", M, "Ooh, no! A paper clip isn't heavy!", o(pre=.45, post=.3)),
 ("say", "z107", P, "Um... only the metal ones light it!", o(pre=.45, post=2.4, kw=[["kwmet", "metal"]])),
 ("say", "z107b", H, "So what does metal let electricity do?", o(pre=.45, post=.3)),
 ("say", "z107c", M, "Flow right through it!", o(pre=.45, post=.3)),
 ("say", "z108", H, "Yes! Materials such as metal are electrical conductors.", o(pre=.45, post=2.4, term=["electrical", "conductors"], kw=[["kwcon", "electrical"]])),
 ("say", "z108b", H, "And the flow of electricity has a name too: electric current.", o(pre=.45, post=.4, kw=[["zcurrent", "current"]])),
 ("say", "z108c", B, "So electrical conductors let electric current flow through them. Noted.", o(pre=.45, post=.4)),
 # ---- THE RIDE THROUGH A SPOON (camera move 2): the tester with the steel spoon in the gap; the Spark Zap shrink into the wire; the trio tiny on
 #      a glowing flow dash crossing the steel spoon. CONCEPT the closed circuit: Basil's guess (it stops at the bulb) -> the dashes -> Pip (right
 #      round) -> Momo (closed). CONCEPT the insulator: Momo's guess (it waits at the plastic spoon) -> the swap (every dash stops at once, OPEN) ->
 #      Momo, Pip -> Basil (current cannot flow through the plastic) -> Heart names ELECTRICAL INSULATOR -> Pip sorts the other dark ones ->
 #      Basil: some let it flow, others do not; the Spark Zap POP! back; card 1 (Basil)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the electricity through the steel spoon!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rspoon", "spoon"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! The spoon is like a bridge!", o(pre=.4, kw=[["rbridge", "bridge"]])),
 ("say", "r102b", H, "Where does the electricity go after the spoon?", o(pre=.5, post=.3)),
 ("say", "r102c", B, "To the bulb, and it stops there. Obviously.", o(pre=.45, post=.3)),
 ("say", "r103", H, "Follow the dashes all the way. What do you notice?", o(pre=.5, post=.3)),
 ("say", "r103b", P, "Um... it flows on! Across the gap, through the bulb and right round!", o(pre=.45, post=.3, kw=[["rflows", "flows"], ["rgap", "gap"]])),
 ("say", "r103c", H, "So is the circuit open or closed?", o(pre=.5, post=.3)),
 ("say", "r103d", M, "Closed! The steel spoon fills the gap, so the bulb lights!", o(pre=.45, post=.3, kw=[["rclosed", "closed"]])),
 ("say", "r103e", B, "So it doesn't stop at the bulb. It goes round the whole loop. Noted.", o(pre=.45, post=.3)),
 ("say", "r104", H, "What if a plastic spoon fills the gap instead?", o(pre=.5, post=.3)),
 ("say", "r104b", M, "Maybe the electricity flows up to the spoon, then waits there?", o(pre=.45, post=.3)),
 ("say", "r104c", H, "Watch the dashes as we swap it in!", o(pre=.45, post=.2, kw=[["rswap", "swap"]])),
 ("say", "r104d", M, "Ooh! The flow stops everywhere at once!", o(pre=.2, post=.4, kw=[["rstops", "stops"]])),
 ("say", "r104e", P, "Um... nothing moves at all. The circuit is open now.", o(pre=.45, post=.3)),
 ("say", "r104f", H, "Look at the plastic spoon. Why did the flow stop?", o(pre=.5, post=.3)),
 ("say", "r104g", B, "Electric current cannot flow through the plastic.", o(pre=.45, post=.4, kw=[["rcannot", "cannot"]])),
 ("say", "r105", H, "Exactly. Your textbook calls plastic an electrical insulator.", o(pre=.45, post=2.4, term=["electrical", "insulator"], kw=[["kwins", "electrical"]])),
 ("say", "r106", B, "No way through. Noted.", o(pre=.45, post=.3, kw=[["rnoway", "way"]])),
 ("say", "r106b", H, "Which other materials kept the bulb dark?", o(pre=.5, post=.3)),
 ("say", "r106c", P, "Um... rubber, wood, cloth and glass. They're electrical insulators too!", o(pre=.45, post=.3)),
 ("say", "r106d", B, "So current flows through some materials, and not through others.", o(pre=.45, post=.3)),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(1, "m101", "Materials can be electrical conductors or insulators.", B),
 # ---- SIDE BY SIDE: inside and outside a real wire (a cut wire end: copper strands, a coloured plastic coating); a charger cable and plug,
 #      unplugged on a table. CONCEPT the inside: Basil's guess (more plastic) -> the cut end -> Momo (copper, a metal) -> Pip (an electrical
 #      conductor, the current flows). CONCEPT the coating: Basil's guess (to look pretty) -> what it is made of -> Pip (an electrical insulator) ->
 #      Momo (the current stays inside) -> Basil (it keeps us safe). Plugs and cables: Pip; card 2 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the inside and the outside of a real wire.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sinside", "inside"], ["soutside", "outside"]])),
 ("say", "s102", H, "What do you think is inside?", o(pre=.5, post=.3)),
 ("say", "s102b", B, "More plastic. The same all the way through. Obviously.", o(pre=.45, post=.3)),
 ("say", "s102c", H, "Look at the cut end. What do you see?", o(pre=.5, post=.3)),
 ("say", "s102d", M, "Ooh! Lots of thin strands! That's copper, a metal!", o(pre=.45, post=.3, kw=[["scopper", "copper"]])),
 ("say", "s102e", H, "What did copper do in our tester?", o(pre=.5, post=.3)),
 ("say", "s102f", P, "Um... it lit the bulb! It's an electrical conductor, so the current flows through it.", o(pre=.45, post=.4, kw=[["scon", "conductor"], ["sflows", "flows"]])),
 ("say", "s103", H, "Now look at the outside. Why cover the copper with a coating?", o(pre=.5, post=.3, kw=[["scoat", "coating"]])),
 ("say", "s103b", B, "To look pretty. Obviously.", o(pre=.45, post=.3)),
 ("say", "s103c", H, "What is the coating made of?", o(pre=.5, post=.3)),
 ("say", "s103d", P, "Um... plastic. That's an electrical insulator!", o(pre=.45, post=.3, kw=[["sins", "insulator"]])),
 ("say", "s103e", H, "So can the current get out through it?", o(pre=.5, post=.3)),
 ("say", "s103f", M, "No! It stays inside the wire!", o(pre=.45, post=.3, kw=[["sstays", "stays"]])),
 ("say", "s103g", H, "Why is that good for our hands?", o(pre=.5, post=.3)),
 ("say", "s103h", B, "No current reaches our hands, so it keeps us safe. Not for looks. Noted.", o(pre=.45, post=.4)),
 ("say", "s104", H, "Look at these plugs and cables. What are they coated in?", o(pre=.5, post=.3, kw=[["splugs", "plugs"]])),
 ("say", "s104b", P, "Um... plastic or rubber too!", o(pre=.45, post=.3, kw=[["splastic", "plastic"], ["srubber", "rubber"]])),
 ("say", "s105", M, "Metal inside, plastic outside!", o(pre=.4, post=.3, kw=[["smetal", "metal"]])),
 *card(2, "m102", "Materials that do not allow current to flow through them are called electrical insulators.", M),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "A shiny object is always an electrical conductor."; v2: Pip and Basil use the glass marble as the
 #      evidence and Momo fixes her own line (Heart no longer says the reason)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: materials such as metal are electrical conductors.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: a shiny object is always an electrical conductor.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: the plastic coating of a wire is an electrical insulator.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Um... line two! Look, the glass marble is shiny.", o(pre=.2, post=.3, kw=[["strike", "two"], ["fixw", "marble"]])),
 ("say", "n104b", H, "And what did the bulb do?", o(pre=.45, post=.3)),
 ("say", "n104c", B, "It stayed dark. So shine is no test!", o(pre=.45, post=.3, kw=[["ndark", "dark"]])),
 ("say", "n104d", M, "Then I'll fix it. A metal object is an electrical conductor.", o(pre=.45, post=.3)),
 ("say", "n105", M, "Ooh. Test it, then sort it. Noted.", o(pre=.5)),
 ("say", "n106", B, "Materials such as metal allow the bulb to light up.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER. CONCEPT the foil: Momo drops shine, Pip asks "is it metal?", Basil's guess (it bends, so it is not metal) -> the test (card 1
 #      lights; the foil in the gap, GLOW!) -> Momo (metal, closed) -> Pip (aluminium is an electrical conductor). The eraser, then the stick: dark ->
 #      Pip (electrical insulators); YOU +1, Momo +1; Basil: tyres carry cars, not electricity. CONCEPT it needs a closed circuit: Basil's guess (a
 #      loose foil still lights it) -> the gap they saw at the start -> Pip (the circuit is open); card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which one lights the bulb? What should we ask about each object?", o(pre=.2, post=.3)),
 ("say", "a101b", M, "Is it shiny? Oh, wait. Shine is no test!", o(pre=.45, post=.3)),
 ("say", "a101c", P, "Um... is it metal?", o(pre=.45, post=.3)),
 ("say", "a101d", B, "Foil bends like paper. So it isn't metal. Obviously.", o(pre=.45, post=.3)),
 ("say", "a101e", H, "Let's test number one, the aluminium foil. Watch the bulb!", o(pre=.5, post=.3, kw=[["anumber", "number"], ["a1", "one"], ["afoil", "foil"]])),
 ("say", "a102", M, "Ooh! It is metal! The current flows, and the circuit is closed!", o(pre=.4, post=.3, kw=[["ametal", "metal"], ["aflows", "flows"], ["aclosed", "closed"]])),
 ("say", "a102b", P, "Um... so aluminium is an electrical conductor!", o(pre=.45, post=.3)),
 ("say", "a102c", B, "Thin, bendy, and still a metal. Noted.", o(pre=.45, post=.3)),
 ("say", "a103", H, "Now rubber, then wood. What do you see?", o(pre=.5, post=.3, kw=[["arub", "rubber"], ["awood", "wood"]])),
 ("say", "a103b", M, "Dark, and dark again!", o(pre=.4, post=.3, kw=[["adark", "dark"]])),
 ("say", "a103c", P, "Um... rubber and wood are electrical insulators. No current flows.", o(pre=.45, post=.4)),
 ("say", "a104", H, "Picked one? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", B, "Hmm. Tyres carry cars, not electricity. Got it.", o(pre=.5, post=.3)),
 ("say", "a106", H, "One more puzzle. What if one end of the foil comes loose?", o(pre=.5, post=.3)),
 ("say", "a106b", B, "The bulb still lights. Foil is metal. Obviously.", o(pre=.45, post=.3)),
 ("say", "a106c", H, "Remember our tester at the start. What did the gap do?", o(pre=.5, post=.3)),
 ("say", "a106d", P, "Um... it kept the bulb dark! A loose end makes a gap, so the circuit is open.", o(pre=.45, post=.4)),
 *card(3, "m103", "Electrical conductors allow current to flow through them in a closed circuit.", P),
 # ---- SAFE HANDS (README EP22-EP28): the yellow SAFE HANDS badge: the battery circuit tester with a tick, a wall socket with a cross (NEVER
 #      TOUCH); Pip moves a cup of water away from the bench; v2: Momo picks the tester, Basil asks about a socket (the cross comes on his word
 #      "socket"), Pip says never, and why
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! What is safe for testing objects?", o(pre=.2, post=.3, kw=[["fsafe", "safe"]])),
 ("say", "f101b", M, "Only a battery tester!", o(pre=.45, post=.3, kw=[["ftester", "tester"]])),
 ("say", "f101c", B, "What about a socket at home? It has electricity too.", o(pre=.45, post=.3, kw=[["fsocket", "socket"]])),
 ("say", "f101d", H, "Look at the cross. What does it tell us?", o(pre=.4, post=.3)),
 ("say", "f101e", P, "Um... never test with a socket! It can hurt us very badly.", o(pre=.45, post=.4)),
 ("say", "f101f", H, "And what about that cup of water?", o(pre=.5, post=.3)),
 ("say", "f102", P, "Um... and water and electricity don't mix!", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
 # ---- THE PAYOFF: the Help Desk again (a cut): Pip clips the canteen's steel spoon into the gap (CLINK!), the bulb glows (GLOW!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", P, "So THAT's how! The steel spoon is metal, so the bulb lights!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ysteel", "steel"], ["ymetal", "metal"], ["ylights", "lights"]])),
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
