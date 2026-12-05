"""script.py: P4 EP4 "Why Do Plant Parts Look So Different? | Cactus, Stems, Climbers, Roots | P4 Science", the second new-style
"TheOneApp, Explained" episode (about 4:52). Built line for line from the build-ready script (vault Plans/videos/P4-new/
p4_ep04_explained_script.md, 29 Nov 2026; the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live"). Modelled on P4 EP3 Explained (../p4ep03ex): the same hook, gag, pick, ZOOM IN!, ride, side by side, answer, card and close.
The cactus is a plain plant drawn in code (no face, no voice); no costumes; GLITCH in the one tape gag only.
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
KEYWORDS = ["Spine-like leaves", "Woody stem", "Climbers", "Storage roots"]

SEQ1 = [
 # ---- 0:00 THE HOOK: the taped-up cactus being watered, IS A CACTUS EVEN A PLANT? (Heart's voice in the first second)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "Plastic leaves? Water every day?", {"pre": .1, "post": .1, "kw": [["water", "water"]]}),
 ("say", "h002", H, "Is a cactus even a plant?", o(pre=.75, post=.2)),
 # ---- 0:05 THE ONE GLITCH GAG: he "installed" leaves (tape), Pip and Basil object, he pauses the watering and rolls off
 ("mark", "gin"), ("wait", .7),                                        # GLITCH rolls in with his tape roll and the can
 ("say", "g001", G, "Leaf blade: not found. So I installed some.", o(pre=.2, gap=.3, kw=[["installed", "installed"]])),
 ("mark", "tape"), ("wait", 1.0),                                      # SKRITCH! one more plastic leaf taped on
 ("say", "g002", P, "Um... you can't just tape leaves on!", o(pre=.2)),
 ("say", "g003", B, "And who waters a cactus every day?", o(pre=.45)),
 ("say", "g004", G, "...Watering: paused.", o(pre=.5, post=.2)),
 ("mark", "roll"), ("wait", 1.1),                                      # he sets the can down and rolls away (WHIRR!)
 # ---- 0:18 WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's find out what this cactus really is.", o(pre=.5, post=.5)),
 # ---- the one pick: which part makes a cactus's food?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "A cactus has no flat leaves. So which part makes its food?", o(pre=.5)),
 ("say", "l102b", H, "Its spines, its green stem, or its roots?", o(pre=.5, kw=[["c1", "spines"], ["c2", "green"], ["c3", "roots"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! The spines! They're all over it!", o(pre=.2)),
 ("say", "p102", P, "Two. The green stem. Green is a clue.", o(pre=.45)),
 ("say", "p103", B, "Three. Roots. Food comes from the soil. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the cactus on a plain backdrop; the plastic leaves peel off; one part at a time
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the cactus
 ("mark", "peel"), ("wait", 1.5),                                   # SKRITCH! x3: the plastic leaves peel off and drop away
 ("say", "z102", H, "A cactus lives in dry places. Look closely at its spines.", o(pre=.3, kw=[["dry", "dry"], ["spines", "spines"]])),
 ("say", "z103", H, "These spines are the cactus's leaves! They are spine-like leaves.", o(pre=.6, term=["spine-like leaves"], kw=[["sl", "spine-like"]])),
 ("say", "z104", M, "But WHY are its leaves so thin and pointy?", o(pre=.5)),
 ("say", "z105", H, "Spine-like leaves lose very little water. They reduce water loss.", o(pre=.5, kw=[["little", "little"], ["reduce", "reduce"]])),
 ("say", "z106", P, "Um... and they look very sharp.", o(pre=.5)),
 ("say", "z107", H, "They are! Sharp spines also protect the cactus from animals.", o(pre=.5, kw=[["protect", "protect"]])),
 ("say", "z108", H, "Now look at the stem. It's thick, and it's green.", o(pre=.6, kw=[["stem", "stem"], ["green", "green"]])),
 ("say", "z109", H, "In a cactus, the green stem makes the food, not the leaves.", o(pre=.6, kw=[["makes", "makes"]])),
 ("say", "z110", B, "The stem? Not the roots?", o(pre=.5)),
 ("say", "z111", H, "Here's inside a cactus stem. Not ours: a different cactus.", o(pre=.5, kw=[["inside", "inside"]])),
 ("say", "z112", H, "All this juicy flesh stores water.", o(pre=.6, kw=[["stores", "stores"]])),
 ("say", "z113", M, "But WHY doesn't it need water every day?", o(pre=.5, post=.3)),
 # ---- THE RIDE (camera move 2): shrink into a drop of water; root -> the thick green stem -> stored -> a spine: very little gets out
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop into a drop of water, everyone, and shrink!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: into the drop
 ("say", "r102", P, "Um... into a cactus? Mind the spines!", o(pre=.4)),
 ("say", "r103", H, "First stop: a root. Roots take in water from the soil.", o(pre=.5, **RIDE)),
 ("say", "r104", H, "Now up into the thick green stem. Look at all this space!", o(pre=.6, **RIDE)),
 ("say", "r105", B, "Whoa! It's like a giant water tank!", o(pre=.45)),
 ("say", "r106", H, "The cactus stores water in its thick stem, for the dry days.", o(pre=.5, kw=[["settle", "stores"]], **RIDE)),
 ("say", "r107", M, "Can we get out through a leaf?", o(pre=.5)),
 ("say", "r108", H, "Not easily. Spine-like leaves let out very little water.", o(pre=.5, kw=[["boink", "easily"]], **RIDE)),
 ("say", "r109", P, "So we're staying. Cosy!", o(pre=.45)),
 ("say", "r110", H, "A full water tank, and very little water lost.", o(pre=.5, **RIDE)),
 ("say", "r111", H, "That's why a cactus does not need water every day. Too much can make it rot.", o(pre=.6, post=.2, kw=[["rot", "rot"]])),
 ("mark", "pop"), ("wait", 1.1),                                    # POP! back to full size at the Help Desk
 # ---- SIDE BY SIDE: woody vs non-woody stems; climber vs creeper; storage roots (zoom + red trace + label)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "So, is the cactus the only plant with parts that look different?", o(pre=.2)),
 ("say", "s102", B, "Plants, line up!", o(pre=.45)),
 ("say", "s103", H, "This rain tree has a woody stem. It's hard and strong.", o(pre=.5, term=["woody stem"], kw=[["woody", "woody"]])),
 ("say", "s104", H, "This mint plant has a non-woody stem. It's soft, and it bends.", o(pre=.6, term=["non-woody stem"], kw=[["nonwoody", "non-woody"], ["bends", "bends"]])),
 ("say", "s105", M, "Trees and shrubs are woody. Some herbs, like mint, are not!", o(pre=.5)),
 ("say", "s106", H, "Next, two plants with weak, non-woody stems.", o(pre=.5)),
 ("say", "s107", H, "The butterfly pea is a climber. Its stem coils around the pole.", o(pre=.6, term=["climber"], kw=[["climber", "climber"], ["coils", "coils"]])),
 ("say", "s108", H, "It climbs higher, to get enough light to make food.", o(pre=.6, kw=[["light", "light"]])),
 ("say", "s109", P, "Um... and this one just lies on the ground?", o(pre=.5)),
 ("say", "s110", H, "The sweet potato plant is a creeper. It creeps along the ground.", o(pre=.5, term=["creeper"], kw=[["creeper", "creeper"], ["creeps", "creeps"]])),
 ("say", "s111", H, "It spreads its leaves out to get enough light.", o(pre=.6, kw=[["spreads", "spreads"]])),
 ("say", "s112", H, "Now let's look under the soil.", o(pre=.6, post=.2)),
 ("mark", "open"), ("wait", .7),                                    # SHHHK! the planter box opens like a window
 ("say", "s113", M, "A sweet potato! Snack time!", o(pre=.2)),
 ("say", "s114", H, "The sweet potato is a storage root. Some food made by the leaves is stored in it.", o(pre=.5, term=["storage root"], kw=[["sroot", "storage"], ["stored", "stored"]])),
 ("say", "s115", H, "A carrot is a storage root too.", o(pre=.6, kw=[["carrot", "carrot"]])),
 ("say", "s116", B, "Roots don't MAKE food. But storage roots store it!", o(pre=.5)),
 ("say", "s117", H, "Plant parts look different because they help plants live in different environments.", o(pre=.5, post=.4, kw=[["envs", "environments"]])),
 # ---- THE ANSWER: the pick and the score
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which part makes a cactus's food? Number two: its green stem!", o(pre=.2, kw=[["two", "two"]])),
 ("say", "a102", H, "Its spines are leaves that save water. Its roots take in water.", o(pre=.6, kw=[["roots", "roots"]])),
 ("say", "a103", H, "And yes, a cactus is a plant. It makes its own food.", o(pre=.6)),
 ("say", "a104", H, "Picked two? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a105", M, "Next time, I'm looking for green!", o(pre=.5)),
 ("say", "a106", B, "And I'll check what the roots really do.", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS (Basil reads, one sentence a line)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102", B, "Say it with me!", o(pre=.45)), ("wait", .8),
 ("say", "m103", B, "A cactus has spine-like leaves to reduce water loss. Its green stem makes food.", o(pre=.2)),
 ("say", "m104", B, "Trees and shrubs have woody stems. Some herbs have non-woody stems.", o(pre=.6)),
 ("say", "m105", B, "Climbers have weak stems that coil around structures to climb higher.", o(pre=.6)),
 ("say", "m106", B, "Storage roots, such as carrots and sweet potatoes, store food.", o(pre=.6, post=1.2)),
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
