"""script.py: P5 EP25 "Batteries in Series: Terminals, Brightness | Why Does the Fan Need Two Batteries? | P5 EP25", the NEW TheOneApp,
Explained episode for P5 EP25 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 25): a NEW upload, and in the app a NEW
entry no: 25, the first on a new 'Series and Parallel Circuits' shelf, right after no. 24. Built line for line from the build-ready script
(vault Plans/videos/P5-new/p5_ep25_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at the
void deck Help Desk (Momo lifts one of the two batteries out of her torch and slips a short wire into its place, beaming; the pasar malam toy
fan beside it; WHY DOES THE FAN NEED TWO BATTERIES? and CLICK! from the first frame; Pip and Basil have come in; Heart: "Hello, I'm Heart!
Hmm... why does the fan need two batteries? Let's investigate!"); THREE Mark Sentence cards, each ALONE (card 1 after the ZOOM IN!, card 2
after the side by side, card 3 after the answer); the spot the mistake on PIP's notes, THREE statements (teacher, 1 Dec: the script's two
lines + one written at build time), the wrong one on LINE 2 (as the script): "Batteries work however they are turned." -> "Batteries must be
joined positive to negative."; line 3 written at build time from the ZOOM IN! ("The flat end of a battery is its negative terminal."; it
gives nothing of the pick away); Momo reads the mark sentence strip (as the script); the SAFE HANDS badge after card 3 (README EP22-28:
batteries only, never the sockets at home; water and electricity don't mix; EP25 adds never a wire straight across a battery's two ends);
THE PAYOFF (the Help Desk again: Momo puts both batteries back in, the wire put away, the torch shines brightly: "So THAT's how! Both
batteries back in. Two in series, bright!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest. The ride
uses the shared SHRINK / POP! transition kit (../transitions.js), style "zap" (Spark Zap: the theme map's style for electricity), no tint.
ELECTRICITY WORDS (binding, Ch 5-6): "electricity flows" is said first (r103), then "electric current" (r104); no electrons, no voltage,
no resistance, no energy, never "used up", never "cell". Flow dashes only in a closed circuit. The toy fan is only a prop (no motor science).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Basil read all three):
card 1 (6.1, "The greater the number of batteries connected in an electric circuit, the brighter the bulb.") PIP (he found "more batteries,
brighter bulb!" on the graph); card 2 (the bench note, "Repeating and finding the average makes the result more reliable.") BASIL (no buddy
speaks in the averaging beat, so the script's reader stays); card 3 (6.2, "When the number of batteries arranged in series in a circuit
increases, the brightness of the bulb increases.") BASIL (his wrong pick, just put right: "One battery is less than two. Got it.").
Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 25 (the script's spell-words.js block): the shelf pops in the order first said:
SERIES (z101), POSITIVE TERMINAL (z103), NEGATIVE TERMINAL (z104), BRIGHTNESS (z107), AVERAGE then RELIABLE (both in s105); the
read-along reads the comb's order (series, positive terminal, negative terminal, brightness, reliable, average), as the script's close.
No key word in the cold open.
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
KEYWORDS = ["Series", "Positive terminal", "Negative terminal", "Brightness", "Reliable", "Average"]   # = the P5 spelling list 25 (the script's spell-words.js block), the comb's order (= the read-along order); the shelf pops in the order first said (AVERAGE before RELIABLE)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck Help Desk: Momo lifts one of the two batteries out of her torch and slips a short wire into its place,
 #      beaming; the pasar malam toy fan beside it; WHY DOES THE FAN NEED TWO BATTERIES? and CLICK! from the first frame; Pip and Basil have
 #      come in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "One battery out, a wire in. A lighter torch is a brighter torch!", {"pre": .2, "post": .5, "kw": [["oout", "out"], ["owire", "wire"], ["olight", "lighter"], ["obright", "brighter"]]}),
 ("say", "o002", P, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Same light, Momo. A battery is a battery. Obviously.", o(pre=.45, kw=[["osame", "same"], ["obat", "battery"]])),
 ("say", "o004", P, "Um... are you sure?", o(pre=.45, post=.3, kw=[["osure", "sure"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... why does the fan need two batteries? Let's investigate!", o(pre=.3, post=1.2, kw=[["hfan", "fan"], ["hinv", "investigate"]])),
 # ---- the one pick: a torch's two batteries joined in a line; one taken out, a wire in its place: the bulb?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Momo's torch has two batteries joined in a line. She takes one out.", o(pre=.5, post=.4, kw=[["ltorch", "torch"], ["lbat", "batteries"], ["lline", "line"], ["lout", "out"]])),
 ("say", "l103", H, "She closes the gap with a wire. What happens to the bulb?", o(pre=.5, post=.4, kw=[["lgap", "gap"], ["lwire", "wire"], ["lbulb", "bulb"]])),
 ("say", "l104", H, "Does it get brighter, stay the same, or get dimmer?", o(pre=.5, post=.4, kw=[["c1", "brighter"], ["c2", "same"], ["c3", "dimmer"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Momo 1, Basil 2: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. Um... dimmer? It has less to work with.", o(pre=.2)),
 ("say", "p102", M, "One! Brighter! The torch is lighter now!", o(pre=.45)),
 ("say", "p103", B, "Two. The same. A battery is a battery. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): three batteries end to end on the bench (SERIES pops); the trio by the bench, ZOOM IN! (the dive onto the
 #      ends of a battery); the bump (POSITIVE TERMINAL pops); the flat end (NEGATIVE TERMINAL pops); the battery train (CHOO-CHOO!); the fair
 #      test chips; the graph 2, 5, 8 (BRIGHTNESS pops; GLOW!); Pip: more batteries, brighter bulb!; the rising line traced; card 1 (Pip)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Batteries joined in a line are in series.", o(pre=.2, post=2.4, term=["series"], kw=[["zjoined", "joined"], ["zline", "line"], ["kwser", "series"]])),
 ("say", "z102", H, "Look closely at a battery. ZOOM IN!", o(pre=.5, post=.1, kw=[["zlook", "look"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the ends of a battery
 ("say", "z103", H, "The bump on top is the positive terminal.", o(pre=.4, post=2.4, term=["positive", "terminal"], kw=[["zbump", "bump"], ["kwpos", "positive"]])),
 ("say", "z104", H, "The flat end is the negative terminal.", o(pre=.5, post=2.4, term=["negative", "terminal"], kw=[["zflat", "flat"], ["kwneg", "negative"]])),
 ("say", "z105", H, "In series, the flat end of one touches the bump of the next, like train carriages.", o(pre=.5, post=.4, kw=[["zflat2", "flat"], ["ztouch", "touches"], ["zbump2", "bump"], ["ztrain", "train"]])),
 ("say", "z106", H, "A fair test: we change only the number of batteries. The bulb stays the same.", o(pre=.5, post=.4, kw=[["zfair", "fair"], ["zchange", "change"], ["znum", "number"], ["zkeep", "stays"]])),
 ("say", "z107", H, "One battery: brightness score two. Two batteries: five. Three batteries: eight!", o(pre=.5, post=.6, term=["brightness"], kw=[["kwbright", "brightness"], ["zs2", "two"], ["zs5", "five"], ["zs8", "eight"]])),
 ("say", "z108", P, "Um... more batteries, brighter bulb!", o(pre=.45, post=.3, kw=[["zmore", "more"]])),
 ("say", "z109", H, "The greater the number of batteries in series, the brighter the bulb.", o(pre=.45, post=.4, kw=[["zgreat", "greater"], ["zbrighter", "brighter"]])),
 *card(1, "m101", "The greater the number of batteries connected in an electric circuit, the brighter the bulb.", P),
 # ---- THE RIDE THROUGH THE BATTERY TRAIN (camera move 2): the three-battery circuit; the Spark Zap shrink into the wire at the last battery;
 #      the trio tiny on a glowing flow dash (WHOOSH!; Momo: Choo-choo!); round the loop and back (ALL THE WAY ROUND); a second and a third
 #      battery join, the dashes crowd closer, the filament glows brighter (GLOW!); Basil and Pip on the dash; the trio wave; POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride through the battery train!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rtrain", "train"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! Choo-choo!", o(pre=.4, kw=[["rchoo", "choo-choo"]])),
 ("say", "r103", H, "Electricity flows out of the batteries, through the bulb, and back again.", o(pre=.5, post=.4, kw=[["rflow", "flows"], ["rbulb", "bulb"], ["rback", "back"]])),
 ("say", "r104", H, "With more batteries in series, more electric current flows, and the bulb glows brighter.", o(pre=.45, post=.4, kw=[["rmore", "more"], ["rcur", "current"], ["rglow", "glows"]])),
 ("say", "r105", B, "More batteries. More current. Noted.", o(pre=.45, post=.3, kw=[["rnoted", "noted"]])),
 ("say", "r106", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a torch and a TV remote; the torch's batteries end to end (END TO END); the remote's side by side with a metal strip
 #      (METAL STRIP); Momo: still in series!; the results table, the AVERAGE row (AVERAGE, RELIABLE pop); card 2 (Basil)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a torch and a TV remote.", o(pre=.2, post=.4, kw=[["sside", "side"], ["storch", "torch"], ["sremote", "remote"]])),
 ("say", "s102", H, "In a torch, the batteries sit end to end, bump to flat.", o(pre=.5, post=.4, kw=[["send", "end"], ["sbump", "bump"]])),
 ("say", "s103", H, "In a remote, they lie side by side, and a metal strip joins them, bump to flat.", o(pre=.5, post=.4, kw=[["sside2", "side"], ["sstrip", "strip"], ["sbump2", "bump"]])),
 ("say", "s104", M, "Side by side, but still in series!", o(pre=.45, post=.3, kw=[["sstill", "still"]])),
 ("say", "s105", H, "And repeat the test, then find the average. That makes the result more reliable.", o(pre=.5, post=2.4, term=["average", "reliable"], kw=[["srepeat", "repeat"], ["kwavg", "average"], ["kwrel", "reliable"]])),
 *card(2, "m102", "Repeating and finding the average makes the result more reliable.", B),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong: LINE 2 (as the script)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes. One: the greater the number of batteries in series, the brighter the bulb.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: batteries work however they are turned.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: the flat end of a battery is its negative terminal.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Turn one battery round, and the bulb gets much dimmer! Join them bump to flat.", o(pre=.2, kw=[["strike", "turn"], ["ndim", "dimmer"], ["fixw", "join"]])),
 ("say", "n105", P, "Um... bump to flat, every time. Noted.", o(pre=.5)),
 ("say", "n106", M, "Batteries in series must be joined positive terminal to negative terminal.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; TWO BATTERIES vs ONE BATTERY AND A WIRE, the second bulb dimmer; the one-battery torch, dashes still running
 #      round (CLOSED); YOU +1, Pip +1; Basil: one battery is less than two; card 3 (Basil)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the bulb? Number three: it gets dimmer!", o(pre=.2, kw=[["anumber", "number"], ["a3", "three"], ["adim", "dimmer"]])),
 ("say", "a102", H, "Fewer batteries in series, so less electric current flows, and the bulb is dimmer.", o(pre=.6, kw=[["afewer", "fewer"], ["aless", "less"], ["adim2", "dimmer"]])),
 ("say", "a103", H, "The circuit is still closed, so the bulb still lights, just less brightly.", o(pre=.5, kw=[["aclosed", "closed"], ["alights", "lights"]])),
 ("say", "a104", H, "Picked three? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", B, "Hmm. One battery is less than two. Got it.", o(pre=.5, post=.3)),
 *card(3, "m103", "When the number of batteries arranged in series in a circuit increases, the brightness of the bulb increases.", B),
 # ---- SAFE HANDS (README EP22-28): the yellow ⚠ SAFE HANDS badge (Heart), then Momo beside a battery, a wire held well away from its ends
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Batteries only, never the sockets at home. Water and electricity don't mix!", o(pre=.2, post=.4, kw=[["fsafe", "safe"], ["fbat", "batteries"], ["fsock", "sockets"], ["fwater", "water"]])),
 ("say", "f102", M, "And never join a wire straight across a battery's two ends!", o(pre=.45, post=.4, kw=[["fwire", "wire"], ["fends", "ends"]])),
 # ---- THE PAYOFF: the Help Desk again (a cut): Momo puts both batteries back in her torch, the wire put away (CLICK!), it shines (GLOW!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", M, "So THAT's how! Both batteries back in. Two in series, bright!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yboth", "both"], ["ytwo", "two"], ["ybright", "bright"]])),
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
