"""script.py: P5 EP22 "Closed Circuits: Battery, Bulb, Switch, Electric Current | Why Won't the Torch Light? | P5 EP22", the NEW TheOneApp,
Explained episode for P5 EP22 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 22): a NEW upload, and in the app a NEW
entry no: 22 right after no. 21, the first entry on a new 'Electrical Systems' shelf (never an 'NB' entry). Built line for line from the
build-ready script (vault Plans/videos/P5-new/p5_ep22_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end) on the
P5 EP21 template: the cold open at home in the evening by the emergency kit (Momo screws a third new bulb into a dark torch, two spare bulbs
beside her, TWIST!; WHY WON'T THE TORCH LIGHT? from the first frame; Pip and Basil have come in; Heart: "Hello, I'm Heart! Hmm... why won't
the torch light? Let's investigate!"); THREE Mark Sentence cards, each ALONE (card 1 in the side by side straight after Heart's "A closed
circuit has no gaps. ...", card 2 after the side by side, card 3 after the answer); the spot the mistake on PIP's notes, THREE statements
(teacher, 1 Dec), the wrong one on LINE 1 this time (EP19 line 1, EP20 line 2, EP21 line 3): "In an open circuit, electricity flows up to
the gap and turns back." -> "In an open circuit, no electricity flows at all."; line 2 the script's ("a closed circuit has no gaps, so the
bulb lights up"), line 3 written at build time from the side by side ("a switch opens and closes a gap in a circuit"; it gives nothing of
the pick away); Momo reads the mark sentence strip (5.5's second sentence, as the script); the answer; SAFE HANDS (EP22-EP28: a yellow
SAFE HANDS badge: batteries only, never the sockets at home (Heart); water and electricity do not mix (Basil)); THE PAYOFF (back by the
emergency kit: Momo twists the loose torch cap tight, CLICK!, and it shines: "So THAT's how! The cap was loose. Twist it tight, close the
gap. Light!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the torch, the desk lamp, the circuit
parts and the riders are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js),
style "zap" (Spark Zap: the theme map's style for electrical systems, P5 EP22-28), into the copper of a wire.
ELECTRICITY WORDS (README, binding): "electricity flows" is said first (z102, the ZOOM IN!), then the flow is named electric current (r105,
the ride); "energy" only in "the energy source" (z102); no electrons, voltage or resistance; nothing is "used up" (Basil: "Nothing gets used
up."); flow dashes only in a closed circuit, stopping everywhere at once when a gap opens.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Basil read all three):
card 1 (5.4 a, "A closed circuit does not have any gaps in the circuit.") BASIL (he picked "the wires are too long" and found in the ride
that the electricity goes all the way round and nothing is used up: "Round and round. Nothing gets used up. Noted."); card 2 (5.4 b,
"Electric current flows through the circuit and the bulb lights up.") MOMO (she worked the switch just before: "Click, on! Click, off!");
card 3 (5.5 a, "An open circuit has a gap in the circuit.") MOMO (her pick was wrong, just put right: "The bulb never used it up. Got it.").
Never Heart, never back to back.
THE SHELF AND THE COMB are the new P5 list 22 (the script's spell-words.js), popping in the order first SHOWN: BATTERY (l102) and SWITCH
(l102) in the pick, ELECTRIC CIRCUIT (z101) and FILAMENT (z106) in the ZOOM IN!, ELECTRIC CURRENT (r105) in the ride, CLOSED CIRCUIT (s102) and
OPEN CIRCUIT (s103) in the side by side, each on the line that shows it (s101 names both circuits first; their pops wait for the lines that
show them, as the script's shelf note says). The read-along (KEYWORDS) reads the script's order: electric circuit, battery, switch,
filament, closed circuit, electric current, open circuit (the shelf's pills line up in that order for it). No key word is said in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line. Momo's torch is held only in her sitting (talking) painting (p5e22art.js heldTorch522).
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
KEYWORDS = ["Electric circuit", "Battery", "Switch", "Filament", "Closed circuit", "Electric current", "Open circuit"]   # = the P5 spelling list 22 (the script's spell-words.js), in the script's read-along order

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: home in the evening, by the emergency kit: Momo screws a third new bulb into a dark torch (TWIST!), two spare
 #      bulbs beside it; WHY WON'T THE TORCH LIGHT? from the first frame; Pip and Basil have come in (a cut); Heart arrives. No key word here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "New bulb number three! The old ones drank all the electricity. Glug, glug!", {"pre": .2, "post": .5, "kw": [["obulb", "bulb"], ["othree", "three"], ["odrank", "drank"], ["oglug", "glug"]]}),
 ("say", "o002", P, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Or the wires are too long. Obviously.", o(pre=.45, kw=[["owires", "wires"]])),
 ("say", "o004", P, "Um... three new bulbs, still dark?", o(pre=.45, post=.3, kw=[["odark", "dark"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... why won't the torch light? Let's investigate!", o(pre=.3, post=1.2, kw=[["htorch", "torch"], ["hinv", "investigate"]])),
 # ---- the one pick: a battery desk lamp with good parts, its switch on, stays dark: why? (BATTERY and SWITCH pop)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Like Momo's torch, this desk lamp has a good battery, a good bulb, and its switch is on.", o(pre=.5, post=2.4, term=["battery"], kw=[["lamp", "lamp"], ["kwbat", "battery"], ["lbulb", "bulb"], ["kwsw", "switch"]])),
 ("say", "l103", H, "But it won't light. Why not?", o(pre=.5, post=.3, kw=[["lwhy", "why"]])),
 ("say", "l104", H, "Has the bulb used up the electricity, are the wires too long, or is there a gap?", o(pre=.5, post=.4, kw=[["c1", "used"], ["c2", "wires"], ["c3", "gap"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Momo 1, Basil 2: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. Um... a gap? Something is loose.", o(pre=.2)),
 ("say", "p102", M, "One! The bulb drank all the electricity!", o(pre=.45)),
 ("say", "p103", B, "Two. The wires are too long. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the real parts on a bench (ELECTRIC CIRCUIT pops); the battery (+ and -, the energy source); the parts
 #      joined in a loop (WIRE, BULB, SWITCH); the trio by the bench; ZOOM IN! (the dive into the bulb); the cut-away bulb: the metal tip and
 #      the metal casing; the filament (FILAMENT pops); Pip: both contacts?; one wire on the tip, one on the casing, the battery at + and -: GLOW!
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Every electric circuit has parts, each with a job.", o(pre=.2, post=2.4, term=["electric circuit"], kw=[["kwec", "electric"], ["zparts", "parts"], ["zjob", "job"]])),
 ("say", "z102", H, "The battery is the energy source. It makes electricity flow.", o(pre=.5, post=.4, kw=[["zbat", "battery"], ["zsrc", "source"], ["zflow", "flow"]])),
 ("say", "z103", H, "Wires join the parts, and a switch turns the bulb on and off.", o(pre=.5, post=.4, kw=[["zwire", "wires"], ["zbulb", "bulb"], ["zsw", "switch"], ["zon", "on"], ["zoff", "off"]])),
 ("say", "z104", H, "Now look closely at the bulb. ZOOM IN!", o(pre=.5, post=.1, kw=[["zclose", "closely"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the bulb
 ("say", "z105", H, "A bulb has two metal contacts: the metal tip and the metal casing.", o(pre=.4, post=.4, kw=[["ztwo", "two"], ["ztip", "tip"], ["zcase", "casing"]])),
 ("say", "z106", H, "Inside, a thin metal filament joins them.", o(pre=.5, post=2.4, term=["filament"], kw=[["kwfil", "filament"], ["zjoins", "joins"]])),
 ("say", "z107", P, "Um... so both contacts must be joined?", o(pre=.45, post=.3, kw=[["zboth", "both"]])),
 ("say", "z108", H, "Yes! Join the tip and the casing, and both terminals of the battery.", o(pre=.45, post=.6, kw=[["jtip", "tip"], ["jcase", "casing"], ["jterm", "terminals"]])),
 # ---- THE RIDE ROUND THE CIRCUIT (camera move 2): the lit bench circuit; the Spark Zap shrink into the copper of a wire; the trio tiny on a
 #      glowing flow dash (WHOOSH!; Momo: inside the wire!); the dashes pour through the filament (GLOW!); on round the loop and back into the
 #      battery (ZIP!; ALL THE WAY ROUND); the whole loop lit (ELECTRIC CURRENT pops); Basil and Pip on the dash (as many out as in); the trio
 #      wave; the Spark Zap POP! back; card 1 waits for the side by side (v6)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the electricity round the circuit!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rcirc", "circuit"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit (zap: 1.6 s)
 ("say", "r102", M, "Ooh! We're inside the wire!", o(pre=.4, kw=[["rwire", "wire"]])),
 ("say", "r103", H, "Electricity flows out of the battery, along the wire, and through the bulb's filament.", o(pre=.5, post=.4, kw=[["rbat", "battery"], ["ralong", "along"], ["rfil", "filament"]])),
 ("say", "r104", H, "Then it flows on, all the way back to the battery.", o(pre=.45, post=.4, kw=[["rway", "way"], ["rback", "back"]])),
 ("say", "r105", H, "This flow of electricity is called electric current.", o(pre=.45, post=2.4, term=["electric current"], kw=[["kwcur", "electric"]])),
 ("say", "r106", B, "Round and round. Nothing gets used up. Noted.", o(pre=.45, post=.3, kw=[["rround", "round"], ["rnoted", "noted"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a closed circuit and an open circuit (CLOSED CIRCUIT pops; card 1 (Basil) straight after s102, v6); one clip lifted
 #      (OPEN CIRCUIT pops); the lever switch (CLICK!); Momo flicks a big switch; card 2 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a closed circuit and an open circuit.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sclosed", "closed"], ["sopen", "open"]])),
 ("say", "s102", H, "A closed circuit has no gaps. Electric current flows, and the bulb lights up.", o(pre=.5, post=2.4, term=["closed circuit"], kw=[["kwcc", "closed"], ["sgaps", "gaps"], ["sflows", "flows"], ["slit", "lights"]])),
 *card(1, "m101", "A closed circuit does not have any gaps in the circuit.", B),
 ("say", "s103", H, "Lift one clip, and there's a gap. That's an open circuit, and the bulb stays dark.", o(pre=.5, post=2.4, term=["open circuit"], kw=[["slift", "lift"], ["sgap", "gap"], ["kwoc", "open"], ["sdark", "dark"]])),
 ("say", "s104", H, "A switch is made to open and close that gap on purpose.", o(pre=.5, post=.4, kw=[["swopen", "open"], ["swclose", "close"], ["spurp", "purpose"]])),
 ("say", "s105", M, "Click, on! Click, off!", o(pre=.4, post=.3, kw=[["click1", "click"], ["click2", "click", 1]])),
 *card(2, "m102", "Electric current flows through the circuit and the bulb lights up.", M),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 1: "In an open circuit, electricity flows up to the gap and turns back."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes. One: in an open circuit, electricity flows up to the gap and turns back.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: a closed circuit has no gaps, so the bulb lights up.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: a switch opens and closes a gap in a circuit.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "In an open circuit, no electricity flows anywhere, not even up to the gap!", o(pre=.2, kw=[["strike", "no"], ["fixw", "anywhere"]])),
 ("say", "n105", P, "Um... none at all. Noted.", o(pre=.5)),
 ("say", "n106", M, "There is no current flow in the circuit and the bulb does not light up.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the lamp's bulb holder: the loose wire, the gap circled (OPEN); pushed home (CLICK!), the lamp glows
 #      (CLOSED); YOU +1, Pip +1; Momo: the bulb never used it up; card 3 (Momo)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, why won't the lamp light? Number three: there's a gap!", o(pre=.2, kw=[["anumber", "number"], ["a3", "three"], ["agap", "gap"]])),
 ("say", "a102", H, "A loose wire makes a gap. The circuit is open, so no electric current flows.", o(pre=.6, kw=[["aloose", "loose"], ["aopen", "open"], ["aflows", "flows"]])),
 ("say", "a103", H, "Push it back in: the circuit is closed, and the lamp lights up!", o(pre=.5, kw=[["apush", "push"], ["aclosed", "closed"], ["alit", "lights"]])),
 ("say", "a104", H, "Picked three? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", M, "Ooh. The bulb never used it up. Got it.", o(pre=.5, post=.3)),
 *card(3, "m103", "An open circuit has a gap in the circuit.", M),
 # ---- SAFE HANDS (EP22-EP28, the README): the yellow SAFE HANDS badge: a battery circuit with a tick, a wall socket with a cross (NEVER
 #      TOUCH); Basil, serious, a glass of water kept far from the bench
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Test circuits with batteries only, never the sockets at home.", o(pre=.2, post=.4, kw=[["fsafe", "safe"], ["fbat", "batteries"], ["fsock", "sockets"]])),
 ("say", "f102", B, "And water and electricity do not mix. Ever.", o(pre=.45, post=.5, kw=[["fwater", "water"], ["fever", "ever"]])),
 # ---- THE PAYOFF: back by the emergency kit (a cut): a short WIDE (Momo with the torch, Pip and Basil watching), then the MEDIUM: Momo
 #      twists the loose cap tight (CLICK!) and the torch shines (GLOW!); the spare bulbs back in their box
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", M, "So THAT's how! The cap was loose. Twist it tight, close the gap. Light!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ycap", "cap"], ["ytwist", "twist"], ["ytight", "tight"], ["ygap", "gap"], ["ylight", "light"]])),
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
