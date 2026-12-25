"""script.py: P5 EP23 "Electrical Conductors and Insulators: Metal, Rubber | Which Spoon Lights the Bulb? | P5 EP23", the NEW TheOneApp,
Explained episode for P5 EP23 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 23; P4 no. 21 "Why Your Pot Has A Plastic
Handle", mapO3vt31GQ, teaches conductors of HEAT and stays as it is): a NEW upload, and in the app a NEW entry no: 23 right after no. 22 on
the 'Electrical Systems' shelf (never an 'NB' entry). Built line for line from the build-ready script (vault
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
them in a closed circuit.") PIP (his stick was wrong; the answer shows the metal foil closing the circuit). Never Heart, never back to back.
THE SHELF AND THE COMB are the vault script's P5 list 23 (circuit tester, electrical conductor, electrical insulator, metal, plastic,
rubber), popping in the order first said: RUBBER (l104, the pick), CIRCUIT TESTER (z101), PLASTIC (z106), METAL (z107, Pip), ELECTRICAL
CONDUCTOR (z108), ELECTRICAL INSULATOR (r105). No key word is said in the cold open. The read-along reads the script's order.
ELECTRICITY WORDS (README, binding): "electricity flows" first (z102), then "electric current" (z108); always "electrical conductor" /
"electrical insulator" in full; no electrons, voltage, resistance or "energy"; flow dashes only in a closed circuit, stopping everywhere at
once when the plastic spoon opens it.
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
 # ---- ZOOM IN! (camera move 1): the circuit tester (CIRCUIT TESTER pops); an object clipped into the gap (TEST GAP); the trio by the tester,
 #      the two canteen spoons ready; ZOOM IN! (the dive onto the test gap); the steel spoon lights the bulb (GLOW!); copper wire, iron nail,
 #      paper clip light it too (into tray 1); the plastic spoon, rubber band, wooden stick, cloth strip, glass marble: dark (tray 2; PLASTIC
 #      pops); Pip: only the metal ones! (METAL pops); tray 1 red-traced: ELECTRICAL CONDUCTORS (ELECTRICAL CONDUCTOR pops)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. This is a circuit tester: a battery, a bulb and wires, with a gap.", o(pre=.2, post=2.4, term=["circuit", "tester"], kw=[["kwct", "circuit"], ["zbatt", "battery"], ["zbulb", "bulb"], ["zwires", "wires"], ["zgap", "gap"]])),
 ("say", "z102", H, "Clip an object into the gap. If the bulb lights, electricity flows through it.", o(pre=.5, post=.4, kw=[["zclip", "clip"], ["zlights", "lights"], ["zflows", "flows"]])),
 ("say", "z103", H, "Let's test the canteen spoons. ZOOM IN!", o(pre=.5, post=.1, kw=[["zspoons", "spoons"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the test gap
 ("say", "z104", H, "The steel spoon: the bulb lights up!", o(pre=.4, post=.4, kw=[["zsteel", "steel"], ["zup", "up"]])),
 ("say", "z105", H, "A copper wire, an iron nail, a paper clip: they light it too!", o(pre=.5, post=.4, kw=[["zcopper", "copper"], ["ziron", "iron"], ["zpaper", "paper"], ["ztoo", "too"]])),
 ("say", "z106", H, "The plastic spoon: dark. Rubber, wood, cloth and glass: all dark.", o(pre=.5, post=2.4, term=["plastic"], kw=[["kwpl", "plastic"], ["zdark", "dark"], ["zrub", "rubber"], ["zwood", "wood"], ["zcloth", "cloth"], ["zglass", "glass"], ["zall", "all"]])),
 ("say", "z107", P, "Um... only the metal ones light it!", o(pre=.45, post=2.4, kw=[["kwmet", "metal"]])),
 ("say", "z108", H, "Materials such as metal are electrical conductors. They let electric current flow through them.", o(pre=.45, post=2.4, term=["electrical", "conductors"], kw=[["kwcon", "electrical"], ["zcurrent", "current"]])),
 # ---- THE RIDE THROUGH A SPOON (camera move 2): the tester with the steel spoon in the gap; the Spark Zap shrink into the wire; the trio tiny on
 #      a glowing flow dash crossing the steel spoon (WHOOSH!; Momo: like a bridge!); the dashes round the loop, the bulb glowing (GLOW!, CLOSED);
 #      the plastic spoon swapped in (CLUNK!): every dash stops at once (OPEN); the plastic spoon red-traced (ELECTRICAL INSULATOR pops);
 #      Basil: no way through; Pip: time to go! (they wave); the Spark Zap POP! back; card 1 (Basil)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the electricity through the steel spoon!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rspoon", "spoon"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! The spoon is like a bridge!", o(pre=.4, kw=[["rbridge", "bridge"]])),
 ("say", "r103", H, "Electricity flows through the steel, across the gap, so the circuit is closed.", o(pre=.5, post=.4, kw=[["rflows", "flows"], ["rgap", "gap"], ["rclosed", "closed"]])),
 ("say", "r104", H, "Now swap in the plastic spoon, and the flow stops everywhere at once.", o(pre=.45, post=.4, kw=[["rswap", "swap"], ["rstops", "stops"]])),
 ("say", "r105", H, "Plastic is an electrical insulator. Electric current cannot flow through it.", o(pre=.45, post=2.4, term=["electrical", "insulator"], kw=[["kwins", "electrical"], ["rcannot", "cannot"]])),
 ("say", "r106", B, "No way through. Noted.", o(pre=.45, post=.3, kw=[["rnoway", "way"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(1, "m101", "Materials can be electrical conductors or insulators.", B),
 # ---- SIDE BY SIDE: inside and outside a real wire (a cut wire end: copper strands, a coloured plastic coating); a charger cable and plug,
 #      unplugged on a table; card 2 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the inside and the outside of a real wire.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sinside", "inside"], ["soutside", "outside"]])),
 ("say", "s102", H, "Inside is copper, a metal. It is an electrical conductor, so the current flows through it.", o(pre=.5, post=.4, kw=[["scopper", "copper"], ["scon", "conductor"], ["sflows", "flows"]])),
 ("say", "s103", H, "Outside is a plastic coating, an electrical insulator, so the current stays inside the wire.", o(pre=.5, post=.4, kw=[["scoat", "coating"], ["sins", "insulator"], ["sstays", "stays"]])),
 ("say", "s104", H, "Plugs and cables are coated in plastic or rubber too.", o(pre=.5, post=.4, kw=[["splugs", "plugs"], ["splastic", "plastic"], ["srubber", "rubber"]])),
 ("say", "s105", M, "Metal inside, plastic outside!", o(pre=.4, post=.3, kw=[["smetal", "metal"]])),
 *card(2, "m102", "Materials that do not allow current to flow through them are called electrical insulators.", M),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "A shiny object is always an electrical conductor."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: materials such as metal are electrical conductors.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: a shiny object is always an electrical conductor.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: the plastic coating of a wire is an electrical insulator.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Shine is no test! This shiny glass marble is glass, and the bulb stays dark.", o(pre=.2, kw=[["strike", "shine"], ["fixw", "marble"], ["ndark", "dark"]])),
 ("say", "n105", M, "Ooh. Test it, then sort it. Noted.", o(pre=.5)),
 ("say", "n106", B, "Materials such as metal allow the bulb to light up.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the foil in the gap (GLOW!); the eraser, then the stick: dark; YOU +1, Momo +1; Basil: tyres carry cars, not
 #      electricity; card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which one lights the bulb? Number one: the aluminium foil!", o(pre=.2, kw=[["anumber", "number"], ["a1", "one"], ["afoil", "foil"]])),
 ("say", "a102", H, "Aluminium is a metal, an electrical conductor. The current flows, and the circuit is closed.", o(pre=.6, kw=[["ametal", "metal"], ["aflows", "flows"], ["aclosed", "closed"]])),
 ("say", "a103", H, "Rubber and wood are electrical insulators, so the bulb stays dark.", o(pre=.5, kw=[["arub", "rubber"], ["awood", "wood"], ["adark", "dark"]])),
 ("say", "a104", H, "Picked one? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", B, "Hmm. Tyres carry cars, not electricity. Got it.", o(pre=.5, post=.3)),
 *card(3, "m103", "Electrical conductors allow current to flow through them in a closed circuit.", P),
 # ---- SAFE HANDS (README EP22-EP28): the yellow SAFE HANDS badge: the battery circuit tester with a tick, a wall socket with a cross (NEVER
 #      TOUCH); Pip moves a cup of water away from the bench
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Test objects with a battery tester only, never a socket at home.", o(pre=.2, post=.4, kw=[["fsafe", "safe"], ["ftester", "tester"], ["fsocket", "socket"]])),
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
