"""script.py: P5 EP27 "One Bulb Out: Series, Parallel, Household Circuits | Why Didn't the Whole Flat Go Dark? | P5 EP27".

v2 SOCRATIC REWRITE (19 Dec 2026): every concept is now worked out by the buddies in 2-3 way exchanges (a guess, a look or a test on screen, a
buddy says the idea in plain words); Heart only asks, points and names the textbook word afterwards. What changed from v1: in the pick, the
buddies trace the robot's wire (one path: SERIES) and look inside the eye bulb (a broken filament: FUSES); in the ZOOM IN! they predict, test
and explain the gap (OPEN CIRCUIT), the current stopping everywhere, and the fused bulb as a gap; before the shrink they trace the two branches
(PARALLEL), and in the ride Basil's "one gap, all dark" is tested against our bulb, still lit (CLOSED CIRCUIT); in the side by side they compare
the two flats, choose how to wire a home (HOUSEHOLD CIRCUITS) and work out where a toy's switch goes; Momo fixes line three of the notes; Momo
and Pip give and explain the answer; the buddies work out the SAFE HANDS rules. Kept from v1: the cold open, the three choices, the picks, the
three Mark Sentence cards and their readers, the three statements of the notes, the payoff, the close, every scene name, every mark and every
kw cue name (some cues now sit on a new line). See SCRIPT_v2_socratic.md.

v1: the NEW TheOneApp, Explained episode for P5 EP27 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 27): a NEW upload, and
in the app a NEW entry no: 27 right after no. 26 on the 'Series and Parallel Circuits' shelf. Built line for line from the build-ready script
(vault Plans/videos/P5-new/p5_ep27_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at the void
deck Help Desk (one eye bulb of Momo's cardboard toy robot has just fused; she props up a SUPER EYE SHOW card in front of the robot, its face
turned away from us, sure that the other eye "gets its share" and shines brighter; the HDB flat cut-away on the wall screen, its kitchen
bulb out and the rest lit; WHY DIDN'T THE WHOLE FLAT GO DARK? and PING! from the first frame; Basil and Pip have come in; Heart: "Hello, I'm
Heart! Hmm... what happens when one bulb goes out? Let's investigate!"); THREE Mark Sentence cards, each ALONE (card 1 after the side by
side, card 2 after the spot-the-mistake fix, card 3 after the answer; cards 2 and 3 read in two breaths, the card held whole, as the
script); the spot the mistake on BASIL's notes, THREE statements (teacher, 1 Dec: the script's two lines + one written at build time), the
wrong one on LINE 3 (EP22 line 1, EP23 line 2, EP24 line 2, EP27 line 3): "Removing one bulb always switches off all the others." ->
"Removing one bulb in parallel leaves the others lit."; line 2 written at build time from the ZOOM IN! ("Bulbs in series are joined on one
path."; it gives nothing of the pick away: the side by side has already shown series); Pip reads the mark sentence strip (6.6's second
sentence, as the script); the SAFE HANDS badge after card 3 (README EP22-28 and the script: never open a socket or a light fitting, leave
it to an electrician; water and electricity don't mix); THE PAYOFF (the Help Desk again: a new bulb twists into the robot's dark eye,
TWIST!, both eyes light, GLOW!: "So THAT's how! A new bulb closes the gap. Both eyes shine again!"); the like and subscribe line after "Now
you know!". No GLITCH; no costumes; no guest. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "zap" (Spark
Zap: the theme map's style for electricity), no tint.
ELECTRICITY WORDS (binding, Ch 5-6): "electricity flows" comes first (z102, z102d), then "electric current" (z105c); no electrons, no voltage,
no resistance, no energy, never "cell". Flow dashes only in a closed path; in series every dash stops at once, in parallel only on the
branch with the gap. "Fuses" is the bulb's own word (its thin filament breaks), never a plug fuse.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Momo read all three):
card 1 (6.6 c, "Electrical appliances in household circuits are usually connected in parallel.") MOMO (s105 "Connected in parallel, the lights
stay on, and the fridge stays cold!" and s107, each light has its own path); card 2 (6.5 a, "When one bulb in parallel arrangement fuses or is
removed, the other bulbs remain lit as the circuit still forms a closed circuit.") BASIL (his notes were wrong: n105 "Not always. Only in
series. Noted."); card 3 (6.5 b, "When one bulb in series arrangement fuses or is removed, the other bulbs will not remain lit as the circuit
forms an open circuit.") PIP (his wrong pick, just put right: a104 "one path, one gap, all dark. Got it."). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 27 (the script's spell-words.js block): the shelf pops in the order first said:
SERIES (l102f, the pick), FUSES (l103f, the pick), OPEN CIRCUIT (z104d), PARALLEL (r100f), CLOSED CIRCUIT (r105), HOUSEHOLD CIRCUITS (s104);
the read-along reads the comb's order (series, parallel, fuses, open circuit, closed circuit, household circuits), as the script's close.
No key word in the cold open ("fused" there is another form, as the script).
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
KEYWORDS = ["Series", "Parallel", "Fuses", "Open circuit", "Closed circuit", "Household circuits"]   # = the P5 spelling list 27 (the script's spell-words.js block), the comb's order (= the read-along order); the shelf pops in the order first said (SERIES, FUSES, OPEN CIRCUIT, PARALLEL, CLOSED CIRCUIT, HOUSEHOLD CIRCUITS)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]
def card2(n, a_id, a_text, b_id, b_text, who):   # a card read in TWO breaths (the script: "one sentence read in two breaths, the card held whole"): a cut between the two halves (a close-up of the reader with the card held whole)
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6),
            ("say", a_id, who, a_text, o(pre=.2, post=.2)), ("say", b_id, who, b_text, o(pre=.7, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck Help Desk: one eye bulb of Momo's cardboard toy robot has just fused; she props up a SUPER EYE SHOW
 #      card in front of it (its face turned away from us); the HDB flat cut-away on the wall screen (the kitchen bulb out, the rest lit);
 #      WHY DIDN'T THE WHOLE FLAT GO DARK? and PING! from the first frame; Basil and Pip have come in (a cut); Heart arrives. No key word here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "One eye bulb fused! The other gets its share now. Super bright eye show!", {"pre": .2, "post": .5, "kw": [["ofused", "fused"], ["oshare", "share"], ["oshow", "show"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... its own bulb is fine. It just stays the same?", o(pre=.45, post=.3, kw=[["osame", "same"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what happens when one bulb goes out? Let's investigate!", o(pre=.3, post=1.2, kw=[["hout", "out"], ["hinv", "investigate"]])),
 # ---- the one pick: the robot's two eye bulbs; one fuses: the other eye? v2: CONCEPT series: Basil's guess (two bulbs, two paths) -> trace the
 #      wire -> Pip (one eye, the other eye, back to the battery) -> Momo (one path) -> Heart names SERIES. CONCEPT fuses: Momo's guess (dirty
 #      glass) -> look past the glass -> Pip (the thin filament is broken) -> Basil (it cannot light) -> Heart names FUSES.
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Look at Momo's toy robot. It has two eye bulbs. How many paths join them?", o(pre=.5, post=.3, kw=[["lrobot", "robot"], ["leyes", "eye"]])),
 ("say", "l102b", B, "Two bulbs, so two paths. Obviously.", o(pre=.45, post=.3)),
 ("say", "l102c", H, "Trace the wire from the battery. Where does it go?", o(pre=.5, post=.4)),
 ("say", "l102d", P, "Um... to one eye, then the other eye, then back to the battery.", o(pre=.45, post=.3)),
 ("say", "l102e", M, "Ooh! It never splits! Both eyes are on one path!", o(pre=.45, post=.3)),
 ("say", "l102f", H, "Well traced! Your textbook says the bulbs are joined in series.", o(pre=.5, post=2.4, term=["series"], kw=[["kwseries", "series"]])),
 ("say", "l103", H, "Now look at the eye bulb that went out. Why did it stop working?", o(pre=.5, post=.3)),
 ("say", "l103b", M, "Ooh! Maybe its glass is dirty?", o(pre=.45, post=.3)),
 ("say", "l103c", H, "Look past the glass. What do you notice inside?", o(pre=.5, post=.4)),
 ("say", "l103d", P, "Um... the thin filament is broken!", o(pre=.45, post=.3, kw=[["lfil", "filament"], ["lbreak", "broken"]])),
 ("say", "l103e", B, "A broken filament. So this bulb cannot light up.", o(pre=.45, post=.3)),
 ("say", "l103f", H, "Yes! When that happens, we say the bulb fuses.", o(pre=.5, post=2.4, term=["fuses"], kw=[["kwfuses", "fuses"]])),
 ("say", "l104", H, "What happens to the other eye? Does it go out, stay lit, or get brighter?", o(pre=.5, post=.5, kw=[["lother", "other"], ["c1", "out"], ["c2", "stay"], ["c3", "brighter"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 2, Momo 3, Basil 1: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Two. Um... it stays lit? Its own bulb is fine.", o(pre=.2)),
 ("say", "p102", M, "Three! Brighter! It gets the other eye's share!", o(pre=.45)),
 ("say", "p103", B, "One. It goes out. One path, one gap. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1). CONCEPT the flow in series: Pip's guess (half each) -> the dashes -> Momo (this bulb, then that bulb) -> Basil
 #      (one path, both bulbs). CONCEPT open circuit: Momo's guess (brighter) -> the bulb unscrews (the dive onto the holder) -> Pip (a gap) ->
 #      Basil (not complete) -> Heart names OPEN CIRCUIT. CONCEPT the current stops everywhere: Pip's guess (as far as the gap) -> the dashes ->
 #      Momo (nothing flows anywhere) -> Basil (one gap stops the whole path); the other bulb dark. CONCEPT a fused bulb is a gap: Momo's guess
 #      (the holder is full, so no gap) -> its filament -> Pip (a gap too) -> Basil.
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Two bulbs in series, both lit.", o(pre=.2, post=.4, kw=[["ztwo", "two"], ["zboth", "both"]])),
 ("say", "z102", H, "Watch the dashes. How does the electricity flow?", o(pre=.5, post=.4, kw=[["zflows", "flow"]])),
 ("say", "z102b", P, "Um... half goes to this bulb, and half to that one?", o(pre=.45, post=.3)),
 ("say", "z102c", M, "Ooh, no! The same dashes go through this bulb, then that bulb!", o(pre=.45, post=.3)),
 ("say", "z102d", B, "So electricity flows along one path, through both bulbs.", o(pre=.45, post=.4, kw=[["zone", "one"], ["zboth2", "both"]])),
 ("say", "z102e", H, "What if we take one bulb away?", o(pre=.5, post=.3)),
 ("say", "z102f", M, "The other one gets its share! Brighter!", o(pre=.45, post=.3)),
 ("say", "z103", H, "Let's test it. Unscrew one bulb. ZOOM IN!", o(pre=.5, post=.1, kw=[["zunscrew", "unscrew"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the bulb holder as the bulb unscrews
 ("say", "z104", H, "Look at the empty holder. What did removing the bulb leave?", o(pre=.4, post=.3, kw=[["zremove", "removing"]])),
 ("say", "z104b", P, "Um... a gap! The path does not join up any more.", o(pre=.45, post=.3, kw=[["zgap", "gap"]])),
 ("say", "z104c", B, "So the path is not complete.", o(pre=.45, post=.3)),
 ("say", "z104d", H, "Yes! Your textbook calls that an open circuit.", o(pre=.5, post=2.4, term=["open", "circuit"], kw=[["kwopen", "open"]])),
 ("say", "z105", H, "Where do you think electricity flows now?", o(pre=.5, post=.3)),
 ("say", "z105b", P, "Um... as far as the gap, and then it stops?", o(pre=.45, post=.3)),
 ("say", "z105c", H, "Check the electric current, all the way round the path.", o(pre=.5, post=.4, kw=[["zcur", "current"]])),
 ("say", "z105d", M, "Ooh! Every dash has stopped! Nothing flows anywhere!", o(pre=.45, post=.3, kw=[["zany", "anywhere"]])),
 ("say", "z105e", B, "Even before the gap. One gap stops the whole path.", o(pre=.45, post=.3)),
 ("say", "z105f", H, "And what about the other bulb?", o(pre=.5, post=.3)),
 ("say", "z105g", M, "It went out too! It did not get brighter at all.", o(pre=.45, post=.3, kw=[["zout", "out"]])),
 ("say", "z106", P, "Um... one out, all out!", o(pre=.45, post=.3, kw=[["zall", "all"]])),
 ("say", "z107", H, "Now we put in a fused bulb. Will the other bulb light up?", o(pre=.45, post=.3, kw=[["zfuse", "fused"]])),
 ("say", "z107b", M, "Yes! The holder is full again, so there is no gap!", o(pre=.45, post=.3)),
 ("say", "z107c", H, "Look closely at its filament.", o(pre=.5, post=.4)),
 ("say", "z107d", P, "Um... it is broken. That makes a gap too!", o(pre=.45, post=.3, kw=[["zbroken", "broken"], ["zgap2", "gap"]])),
 ("say", "z107e", B, "So a fused bulb opens the circuit, just like a missing bulb. Noted.", o(pre=.45, post=.4)),
 # ---- THE RIDE THROUGH A PARALLEL CIRCUIT (camera move 2): one battery, two bulbs on two branches, both lit. CONCEPT parallel (before the
 #      shrink): Basil's guess (one path again) -> trace the wire -> Pip (it splits) -> Momo (two separate paths) -> Heart names PARALLEL; the
 #      Spark Zap shrink into the wire by the battery; the trio tiny on a glowing flow dash at the junction, two branches ahead (WHOOSH!).
 #      CONCEPT the flow in parallel: Basil's guess (one path only) -> dashes on both branches (ZIP!) -> Pip, Momo. CONCEPT closed circuit: the
 #      other branch's bulb lifts out, a gap, its dashes stop; Basil's guess (all dark) -> our branch still flows, our bulb glows (GLOW!) ->
 #      Pip, Basil (no gap in our path) -> Heart names CLOSED CIRCUIT; the trio wave; the Spark Zap POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r100", H, "Here's a new circuit. One battery, two bulbs. What is different?", o(pre=.2, post=.3)),
 ("say", "r100b", B, "Nothing. It is one path again. Obviously.", o(pre=.45, post=.3)),
 ("say", "r100c", H, "Trace the wire from the battery. What do you notice?", o(pre=.5, post=.4)),
 ("say", "r100d", P, "Um... it splits! Each bulb sits on its own branch.", o(pre=.45, post=.3)),
 ("say", "r100e", M, "Ooh! So there are two separate paths!", o(pre=.45, post=.3)),
 ("say", "r100f", H, "Well spotted! Your textbook says these bulbs are in parallel.", o(pre=.5, post=2.8, term=["parallel"], kw=[["kwpar", "parallel"]])),
 ("say", "r101", H, "Shrink down, everyone, and ride a parallel circuit!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! Two paths, right ahead!", o(pre=.4, kw=[["rpaths", "paths"]])),
 ("say", "r103", H, "Which way will the electricity flow?", o(pre=.5, post=.3, kw=[["rflow", "flow"]])),
 ("say", "r103b", B, "Down one path only. It has to choose. Obviously.", o(pre=.45, post=.3)),
 ("say", "r103c", P, "Um... look! There are dashes on both paths at the same time!", o(pre=.45, post=.3)),
 ("say", "r103d", M, "So it flows along each separate path, through each bulb!", o(pre=.45, post=.4, kw=[["rsep", "separate"], ["rbulb", "bulb"]])),
 ("say", "r104", H, "Uh-oh! The other bulb is being taken out. Watch its path.", o(pre=.45, post=.4, kw=[["rtaken", "taken"]])),
 ("say", "r104b", M, "Ooh! Now its path has a gap, and its dashes have stopped!", o(pre=.45, post=.3, kw=[["rgap", "gap"]])),
 ("say", "r104c", H, "So what will happen to our bulb?", o(pre=.5, post=.3)),
 ("say", "r104d", B, "One gap, all dark. Our bulb goes out too. Obviously.", o(pre=.45, post=.3)),
 ("say", "r104e", H, "Look along our path. What do you see?", o(pre=.5, post=.4, kw=[["rour", "our"]])),
 ("say", "r104f", P, "Um... our dashes are still moving! And our bulb is still lit!", o(pre=.45, post=.3, kw=[["rlit", "lit"]])),
 ("say", "r104g", B, "Hmm. There is no gap in our path. It is still complete.", o(pre=.45, post=.3)),
 ("say", "r105", H, "Yes! What is a complete path called? A closed circuit!", o(pre=.5, post=2.4, term=["closed", "circuit"], kw=[["kwclosed", "closed"]])),
 ("say", "r106", B, "Our path, still closed. Noted.", o(pre=.45, post=.3, kw=[["rnoted", "noted"]])),
 ("say", "r106b", M, "So in parallel, one out does not mean all out!", o(pre=.45, post=.3)),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a flat wired in series and a flat wired in parallel. CONCEPT the two flats: Pip's guess (only that room goes dark in both)
 #      -> the series flat all dark (Momo, Pip) -> the parallel flat, the others on (Momo, Basil: its own path). CONCEPT household circuits: Heart
 #      asks how to wire a home -> Pip (in parallel) -> Heart names HOUSEHOLD CIRCUITS -> Basil (the title question), Momo (the fridge stays
 #      cold!). CONCEPT the switch: Basil's guess (anywhere) -> the toy switch (CLICK!) -> Pip (a gap) -> Momo (the same path as its bulb) ->
 #      Heart: in series with the bulb it should control; card 1 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a flat in series, and a flat in parallel.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sser", "series"], ["spar", "parallel"]])),
 ("say", "s102", H, "One bulb goes out in each flat. What will happen?", o(pre=.5, post=.3, kw=[["sout", "out"]])),
 ("say", "s102b", P, "Um... only that room goes dark, in both flats?", o(pre=.45, post=.3)),
 ("say", "s102c", H, "Look at the series flat first.", o(pre=.5, post=.3)),
 ("say", "s102d", M, "Ooh! Every light has gone dark!", o(pre=.45, post=.3, kw=[["severy", "every"], ["sdark", "dark"]])),
 ("say", "s102e", P, "Um... of course! There is only one path, and now it has a gap.", o(pre=.45, post=.4)),
 ("say", "s103", H, "Now the parallel flat. What is different?", o(pre=.5, post=.3)),
 ("say", "s103b", M, "Only one light is out!", o(pre=.45, post=.3)),
 ("say", "s103c", B, "Each light and appliance has its own path, so the others stay on.", o(pre=.45, post=.4, kw=[["seach", "each"], ["sown", "own"], ["son", "on"]])),
 ("say", "s103d", H, "So which way would you wire a real home?", o(pre=.5, post=.3)),
 ("say", "s103e", P, "Um... in parallel! Then one fused bulb won't switch off everything.", o(pre=.45, post=.3)),
 ("say", "s104", H, "Good thinking! Your textbook calls the circuits in our homes household circuits.", o(pre=.5, post=2.4, term=["household", "circuits"], kw=[["kwhouse", "household"]])),
 ("say", "s104b", B, "So that's why the whole flat didn't go dark!", o(pre=.45, post=.3)),
 ("say", "s105", M, "Connected in parallel, the lights stay on, and the fridge stays cold!", o(pre=.45, post=.3, kw=[["spar2", "parallel"], ["sfridge", "fridge"], ["scold", "cold"]])),
 ("say", "s106", H, "Now look at this toy. Where should its switch go?", o(pre=.5, post=.3, kw=[["stoy", "toy"], ["sswitch", "switch"]])),
 ("say", "s106b", B, "Anywhere on the toy. Obviously.", o(pre=.45, post=.3)),
 ("say", "s106c", H, "Think of an open switch. What does it do to the path?", o(pre=.5, post=.4)),
 ("say", "s106d", P, "Um... it makes a gap! So the bulb on that path goes out.", o(pre=.45, post=.3)),
 ("say", "s106e", M, "Then the switch must sit on the same path as its bulb!", o(pre=.45, post=.3)),
 ("say", "s106f", H, "Yes! We say it is in series with the bulb it should control.", o(pre=.5, post=.6, kw=[["sctl", "control"]])),
 ("say", "s106g", B, "On the same path. Not just anywhere. Noted.", o(pre=.45, post=.3)),
 ("say", "s107", M, "And at home, each light can have its own path and its own switch!", o(pre=.45, post=.3)),
 *card(1, "m101", "Electrical appliances in household circuits are usually connected in parallel.", M),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel (written before the trip), THREE statements (teacher, 1 Dec), one wrong, this time LINE 3; v2:
 #      Momo fixes it and Pip gives the evidence from the ride (Heart no longer says the fix)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: a bulb that fuses has a broken filament.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: bulbs in series are joined on one path.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: removing one bulb always switches off all the others.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", M, "Line three! That's only in series! In parallel, the other bulbs stay lit.", o(pre=.2, kw=[["strike", "only"], ["fixw", "parallel"]])),
 ("say", "n104b", P, "Um... yes! On our ride, our bulb stayed lit.", o(pre=.45, post=.3)),
 ("say", "n105", B, "Hmm. Not always. Only in series. Noted.", o(pre=.5)),
 ("say", "n106", P, "A gap in one path does not stop the flow of the current through the other paths.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card2(2, "m102", "When one bulb in parallel arrangement fuses or is removed,", "m102b", "the other bulbs remain lit as the circuit still forms a closed circuit.", B),
 # ---- THE ANSWER: Heart asks; Momo drops her guess (card 1 lights); the robot, the broken filament ringed, both eyes dark, no dashes (OPEN):
 #      Pip (a gap, the circuit is open), Momo (no current, no share); YOU +1, Basil +1; Pip: got it; card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the robot's other eye?", o(pre=.2, post=.3)),
 ("say", "a101b", M, "Not brighter at all! It's number one: it goes out too!", o(pre=.45, post=.3, kw=[["anumber", "number"], ["a1", "one"], ["aout", "out"]])),
 ("say", "a102", H, "How do you know? Look at the fused bulb.", o(pre=.5, post=.4, kw=[["afused", "fused"]])),
 ("say", "a102b", P, "Um... it leaves a gap. So the circuit is open.", o(pre=.45, post=.3, kw=[["agap", "gap"], ["aopen", "open"]])),
 ("say", "a102c", M, "Then no current flows. There is no share to get!", o(pre=.45, post=.3, kw=[["acur", "current"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a104", P, "Um... one path, one gap, all dark. Got it.", o(pre=.5, post=.3)),
 *card2(3, "m103", "When one bulb in series arrangement fuses or is removed,", "m103b", "the other bulbs will not remain lit as the circuit forms an open circuit.", P),
 # ---- SAFE HANDS (README EP22-28, the script): the yellow ⚠ SAFE HANDS badge; v2: Basil's guess (open it myself) -> the badge -> Pip (an
 #      electric shock), Momo (never open), Basil (an electrician); then Momo by a wet towel
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! A light at home stops working. Should we open it up?", o(pre=.2, post=.3, kw=[["fsafe", "safe"]])),
 ("say", "f101b", B, "Yes. I will fix it myself. Obviously.", o(pre=.45, post=.3)),
 ("say", "f101c", H, "Look at the warning badge. What could go wrong?", o(pre=.5, post=.3)),
 ("say", "f101d", P, "Um... we could get an electric shock!", o(pre=.45, post=.3)),
 ("say", "f101e", M, "So never open a socket or a light fitting!", o(pre=.45, post=.3, kw=[["fsock", "socket"], ["ffit", "fitting"]])),
 ("say", "f101f", B, "Hmm. Leave it to an electrician. Noted.", o(pre=.45, post=.4, kw=[["felec", "electrician"]])),
 ("say", "f101g", H, "And what about wet things near electricity?", o(pre=.5, post=.3)),
 ("say", "f102", M, "Keep them away! Water and electricity don't mix!", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
 # ---- THE PAYOFF: the Help Desk again (a cut): a new bulb twists into the robot's dark eye (TWIST!), both eyes light (GLOW!); Momo beside it
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.8),
 ("say", "y101", M, "So THAT's how! A new bulb closes the gap. Both eyes shine again!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ynew", "new"], ["yclose", "closes"], ["yshine", "shine"]])),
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
