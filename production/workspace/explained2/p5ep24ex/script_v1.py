"""script.py: P5 EP24 "Circuit Diagrams: Circuit Symbols, Open Switch | Can You Build a Circuit From a Map? | P5 EP24", the NEW TheOneApp,
Explained episode for P5 EP24 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 24): a NEW upload, and in the app a NEW
entry no: 24 right after no. 23 on the 'Electrical Systems' shelf. Built line for line from the build-ready script (vault
Plans/videos/P5-new/p5_ep24_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at the void
deck Help Desk (Momo has built a circuit from the diagram on her worksheet: two batteries, a bulb, a switch LEFT OPEN, just as drawn; she
waits, paws clasped; behind her a train-style line map on the screen; CAN YOU BUILD A CIRCUIT FROM A MAP? and TICK... TICK... from the
first frame; Basil and Pip have come in; Heart: "Hello, I'm Heart! Hmm... can you build a circuit from a map? Let's investigate!");
THREE Mark Sentence cards, each ALONE (card 1 in the side by side straight after "Every real part matches a symbol...", card 2 after the
side by side, card 3 after the answer); the spot the mistake on BASIL's notes, THREE statements (teacher, 1 Dec: the script's two lines +
one written at build time), the wrong one on LINE 2 (EP19 line 1, EP20 line 2, EP21 line 3, EP24 line 2): "A circuit diagram must look like
a picture of the real parts." -> "A circuit diagram uses circuit symbols, not pictures."; line 3 written at build time from the ZOOM IN!
("The long line of a battery symbol is its positive terminal."; it gives nothing of the pick away); Pip reads the mark sentence strip (5.9's
second sentence, as the script); the SAFE HANDS badge after card 3 (README EP22-28: batteries only, never the sockets at home; water and
electricity don't mix); THE PAYOFF (the Help Desk again: Momo closes the switch, CLICK!, the bulb lights, GLOW!: "So THAT's how! Close the
switch, close the gap. It lights!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest. The ride uses the
shared SHRINK / POP! transition kit (../transitions.js), style "zap" (Spark Zap: the theme map's style for electricity), no tint.
ELECTRICITY WORDS (binding, Ch 5-6): "electricity flows" is said first (r103), then "electric current" (r105); no electrons, no voltage,
no resistance, no energy, never "cell". Flow dashes only in a closed circuit.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Momo read all three):
card 1 (5.9 a, "The different parts of an electric circuit can be represented by different circuit symbols.") PIP (he found "that's much
faster to draw!" in the ZOOM IN!); card 2 (5.9 b, "A circuit diagram makes use of circuit symbols to represent an electric circuit.") MOMO
("A map for wires!" just before); card 3 (5.5 a, "An open circuit has a gap in the circuit.") PIP (his wrong pick, just put right: "a gap
means no light at all. Got it."). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 24 (the script's spell-words.js block): the shelf pops in the order first said:
OPEN SWITCH (l104, the pick), CIRCUIT SYMBOL (z101), BATTERY (z103), CLOSED CIRCUIT (r105), CIRCUIT DIAGRAM (s101); the read-along reads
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
 # ---- ZOOM IN! (camera move 1): a slow shaded drawing, then neat symbols (CIRCUIT SYMBOL pops); the trio by a tray of real parts; ZOOM
 #      IN! (the dive onto the parts and their symbols); a battery and its symbol (BATTERY pops); two batteries joined; a bulb and a wire;
 #      Pip: faster to draw; a switch closed and open
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Drawing real parts takes ages, so scientists use circuit symbols.", o(pre=.2, post=2.4, term=["circuit", "symbols"], kw=[["zdraw", "drawing"], ["zages", "ages"], ["kwsym", "circuit"]])),
 ("say", "z102", H, "Each part has its own symbol. ZOOM IN!", o(pre=.5, post=.1, kw=[["zeach", "each"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the parts and their symbols
 ("say", "z103", H, "A battery: a long line and a short line. The long line is its positive terminal.", o(pre=.4, post=2.4, term=["battery"], kw=[["kwbat", "battery"], ["zlong", "long"], ["zshort", "short"], ["zpos", "positive"]])),
 ("say", "z104", H, "Join two batteries: long line to short line.", o(pre=.5, post=.4, kw=[["zjoin", "join"], ["zlong2", "long"], ["zshort2", "short"]])),
 ("say", "z105", H, "A bulb: a circle with a cross inside. A wire: a straight line.", o(pre=.5, post=.4, kw=[["zbulb", "bulb"], ["zcircle", "circle"], ["zcross", "cross"], ["zwire", "wire"], ["zstraight", "straight"]])),
 ("say", "z106", P, "Um... that's much faster to draw!", o(pre=.45, post=.3, kw=[["zfast", "faster"]])),
 ("say", "z107", H, "And a switch. Closed, the line joins up. Open, there is a gap.", o(pre=.45, post=.4, kw=[["zsw", "switch"], ["zclosed", "closed"], ["zopen", "open"], ["zgap", "gap"]])),
 # ---- THE RIDE ALONG THE DIAGRAM (camera move 2): a neat closed diagram; the Spark Zap shrink onto the battery symbol; the trio tiny on a
 #      flow dash (WHOOSH!); through the bulb (GLOW!); round the square corners (ZIP! ZIP!); the whole loop lit (CLOSED CIRCUIT pops); Basil
 #      and Pip at a corner; the trio wave; the Spark Zap POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride along the diagram's lines!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rlines", "lines"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! It's like riding the train map!", o(pre=.4, kw=[["rtrain", "train"]])),
 ("say", "r103", H, "Electricity flows out of the battery, along the lines, and through the bulb.", o(pre=.5, post=.4, kw=[["rflow", "flows"], ["rlines2", "lines"], ["rbulb", "bulb"]])),
 ("say", "r104", H, "Round the neat corners, through the closed switch, and back to the battery.", o(pre=.45, post=.4, kw=[["rcorner", "corners"], ["rsw", "switch"], ["rback", "back"]])),
 ("say", "r105", H, "No gaps, so it's a closed circuit. The electric current flows, and the bulb lights.", o(pre=.45, post=2.4, term=["closed", "circuit"], kw=[["rgaps", "gaps"], ["kwclosed", "closed"], ["rcurrent", "current"], ["rlights", "lights"]])),
 ("say", "r106", B, "Every line, one loop. Noted.", o(pre=.45, post=.3, kw=[["rloop", "loop"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a real circuit and its circuit diagram (CIRCUIT DIAGRAM pops); every part matches a symbol; card 1 (Pip); the wires
 #      straighten; parts from the tray onto a board; Momo: a map for wires!; card 2 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a real circuit and its circuit diagram.", o(pre=.2, post=2.4, term=["diagram"], kw=[["sside", "side"], ["sreal", "real"], ["kwdiag", "circuit", 1]])),
 ("say", "s102", H, "Every real part matches a symbol, joined in the same order.", o(pre=.5, post=.4, kw=[["smatch", "matches"], ["sorder", "order"]])),
 *card(1, "m101", "The different parts of an electric circuit can be represented by different circuit symbols.", P),
 ("say", "s103", H, "The wires become straight lines with neat corners.", o(pre=.5, post=.4, kw=[["swires", "wires"], ["sstraight", "straight"], ["scorners", "corners"]])),
 ("say", "s104", H, "To build it, match each symbol to a real part, then join them the same way.", o(pre=.5, post=.4, kw=[["sbuild", "build"], ["smatch2", "match"], ["sjoin", "join"]])),
 ("say", "s105", M, "A map for wires!", o(pre=.4, post=.3, kw=[["smap", "map"]])),
 *card(2, "m102", "A circuit diagram makes use of circuit symbols to represent an electric circuit.", M),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, this time LINE 2
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: each part of a circuit has its own symbol.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: a circuit diagram must look like a picture of the real parts.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: the long line of a battery symbol is its positive terminal.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "It uses symbols, not pictures, so everyone reads it the same way!", o(pre=.2, kw=[["strike", "uses"], ["fixw", "symbols"]])),
 ("say", "n105", B, "Hmm. Symbols, not drawings. Noted.", o(pre=.5)),
 ("say", "n106", P, "A circuit diagram makes use of circuit symbols to represent an electric circuit.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; the pick's diagram, the open switch circled, no dashes; the switch closes, the bulb glows; YOU +1,
 #      Basil +1; Pip: a gap means no light; card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, will the bulb light? Number two: no, it will not!", o(pre=.2, kw=[["anumber", "number"], ["a2", "two"], ["ano", "no"]])),
 ("say", "a102", H, "The open switch makes a gap. The circuit is open, so no electric current flows.", o(pre=.6, kw=[["aopen", "open"], ["agap", "gap"], ["acur", "current"]])),
 ("say", "a103", H, "Close the switch, and the bulb lights up.", o(pre=.5, kw=[["aclose", "close"], ["alights", "lights"]])),
 ("say", "a104", H, "Picked two? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", P, "Um... a gap means no light at all. Got it.", o(pre=.5, post=.3)),
 *card(3, "m103", "An open circuit has a gap in the circuit.", P),
 # ---- SAFE HANDS (README EP22-28): the yellow ⚠ SAFE HANDS badge (Heart), then Momo by a dripping tap
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Build circuits with batteries only, never the sockets at home.", o(pre=.2, post=.4, kw=[["fsafe", "safe"], ["fbat", "batteries"], ["fnever", "never"], ["fsock", "sockets"]])),
 ("say", "f102", M, "And water and electricity don't mix!", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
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
