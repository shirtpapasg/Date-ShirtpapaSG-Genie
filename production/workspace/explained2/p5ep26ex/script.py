"""script.py (v2 SOCRATIC REWRITE, see the next paragraph): P5 EP26 "Bulbs in Series and Parallel: Dimmer, Separate Paths | Why Are These Bulbs Dim? | P5 EP26".

v2 SOCRATIC REWRITE (19 Dec 2026): from the zoom to the answer, every concept is now worked out by the buddies in 2-3 way exchanges: a guess
(often wrong), something to look at or test on screen, a buddy who notices, a buddy who says the idea in plain words, and only then Heart
gives the textbook word. Heart only asks, points and names. What changed: ZOOM IN! (the buddies trace the loop before SERIES is named, follow
one dash round the single path, and read the scores 9 / 4 / 2 themselves); THE RIDE (they trace the ladder circuit before PARALLEL is named,
count the bulbs on each branch before SEPARATE PATH is named, then compare each bulb with one bulb on its own); SIDE BY SIDE (they read the
axes and both lines before REMAINS THE SAME is named); the fix in SPOT THE MISTAKE is now said by Pip and Basil, from what they saw; THE
ANSWER is worked out at the model house, and the two dim bulbs of the cold open are explained by Momo and Basil; SAFE HANDS is now question
and answer. Unchanged: the cold open, the pick, the picks, the three mark-sentence cards and their readers, the three statements in MY NOTES,
the payoff, KEYWORDS, the shelf order, the like-and-subscribe end, every scene name, every mark and every cue name. DIMMER still pops in the
pick (l104), to keep the shelf order; its meaning is worked out in the ZOOM IN!. See SCRIPT_v2_socratic.md.

v1: the NEW TheOneApp,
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
ELECTRICITY WORDS (binding, Ch 5-6): "electricity flows" is said first (z102), then "electric current" (v2: named at z102h, before card 1
uses it; again at r104); no electrons, no voltage, no resistance, no energy, never "cell"; nothing is "used up" (the spot the mistake says
so). Identical bulbs: in series all EQUALLY dim (scores 9 / 4 / 2), in parallel each as bright as one bulb alone. Flow dashes only in a
closed circuit.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Pip read all three):
card 1 (6.6 a, "In a series circuit, there is only one path for the electric current to flow.") PIP (he found that there is only one path:
z102f, z109b); card 2 (6.3, "The greater the number of bulbs connected in series, the dimmer each bulb will be.") MOMO ("Down for series,
flat for parallel!" just before: s104); card 3 (6.4, "When more bulbs are added in parallel, the brightness of each bulb remains the
same.") PIP (his wrong pick, just put right: "no sharing in parallel. Got it."). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 26 (the script's spell-words.js block): the shelf pops in the order first said:
DIMMER (l104, the pick), SERIES (z101f), PARALLEL (r101g), SEPARATE PATH (r103), REMAINS THE SAME (s103); the read-along reads the comb's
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
 # ---- v2 SOCRATIC. ZOOM IN! (camera move 1). CONCEPT series: Basil's guess (each bulb has its own wire) -> follow the wire -> Momo (one after
 #      another) -> Pip (one single path) -> Heart names SERIES
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Look at these bulbs. How are they joined?", o(pre=.2, post=.3)),
 ("say", "z101b", B, "Each bulb has its own wire to the battery. Obviously.", o(pre=.45, post=.3)),
 ("say", "z101c", H, "Start at the battery and follow the wire. What do you meet?", o(pre=.5, post=.4)),
 ("say", "z101d", M, "Ooh! One bulb, then the next! They're joined one after another!", o(pre=.45, post=.3, kw=[["zafter", "after"]])),
 ("say", "z101e", P, "Um... and the wire never splits. It's a single path.", o(pre=.45, post=.3, kw=[["zsingle", "single"]])),
 ("say", "z101f", H, "Well traced! Your textbook says these bulbs are in series.", o(pre=.5, post=2.4, term=["series"], kw=[["kwser", "series"]])),
 #      CONCEPT only one path for the current: Basil's guess (it stops at the first bulb) -> follow one dash -> Momo (through every bulb and
 #      back) -> Pip (only one path) -> Heart names ELECTRIC CURRENT
 ("say", "z102", H, "Watch the glowing dashes. Where does the electricity flow?", o(pre=.5, post=.4, kw=[["zflow", "dashes"]])),
 ("say", "z102b", B, "To the first bulb. Then it stops. Obviously.", o(pre=.45, post=.3)),
 ("say", "z102c", H, "Keep your eyes on just one dash. Where does it go?", o(pre=.5, post=.6)),
 ("say", "z102d", M, "Through the first bulb, through the next, and back to the battery!", o(pre=.45, post=.3)),
 ("say", "z102e", H, "Is there any other way round?", o(pre=.5, post=.4)),
 ("say", "z102f", P, "Um... no. The electricity flows along only one path.", o(pre=.45, post=.3, kw=[["zonly", "only"], ["zpath", "path"]])),
 ("say", "z102g", B, "Hmm. It does not stop. One loop. Noted.", o(pre=.45, post=.3)),
 ("say", "z102h", H, "Your textbook calls that flow an electric current.", o(pre=.5, post=.5)),
 #      CONCEPT more bulbs in series, dimmer: Momo's guess (always the same) -> the scores 9, 4 each, about 2 each -> Pip (the line falls, all
 #      dimmer) -> Basil says the rule -> Momo uses it for a fourth bulb. The two bulbs MATCH (Pip): the evidence for the spot the mistake
 ("say", "z103", H, "Now let's add bulbs, one at a time. How bright will each one be?", o(pre=.5, post=.3, kw=[["zadd", "add"]])),
 ("say", "z103b", M, "Always the same! A bulb is a bulb!", o(pre=.45, post=.3)),
 ("say", "z103c", H, "Let's test that. Read me the brightness scores. ZOOM IN!", o(pre=.5, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the bulbs and the graph
 ("say", "z104", M, "One bulb. Brightness score nine!", o(pre=.4, post=.4, kw=[["zscore", "score"], ["z9", "nine"]])),
 ("say", "z105", B, "Two bulbs in series. Four each. Hmm.", o(pre=.5, post=.4, kw=[["z4", "four"]])),
 ("say", "z105b", H, "Look at those two. Is one brighter than the other?", o(pre=.5, post=.4)),
 ("say", "z105c", P, "Um... no. They match. Both score four.", o(pre=.45, post=.3)),
 ("say", "z106", M, "Three bulbs. About two each!", o(pre=.5, post=.4, kw=[["z3", "three"], ["z2", "two"]])),
 ("say", "z106b", H, "Look at the line on the graph. What is it doing?", o(pre=.5, post=.4)),
 ("say", "z107", P, "Um... it's falling! They're all getting dimmer!", o(pre=.45, post=.3, kw=[["zall", "all"]])),
 ("say", "z107b", M, "Ooh. So they don't stay the same after all!", o(pre=.45, post=.3)),
 ("say", "z108", B, "So the more bulbs there are in series, the dimmer each one gets.", o(pre=.45, post=.4, kw=[["zgreat", "more"], ["zdim", "dimmer"]])),
 ("say", "z108b", H, "What if we added a fourth bulb in series?", o(pre=.5, post=.4)),
 ("say", "z108c", M, "Every bulb would be even dimmer!", o(pre=.45, post=.3)),
 ("say", "z109", H, "And how many paths would the current have?", o(pre=.5, post=.4)),
 ("say", "z109b", P, "Um... still one! All the bulbs are on the same path.", o(pre=.45, post=.4)),
 *card(1, "m101", "In a series circuit, there is only one path for the electric current to flow.", P),
 # ---- THE RIDE INTO A PARALLEL CIRCUIT (camera move 2). CONCEPT parallel, at the big board: Basil's guess (one after another again) -> follow
 #      the wire -> Pip (a fork) -> Momo (a ladder, one bulb on each rung) -> Basil changes his mind -> Heart names PARALLEL
 ("scene", "ride"), ("wait", .25),
 ("say", "r101a", H, "Look at this new board. How are these bulbs joined?", o(pre=.2, post=.4)),
 ("say", "r101b", B, "One after another again. In series. Obviously.", o(pre=.45, post=.3)),
 ("say", "r101c", H, "Follow the wire from the battery. Is there only one way to go?", o(pre=.5, post=.4)),
 ("say", "r101d", P, "Um... no! There's a fork. I have to choose.", o(pre=.45, post=.3)),
 ("say", "r101e", M, "Ooh! It's like a ladder, with one bulb on each rung!", o(pre=.45, post=.3)),
 ("say", "r101f", B, "Hmm. So not one after another. They're on different branches.", o(pre=.45, post=.3)),
 ("say", "r101g", H, "Yes! Your textbook says these bulbs are in parallel.", o(pre=.5, post=2.4, term=["parallel"], kw=[["kwpar", "parallel"]])),
 ("say", "r101", H, "Shrink down, everyone, and ride into the parallel circuit!", o(pre=.4, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 #      CONCEPT separate path: Basil's guess (we pass all three bulbs) -> each branch lit in turn -> Pip counts one -> Momo says the idea -> Heart
 #      names SEPARATE PATH
 ("say", "r102", M, "Ooh! The path splits!", o(pre=.4, kw=[["rsplit", "splits"]])),
 ("say", "r102b", H, "If we take one branch, how many bulbs do we pass on the way round?", o(pre=.5, post=.3)),
 ("say", "r102c", B, "All three. Obviously.", o(pre=.45, post=.3)),
 ("say", "r102d", H, "Look along each branch in turn. Count the bulbs.", o(pre=.5, post=.6, kw=[["reach", "each"]])),
 ("say", "r102e", P, "Um... only one bulb! Then it goes back to the battery.", o(pre=.45, post=.3, kw=[["rback", "back"]])),
 ("say", "r102f", M, "So every bulb has a path all to itself!", o(pre=.45, post=.3)),
 ("say", "r103", H, "Exactly! Your textbook calls that a separate path.", o(pre=.5, post=2.4, term=["separate", "path"], kw=[["kwsep", "separate"]])),
 #      CONCEPT current along every path: Basil's guess (only the shortest) -> the dashes -> Momo (every path at once) -> Pip (every bulb lights up)
 ("say", "r104", H, "Now, which path will the electric current take?", o(pre=.45, post=.3, kw=[["rcur", "current"]])),
 ("say", "r104b", B, "Only the shortest one. Obviously.", o(pre=.45, post=.3)),
 ("say", "r104c", M, "Look at the dashes, Basil! They flow along every path at once!", o(pre=.45, post=.3, kw=[["revery", "every"]])),
 ("say", "r104d", P, "Um... and each bulb lights up.", o(pre=.45, post=.3, kw=[["rlights", "lights"]])),
 #      CONCEPT each as bright as one bulb alone: Pip's guess (dim, as in series) -> compare with one bulb on its own -> Momo (they match) -> Basil
 ("say", "r105", H, "Three bulbs again. How bright will each one be?", o(pre=.5, post=.3)),
 ("say", "r105b", P, "Um... dim? Just like three bulbs in series.", o(pre=.45, post=.3)),
 ("say", "r105c", H, "Look how each bulb glows here. Now look at one bulb on its own.", o(pre=.5, post=.5, kw=[["rglows", "glows"], ["rone", "one"], ["rown", "own"]])),
 ("say", "r105d", M, "They match! Each bulb is as bright as the one by itself!", o(pre=.45, post=.4)),
 ("say", "r106", B, "Own path. Own glow. Noted.", o(pre=.45, post=.3, kw=[["rglow", "glow"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: Pip reads the axes; the series line (Basil reads it, Pip says what it means); CONCEPT remains the same: Basil's guess (the
 #      parallel line goes up) -> watch the line -> Momo (flat) -> Basil (the brightness does not change) -> Heart names REMAINS THE SAME; card 2
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the two graphs.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sgraphs", "graphs"]])),
 ("say", "s101b", H, "Look at the labels. What does each graph show?", o(pre=.5, post=.4)),
 ("say", "s101c", P, "Um... the number of bulbs, and the brightness of each bulb.", o(pre=.45, post=.3)),
 ("say", "s102", H, "Watch the series line. What does it do?", o(pre=.5, post=.6, kw=[["sdown", "series"]])),
 ("say", "s102b", B, "It goes down. Nine, four, two.", o(pre=.45, post=.3)),
 ("say", "s102c", P, "Um... so with more bulbs in series, each bulb is dimmer.", o(pre=.45, post=.4, kw=[["smore", "more"], ["sdim", "dimmer"]])),
 ("say", "s103a", H, "Which way will the parallel line go?", o(pre=.5, post=.3)),
 ("say", "s103b", B, "Up! More paths, so each bulb is brighter. Obviously.", o(pre=.45, post=.3)),
 ("say", "s103c", H, "Let's check. Watch the line.", o(pre=.5, post=.6, kw=[["sflat", "line"]])),
 ("say", "s103d", M, "Ooh! It's flat! Not up, and not down!", o(pre=.45, post=.3)),
 ("say", "s103e", H, "So what does a flat line tell us about each bulb?", o(pre=.5, post=.4)),
 ("say", "s103f", B, "Hmm. Its brightness does not change. One bulb, two or three, each is just as bright.", o(pre=.45, post=.3)),
 ("say", "s103", H, "Yes! Your textbook says the brightness of each bulb remains the same.", o(pre=.5, post=2.4, term=["remains", "the", "same"], kw=[["kwrem", "remains"]])),
 ("say", "s103g", H, "How could we remember the two graphs?", o(pre=.5, post=.3)),
 ("say", "s104", M, "Down for series, flat for parallel!", o(pre=.45, post=.3, kw=[["sdown2", "down"], ["sflat2", "flat"]])),
 *card(2, "m102", "The greater the number of bulbs connected in series, the dimmer each bulb will be.", M),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel (written before the trip), THREE statements (teacher, 1 Dec), one wrong, LINE 2 (the script's);
 #      v2: Pip and Basil fix it from the scores and the dashes they saw (Heart no longer says the fix)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: in parallel, each bulb has its own path.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: in series, the first bulb uses up the current, so the next one is dimmer.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: in series, the bulbs are joined one after another.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Um... line two! The bulbs in series matched. Both scored four.", o(pre=.2, kw=[["strike", "two"]])),
 ("say", "n104b", H, "Think of the dashes. Did the first bulb use up the current?", o(pre=.5, post=.3)),
 ("say", "n104c", B, "No. The current flows all the way round. Nothing is used up!", o(pre=.45, post=.3, kw=[["nround", "round"]])),
 ("say", "n104d", P, "So identical bulbs in series are equally dim!", o(pre=.45, post=.4, kw=[["fixw", "identical"]])),
 ("say", "n105", M, "Ooh. Equally dim, not one by one. Noted.", o(pre=.5)),
 ("say", "n106", B, "In a series circuit, there is only one path for the electric current to flow.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the model house, three lamps on three branches. CONCEPT a new path changes nothing: Pip sees they are not dimmer -> trace each
 #      path -> Momo (own path) -> Basil (a new path doesn't change the others; the battery did not give up) -> Heart gives the answer card and
 #      the score; then the dim bulbs of the cold open: Momo (series), Basil (parallel); Pip: no sharing in parallel; card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the first two lamps? Pip, look at your house.", o(pre=.2, post=.4)),
 ("say", "a101b", P, "Um... they didn't get dimmer! But why not?", o(pre=.45, post=.3)),
 ("say", "a101c", H, "Trace the path to each lamp. What do you notice?", o(pre=.5, post=.4)),
 ("say", "a101d", M, "Each lamp is on its own path!", o(pre=.45, post=.3, kw=[["aown", "own"]])),
 ("say", "a101e", B, "So a new path doesn't change the others.", o(pre=.45, post=.3, kw=[["anew", "new"], ["achange", "change"]])),
 ("say", "a101f", B, "And the battery did not give up. Hmm. I was wrong.", o(pre=.45, post=.3)),
 ("say", "a102", H, "Number two: they stay just as bright!", o(pre=.5, post=.3, kw=[["anumber", "number"], ["a2", "two"], ["abright", "bright"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a103b", H, "Now, remember the two dim bulbs on the desk? Why were they dim?", o(pre=.6, post=.3)),
 ("say", "a103c", M, "Ooh! They were in series, on one single path!", o(pre=.45, post=.3)),
 ("say", "a103d", B, "But Pip's lamps are in parallel. Separate paths.", o(pre=.45, post=.3)),
 ("say", "a104", P, "Um... no sharing in parallel. Got it.", o(pre=.5, post=.3)),
 *card(3, "m103", "When more bulbs are added in parallel, the brightness of each bulb remains the same.", P),
 # ---- SAFE HANDS (README EP22-28): the yellow SAFE HANDS badge (Heart asks), Basil, serious, answers; a watering can kept far from the bench
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Basil, what do we use when we try circuits?", o(pre=.2, post=.3, kw=[["fsafe", "safe"]])),
 ("say", "f101b", B, "Batteries only. Never the sockets at home.", o(pre=.45, post=.4, kw=[["fbat", "batteries"], ["fnever", "never"], ["fsock", "sockets"]])),
 ("say", "f101c", H, "And why is the watering can so far away?", o(pre=.5, post=.3)),
 ("say", "f102", B, "Because water and electricity don't mix. Ever.", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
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
