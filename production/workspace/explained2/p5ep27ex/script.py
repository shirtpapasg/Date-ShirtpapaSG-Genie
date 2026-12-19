"""script.py: P5 EP27 "One Bulb Out: Series, Parallel, Household Circuits | Why Didn't the Whole Flat Go Dark? | P5 EP27", the NEW
TheOneApp, Explained episode for P5 EP27 (10 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 27): a NEW upload, and in the app
a NEW entry no: 27 right after no. 26 on the 'Series and Parallel Circuits' shelf. Built line for line from the build-ready script (vault
Plans/videos/P5-new/p5_ep27_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at the void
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
ELECTRICITY WORDS (binding, Ch 5-6): "electricity flows" is said first (z102), then "electric current" (z105); no electrons, no voltage,
no resistance, no energy, never "cell". Flow dashes only in a closed path; in series every dash stops at once, in parallel only on the
branch with the gap. "Fuses" is the bulb's own word (its thin filament breaks), never a plug fuse.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Momo read all three):
card 1 (6.6 c, "Electrical appliances in household circuits are usually connected in parallel.") MOMO (s105 "Lights stay on, and the fridge
stays cold!"); card 2 (6.5 a, "When one bulb in parallel arrangement fuses or is removed, the other bulbs remain lit as the circuit still
forms a closed circuit.") BASIL (his notes were wrong: n105 "Not always. Only in series. Noted."); card 3 (6.5 b, "When one bulb in series
arrangement fuses or is removed, the other bulbs will not remain lit as the circuit forms an open circuit.") PIP (his wrong pick, just put
right: a104 "one path, one gap, all dark. Got it."). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 27 (the script's spell-words.js block): the shelf pops in the order first said:
SERIES (l102, the pick), FUSES (l103, the pick), OPEN CIRCUIT (z104), PARALLEL (r101), CLOSED CIRCUIT (r105), HOUSEHOLD CIRCUITS (s104);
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
 # ---- the one pick: the robot's two eye bulbs in series; one fuses: the other eye?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Momo's toy robot has two eye bulbs, joined in series.", o(pre=.5, post=2.4, term=["series"], kw=[["lrobot", "robot"], ["leyes", "eye"], ["kwseries", "series"]])),
 ("say", "l103", H, "One eye bulb fuses: its thin filament breaks.", o(pre=.5, post=2.4, term=["fuses"], kw=[["kwfuses", "fuses"], ["lfil", "filament"], ["lbreak", "breaks"]])),
 ("say", "l104", H, "What happens to the other eye? Does it go out, stay lit, or get brighter?", o(pre=.5, post=.5, kw=[["lother", "other"], ["c1", "out"], ["c2", "stay"], ["c3", "brighter"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 2, Momo 3, Basil 1: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Two. Um... it stays lit? Its own bulb is fine.", o(pre=.2)),
 ("say", "p102", M, "Three! Brighter! It gets the other eye's share!", o(pre=.45)),
 ("say", "p103", B, "One. It goes out. One path, one gap. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): two bulbs in series, both lit; the flow along one path; the trio by the bench; ZOOM IN! (the dive onto the
 #      bulb holder as the bulb unscrews); the empty holder: a gap: an open circuit (OPEN CIRCUIT pops); every dash stops, the other bulb dark;
 #      Pip: one out, all out!; a bulb put back with a broken filament: a gap too (FUSES label)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Two bulbs in series, both lit.", o(pre=.2, post=.4, kw=[["ztwo", "two"], ["zboth", "both"]])),
 ("say", "z102", H, "In series, electricity flows along one path, through both bulbs.", o(pre=.5, post=.4, kw=[["zflows", "flows"], ["zone", "one"], ["zboth2", "both"]])),
 ("say", "z103", H, "Now unscrew one bulb. ZOOM IN!", o(pre=.5, post=.1, kw=[["zunscrew", "unscrew"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the bulb holder as the bulb unscrews
 ("say", "z104", H, "Removing it leaves a gap, so the circuit becomes an open circuit.", o(pre=.4, post=2.4, term=["open", "circuit"], kw=[["zremove", "removing"], ["zgap", "gap"], ["kwopen", "open"]])),
 ("say", "z105", H, "No electric current flows anywhere, and the other bulb goes out too.", o(pre=.5, post=.4, kw=[["zcur", "current"], ["zany", "anywhere"], ["zout", "out"]])),
 ("say", "z106", P, "Um... one out, all out!", o(pre=.45, post=.3, kw=[["zall", "all"]])),
 ("say", "z107", H, "When a bulb fuses, it is the same: its broken filament makes a gap.", o(pre=.45, post=.4, kw=[["zfuse", "fuses"], ["zbroken", "broken"], ["zgap2", "gap"]])),
 # ---- THE RIDE THROUGH A PARALLEL CIRCUIT (camera move 2): one battery, two bulbs on two branches, both lit (PARALLEL pops); the Spark Zap
 #      shrink into the wire by the battery; the trio tiny on a glowing flow dash at the junction, two branches ahead (WHOOSH!); dashes on both
 #      branches (ZIP!); the other branch's bulb lifts out, a gap, its dashes stop; our branch still flows, our bulb glows (GLOW!; CLOSED
 #      CIRCUIT pops); Basil and Pip by their bulb; the trio wave; the Spark Zap POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a parallel circuit!", o(pre=.2, post=2.8, term=["parallel"], kw=[["shrink", "shrink"], ["kwpar", "parallel"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! Two paths again!", o(pre=.4, kw=[["rpaths", "paths"]])),
 ("say", "r103", H, "Electricity flows along each separate path, through each bulb.", o(pre=.5, post=.4, kw=[["rflow", "flows"], ["rsep", "separate"], ["rbulb", "bulb"]])),
 ("say", "r104", H, "Uh-oh! The other bulb is taken out. Its path now has a gap.", o(pre=.45, post=.4, kw=[["rtaken", "taken"], ["rgap", "gap"]])),
 ("say", "r105", H, "But our path is still a closed circuit, so our bulb stays lit!", o(pre=.45, post=2.4, term=["closed", "circuit"], kw=[["rour", "our"], ["kwclosed", "closed"], ["rlit", "lit"]])),
 ("say", "r106", B, "Our path, still closed. Noted.", o(pre=.45, post=.3, kw=[["rnoted", "noted"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a flat wired in series and a flat wired in parallel; the series flat all dark; the parallel flat, the others on;
 #      household circuits (HOUSEHOLD CIRCUITS pops); Momo: the fridge stays cold!; the toy switch (CLICK!); card 1 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a flat in series, and a flat in parallel.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sser", "series"], ["spar", "parallel"]])),
 ("say", "s102", H, "In series, one bulb goes out, and every light in the flat goes dark.", o(pre=.5, post=.4, kw=[["sout", "out"], ["severy", "every"], ["sdark", "dark"]])),
 ("say", "s103", H, "In parallel, each light and appliance has its own path, so the others stay on.", o(pre=.5, post=.4, kw=[["seach", "each"], ["sown", "own"], ["son", "on"]])),
 ("say", "s104", H, "That's why household circuits are usually connected in parallel.", o(pre=.5, post=2.4, term=["household", "circuits"], kw=[["kwhouse", "household"], ["spar2", "parallel"]])),
 ("say", "s105", M, "Lights stay on, and the fridge stays cold!", o(pre=.45, post=.3, kw=[["sfridge", "fridge"], ["scold", "cold"]])),
 ("say", "s106", H, "And in a toy, put a switch in series with the bulb it should control.", o(pre=.5, post=.6, kw=[["stoy", "toy"], ["sswitch", "switch"], ["sctl", "control"]])),
 *card(1, "m101", "Electrical appliances in household circuits are usually connected in parallel.", M),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, this time LINE 3
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: a bulb that fuses has a broken filament.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: bulbs in series are joined on one path.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: removing one bulb always switches off all the others.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Only in series! In parallel, the other bulbs stay lit.", o(pre=.2, kw=[["strike", "only"], ["fixw", "parallel"]])),
 ("say", "n105", B, "Hmm. Not always. Only in series. Noted.", o(pre=.5)),
 ("say", "n106", P, "A gap in one path does not stop the flow of the current through the other paths.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card2(2, "m102", "When one bulb in parallel arrangement fuses or is removed,", "m102b", "the other bulbs remain lit as the circuit still forms a closed circuit.", B),
 # ---- THE ANSWER: card 1 lights; the robot, the broken filament ringed, both eyes dark, no dashes (OPEN); YOU +1, Basil +1; Pip: got it;
 #      card 3 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the other eye? Number one: it goes out too!", o(pre=.2, kw=[["anumber", "number"], ["a1", "one"], ["aout", "out"]])),
 ("say", "a102", H, "In series, the fused bulb leaves a gap. The circuit is open, so no current flows.", o(pre=.6, kw=[["afused", "fused"], ["agap", "gap"], ["aopen", "open"], ["acur", "current"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a104", P, "Um... one path, one gap, all dark. Got it.", o(pre=.5, post=.3)),
 *card2(3, "m103", "When one bulb in series arrangement fuses or is removed,", "m103b", "the other bulbs will not remain lit as the circuit forms an open circuit.", P),
 # ---- SAFE HANDS (README EP22-28, the script): the yellow ⚠ SAFE HANDS badge (Heart), then Momo by a wet towel
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Never open a socket or a light fitting. Leave it to an electrician.", o(pre=.2, post=.4, kw=[["fsafe", "safe"], ["fsock", "socket"], ["ffit", "fitting"], ["felec", "electrician"]])),
 ("say", "f102", M, "And water and electricity don't mix!", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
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
