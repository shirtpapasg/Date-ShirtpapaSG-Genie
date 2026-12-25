"""script.py: P4 EP6 "Digestion Part 1: Mouth, Gullet and Stomach | Where Does Digestion Begin? | P4 Science", the fourth new-style
"TheOneApp, Explained" episode (about 4:02). Built line for line from the build-ready script (vault Plans/videos/P4-new/
p4_ep06_explained_script.md, 29 Nov 2026; the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live"). Modelled on P4 EP5 Explained (../p4ep05ex): the same hook, pick, ZOOM IN!, ride, side by side, answer, card and close.
No GLITCH (the hook's beat is Momo's chicken rice, which the episode follows); no costumes; the see-through child is a code diagram (no voice).
One change of form only: Heart's "That's next time's ride! POP!" is laid as two lines (r112, r113: the same words) so the POP! back to
size is its own shot after a gap (cuts only between lines).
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
        k = slug(w); out += [("say", "hk_" + k, H, w + ".", {"pre": 0}), ("unison", "uk_" + k, w + ".", {"pre": .25, "post": .4, "quiet": True})]
    return out + [("say", "h864", H, "Well done!", {"pre": .2, "post": .7})]
NYK = [("scene", "nyk"),
 ("unison", "u1300", "Say it with us!", {"pre": .7}), ("wait", .8),
 ("say", "h1304a", H, "Ready?", {"pre": 0}),
 ("say", "h1304o", H, "One!", {"pre": .45}),
 ("say", "h1304t", H, "two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 ("wait", 4.0)]
KEYWORDS = ["Digestion", "Saliva", "Gullet", "Stomach"]

SEQ1 = [
 # ---- 0:00 THE HOOK: a spoonful of chicken rice flying at the see-through child, WHERE DOES DIGESTION BEGIN? (Heart in the first second)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "One spoonful of chicken rice.", {"pre": .1, "post": .1}),
 ("say", "h002", H, "Where does digestion begin?", o(pre=.6, post=.2)),
 # ---- a quick trio beat (no GLITCH): Momo with her plate of chicken rice
 ("say", "m001", M, "Can I eat while we learn?", o(pre=.45)),
 ("say", "p001", P, "Um... only if you chew well!", o(pre=.45, post=.3)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's follow our food, one stop at a time.", o(pre=.5, post=.5)),
 # ---- the one pick: where does digestion begin?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "Where does digestion begin?", o(pre=.5)),
 ("say", "l102b", H, "In the stomach, in the gullet, or in the mouth?", o(pre=.5, kw=[["c1", "stomach"], ["c2", "gullet"], ["c3", "mouth"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! The stomach! That's where food gets digested!", o(pre=.2)),
 ("say", "p102", P, "Two. The gullet. Food is swallowed first.", o(pre=.45)),
 ("say", "p103", B, "Three. The mouth. Food goes in there first. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive into the mouth; what digestion is; then the mouth's parts, one at a time, lit, red-traced, labelled
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the mouth
 ("say", "z102", H, "First, what is digestion?", o(pre=.4, kw=[["dword", "digestion"]])),
 ("say", "z103", H, "Digestion is the breaking down of food into simpler substances that can be absorbed into the blood.", o(pre=.6, term=["digestion"], kw=[["brk", "breaking"], ["simp", "simpler"], ["absorb", "absorbed"], ["blood", "blood"]])),
 ("say", "z104", M, "But WHY can't my blood just take the chicken rice?", o(pre=.5)),
 ("say", "z105", H, "The pieces are far too big. They must be broken down first.", o(pre=.5, kw=[["toobig", "big"], ["broken", "broken"]])),
 ("say", "z106", H, "Now the mouth. The teeth cut and grind food into smaller pieces.", o(pre=.6, kw=[["mouth", "mouth"], ["teeth", "teeth"], ["grind", "grind"]])),
 ("say", "z107", H, "Saliva is a digestive juice. It softens the food.", o(pre=.6, term=["saliva"], kw=[["saliva", "saliva"], ["softens", "softens"]])),
 ("say", "z108", H, "Saliva also starts to digest the food. Digestion begins in the mouth!", o(pre=.6, kw=[["starts", "starts"], ["begins", "begins"]])),
 ("say", "z109", P, "Um... so my spit is doing science?", o(pre=.5)),
 ("say", "z110", H, "It is! The tongue mixes the food with saliva and rolls it into a ball.", o(pre=.5, kw=[["tongue", "tongue"], ["tmix", "mixes"], ["rolls", "rolls"]])),
 ("say", "z111", M, "But WHERE does the ball go next?", o(pre=.5)),
 # ---- THE RIDE ON A BITE OF CHICKEN RICE (camera move 2): the tongue pushes the bite back (GULP!) -> the gullet (SQUEEZE!) -> the stomach (SPLOOSH!, CHURN!)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop onto a bite of chicken rice, everyone, and shrink!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the bite
 ("say", "r102", P, "Um... are we sure about this?", o(pre=.4)),
 ("say", "r103", H, "The tongue pushes us to the back of the mouth. Swallow!", o(pre=.5, kw=[["pushes", "pushes"], ["swallow", "swallow"]], **RIDE)),
 ("say", "r104", H, "This is the gullet: a tube from the mouth to the stomach.", o(pre=.5, term=["gullet"], kw=[["gullet", "gullet"], ["tube", "tube"]], **RIDE)),
 ("say", "r105", B, "It's squeezing us down! Like toothpaste!", o(pre=.45)),
 ("say", "r106", H, "Its muscles squeeze the food down. No digestion takes place in the gullet.", o(pre=.5, kw=[["squeeze", "squeeze"], ["nodig", "no"]], **RIDE)),
 ("say", "r107", H, "Next stop: the stomach!", o(pre=.5, kw=[["stomach", "stomach"]], **RIDE)),
 ("say", "r108", M, "It's churning! Like a washing machine!", o(pre=.45)),
 ("say", "r109", H, "The stomach mixes the food with digestive juices.", o(pre=.5, kw=[["smix", "mixes"], ["juices", "juices"]], **RIDE)),
 ("say", "r110", H, "Digestion continues here. The food is broken down even more.", o(pre=.5, kw=[["continues", "continues"], ["more", "more"]], **RIDE)),
 ("say", "r111", P, "And where does the food go after the stomach?", o(pre=.45)),
 ("say", "r112", H, "That's next time's ride!", o(pre=.5, post=.3)),
 ("say", "r113", H, "POP!", o(pre=.6, post=.2)),
 ("mark", "pop"), ("wait", .9),                                     # back to full size at the Help Desk
 # ---- SIDE BY SIDE: two tubes in the neck (GULLET vs WINDPIPE), and why we chew (one big cube vs eight small cubes)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "In your neck, there are two tubes, side by side.", o(pre=.2, kw=[["tubes", "tubes"]])),
 ("say", "s102", H, "The gullet carries food to the stomach. The windpipe carries air.", o(pre=.6, kw=[["sgul", "gullet"], ["swind", "windpipe"]])),
 ("say", "s103", P, "So never talk or laugh with food in your mouth!", o(pre=.5)),
 ("say", "s104", H, "Yes! Food could go down the wrong tube.", o(pre=.5, kw=[["wrong", "wrong"]])),
 ("say", "s105", H, "Now, why chew? Here's one big cube of food.", o(pre=.6, kw=[["cube", "cube"]])),
 ("say", "s106", H, "Cut it into eight small cubes. Now count the outside squares.", o(pre=.5, kw=[["cut", "cut"], ["count", "count"]])),
 ("say", "s107", M, "Forty-eight! Twice as many!", o(pre=.45)),
 ("say", "s108", H, "Smaller pieces have more surfaces for the digestive juices to work on.", o(pre=.5, kw=[["surfaces", "surfaces"], ["sjuice", "juices"]])),
 ("say", "s109", B, "So chewing makes digestion faster!", o(pre=.45, post=.3)),
 # ---- THE ANSWER: the pick and the score
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, where does digestion begin? Number three: the mouth!", o(pre=.2, kw=[["three", "three"], ["amouth", "mouth"]])),
 ("say", "a102", H, "Saliva starts to digest the food. The stomach continues the job.", o(pre=.6, kw=[["asal", "saliva"], ["acont", "continues"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "So the stomach isn't the start!", o(pre=.5)),
 ("say", "a105", B, "Mouth first. Obviously.", o(pre=.45)),
 ("say", "a106", M, "Now, chew, chew, chew...", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS (Pip reads, one sentence a line)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102", P, "Say it with me!", o(pre=.45)), ("wait", .6),
 ("say", "m103", P, "Digestion is the breaking down of food into simpler substances that can be absorbed into the blood.", o(pre=.2)),
 ("say", "m104", P, "Digestion begins in the mouth.", o(pre=.6)),
 ("say", "m105", P, "The gullet moves food from the mouth to the stomach. No digestion takes place in the gullet.", o(pre=.6)),
 ("say", "m106", P, "The stomach mixes the food with digestive juices.", o(pre=.6)),
 ("say", "m107", P, "Chewing breaks food into smaller pieces, so the digestive juices can work faster.", o(pre=.6, post=1.0)),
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
