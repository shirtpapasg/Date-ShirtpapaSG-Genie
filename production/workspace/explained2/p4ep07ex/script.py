"""script.py: P4 EP7 "Digestion Part 2: Small and Large Intestines | Where Does Food Go Next? | P4 Science", the fifth new-style
"TheOneApp, Explained" episode (about 3:50). Built line for line from the build-ready script (vault Plans/videos/P4-new/
p4_ep07_explained_script.md, 29 Nov 2026; the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live", later EP15). Modelled on P4 EP6 Explained (../p4ep06ex): the same hook, pick, ZOOM IN!, ride, side by side, answer, card and
close. No GLITCH (the hook's beat is Momo's chicken rice from EP6); no costumes; the see-through child is a code diagram (no voice).
The ride ends on Pip's "I think it's time to un-shrink!" and a POP! back to size in the gap after it (a sound-word, no new line).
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
KEYWORDS = ["Small intestine", "Large intestine", "Absorbed", "Undigested food"]

SEQ1 = [
 # ---- 0:00 THE HOOK: the food tube after the stomach stretched along the void deck, a glowing bit of food, WHERE DOES YOUR FOOD GO NEXT?
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "After the stomach...", {"pre": .1, "post": .1}),
 ("say", "h002", H, "where does your food go next?", o(pre=.6, post=.2)),
 # ---- a quick trio beat (no GLITCH): EP6's callback
 ("say", "m001", M, "Is my chicken rice still in there?", o(pre=.45)),
 ("say", "p001", P, "Um... some of it is!", o(pre=.45, post=.3)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's follow our food to the end of the tube.", o(pre=.5, post=.5)),
 # ---- the one pick: where is digested food absorbed into the blood?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "Where is digested food absorbed into the blood?", o(pre=.5)),
 ("say", "l102b", H, "The stomach, the small intestine, or the large intestine?", o(pre=.5, kw=[["c1", "stomach"], ["c2", "small"], ["c3", "large"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. The stomach. It does all the hard work. Obviously.", o(pre=.2)),
 ("say", "p102", P, "Two. The small intestine. Digestion finishes there.", o(pre=.45)),
 ("say", "p103", M, "Three! The large intestine! It's large, so it does the big job!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive into the belly; the small intestine, then the large intestine, lit, red-traced, labelled
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the belly
 ("say", "z102", H, "After the stomach, the food moves into the small intestine.", o(pre=.4, term=["small intestine"], kw=[["si", "small"]])),
 ("say", "z103", H, "It's a long, narrow tube, coiled up inside your belly.", o(pre=.6, kw=[["long", "long"], ["narrow", "narrow"], ["coiled", "coiled"]])),
 ("say", "z104", B, "Long? But it's called SMALL!", o(pre=.5)),
 ("say", "z105", H, "It's narrow, not short. It's much longer than you are tall!", o(pre=.5, kw=[["notshort", "short"], ["longer", "longer"]])),
 ("say", "z106", H, "More digestive juices mix in. Digestion is completed in the small intestine.", o(pre=.6, kw=[["juices", "juices"], ["completed", "completed"]])),
 ("say", "z107", H, "Then the digested food is absorbed into the blood, through its walls.", o(pre=.6, term=["absorbed"], kw=[["absorbed", "absorbed"], ["blood", "blood"], ["walls", "walls"]])),
 ("say", "z108", M, "But WHAT about the bits that can't be digested?", o(pre=.5)),
 ("say", "z109", H, "They move on, into the large intestine.", o(pre=.5, term=["large intestine"], kw=[["li", "large"]])),
 ("say", "z110", H, "The large intestine absorbs water from the undigested food.", o(pre=.6, kw=[["water", "water"], ["undig", "undigested"]])),
 ("say", "z111", P, "Um... and what's left after that?", o(pre=.5)),
 ("say", "z112", H, "What's left leaves the body as waste.", o(pre=.5, kw=[["waste", "waste"]])),
 # ---- THE RIDE ON A BIT OF FOOD (camera move 2): out of the stomach into the small intestine (SWOOSH!, WHEEE!, FIZZ!), the tiny bits into
 #      the blood, the vegetable skin into the large intestine (DRIP! DRIP!), POP! back to size
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop onto a bit of food, everyone, and shrink!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the bit at the stomach's exit
 ("say", "r102", P, "Um... where are we going?", o(pre=.4)),
 ("say", "r103", H, "Out of the stomach, into the small intestine.", o(pre=.5, kw=[["rsi", "small"]], **RIDE)),
 ("say", "r104", B, "It's a twisty slide!", o(pre=.45)),
 ("say", "r105", H, "Digestive juices finish the job. Our bit breaks into tiny digested bits.", o(pre=.5, kw=[["finish", "finish"], ["breaks", "breaks"]], **RIDE)),
 ("say", "r106", H, "The tiny bits pass through the wall, into the blood.", o(pre=.5, kw=[["pass", "pass"], ["rblood", "blood"]], **RIDE)),
 ("say", "r107", M, "Bye, little bits! Off you go!", o(pre=.45)),
 ("say", "r108", H, "We're on a piece of vegetable skin. It can't be digested.", o(pre=.5, kw=[["skin", "skin"], ["cant", "can't"]], **RIDE)),
 ("say", "r109", H, "So it moves on, into the wide large intestine.", o(pre=.5, kw=[["wide", "wide"]], **RIDE)),
 ("say", "r110", H, "Here, water is absorbed. Our piece gets drier.", o(pre=.5, kw=[["rwater", "water"], ["drier", "drier"]], **RIDE)),
 ("say", "r111", P, "Um... I think it's time to un-shrink!", o(pre=.45, post=.2)),
 ("mark", "pop"), ("wait", 1.1),                                    # POP! back to full size at the Help Desk
 # ---- SIDE BY SIDE: small and large (how wide), digested and undigested, the whole tube in order
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Let's put the two intestines side by side.", o(pre=.2)),
 ("say", "s102", H, "The small intestine is narrow and long. The large intestine is wide and shorter.", o(pre=.6, kw=[["snarrow", "narrow"], ["swide", "wide"]])),
 ("say", "s103", B, "So the names are about how wide they are!", o(pre=.5)),
 ("say", "s104", H, "Digested food is absorbed into the blood in the small intestine.", o(pre=.5, kw=[["sdig", "digested"], ["sblood", "blood"]])),
 ("say", "s105", H, "Undigested food moves on. The large intestine absorbs its water.", o(pre=.6, kw=[["sundig", "undigested"], ["swater", "water"]])),
 ("say", "s106", H, "Now the whole digestive system, from start to end.", o(pre=.6, kw=[["whole", "whole"], ["send", "end"]])),
 ("say", "s107", M, "Mouth, gullet, stomach, small intestine, large intestine!", o(pre=.5, kw=[["k1", "mouth"], ["k2", "gullet"], ["k3", "stomach"], ["k4", "small"], ["k5", "large"]])),
 ("say", "s108", P, "One long tube, five parts. Every part has a job!", o(pre=.5, post=.3)),
 # ---- THE ANSWER: the pick and the score
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, where is digested food absorbed into the blood? Number two: the small intestine!", o(pre=.2, kw=[["two", "two"], ["asi", "small"]])),
 ("say", "a102", H, "The stomach breaks food down. The large intestine absorbs water.", o(pre=.6, kw=[["asto", "stomach"], ["ali", "large"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "So large doesn't mean the biggest job!", o(pre=.5)),
 ("say", "a105", B, "Well, the stomach still did a big job.", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS (Basil reads, one sentence a line)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102", B, "Say it with me!", o(pre=.45)), ("wait", .6),
 ("say", "m103", B, "Digestion is completed in the small intestine.", o(pre=.2)),
 ("say", "m104", B, "The digested food is absorbed into the blood in the small intestine.", o(pre=.6)),
 ("say", "m105", B, "The large intestine absorbs water from the undigested food.", o(pre=.6)),
 ("say", "m106", B, "The undigested food leaves the body as waste.", o(pre=.6, post=1.0)),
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
