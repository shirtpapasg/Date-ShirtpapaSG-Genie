"""script.py: P5 EP19 "The Circulatory System: Heart, Blood Vessels, Blood | What Is Your Heart Pumping? | P5 EP19", the NEW TheOneApp,
Explained episode for P5 EP19 (3 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 19): a NEW upload, and in the app a NEW
entry no: 19 right after no. 18 on the 'Respiratory System' shelf (never an 'NB' entry). Built line for line from the build-ready script
(vault Plans/videos/P5-new/p5_ep19_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end, cards never back to
back): the cold open on the school field before PE (Basil on the bench takes huge deep breaths, his water bottle and sandwich pushed away
along the bench (HUFF!): "Deep breaths only. Blood carries only oxygen, so no water needed. Obviously."; Pip and Momo have come in; Heart:
"Hello, I'm Heart! Hmm... what is your heart pumping? Let's investigate!"); FOUR Mark Sentence cards, each ALONE (card 1 after the ZOOM IN!;
card 2 in the ride straight after "Blood flows from the lungs to the heart."; card 3 in the ride straight after Momo's "Ooh! We are at a leg
muscle!"; card 4 after the ride); the spot the mistake on PIP's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 1 (EP16
line 2, EP17 line 3, EP18 line 2): "The lungs pump blood around the body." -> "The heart pumps blood around the body."; the two correct lines
from the episode's own words (line 2: the script's line 1, "The heart, blood vessels and blood make up the circulatory system."; line 3,
written at build time: card 2's "Blood flows from the lungs to the heart."; neither gives the pick away); Momo reads the mark sentence strip
(4.10, as the script); THE PAYOFF (a short WIDE on the bench: Basil drinks from his water bottle (GULP!); then the MEDIUM with his sandwich, a
bite out of it: "So THAT's how! Oxygen, digested food and water, all carried by the blood!"); the like and subscribe line after "Now you
know!". No GLITCH; no costumes; no guest (the body outline, the heart and the blood vessels are code art); the buddies wear no items. The ride
uses the shared SHRINK / POP! transition kit (../transitions.js), style "flow" (Flow Rush: the theme map's style for plant and human systems;
the script names none), tint "blood" if the kit has it, else "water".
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script had Basil read all four): card 1
(4.8, "The human circulatory system is made up of heart, blood vessels and blood.") PIP (he asked in the ZOOM IN! just before: "Um... is it
about the size of my fist?"); card 2 (4.9 a, "Blood flows from the lungs to the heart.") BASIL (he found out in the ride just before: "Red
walls. A red river. Obviously." and the drop flowed from the lungs into the heart; he had thought blood is only for breathing); card 3 (4.9 b,
"Blood is then pumped by the heart to the rest of the body through the blood vessels.") MOMO (just before the card: "Ooh! We are at a leg
muscle!"); card 4 (4.9 c, "From these body parts, the blood then flows back to the heart.") PIP (just before: "Um... round and round! Time to
go!"). Never Heart.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 19 (TheOneApp spell-words.js), in the order first said (the shelf pops in that
order and the read-along reads it in the same order): BLOOD (o001, Basil's "Blood" in the cold open), HEART (h005, at "your heart" in Heart's
question, never at his name), DIGESTED FOOD (l103), CIRCULATORY SYSTEM (z101), BLOOD VESSELS (z101), PUMPS (z103, at "pumps blood"). (The
script lists HEART before BLOOD, but BLOOD is said first, in Basil's first line; the shelf and the read-along follow the order first said.)
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s): a102 / a102b.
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
KEYWORDS = ["Blood", "Heart", "Digested food", "Circulatory system", "Blood vessels", "Pumps"]   # = the P5 spelling list 19 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the school field before PE; Basil on the bench takes huge deep breaths (HUFF!), his water bottle and sandwich
 #      pushed away along the bench; WHAT IS YOUR HEART PUMPING? from the first frame; Pip and Momo have come in (a cut); Heart arrives.
 #      BLOOD pops at Basil's "Blood", HEART at "your heart" in Heart's question.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", B, "Deep breaths only. Blood carries only oxygen, so no water needed. Obviously.", {"pre": .2, "post": .9, "kw": [["kwblood", "blood"], ["ooxy", "oxygen"], ["owater", "water"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! I breathe in air, so my blood carries air!", o(pre=.45, kw=[["oair", "air", 1]])),
 ("say", "o004", P, "Um... what about your lunch?", o(pre=.45, post=.3, kw=[["olunch", "lunch"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what is your heart pumping? Let's investigate!", o(pre=.3, post=2.4, kw=[["kwheart", "heart", 1], ["hinv", "investigate"]])),
 # ---- the one pick: what does blood carry to every part of your body?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "What does blood carry to every part of your body?", o(pre=.5, post=.4, kw=[["lcarry", "carry"], ["lpart", "part"]])),
 ("say", "l103", H, "Oxygen, digested food and water? Air? Or only oxygen?", o(pre=.5, post=2.4, term=["digested"], kw=[["c1", "oxygen"], ["kwdf", "digested"], ["c2", "air"], ["c3", "only"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 2, Basil 3, Pip 1: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "Two! Air! We breathe it in, so the blood carries it!", o(pre=.2)),
 ("say", "p102", B, "Three. Only oxygen. Blood is for breathing. Obviously.", o(pre=.45)),
 ("say", "p103", P, "One. Um... food too? Our toes need to eat.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the body outline (CIRCULATORY SYSTEM and BLOOD VESSELS pop); the trio by the big outline; ZOOM IN! (the dive
 #      onto the chest); the maroon heart lit (THUMP-THUMP!; PUMPS pops); Pip: the size of my fist?; the blood vessels lit, branching to the
 #      fingers and toes; one blood vessel cut away: the blood flowing inside; card 1 (Pip)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Meet the circulatory system: the heart, the blood vessels and the blood.", o(pre=.2, post=2.4, term=["circulatory"], kw=[["kwcs", "circulatory"], ["zheart", "heart"], ["kwbv", "vessels"], ["zblood", "blood", 1]])),
 ("say", "z102", H, "Let's look closer. ZOOM IN!", o(pre=.5, post=.1, kw=[["zcloser", "closer"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the chest
 ("say", "z103", H, "First, the heart, in your chest. It is a strong muscle that pumps blood.", o(pre=.4, post=2.4, term=["pumps"], kw=[["zchest", "chest"], ["zmuscle", "muscle"], ["kwpumps", "pumps"]])),
 ("say", "z104", P, "Um... is it about the size of my fist?", o(pre=.45, post=.3, kw=[["zfist", "fist"]])),
 ("say", "z105", H, "About that size! Next, blood vessels: tubes that reach every part of the body.", o(pre=.45, post=.3, kw=[["znext", "next"], ["ztubes", "tubes"], ["zevery", "every"]])),
 ("say", "z106", H, "And the blood, which flows inside them.", o(pre=.45, post=.3, kw=[["zflows", "flows"]])),
 *card(1, "m101", "The human circulatory system is made up of heart, blood vessels and blood.", P),
 # ---- THE RIDE: A DROP OF BLOOD GOES ROUND (camera move 2): the body outline with the loop arrows; the Flow Rush shrink into a blood vessel
 #      at the lungs; on a red drop (SPLOOSH!; Basil: a red river); at the lungs: oxygen in, carbon dioxide out (arrows and words); into the
 #      heart (THUMP-THUMP!); card 2 (Basil); out to a leg (WHOOSH!); the leg muscle (riders hop off and on); card 3 (Momo); back, darker red, to
 #      the heart and the lungs (WHEEE!); Pip: round and round!; the Flow Rush POP! back; card 4 (Pip)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a drop of blood!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Red walls. A red river. Obviously.", o(pre=.4, kw=[["rriver", "river"]])),
 ("say", "r103", H, "At the lungs, the blood takes in oxygen, and carbon dioxide is removed.", o(pre=.5, post=.4, kw=[["rlungs", "lungs"], ["roxy", "oxygen"], ["rco2", "carbon"], ["rremoved", "removed"]])),
 ("say", "r104", H, "Blood flows from the lungs to the heart.", o(pre=.5, post=.4, kw=[["rflows", "flows"], ["rtoheart", "heart"]])),
 *card(2, "m102", "Blood flows from the lungs to the heart.", B),
 ("say", "r105", H, "Then the heart pumps it through the blood vessels to the rest of the body.", o(pre=.4, post=.3, kw=[["rpumps", "pumps"], ["rrest", "rest"]])),
 ("say", "r106", M, "Ooh! We are at a leg muscle!", o(pre=.45, post=.3, kw=[["rleg", "leg"]])),
 *card(3, "m103", "Blood is then pumped by the heart to the rest of the body through the blood vessels.", M),
 ("say", "r107", H, "From the body, the blood flows back to the heart, which pumps it to the lungs again.", o(pre=.4, post=.3, kw=[["rback", "back"], ["rlungs2", "lungs"], ["ragain", "again"]])),
 ("say", "r108", P, "Um... round and round! Time to go!", o(pre=.45, post=.4, kw=[["rround", "round"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(4, "m104", "From these body parts, the blood then flows back to the heart.", P),
 # ---- SIDE BY SIDE: blood leaving the lungs and blood coming back from the body (two blood vessels close; the riders counted; both red)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: blood leaving the lungs, and blood coming back from the body.", o(pre=.2, post=.4, kw=[["sside", "side"], ["slungs", "lungs"], ["sbody", "body"]])),
 ("say", "s102", H, "From the lungs, it has more oxygen. From the body, it has more carbon dioxide.", o(pre=.5, post=.4, kw=[["smoreo", "oxygen"], ["smorec", "carbon"]])),
 ("say", "s103", H, "Both have both gases, in different amounts. And both are red!", o(pre=.5, post=.4, kw=[["sboth", "gases"], ["samounts", "amounts"], ["sred", "red"]])),
 ("say", "s104", B, "Same blood. A different load. Noted.", o(pre=.3, post=.3, kw=[["sload", "load"]])),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 1: "The lungs pump blood around the body."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: the lungs pump blood around the body.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: the heart, blood vessels and blood make up the circulatory system.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: blood flows from the lungs to the heart.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The heart pumps blood! In the lungs, oxygen enters the blood.", o(pre=.2, kw=[["strike", "heart"], ["fixw", "pumps"], ["nlungs", "lungs"]])),
 ("say", "n105", P, "Um... oops. Heart, not lungs.", o(pre=.5)),
 ("say", "n106", M, "The heart pumps blood to different parts of the body.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; a blood vessel with its labelled riders; YOU +1, Pip +1; Momo: oxygen, not air
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what does blood carry to every part of your body? Number one: oxygen, digested food and water!", o(pre=.2, kw=[["anumber", "number"], ["a1", "one"], ["aoxy", "oxygen"], ["afood", "food"], ["awater", "water"]])),
 ("say", "a102", H, "And it carries carbon dioxide away.", o(pre=.6, kw=[["aco2", "carbon"], ["aaway", "away"]])),
 ("say", "a102b", H, "Blood carries oxygen, one gas from the air, not the air itself.", o(pre=.4, kw=[["agas", "gas"], ["anotair", "itself"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a104", M, "Ooh. Oxygen, not air. Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: a short WIDE on the bench: Basil drinks from his water bottle (GULP!); then the MEDIUM: his sandwich, a bite out of it
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! Oxygen, digested food and water, all carried by the blood!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yfood", "food"], ["ywater", "water"], ["yblood", "blood"]])),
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
