"""script.py: P5 EP21 "Systems Working Together: Heart Rate, Breathing Rate | Why Does Your Heart Race at PE? | P5 EP21", the NEW TheOneApp,
Explained episode for P5 EP21 (4 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 21): a NEW upload, and in the app a NEW
entry no: 21 right after no. 20 on the 'Respiratory System' shelf (never an 'NB' entry). Built line for line from the build-ready script
(vault Plans/videos/P5-new/p5_ep21_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at the
foot of a steep park hill path (Momo on a bench, a paw on her wrist, checking her pulse; THUMP... THUMP...; WHY DOES YOUR HEART RACE AT PE?
from the first frame; Pip and Basil have come in; Heart: "Hello, I'm Heart! Hmm... why does your heart race at PE? Let's investigate!");
FOUR Mark Sentence cards, each ALONE (card 1 after the ZOOM IN!, card 2 after the ride, card 3 after the side by side, card 4 after the
answer); the spot the mistake on BASIL's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 3 this time (EP20 line 2, EP19
line 1): "The heart beats faster to pump more air to the muscles." -> "The heart beats faster to pump more blood to the muscles."; line 1
the script's ("the more vigorous an activity, the higher the breathing rate"), line 2 written at build time from the side by side ("The
respiratory system takes in oxygen and gives out carbon dioxide."; it gives nothing of the pick away); Pip reads the mark sentence strip
(4.10's second sentence, as the script); THE PAYOFF (the top of the hill path, a cut: Momo puffing happily on the bench at the top, her paw
on her wrist: THUMP-THUMP-THUMP!: "So THAT's how! Up the hill, my heart rate went higher, not lower. Phew!"); the like and subscribe line
after "Now you know!". No GLITCH; no costumes; no guest (the pupils in PE attire, the hill and the charts are code art; the pupils never
speak); the buddies wear no items and never run, march or jump. The ride uses the shared SHRINK / POP! transition kit (../transitions.js),
style "flow" (Flow Rush: the theme map's style for plant and human systems; the script names none), tint "blood" (a ride in the blood).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Momo read all four):
card 1 (4.12 a, "Vigorous activities can cause our heart rate and breathing rate to increase.") PIP (he picked "the same" and found "the
bars keep climbing!" just before); card 2 (4.12 b, "This is because the body needs more oxygen and digested food.") BASIL (he worked out
the deliveries in the ride: "Faster heart. Faster deliveries. Noted."); card 3 (4.13, "The human systems need to work together for the
human body to work well.") MOMO ("Three systems, one team!"); card 4 (4.14, "The more vigorous an activity, the higher the heart rate.")
MOMO (her wrong pick, just put right: "Tired legs need more, not less. Got it."). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 21 (TheOneApp spell-words.js), in the order first said (the shelf pops in that
order and the read-along reads it in the same order): HEART RATE (l103, the pick), BREATHING RATE (z102), VIGOROUS (z108), DIGESTIVE SYSTEM
(s102), RESPIRATORY SYSTEM (s103), CIRCULATORY SYSTEM (s104). No key word is said in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
"PE" needs no respelling: Kokoro says it "pee-ee" (checked with its phonemizer); the aligner gets "pe" in EXTRA.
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
KEYWORDS = ["Heart rate", "Breathing rate", "Vigorous", "Digestive system", "Respiratory system", "Circulatory system"]   # = the P5 spelling list 21 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the foot of a steep park hill path: Momo on a bench, a paw on her wrist (THUMP... THUMP...), smiling up at the
 #      hill; WHY DOES YOUR HEART RACE AT PE? from the first frame; Pip and Basil have come in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "The hill path, please! Tired legs rest, so my heart slows right down. So relaxing!", {"pre": .2, "post": .5, "kw": [["ohill", "hill"], ["orest", "rest"], ["oslow", "slows"], ["orelax", "relaxing"]]}),
 ("say", "o002", P, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Relaxing? Up THAT hill?", o(pre=.45, kw=[["othat", "that"]])),
 ("say", "o004", P, "Um... same heart, same speed, surely?", o(pre=.45, post=.3, kw=[["osame", "same"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... why does your heart race at PE? Let's investigate!", o(pre=.3, post=1.2, kw=[["hheart", "heart", 1], ["hinv", "investigate"]])),
 # ---- the one pick: walking on flat ground, then up a steep hill: the heart rate?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "The same pupil walks on flat ground, then walks up a steep hill.", o(pre=.5, post=.4, kw=[["lflat", "flat"], ["lsteep", "steep"]])),
 ("say", "l103", H, "On the hill, what happens to the heart rate?", o(pre=.5, post=2.4, term=["heart", "rate"], kw=[["kwhr", "heart"]])),
 ("say", "l104", H, "Does it stay the same, go higher, or go lower?", o(pre=.5, post=.4, kw=[["c1", "same"], ["c2", "higher"], ["c3", "lower"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Momo 3, Basil 2: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... the same? It's the same heart.", o(pre=.2)),
 ("say", "p102", M, "Three! Lower! The legs get tired and rest!", o(pre=.45)),
 ("say", "p103", B, "Two. Higher. Uphill is harder work. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the pulse at a wrist (heart rate: beats a minute); a chest rising and falling (BREATHING RATE pops); the trio
 #      by the screen of three pupils; ZOOM IN! (the dive onto the readings); sitting, marching, jumping: the bars rise; Pip: the bars keep
 #      climbing!; the two charts with their trend lines (VIGOROUS pops); card 1 (Pip)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Your heart rate is how many times your heart beats in a minute.", o(pre=.2, post=.4, kw=[["zbeats", "beats"], ["zmin", "minute"]])),
 ("say", "z102", H, "Your breathing rate is how many breaths you take in a minute.", o(pre=.5, post=2.4, term=["breathing", "rate"], kw=[["kwbr", "breathing"], ["zbreaths", "breaths"]])),
 ("say", "z103", H, "Let's measure both. ZOOM IN!", o(pre=.5, post=.1, kw=[["zboth", "both"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the readings
 ("say", "z104", H, "Sitting still: about seventy-five beats and twenty breaths a minute.", o(pre=.4, post=.4, kw=[["zsit", "sitting"], ["z75", "seventy-five"], ["z20", "twenty"]])),
 ("say", "z105", H, "Marching: about a hundred and five beats and thirty breaths.", o(pre=.5, post=.4, kw=[["zmarch", "marching"], ["z105", "five"], ["z30", "thirty"]])),
 ("say", "z106", H, "Jumping: about a hundred and forty beats and forty-five breaths!", o(pre=.5, post=.4, kw=[["zjump", "jumping"], ["z140", "forty"], ["z45", "forty-five"]])),
 ("say", "z107", P, "Um... the bars keep climbing!", o(pre=.45, post=.3, kw=[["zclimb", "climbing"]])),
 ("say", "z108", H, "The more vigorous an activity, the higher the heart rate and the breathing rate.", o(pre=.45, post=2.4, term=["vigorous"], kw=[["kwvig", "vigorous"], ["zhr", "heart"], ["zbr", "breathing"]])),
 *card(1, "m101", "Vigorous activities can cause our heart rate and breathing rate to increase.", P),
 # ---- THE RIDE TO A WORKING MUSCLE (camera move 2): the jumping pupil outline on the stage; the Flow Rush shrink into the blood (tint
 #      blood); the trio tiny on a red drop, rushing along (WHOOSH!); the leg muscle glowing: NEEDS MORE: OXYGEN, DIGESTED FOOD; the lungs
 #      filling and emptying faster (PUFF-PUFF!); the heart beating faster (THUMP-THUMP!), the drop shooting to the muscle (ZOOM!); Basil and
 #      Pip by the muscle (CARBON DIOXIDE hops on); the trio wave; the Flow Rush POP! back; card 2 (Basil)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the blood to a working muscle!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rmuscle", "muscle"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! Everything is going so fast!", o(pre=.4, kw=[["rfast", "fast"]])),
 ("say", "r103", H, "The working muscles need more oxygen and digested food.", o(pre=.5, post=.4, kw=[["rneed", "need"], ["rox", "oxygen"], ["rdf", "digested"]])),
 ("say", "r104", H, "So you breathe faster, to take in more oxygen and give out more carbon dioxide.", o(pre=.45, post=.4, kw=[["rbreathe", "breathe"], ["rin", "oxygen"], ["rout", "carbon"]])),
 ("say", "r105", H, "And your heart pumps faster, so the blood delivers them to the muscles more quickly.", o(pre=.45, post=.4, kw=[["rheart", "heart"], ["rdel", "delivers"], ["rquick", "quickly"]])),
 ("say", "r106", B, "Faster heart. Faster deliveries. Noted.", o(pre=.45, post=.3, kw=[["rdeliv", "deliveries"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(2, "m102", "This is because the body needs more oxygen and digested food.", B),
 # ---- SIDE BY SIDE: three body systems, one team (DIGESTIVE SYSTEM, RESPIRATORY SYSTEM, CIRCULATORY SYSTEM pop); card 3 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: three body systems, working as a team.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sthree", "three"], ["steam", "team"]])),
 ("say", "s102", H, "The digestive system breaks down food, so digested food can enter the blood.", o(pre=.5, post=2.4, term=["digestive"], kw=[["kwdig", "digestive"], ["sdf", "digested"], ["sblood", "blood"]])),
 ("say", "s103", H, "The respiratory system takes in oxygen and gives out carbon dioxide.", o(pre=.5, post=2.4, term=["respiratory"], kw=[["kwresp", "respiratory"], ["sox", "oxygen"], ["sco", "carbon"]])),
 ("say", "s104", H, "The circulatory system carries them to and from every part of the body.", o(pre=.5, post=2.4, term=["circulatory"], kw=[["kwcirc", "circulatory"], ["severy", "every"]])),
 ("say", "s105", M, "Three systems, one team!", o(pre=.4, post=.3, kw=[["steam2", "team"]])),
 ("say", "s106", H, "And your skeletal and muscular systems help you move.", o(pre=.5, post=.4, kw=[["sskel", "skeletal"], ["smusc", "muscular"], ["smove", "move"]])),
 *card(3, "m103", "The human systems need to work together for the human body to work well.", M),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 3: "The heart beats faster to pump more air to the muscles."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: the more vigorous an activity, the higher the breathing rate.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: the respiratory system takes in oxygen and gives out carbon dioxide.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: the heart beats faster to pump more air to the muscles.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The heart pumps blood! The blood carries oxygen and digested food to the muscles.", o(pre=.2, kw=[["strike", "pumps"], ["fixw", "blood"]])),
 ("say", "n105", B, "Hmm. Blood, not air. Noted.", o(pre=.5)),
 ("say", "n106", P, "The heart pumps blood to different parts of the body.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; FLAT | STEEP HILL; the hill pupil outline: the heart faster, red drops to the legs; YOU +1, Basil +1;
 #      Momo: tired legs need more; card 4 (Momo)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the heart rate on the hill? Number two: it goes higher!", o(pre=.2, kw=[["anumber", "number"], ["a2", "two"], ["ahigher", "higher"]])),
 ("say", "a102", H, "Walking up a steep hill is more vigorous. The muscles need more oxygen and digested food.", o(pre=.6, kw=[["asteep", "steep"], ["avig", "vigorous"], ["aneed", "need"]])),
 ("say", "a103", H, "So the heart pumps faster, and the blood delivers them more quickly.", o(pre=.5, kw=[["aheart", "heart"], ["adel", "delivers"]])),
 ("say", "a104", H, "Picked two? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", M, "Ooh. Tired legs need more, not less. Got it.", o(pre=.5, post=.3)),
 *card(4, "m104", "The more vigorous an activity, the higher the heart rate.", M),
 # ---- THE PAYOFF: the top of the hill path (a cut): a short WIDE (THUMP-THUMP-THUMP!), then the MEDIUM: Momo on the bench at the top,
 #      puffing happily, her paw on her wrist
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", M, "So THAT's how! Up the hill, my heart rate went higher, not lower. Phew!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yhill", "hill"], ["yhigher", "higher"], ["yphew", "phew"]])),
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
