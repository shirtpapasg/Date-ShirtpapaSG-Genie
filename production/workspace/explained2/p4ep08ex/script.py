"""script.py: P4 EP8 "What Is Matter? Has Mass, Occupies Space | Is Air Matter? | P4 Science", the sixth new-style "TheOneApp,
Explained" episode (about 3:41). Built line for line from the build-ready script (vault Plans/videos/P4-new/p4_ep08_explained_script.md,
29 Nov 2026; the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live", later EP15).
Modelled on P4 EP7 Explained (../p4ep07ex): the same hook, pick, ZOOM IN!, ride, side by side, answer, card and close. GLITCH for the ONE
scan gag only ("Contents: nothing.": the misconception the episode busts; he never returns); no costumes; no guest.
The ride ends on Pip's "Abandon tissue!" and a POP! back to size in the gap after it (a sound-word, no new line).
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
KEYWORDS = ["Matter", "Mass", "Occupies space", "Air"]

SEQ1 = [
 # ---- 0:00 THE HOOK: the cup upside down under water, a dry tissue inside, IS THIS CUP EMPTY? (Heart's voice at 0.3 s)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "This cup looks empty.", {"pre": .1, "post": .1}),
 ("say", "h002", H, "But is it really empty?", o(pre=.6, post=.2)),
 # ---- THE ONE GLITCH GAG: he scans the dry cup ("Contents: nothing."), Pip objects, he cannot detect air and rolls off rescanning
 ("mark", "gin"), ("wait", .5),                                        # GLITCH rolls in beside the dry cup (BEEP-BOOP!)
 ("say", "g001", G, "Scan complete. Cup: empty. Contents: nothing.", o(pre=.2, gap=.3, kw=[["nothing", "nothing"]])),
 ("say", "g002", P, "Um... it's full of air!", o(pre=.45)),
 ("say", "g003", G, "Air: not detected. ...Rescanning.", o(pre=.45, post=.1, gap=.3, kw=[["rescan", "rescanning"]])),
 ("mark", "roll"), ("wait", 1.1),                                      # he rolls away, still scanning (WHIRR!)
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's test whether air is something.", o(pre=.5, post=.5)),
 # ---- the one pick: the cup pushed upside down into water: the tissue gets wet, floats out, or stays dry?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "We push the cup, upside down, straight into the water.", o(pre=.5, kw=[["push", "push"]])),
 ("say", "l102b", H, "What happens to the tissue? Wet, floats out, or dry?", o(pre=.5, kw=[["c1", "wet"], ["c2", "floats"], ["c3", "dry"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. It gets wet. Water goes everywhere.", o(pre=.2)),
 ("say", "p102", B, "Two. It floats out. Obviously.", o(pre=.45)),
 ("say", "p103", M, "Three! It stays dry. I think something's in that cup!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive to the cup; what matter is; the bump; block and water; the air in the cup, lit, red-traced
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive to the cup
 ("say", "z102", H, "First, what is matter?", o(pre=.4, term=["matter"], kw=[["matter", "matter"]])),
 ("say", "z103", H, "Matter is anything that has mass and occupies space.", o(pre=.6, term=["mass", "occupies space"], kw=[["mass", "mass"], ["occupies", "occupies"]])),
 ("say", "z104", M, "But WHAT does occupies space mean?", o(pre=.5)),
 ("say", "z105", H, "It means it takes up space. Two things can't be in the same space at once.", o(pre=.5, kw=[["takes", "takes"], ["twothings", "two"], ["once", "once"]])),
 ("say", "z106", H, "A wooden block is matter. So is water.", o(pre=.6, kw=[["wooden", "wooden"], ["zwater", "water"]])),
 ("say", "z107", B, "And air? You can't even see it!", o(pre=.5)),
 ("say", "z108", H, "Look closely at the cup.", o(pre=.5, kw=[["look", "look"]])),
 ("say", "z109", H, "The water stops near the rim. Something is already inside.", o(pre=.5, kw=[["rim", "rim"], ["already", "already"]])),
 ("say", "z110", H, "It's air! The air occupies space, so the water can't get in.", o(pre=.6, term=["air"], kw=[["air", "air"], ["zocc", "occupies"]])),
 ("say", "z111", P, "Um... so the tissue stays dry!", o(pre=.5)),
 ("say", "z112", M, "But does air have mass too?", o(pre=.5)),
 # ---- THE RIDE INTO THE AIR IN THE CUP (camera move 2): on the dry tissue inside the air pocket; the wobbly water floor; the tilt (CREAK!),
 #      the escaping bubble (BLOOP!), the water rushes in (SPLOOSH!), POP! back to size
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, into the air in the cup!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: into the air pocket
 ("say", "r102", P, "Um... are we inside the bubble?", o(pre=.4)),
 ("say", "r103", H, "We're inside the air. Look down at the water.", o(pre=.5, kw=[["down", "down"]], **RIDE)),
 ("say", "r104", B, "The water's trying to come up, but it can't!", o(pre=.45)),
 ("say", "r105", H, "The air takes up this space, so the water stays out.", o(pre=.5, kw=[["rtakes", "takes"], ["stays", "stays"]], **RIDE)),
 ("say", "r106", H, "Now let's tilt the cup, just a little.", o(pre=.5, kw=[["tilt", "tilt"]], **RIDE)),
 ("say", "r107", M, "A bubble is escaping!", o(pre=.45)),
 ("say", "r108", H, "The air leaves, and the water takes its space.", o(pre=.5, kw=[["leaves", "leaves"], ["wtakes", "takes"]], **RIDE)),
 ("say", "r109", P, "The tissue's getting wet! Abandon tissue!", o(pre=.45, post=.2)),
 ("mark", "pop"), ("wait", 1.1),                                    # POP! back to full size at the Help Desk
 # ---- SIDE BY SIDE: air has mass (the balance, a flat ball and a pumped ball); what is not matter (a book, its shadow, the light)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Does air have mass? Here's a balance, and two balls.", o(pre=.2, kw=[["balance", "balance"]])),
 ("say", "s102", H, "One ball is flat. The same kind of ball is pumped full of air.", o(pre=.6, kw=[["flat", "flat"], ["pumped", "pumped"]])),
 ("say", "s103", M, "The pumped one goes down!", o(pre=.5)),
 ("say", "s104", H, "The air inside has mass. Air is matter!", o(pre=.5, kw=[["hasmass", "mass"], ["ismatter", "matter"]])),
 ("say", "s105", H, "Now a book, and its shadow.", o(pre=.6, kw=[["book", "book"], ["shadow", "shadow"]])),
 ("say", "s106", H, "The book has mass and occupies space. The shadow and the light do not.", o(pre=.6, kw=[["bmass", "mass"], ["sshadow", "shadow"], ["light", "light"]])),
 ("say", "s107", B, "My shadow follows me everywhere, and it's not even matter?", o(pre=.5)),
 ("say", "s108", H, "Light and shadows have no mass and take up no space.", o(pre=.5, kw=[["nomass", "mass"], ["nospace", "space"]])),
 # ---- THE ANSWER: the pick and the score
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the tissue? Number three: it stays dry!", o(pre=.2, kw=[["three", "three"], ["adry", "dry"]])),
 ("say", "a102", H, "The air in the cup occupies space, so the water cannot fill the cup.", o(pre=.6, kw=[["aocc", "occupies"], ["cannot", "cannot"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "So air isn't nothing. It's matter!", o(pre=.5)),
 ("say", "a105", B, "I knew something was in there.", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS (Momo reads, one sentence a line)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102", M, "Say it with me!", o(pre=.45)), ("wait", .6),
 ("say", "m103", M, "Matter is anything that has mass and occupies space.", o(pre=.2)),
 ("say", "m104", M, "Air is matter. It has mass and occupies space.", o(pre=.6)),
 ("say", "m105", M, "The air in the cup occupies space, so the water cannot enter the cup.", o(pre=.6)),
 ("say", "m106", M, "Light and shadows are not matter.", o(pre=.6, post=1.0)),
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
