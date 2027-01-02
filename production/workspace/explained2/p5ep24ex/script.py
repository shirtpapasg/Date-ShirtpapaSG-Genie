"""script.py: v2 SOCRATIC REWRITE (19 Dec 2026). From the zoom to the safe hands every concept is now worked out by the buddies in 2-3 way
exchanges: a guess (often wrong), Heart asks them to look at or test something on screen, another buddy notices what it shows, a buddy says the
idea in plain words, and only then Heart gives the textbook word. Heart only asks, points and names. See SCRIPT_v2_socratic.md. What changed:
the zoom (circuit symbols, the battery and its plus end, joining two batteries, the bulb, the wire, the switch), the ride (Basil thinks the
electricity stops at the bulb), the side by side (the diagram, the order, the straight lines, building from it), the fix in the spot the
mistake (now MOMO, n120, not Heart), the answer (Pip and Momo test their own wrong picks) and the safe hands (Heart asks, Momo answers).
Kept from v1: the cold open, the pick and the picks, the three cards and their readers, Basil's three notes, the points, the payoff, the close,
the KEYWORDS and the shelf order. OPEN SWITCH still pops in the pick (l104), as the shelf order needs; the buddies work out what it means in
the zoom (z137 to z144) and the answer. Lines kept word for word keep their v1 ids; every new or changed line has a new id (from 120 up).
Every v1 cue name (kw) and mark is kept, once each, so the scene art still has its triggers; in the answer the number two card (anumber, a2,
ano) now comes after the gap and the current, because the buddies reach the answer first. 153 spoken lines, most of them short. LENGTH: check
the built timeline; if it runs more than 2 minutes over v1, trim the wire (z132 to z135) and the curvy wires (s130 to s133) first, and move
their cues (zwire, zstraight, swires, sstraight, scorners) to the lines beside them.

v1: P5 EP24 "Circuit Diagrams: Circuit Symbols, Open Switch | Can You Build a Circuit From a Map? | P5 EP24", the NEW TheOneApp,
Explained episode for P5 EP24 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 24): a NEW upload, and in the app a NEW
entry no: 24 right after no. 23 on the 'Electrical Systems' shelf. Built line for line from the build-ready script (vault
Plans/videos/P5-new/p5_ep24_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at the void
deck Help Desk (Momo has built a circuit from the diagram on her worksheet: two batteries, a bulb, a switch LEFT OPEN, just as drawn; she
waits, paws clasped; behind her a train-style line map on the screen; CAN YOU BUILD A CIRCUIT FROM A MAP? and TICK... TICK... from the
first frame; Basil and Pip have come in; Heart: "Hello, I'm Heart! Hmm... can you build a circuit from a map? Let's investigate!");
THREE Mark Sentence cards, each ALONE (card 1 in the side by side straight after "So every real part matches a symbol...", card 2 after the
side by side, card 3 after the answer); the spot the mistake on BASIL's notes, THREE statements (teacher, 1 Dec: the script's two lines +
one written at build time), the wrong one on LINE 2 (EP19 line 1, EP20 line 2, EP21 line 3, EP24 line 2): "A circuit diagram must look like
a picture of the real parts." -> "A circuit diagram uses circuit symbols, not pictures."; line 3 written at build time from the ZOOM IN!
("The long line of a battery symbol is its positive terminal."; it gives nothing of the pick away); Pip reads the mark sentence strip (5.9's
second sentence, as the script); the SAFE HANDS badge after card 3 (README EP22-28: batteries only, never the sockets at home; water and
electricity don't mix); THE PAYOFF (the Help Desk again: Momo closes the switch, CLICK!, the bulb lights, GLOW!: "So THAT's how! Close the
switch, close the gap. It lights!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest. The ride uses the
shared SHRINK / POP! transition kit (../transitions.js), style "zap" (Spark Zap: the theme map's style for electricity), no tint.
ELECTRICITY WORDS (binding, Ch 5-6): "electricity flows" is said first (r124), then "electric current" (r132); no electrons, no voltage,
no resistance, no energy, never "cell". Flow dashes only in a closed circuit.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Momo read all three):
card 1 (5.9 a, "The different parts of an electric circuit can be represented by different circuit symbols.") PIP (v2: he has just said
"every real part matches a symbol"); card 2 (5.9 b, "A circuit diagram makes use of circuit symbols to represent an electric circuit.") MOMO
("A map for wires!" just before); card 3 (5.5 a, "An open circuit has a gap in the circuit.") PIP (his wrong pick, just put right: "a gap
means no light at all. Got it."). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 24 (the script's spell-words.js block): the shelf pops in the order first said:
OPEN SWITCH (l104, the pick), CIRCUIT SYMBOL (z125), BATTERY (z132b), CLOSED CIRCUIT (r131), CIRCUIT DIAGRAM (s125); the read-along reads
the comb's order (circuit symbol, battery, closed circuit, circuit diagram, open switch), as the script's close. No key word in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec).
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
KEYWORDS = ["Circuit symbol", "Battery", "Closed circuit", "Circuit diagram", "Open switch"]   # = the P5 spelling list 24 (the script's spell-words.js block), the comb's order (= the read-along order); the shelf pops in the order first said (OPEN SWITCH first)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck Help Desk: Momo has built a circuit from her worksheet's diagram (the switch left OPEN, just as
 #      drawn), paws clasped, waiting; the train-style map on the screen behind her; CAN YOU BUILD A CIRCUIT FROM A MAP? and TICK... TICK...
 #      from the first frame; Basil and Pip have come in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "Built from the drawing! The batteries are right there, so it'll light any second!", {"pre": .2, "post": .5, "kw": [["obuilt", "built"], ["obat", "batteries"], ["olight", "light"], ["osec", "second"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... maybe just a little light gets past?", o(pre=.45, kw=[["olittle", "little"]])),
 ("say", "o004", B, "Any second now... Hmm.", o(pre=.45, post=.3, kw=[["ohmm", "hmm"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... can you build a circuit from a map? Let's investigate!", o(pre=.3, post=1.2, kw=[["hmap", "map"], ["hinv", "investigate"]])),
 # ---- the one pick: two batteries, a bulb and an open switch: will the bulb light?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Momo's drawing shows two batteries, a bulb, and a switch drawn open.", o(pre=.5, post=.4, kw=[["lbat", "batteries"], ["lbulb", "bulb"], ["lsw", "switch"], ["lopen", "open"]])),
 ("say", "l103", H, "Will the bulb light?", o(pre=.5, post=.4, kw=[["llight", "light"]])),
 ("say", "l104", H, "Yes, because the batteries are there? No, because of the open switch? Or yes, but only dimly?", o(pre=.5, post=2.4, term=["open", "switch"], kw=[["c1", "yes"], ["c2", "no"], ["kwopen", "open"], ["c3", "yes", 1]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Momo 1, Basil 2: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. Um... dimly? A little gets past the switch.", o(pre=.2)),
 ("say", "p102", M, "One! Yes! The batteries are right there!", o(pre=.45)),
 ("say", "p103", B, "Two. No. An open switch is a gap. Obviously.", o(pre=.45, post=.4)),
 # ---- v2 SOCRATIC (19 Dec 2026): ZOOM IN! (camera move 1). CONCEPT circuit symbols: Basil's guess (draw every real part) -> the slow shaded
 #      drawing -> Pip (it takes ages) -> Momo (a quick little sign for each part) -> Heart names CIRCUIT SYMBOLS. CONCEPT one symbol each:
 #      Pip's guess (one symbol for every part) -> could you find the bulb? -> Momo (each part needs its own)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z120", H, "Let's find out. How would you draw Momo's circuit for a friend?", o(pre=.2, post=.3)),
 ("say", "z121", B, "Draw every real part, with all the shiny bits. Obviously.", o(pre=.45, post=.3, kw=[["zdraw", "draw"]])),
 ("say", "z122", H, "Watch the drawing. What do you notice?", o(pre=.5, post=.5)),
 ("say", "z123", P, "Um... it's still not finished. This takes ages!", o(pre=.45, post=.3, kw=[["zages", "ages"]])),
 ("say", "z124", M, "Ooh! What if we draw a quick little sign for each part instead?", o(pre=.45, post=.3)),
 ("say", "z125", H, "Scientists had the same idea! They call those signs circuit symbols.", o(pre=.5, post=2.4, term=["circuit", "symbols"], kw=[["kwsym", "circuit"]])),
 ("say", "z126", P, "Um... so is one symbol enough for every part?", o(pre=.45, post=.3)),
 ("say", "z127", H, "If they all looked the same, could you find the bulb?", o(pre=.5, post=.3)),
 ("say", "z128", M, "No! Each part needs its own symbol!", o(pre=.45, post=.3, kw=[["zeach", "each"]])),
 ("say", "z129", H, "Let's check. ZOOM IN!", o(pre=.5, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the parts and their symbols
 # CONCEPT the battery symbol: Pip names the part, BATTERY pops; Momo sees a long line and a short line; Basil's guess (the short line is the
 #      plus end: the bump is small) -> find the plus sign -> Momo (it is beside the long line) -> Basil -> Heart names the POSITIVE TERMINAL
 ("say", "z130", H, "Look at this real part. What is it?", o(pre=.4, post=.3)),
 ("say", "z131", P, "Um... a battery!", o(pre=.45, post=.3)),
 ("say", "z132b", H, "Yes, a battery! Look at its symbol. What do you see?", o(pre=.45, post=2.4, term=["battery"], kw=[["kwbat", "battery"]])),
 ("say", "z133b", M, "Ooh! Two lines! One long line and one short line!", o(pre=.4, post=.3, kw=[["zlong", "long"], ["zshort", "short"]])),
 ("say", "z134b", H, "Which line shows the end with the plus sign?", o(pre=.5, post=.3)),
 ("say", "z135b", B, "The short one. The plus end has a small bump. Obviously.", o(pre=.45, post=.3)),
 ("say", "z136b", H, "Find the plus sign on the battery. Which line is beside it?", o(pre=.5, post=.5)),
 ("say", "z137b", M, "The long line! It's right next to the plus sign!", o(pre=.45, post=.3)),
 ("say", "z138b", B, "Hmm. So the long line is the plus end. Not the short one.", o(pre=.45, post=.3)),
 ("say", "z139b", H, "And your textbook calls the plus end the positive terminal.", o(pre=.5, post=.6, kw=[["zpos", "positive"]])),
 # CONCEPT joining two batteries: Pip's guess (long to long) -> look where they join -> Momo (long to short) -> Pip (plus end to minus end)
 ("say", "z120c", H, "Now let's join two batteries. Which lines should meet?", o(pre=.5, post=.3, kw=[["zjoin", "join"]])),
 ("say", "z121c", P, "Um... long line to long line? They match.", o(pre=.45, post=.3)),
 ("say", "z122c", H, "Look where they join. What do you see?", o(pre=.5, post=.3)),
 ("say", "z123c", M, "Ooh! It's a long line to a short line!", o(pre=.45, post=.3, kw=[["zlong2", "long"], ["zshort2", "short"]])),
 ("say", "z124c", P, "So the plus end of one battery joins the minus end of the next!", o(pre=.45, post=.4)),
 # CONCEPT the bulb and the wire: Basil's guess (a tiny glass lamp) -> Momo (a circle with a cross inside); Momo's guess (a wiggly line) ->
 #      Basil (a straight line) -> Pip (much faster to draw!)
 ("say", "z130c", H, "Here's a bulb. What could its symbol look like?", o(pre=.5, post=.3, kw=[["zbulb", "bulb"]])),
 ("say", "z131c", B, "A tiny glass lamp, with a shiny glow. Obviously.", o(pre=.45, post=.3)),
 ("say", "z131d", H, "Watch it being drawn. What shapes do you see?", o(pre=.5, post=.3)),
 ("say", "z131e", M, "A circle, with a cross inside!", o(pre=.45, post=.4, kw=[["zcircle", "circle"], ["zcross", "cross"]])),
 ("say", "z132", H, "And a wire? What could its symbol be?", o(pre=.5, post=.3, kw=[["zwire", "wire"]])),
 ("say", "z133", M, "A wiggly line! Real wires are so bendy!", o(pre=.45, post=.3)),
 ("say", "z134", H, "Look at the symbol. Is it wiggly?", o(pre=.5, post=.3)),
 ("say", "z135", B, "No. It is a straight line.", o(pre=.45, post=.3, kw=[["zstraight", "straight"]])),
 ("say", "z106", P, "Um... that's much faster to draw!", o(pre=.45, post=.3, kw=[["zfast", "faster"]])),
 # CONCEPT the switch, closed and open: Momo's guess (closed like a shop: stop) -> the closed switch -> Pip (it joins up) -> the open switch ->
 #      Basil (a gap) -> Momo says it -> Heart names them
 ("say", "z137", H, "Last part: a switch. What do you think a closed switch does?", o(pre=.45, post=.3, kw=[["zsw", "switch"]])),
 ("say", "z138", M, "Closed, like a shop! Nobody gets in, so it means stop!", o(pre=.45, post=.3)),
 ("say", "z139", H, "Look at the closed switch. What does the line do?", o(pre=.5, post=.4, kw=[["zclosed", "closed"]])),
 ("say", "z140", P, "Um... it joins up, all the way across.", o(pre=.45, post=.3)),
 ("say", "z141", H, "Now look at the open switch. What changed?", o(pre=.5, post=.4, kw=[["zopen", "open"]])),
 ("say", "z142", B, "The line stops. There is a gap.", o(pre=.45, post=.3, kw=[["zgap", "gap"]])),
 ("say", "z143", M, "Ooh! So closed means joined up, and open means a gap!", o(pre=.45, post=.3)),
 ("say", "z144", H, "That's it! A closed switch, and an open switch.", o(pre=.5, post=.4)),
 # ---- THE RIDE ALONG THE DIAGRAM (camera move 2): a neat closed diagram; the Spark Zap shrink onto the battery symbol; the trio tiny on a
 #      flow dash; through the bulb; round the square corners; the whole loop lit (CLOSED CIRCUIT pops); the Spark Zap POP! back.
 #      CONCEPT closed circuit: Basil's guess (the electricity stops at the bulb) -> the ride goes on, back to the battery -> Basil drops his
 #      guess -> any gaps? -> Momo (joined all the way round) -> Heart names CLOSED CIRCUIT and ELECTRIC CURRENT -> Pip (why the bulb lights)
 ("scene", "ride"), ("wait", .25),
 ("say", "r120", H, "Shrink down, everyone, and ride along these lines!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rlines", "lines"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! It's like riding the train map!", o(pre=.4, kw=[["rtrain", "train"]])),
 ("say", "r121", H, "We're at the battery. Where will the electricity take us?", o(pre=.5, post=.3)),
 ("say", "r122", B, "To the bulb, and it stops there. Obviously.", o(pre=.45, post=.3)),
 ("say", "r123", H, "Hold on tight and watch. What is happening?", o(pre=.5, post=.3)),
 ("say", "r124", P, "Um... electricity flows out of the battery and along the lines!", o(pre=.45, post=.3, kw=[["rflow", "flows"], ["rlines2", "lines"]])),
 ("say", "r125", M, "And through the bulb! It's glowing all around us!", o(pre=.45, post=.3, kw=[["rbulb", "bulb"]])),
 ("say", "r126", H, "Do we stop here?", o(pre=.45, post=.3)),
 ("say", "r127", P, "No! Round the neat corners, and through the closed switch!", o(pre=.45, post=.3, kw=[["rcorner", "corners"], ["rsw", "switch"]])),
 ("say", "r128", B, "And back to the battery. Hmm. It never stopped at the bulb.", o(pre=.45, post=.3, kw=[["rback", "back"]])),
 ("say", "r129", H, "Look at the whole path. Can you find a break anywhere?", o(pre=.5, post=.4)),
 ("say", "r130", M, "No gaps! It joins up all the way round!", o(pre=.45, post=.3, kw=[["rgaps", "gaps"]])),
 ("say", "r131", H, "Your textbook calls that a closed circuit.", o(pre=.5, post=2.4, term=["closed", "circuit"], kw=[["kwclosed", "closed"]])),
 ("say", "r132", H, "And the flow of electricity is called an electric current.", o(pre=.45, post=.4, kw=[["rcurrent", "current"]])),
 ("say", "r133", H, "So why does the bulb light?", o(pre=.5, post=.3)),
 ("say", "r134", P, "Um... the circuit is closed, so the electric current flows, and the bulb lights!", o(pre=.45, post=.4, kw=[["rlights", "lights"]])),
 ("say", "r106", B, "Every line, one loop. Noted.", o(pre=.45, post=.3, kw=[["rloop", "loop"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: CONCEPT circuit diagram: Basil's guess (nothing alike) -> find each part's symbol -> Momo (they all have a partner) ->
 #      Basil (the same circuit, in symbols) -> Heart names CIRCUIT DIAGRAM. CONCEPT the same order: Pip's guess (any order) -> follow both
 #      paths -> Momo -> Pip; card 1 (Pip)
 ("scene", "side"), ("wait", .25),
 ("say", "s120", H, "Now, side by side: a real circuit and our drawing. Do they match?", o(pre=.2, post=.4, kw=[["sside", "side"], ["sreal", "real"]])),
 ("say", "s121", B, "No. They look nothing alike. Obviously.", o(pre=.45, post=.3)),
 ("say", "s122", H, "Pick any real part. Can you find its symbol?", o(pre=.5, post=.4)),
 ("say", "s123", M, "Ooh! Found the bulb! And the switch! They all have a partner!", o(pre=.45, post=.3)),
 ("say", "s124", B, "Hmm. So the drawing shows the same circuit, in symbols.", o(pre=.45, post=.3)),
 ("say", "s125", H, "Your textbook calls that a circuit diagram.", o(pre=.5, post=2.4, term=["diagram"], kw=[["kwdiag", "circuit"]])),
 ("say", "s126", P, "Um... but can the symbols go in any order?", o(pre=.45, post=.3)),
 ("say", "s127", H, "Follow both paths. Which part comes next each time?", o(pre=.5, post=.5)),
 ("say", "s128", M, "The same part, on both sides!", o(pre=.45, post=.3)),
 ("say", "s129", P, "So every real part matches a symbol, joined in the same order!", o(pre=.45, post=.4, kw=[["smatch", "matches"], ["sorder", "order"]])),
 *card(1, "m101", "The different parts of an electric circuit can be represented by different circuit symbols.", P),
 # CONCEPT straight lines: Momo's guess (the diagram is wrong) -> the wires straighten -> Basil -> Pip (they still join the same parts).
 #      CONCEPT building from a diagram: Basil's guess (the wires must be perfectly straight) -> the tray -> Pip (match) -> Momo (join) ->
 #      Basil drops his guess; Momo: a map for wires!; card 2 (Momo)
 ("say", "s130", H, "Now look at the real wires. Then look at the lines.", o(pre=.5, post=.4, kw=[["swires", "wires"]])),
 ("say", "s131", M, "The real wires are curvy! Is the diagram wrong?", o(pre=.45, post=.3)),
 ("say", "s132", B, "The lines are straight, with neat corners.", o(pre=.45, post=.3, kw=[["sstraight", "straight"], ["scorners", "corners"]])),
 ("say", "s133", P, "Um... but they still join the same parts. So the diagram is right!", o(pre=.45, post=.4)),
 ("say", "s134", H, "Now, how would you build a real circuit from a diagram?", o(pre=.5, post=.3, kw=[["sbuild", "build"]])),
 ("say", "s135", B, "Make every wire perfectly straight, like the lines. Obviously.", o(pre=.45, post=.3)),
 ("say", "s136", H, "Look at the parts on the tray. What would you do first?", o(pre=.5, post=.4)),
 ("say", "s137", P, "Um... match each symbol to a real part.", o(pre=.45, post=.3, kw=[["smatch2", "match"]])),
 ("say", "s138", M, "Then join them the same way!", o(pre=.45, post=.3, kw=[["sjoin", "join"]])),
 ("say", "s139", B, "So the wires can bend. The joins are what matter. Noted.", o(pre=.45, post=.3)),
 ("say", "s140", H, "So what does a circuit diagram show us?", o(pre=.5, post=.3)),
 ("say", "s141", M, "It uses symbols to show how a circuit is joined.", o(pre=.45, post=.2)),
 ("say", "s105", M, "A map for wires!", o(pre=.4, post=.3, kw=[["smap", "map"]])),
 *card(2, "m102", "A circuit diagram makes use of circuit symbols to represent an electric circuit.", M),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, this time LINE 2; v2: Momo gives the fix
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: each part of a circuit has its own symbol.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: a circuit diagram must look like a picture of the real parts.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: the long line of a battery symbol is its positive terminal.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n120", M, "Line two! It uses symbols, not pictures, so everyone reads it the same way!", o(pre=.2, kw=[["strike", "two"], ["fixw", "symbols"]])),
 ("say", "n105", B, "Hmm. Symbols, not drawings. Noted.", o(pre=.5)),
 ("say", "n106", P, "A circuit diagram makes use of circuit symbols to represent an electric circuit.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: CONCEPT open circuit: Pip's guess (a little gets past) -> follow the line -> Momo (the line stops) -> Basil (a gap) -> Pip
 #      (no current, not even a little) -> Basil (an open circuit) -> Heart names it and gives the answer card. CONCEPT batteries are not
 #      enough: Momo's guess (more batteries) -> would they close the gap? -> Pip -> Momo -> Basil closes the switch; points; card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a120", H, "Back to the big question. Will Momo's bulb light?", o(pre=.2, post=.3)),
 ("say", "a121", P, "Um... maybe a little gets past? Just dimly?", o(pre=.45, post=.3)),
 ("say", "a122", H, "Follow the line with your finger. What happens at the switch?", o(pre=.5, post=.4)),
 ("say", "a123", M, "Ooh! The switch is open, so the line stops!", o(pre=.45, post=.3, kw=[["aopen", "open"]])),
 ("say", "a124", B, "There is a gap. The path does not join up.", o(pre=.45, post=.3, kw=[["agap", "gap"]])),
 ("say", "a125", H, "So what about the electric current?", o(pre=.5, post=.3)),
 ("say", "a126", P, "Um... no current flows. Not even a little!", o(pre=.45, post=.3, kw=[["acur", "current"]])),
 ("say", "a127", H, "What would you call a circuit with a gap?", o(pre=.5, post=.3)),
 ("say", "a128", B, "The opposite of closed. An open circuit.", o(pre=.45, post=.3)),
 ("say", "a129", H, "Yes! Your textbook calls it an open circuit too.", o(pre=.5, post=.4)),
 ("say", "a130", H, "So the answer is number two: no, it will not!", o(pre=.4, post=.4, kw=[["anumber", "number"], ["a2", "two"], ["ano", "no"]])),
 ("say", "a131", M, "But the batteries are right there! Do we need more of them?", o(pre=.45, post=.3)),
 ("say", "a132", H, "Would more batteries close the gap?", o(pre=.5, post=.3)),
 ("say", "a133", P, "Um... no. The gap would still be there.", o(pre=.45, post=.3)),
 ("say", "a134", M, "So batteries are not enough. The path must join up too!", o(pre=.45, post=.3)),
 ("say", "a135", B, "Then close the switch, and the bulb lights up.", o(pre=.45, post=.4, kw=[["aclose", "close"], ["alights", "lights"]])),
 ("say", "a104", H, "Picked two? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", P, "Um... a gap means no light at all. Got it.", o(pre=.5, post=.3)),
 *card(3, "m103", "An open circuit has a gap in the circuit.", P),
 # ---- SAFE HANDS (README EP22-28): the yellow ⚠ SAFE HANDS badge (Heart asks), then Momo by a dripping tap; v2: Momo says both safety rules
 ("scene", "safe"), ("wait", .25),
 ("say", "f120", H, "Safe hands! What do we build our circuits with?", o(pre=.2, post=.3, kw=[["fsafe", "safe"]])),
 ("say", "f121", M, "Batteries only! Never the sockets at home!", o(pre=.45, post=.4, kw=[["fbat", "batteries"], ["fnever", "never"], ["fsock", "sockets"]])),
 ("say", "f122", H, "Look at the tap. What else must we remember?", o(pre=.5, post=.3)),
 ("say", "f123", M, "Water and electricity don't mix!", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
 # ---- THE PAYOFF: the Help Desk again (a cut): Momo closes the switch on her circuit (CLICK!), the bulb glows (GLOW!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", M, "So THAT's how! Close the switch, close the gap. It lights!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yclose", "close"], ["ygap", "gap"], ["ylights", "lights"]])),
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
