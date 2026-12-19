"""script.py: P5 EP26 "Bulbs in Series and Parallel: Dimmer, Separate Paths | Why Are These Bulbs Dim? | P5 EP26", the NEW TheOneApp,
Explained episode for P5 EP26 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 26): a NEW upload, and in the app a NEW
entry no: 26 right after no. 25 on the 'Series and Parallel Circuits' shelf. Built line for line from the build-ready script (vault
Plans/videos/P5-new/p5_ep26_explained_script.md, v3-v5: cold open, cards spread out, like-and-subscribe end): the cold open at the void
deck Help Desk (Pip pushes a third little lamp away from his cardboard model house, shaking his head; two lamps glow inside it; on the desk
the class's two-bulb series circuit, both bulbs dim; WHY ARE THESE BULBS DIM? and NOPE! from the first frame; Momo and Basil have come in;
Heart: "Hello, I'm Heart! Hmm... why are some bulbs dim? Let's investigate!"); THREE Mark Sentence cards, each ALONE (card 1 after the ZOOM
IN!, card 2 after the side by side, card 3 after the answer); the spot the mistake on MOMO's notes, THREE statements (teacher, 1 Dec: the
script's two lines + one written at build time), the wrong one on LINE 2 (the script's): "In series, the first bulb uses up the current, so
the next one is dimmer." -> "In series, identical bulbs are equally dim."; line 3 written at build time from the ZOOM IN! ("In series, the
bulbs are joined one after another."; it gives nothing of the pick away); Basil reads the mark sentence strip (6.6's first sentence, as the
script; the same as card 1: FLAG 4); the SAFE HANDS badge after card 3 (README EP22-28: batteries only, never the sockets at home; water and
electricity don't mix: Basil, as the script); THE PAYOFF (the Help Desk again: Pip clips the third lamp in on a new path of its own,
CLICK!, all three glow, GLOW!: "So THAT's how! Its own path, and all three lamps are just as bright!"); the like and subscribe line after
"Now you know!". No GLITCH; no costumes; no guest. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "zap"
(Spark Zap: the theme map's style for electricity), no tint.
ELECTRICITY WORDS (binding, Ch 5-6): "electricity flows" is said first (z102), then "electric current" (r104); no electrons, no voltage,
no resistance, no energy, never "cell"; nothing is "used up" (the spot the mistake says so). Identical bulbs: in series all EQUALLY dim
(scores 9 / 4 / 2), in parallel each as bright as one bulb alone. Flow dashes only in a closed circuit.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Pip read all three):
card 1 (6.6 a, "In a series circuit, there is only one path for the electric current to flow.") PIP (he saw them all get dimmer in the
ZOOM IN!: z107); card 2 (6.3, "The greater the number of bulbs connected in series, the dimmer each bulb will be.") MOMO ("Down for series,
flat for parallel!" just before: s104); card 3 (6.4, "When more bulbs are added in parallel, the brightness of each bulb remains the
same.") PIP (his wrong pick, just put right: "no sharing in parallel. Got it."). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 26 (the script's spell-words.js block): the shelf pops in the order first said:
DIMMER (l104, the pick), SERIES (z101), PARALLEL (r101), SEPARATE PATH (r103), REMAINS THE SAME (s103); the read-along reads the comb's
order (series, dimmer, parallel, separate path, remains the same), as the script's close. No key word in the cold open.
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
KEYWORDS = ["Series", "Dimmer", "Parallel", "Separate path", "Remains the same"]   # = the P5 spelling list 26 (the script's spell-words.js block), the comb's order (= the read-along order); the shelf pops in the order first said (DIMMER first)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck Help Desk: Pip pushes a third little lamp away from his cardboard model house, shaking his head;
 #      two lamps glow inside it; on the desk the class's two-bulb series circuit, both bulbs dim; WHY ARE THESE BULBS DIM? and NOPE! from the
 #      first frame; Momo and Basil have come in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", P, "No third lamp! Then they'd all have to share, and everything goes dim.", {"pre": .2, "post": .5, "kw": [["othird", "third"], ["oshare", "share"], ["odim", "dim"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Wise. Too many lamps, and the battery gives up. Obviously.", o(pre=.45, kw=[["olamps", "lamps"], ["ogives", "gives"]])),
 ("say", "o004", M, "Hmm. But the house needs a kitchen light.", o(pre=.45, post=.3, kw=[["okitchen", "kitchen"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... why are some bulbs dim? Let's investigate!", o(pre=.3, post=1.2, kw=[["hdim", "dim"], ["hinv", "investigate"]])),
 # ---- the one pick: Pip's model house, two lamps each on its own path from one battery; a third lamp on a new path: the first two?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Pip's model house has two lamps, each on its own path from one battery.", o(pre=.5, post=.4, kw=[["llamps", "lamps"], ["lown", "own"], ["lbat", "battery"]])),
 ("say", "l103", H, "A third lamp is added, on a new path of its own.", o(pre=.5, post=.4, kw=[["lthird", "third"], ["lnew", "new"]])),
 ("say", "l104", H, "What happens to the first two? Dimmer, just as bright, or do they go out?", o(pre=.5, post=2.4, term=["dimmer"], kw=[["lfirst", "first"], ["c1", "dimmer"], ["kwdim", "dimmer"], ["c2", "just"], ["c3", "go"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Momo 2, Basil 3: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... dimmer? Now they have to share.", o(pre=.2)),
 ("say", "p102", M, "Two! Just as bright! Each one has its own road!", o(pre=.45)),
 ("say", "p103", B, "Three. Too many lamps. The battery gives up. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): bulbs in series, one after another on a single path (SERIES pops); the flow dashes round the one loop; the
 #      trio by the bench; ZOOM IN! (the dive onto the bulbs and the graph); one bulb 9, two 4 each, three about 2 each (equally dim); Pip:
 #      all dimmer; the falling line: DIMMER
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. First, bulbs in series: one after another, on a single path.", o(pre=.2, post=2.4, term=["series"], kw=[["kwser", "series"], ["zafter", "after"], ["zsingle", "single"]])),
 ("say", "z102", H, "In series, electricity flows along only one path.", o(pre=.5, post=.4, kw=[["zflow", "flows"], ["zonly", "only"], ["zpath", "path"]])),
 ("say", "z103", H, "Let's add bulbs, one at a time. ZOOM IN!", o(pre=.5, post=.1, kw=[["zadd", "add"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the bulbs and the graph
 ("say", "z104", H, "One bulb: brightness score nine.", o(pre=.4, post=.4, kw=[["zscore", "score"], ["z9", "nine"]])),
 ("say", "z105", H, "Two bulbs in series: four each.", o(pre=.5, post=.4, kw=[["z4", "four"]])),
 ("say", "z106", H, "Three bulbs: about two each!", o(pre=.5, post=.4, kw=[["z3", "three"], ["z2", "two"]])),
 ("say", "z107", P, "Um... they're all getting dimmer!", o(pre=.45, post=.3, kw=[["zall", "all"]])),
 ("say", "z108", H, "The greater the number of bulbs in series, the dimmer each bulb will be.", o(pre=.45, post=.4, kw=[["zgreat", "greater"], ["zdim", "dimmer"]])),
 *card(1, "m101", "In a series circuit, there is only one path for the electric current to flow.", P),
 # ---- THE RIDE INTO A PARALLEL CIRCUIT (camera move 2): a ladder circuit on a big board (PARALLEL pops); the Spark Zap shrink into the
 #      wire by the battery; the trio tiny on a glowing flow dash at a junction, three branches ahead (WHOOSH!); each branch lit in turn
 #      (SEPARATE PATH pops); dashes along all three at once (ZIP!); one bulb alone beside the three, all equally bright; Basil and Pip on their
 #      own branch; the trio wave; the Spark Zap POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride into a parallel circuit!", o(pre=.2, post=2.4, term=["parallel"], kw=[["shrink", "shrink"], ["kwpar", "parallel"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! The path splits!", o(pre=.4, kw=[["rsplit", "splits"]])),
 ("say", "r103", H, "In parallel, each bulb has its own separate path back to the battery.", o(pre=.5, post=2.4, term=["separate", "path"], kw=[["reach", "each"], ["kwsep", "separate"], ["rback", "back"]])),
 ("say", "r104", H, "Electric current flows along every path, and each bulb lights up.", o(pre=.45, post=.4, kw=[["rcur", "current"], ["revery", "every"], ["rlights", "lights"]])),
 ("say", "r105", H, "Each bulb glows as brightly as one bulb on its own.", o(pre=.45, post=.4, kw=[["rglows", "glows"], ["rone", "one"], ["rown", "own"]])),
 ("say", "r106", B, "Own path. Own glow. Noted.", o(pre=.45, post=.3, kw=[["rglow", "glow"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: the series graph and the parallel graph (labelled axes); the series line falls 9, 4, 2 (DIMMER); the parallel line stays
 #      flat (REMAINS THE SAME pops); Momo: down, flat!; card 2 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the two graphs.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sgraphs", "graphs"]])),
 ("say", "s102", H, "In series, the line goes down: more bulbs, and each bulb is dimmer.", o(pre=.5, post=.4, kw=[["sdown", "down"], ["smore", "more"], ["sdim", "dimmer"]])),
 ("say", "s103", H, "In parallel, the line stays flat: the brightness of each bulb remains the same.", o(pre=.5, post=2.4, term=["remains", "the", "same"], kw=[["sflat", "flat"], ["kwrem", "remains"]])),
 ("say", "s104", M, "Down for series, flat for parallel!", o(pre=.45, post=.3, kw=[["sdown2", "down"], ["sflat2", "flat"]])),
 *card(2, "m102", "The greater the number of bulbs connected in series, the dimmer each bulb will be.", M),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, LINE 2 (the script's)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: in parallel, each bulb has its own path.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: in series, the first bulb uses up the current, so the next one is dimmer.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: in series, the bulbs are joined one after another.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Nothing is used up! The current flows all the way round, so identical bulbs in series are equally dim.", o(pre=.2, kw=[["strike", "nothing"], ["nround", "round"], ["fixw", "identical"]])),
 ("say", "n105", M, "Ooh. Equally dim, not one by one. Noted.", o(pre=.5)),
 ("say", "n106", B, "In a series circuit, there is only one path for the electric current to flow.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; the model house: three lamps on three branches, all equally bright, each branch red-traced; YOU +1,
 #      Momo +1; Pip: no sharing in parallel; card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the first two lamps? Number two: they stay just as bright!", o(pre=.2, kw=[["anumber", "number"], ["a2", "two", 1], ["abright", "bright"]])),
 ("say", "a102", H, "Each lamp is on its own path, so a new path doesn't change the others.", o(pre=.6, kw=[["aown", "own"], ["anew", "new"], ["achange", "change"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a104", P, "Um... no sharing in parallel. Got it.", o(pre=.5, post=.3)),
 *card(3, "m103", "When more bulbs are added in parallel, the brightness of each bulb remains the same.", P),
 # ---- SAFE HANDS (README EP22-28): the yellow SAFE HANDS badge (Heart), then Basil, serious, a watering can kept far from the bench
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Try circuits with batteries only, never the sockets at home.", o(pre=.2, post=.4, kw=[["fsafe", "safe"], ["fbat", "batteries"], ["fnever", "never"], ["fsock", "sockets"]])),
 ("say", "f102", B, "And water and electricity don't mix. Ever.", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
 # ---- THE PAYOFF: the Help Desk again (a cut): Pip clips the third lamp in on a new path of its own (CLICK!), all three glow (GLOW!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", P, "So THAT's how! Its own path, and all three lamps are just as bright!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yown", "own"], ["yall", "all"], ["ybright", "bright"]])),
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
