"""script.py: P6 EP5 "Respiration: Energy From Food, Oxygen, Carbon Dioxide | Do Plants Rest at Night? | P6 EP5".
v2 SOCRATIC REWRITE (19 Dec 2026): from the pick to the answer every concept is worked out by the buddies in 2-3 way exchanges: a guess (often
wrong), something to look at or test, a buddy who notices, a buddy who says the idea; Heart only asks, points and gives the textbook word
afterwards (see SCRIPT_v2_socratic.md). Heart's old explaining lines (z102-z107, r103-r106, s102-s107, n104, a101-a104) are now questions or
belong to a buddy. Unchanged: the cold open, the four-part structure of the pick, the buddies' picks, the three Mark Sentence cards (wording
and readers), Pip's three notes with the mistake on LINE 2, the payoff, KEYWORDS, the shelf order and the like-and-subscribe ending. No new
scene names. Every v1 picture cue (the names in kw) is kept, in the v1 order, on the new line that says its word. The line count follows the
brief (140-180 spoken lines); check the running time at the build, because that many lines may add more than two minutes.

v1: the NEW TheOneApp, Explained episode for P6 EP5 (10 Dec 2026). Built line for line from the build-ready script (vault
Plans/videos/P6-new/p6_ep05_explained_script.md, 30 Nov 2026, v6 format) on the template ../p6ep03ex/ (copied; never edited). There is NO old
P6 film on this topic: in TheOneApp this is a NEW entry, no. 5 (no `was`); nothing old is touched anywhere.
The cold open at home in the evening (Momo tucks a little blanket round a potted plant by a dark window, a GOODNIGHT, PLANT note on the pot;
DO PLANTS REST AT NIGHT? and YAWN! from the first frame; Pip and Basil have come in (a cut); Heart: "Hello, I'm Heart! Hmm... do plants rest at
night? Let's investigate!"); the pick (a potted plant kept in a dark cupboard for two days: what happens to the starch stored in its leaves?
1 it stays the same (Momo, the cold open's wrong idea), 2 it decreases (right: Pip), 3 it increases (Basil)); ZOOM IN! (LIFE PROCESSES,
RESPIRATION, OXYGEN, CARBON DIOXIDE); the ride into a leaf at night (Flow Rush, tint water, the README's P6 Ch 1 style); photosynthesis and
respiration side by side; the spot the mistake on PIP's notes, THREE statements (teacher, 1 Dec; the script's two lines + a correct third
from the side by side), the wrong one on LINE 2 ("Respiration is just breathing in and out." -> "Respiration releases energy from food.");
v2: Momo finds it and Basil says the fix; Basil reads the mark sentence strip (1.17, as the script); THE PAYOFF (the same window next morning:
Momo folds the blanket away and sets the plant in the sunshine: "So THAT's how! You respire all night long. Here's your sunshine for the
day!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest; the buddies wear no items and never run.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact reads it; the script's draft had Momo read all three): card 1 (1.15 first
sentence, "The energy needed by plants and animals for their life processes is released from food during a process called respiration.",
two breaths) PIP (he spots the energy coming out of the food just before; he asks "so plants do it too?" straight after); card 2 (1.15
second sentence, "This process requires oxygen and releases energy together with carbon dioxide and water.", two breaths) BASIL (he
learnt "food plus oxygen gives energy" and rode through the leaf: "still busy, though"); card 3 (1.16, "Plants respire all the time, just
like us.") MOMO (her wrong idea, "the plant is resting", just put right by herself). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (the script's spell-words.js comb no. 5). Pop order (first said): STARCH
(l103, in the pick), LIFE PROCESSES (z102f), RESPIRATION (z103f), OXYGEN (z107d) and CARBON DIOXIDE (z107f). The read-along reads the script's
order (life processes, respiration, oxygen, carbon dioxide, starch); the pills stand in the order Heart reads them. No key word in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose; Momo's blanket (the cold open, the
payoff) is held only in her sitting (talking) painting.
P6 words (README, binding): "tiny openings", never stomata; never particles, molecules or atoms; gases are words and arrows; "uses up" is said
of the starch (a food), never of energy (FLAG 2).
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
KEYWORDS = ["Life processes", "Respiration", "Oxygen", "Carbon dioxide", "Starch"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 5), in the script's read-along order (the pops: STARCH first, in the pick)

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact. text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: evening at home by a dark window: Momo tucks a little blanket round a potted plant, a GOODNIGHT, PLANT note on the
 #      pot; DO PLANTS REST AT NIGHT? and YAWN! from the first frame; Pip and Basil have come in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "Goodnight, plant! No sun, no work. You can rest till morning!", {"pre": .2, "post": .5, "kw": [["ogood", "goodnight"], ["osun", "sun"], ["owork", "work"], ["orest", "rest"]]}),
 ("say", "o002", P, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "At night, plants save up energy. Obviously.", o(pre=.45, kw=[["osave", "save"]])),
 ("say", "o004", P, "Um... do plants ever really stop?", o(pre=.45, post=.3, kw=[["ostop", "stop"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... do plants rest at night? Let's investigate!", o(pre=.3, post=1.2, kw=[["hrest", "rest"], ["hinv", "investigate"]])),
 # ---- the one pick: a potted plant in a dark cupboard for two days: what happens to the starch stored in its leaves?
 #      v2 CONCEPT stored food: Momo's guess (all eaten) -> the iodine test -> Pip (food is stored inside) -> Heart names STARCH
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A potted plant is kept in a dark cupboard for two days.", o(pre=.5, post=.4, kw=[["lplant", "plant"], ["ldark", "dark"], ["ltwo", "two"]])),
 ("say", "l102b", H, "Do leaves use all the food they make straight away?", o(pre=.5, post=.3)),
 ("say", "l102c", M, "Yes! Yum! All gone by bedtime!", o(pre=.45, post=.3)),
 ("say", "l102d", H, "Look at the leaves. What would iodine solution show on a sunny day?", o(pre=.5, post=.3)),
 ("say", "l102e", P, "Um... it turns dark blue. So some food is stored inside!", o(pre=.45, post=.3)),
 ("say", "l103", H, "Yes! That stored food is starch. What happens to the starch stored in its leaves?", o(pre=.5, post=1.7, term=["starch"], kw=[["kwstarch", "starch"], ["lleaves", "leaves"]])),
 ("say", "l104", H, "It stays the same, it decreases, or it increases?", o(pre=.5, post=.4, kw=[["c1", "stays"], ["c2", "decreases"], ["c3", "increases"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Basil 3, Pip 2: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! It stays the same. The plant is resting!", o(pre=.2)),
 ("say", "p102", B, "Three. It increases. Plants save up in the dark. Obviously.", o(pre=.45)),
 ("say", "p103", P, "Two. Um... it decreases. Plants still need energy, right?", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the trio by the cupboard, then the dive into a leaf of the plant in the dark.
 #      CONCEPT life processes (the plant and the cat under a night sky): Basil's guess (nobody needs energy at night) -> the cat's heart ->
 #      Momo -> Pip (every living thing needs energy) -> Heart names LIFE PROCESSES.
 #      CONCEPT respiration (the food chip gives off an ENERGY spark): Momo's guess (from a nap) -> the food in the leaf -> Pip -> Momo ->
 #      Heart names RESPIRATION; card 1 (Pip).
 #      CONCEPT plants respire too: Basil's guess (plants never eat) -> the sparks -> Momo -> Basil.
 #      CONCEPT oxygen in; energy, carbon dioxide and water out: Pip's guess (only food) -> the arrows -> Momo (OXYGEN), Basil (CARBON DIOXIDE)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into a leaf of the plant in the dark
 ("say", "z102", H, "Look at the plant and the cat at night. Do they need energy now?", o(pre=.4, post=.3)),
 ("say", "z102b", B, "No. It is night. Nobody needs energy at night. Obviously.", o(pre=.45, post=.3)),
 ("say", "z102c", H, "Look at the cat again. Does its heart stop at night?", o(pre=.5, post=.3)),
 ("say", "z102d", M, "Ooh! No! A cat's heart beats all night. Mine does too!", o(pre=.45, post=.3)),
 ("say", "z102e", P, "Um... and the plant stays alive too. So every living thing needs energy!", o(pre=.45, post=.3, kw=[["zliving", "living"], ["zenergy", "energy"]])),
 ("say", "z102f", H, "Well spotted! Your textbook calls those stay-alive jobs life processes.", o(pre=.5, post=2.4, term=["life", "processes"], kw=[["kwlife", "life"]])),
 ("say", "z102g", B, "Hmm. Energy, day and night. I was wrong. Noted.", o(pre=.45, post=.3, kw=[["zday", "day"]])),
 ("say", "z103", H, "So where does that energy come from?", o(pre=.5, post=.3)),
 ("say", "z103b", M, "From naps! I nap, and then I'm full of energy!", o(pre=.45, post=.3)),
 ("say", "z103c", H, "Look inside the leaf. What is being released from that food?", o(pre=.5, post=.4, kw=[["zrel", "released"], ["zfood", "food"]])),
 ("say", "z103d", P, "Um... a spark of energy! It comes out of the food!", o(pre=.45, post=.3)),
 ("say", "z103e", M, "Ooh! So my energy comes from my dinner, not my nap!", o(pre=.45, post=.3)),
 ("say", "z103f", H, "Yes! And the name for that process is respiration.", o(pre=.5, post=2.4, term=["respiration"], kw=[["kwresp", "respiration"]])),
 *card(1, "m101", "The energy needed by plants and animals for their life processes", P, "is released from food during a process called respiration."),
 ("say", "z104", P, "Um... so plants do it too?", o(pre=.45, post=.3, kw=[["ztoo", "too"]])),
 ("say", "z104b", B, "Can't be. Plants never eat anything. Obviously.", o(pre=.45, post=.3)),
 ("say", "z105", H, "Look at them both. Who has an energy spark?", o(pre=.45, post=.4, kw=[["zboth", "both"]])),
 ("say", "z105b", M, "The cat has one. And ooh, so does the plant!", o(pre=.45, post=.3)),
 ("say", "z105c", B, "Hmm. Plants make their own food. So they respire too. Noted.", o(pre=.45, post=.3)),
 ("say", "z106", H, "Look at yourselves now. What do you see?", o(pre=.5, post=.4, kw=[["znow", "now"]])),
 ("say", "z106b", M, "Sparks! We're respiring too, just like every plant around us!", o(pre=.45, post=.4, kw=[["zplant", "plant"]])),
 ("say", "z107", H, "Does respiration need anything besides food?", o(pre=.5, post=.3)),
 ("say", "z107b", P, "Um... no? Just food, I think.", o(pre=.45, post=.3)),
 ("say", "z107c", H, "Watch the arrows. What goes in?", o(pre=.5, post=.3)),
 ("say", "z107d", M, "Ooh! That arrow says oxygen! It goes in!", o(pre=.45, post=2.4, term=["oxygen"], kw=[["kwox", "oxygen"]])),
 ("say", "z107e", H, "Yes, oxygen! And what comes out?", o(pre=.5, post=.3)),
 ("say", "z107f", B, "Energy is released, with carbon dioxide and water.", o(pre=.45, post=2.4, term=["carbon"], kw=[["zrel2", "released"], ["kwco2", "carbon"], ["zwater", "water"]])),
 ("say", "z107g", P, "Um... so food is not enough. It needs oxygen too!", o(pre=.45, post=.3)),
 ("say", "z108", B, "Food plus oxygen gives energy. Noted.", o(pre=.45, post=.3, kw=[["znoted", "noted"]])),
 # ---- THE RIDE INTO A LEAF AT NIGHT (camera move 2): the plant in the dark cupboard; the Flow Rush shrink into a leaf (tint water); the trio
 #      tiny, riding a stream inside the dim leaf (WHOOSH!); then the Flow Rush POP! back; card 2 (Basil).
 #      CONCEPT no light, no photosynthesis: Momo's guess (leaves make food all the time) -> the crossed-out sun chip -> Pip -> Basil.
 #      CONCEPT respiration goes on in the dark: Basil's guess (it must stop) -> the starch grains -> Pip (smaller, with sparks) -> Momo
 #      (stored food) -> Basil. CONCEPT the gases at night: Pip's guess (carbon dioxide in) -> the arrows at a tiny opening -> Momo, Basil, Pip.
 #      CONCEPT all night long: the clock from night to dawn -> Pip -> Basil; Momo drops "the plant is resting"
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride into a leaf in the dark!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rdark", "dark"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Whoa. Dark in here. Still busy, though.", o(pre=.4, kw=[["rbusy", "busy"]])),
 ("say", "r103", H, "Is this leaf making new food right now?", o(pre=.5, post=.3)),
 ("say", "r103b", M, "Yes! Leaves make food all the time!", o(pre=.45, post=.3)),
 ("say", "r103c", H, "Look around. Can you find any light?", o(pre=.5, post=.4, kw=[["rlight", "light"]])),
 ("say", "r103d", P, "Um... none. The sun is crossed out!", o(pre=.45, post=.3)),
 ("say", "r103e", B, "No light, so no photosynthesis. No new food is made.", o(pre=.45, post=.4, kw=[["rphoto", "photosynthesis"], ["rfood", "food"]])),
 ("say", "r104", H, "Right, no photosynthesis. So does the whole leaf stop?", o(pre=.5, post=.3)),
 ("say", "r104b", B, "It must. No new food, no energy. Obviously.", o(pre=.45, post=.3)),
 ("say", "r104c", H, "Look what goes on with the starch. What do you notice?", o(pre=.5, post=.5, kw=[["rgoes", "goes"], ["rstarch", "starch"]])),
 ("say", "r104d", P, "Um... the grains are getting smaller. And they give off energy sparks!", o(pre=.45, post=.3, kw=[["renergy", "energy"]])),
 ("say", "r104e", M, "Ooh! Starch is its stored food! The leaf is using it for energy!", o(pre=.45, post=.3)),
 ("say", "r104f", B, "So it does not stop. It still gets energy from food. I was wrong.", o(pre=.45, post=.4)),
 ("say", "r105", H, "Yes, that's respiration! Now, this tiny opening. Which gas comes in?", o(pre=.5, post=.3)),
 ("say", "r105b", P, "Um... carbon dioxide?", o(pre=.45, post=.3)),
 ("say", "r105c", H, "Read the arrows. What do they say?", o(pre=.5, post=.3)),
 ("say", "r105d", M, "Oxygen comes in!", o(pre=.45, post=.3, kw=[["rox", "oxygen"]])),
 ("say", "r105e", B, "And carbon dioxide and water go out.", o(pre=.45, post=.4, kw=[["rco2", "carbon"], ["rout", "out"]])),
 ("say", "r105f", P, "Um... oh! Oxygen in, carbon dioxide out. That's respiration again!", o(pre=.45, post=.3)),
 ("say", "r106", H, "Watch the clock through the night. When do the sparks stop?", o(pre=.5, post=.6, kw=[["rnight", "night"]])),
 ("say", "r106b", P, "Um... it's nearly dawn. They never stopped!", o(pre=.45, post=.3)),
 ("say", "r106c", B, "So the plant keeps releasing energy for its life processes.", o(pre=.45, post=.4, kw=[["rrel", "releasing"]])),
 ("say", "r107", M, "Ooh. The plant is working all night!", o(pre=.45, post=.3, kw=[["rwork", "working"]])),
 ("say", "r108", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(2, "m102", "This process requires oxygen", B, "and releases energy together with carbon dioxide and water."),
 # ---- SIDE BY SIDE: photosynthesis and respiration (who, when, which gas in). CONCEPT photosynthesis, who and when: Momo's guess (cats in the
 #      sun) -> the table -> Pip -> Momo. CONCEPT respiration, who and when: Basil's guess (plants only at night) -> the sparks they saw -> Pip
 #      -> Momo (all the time); card 3 (Momo). CONCEPT the gases in: Pip's guess (both oxygen) -> the arrows -> Momo, Pip, Basil.
 #      CONCEPT both in the day: Momo asks, Basil's guess (one at a time) -> the DAY row and the NIGHT row -> Pip, Basil
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: photosynthesis and respiration.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sphoto", "photosynthesis"], ["sresp", "respiration"]])),
 ("say", "s102", H, "Who does photosynthesis, and when?", o(pre=.5, post=.3)),
 ("say", "s102b", M, "Everyone, in the sun! Cats love lying in the sun!", o(pre=.45, post=.3)),
 ("say", "s102c", H, "Look under photosynthesis. Do you see any animals?", o(pre=.5, post=.3)),
 ("say", "s102d", P, "Um... no. Only plants, and only in light.", o(pre=.45, post=.4, kw=[["splants", "plants"], ["slight", "light"]])),
 ("say", "s102e", M, "Oh! So sunbathing only makes me warm. It doesn't make me food!", o(pre=.45, post=.3)),
 ("say", "s103", H, "And respiration? Who does it, and when?", o(pre=.5, post=.3)),
 ("say", "s103b", B, "Animals in the day. Plants only at night. Obviously.", o(pre=.45, post=.3)),
 ("say", "s103c", H, "Think back to the energy sparks. Who had them?", o(pre=.5, post=.3)),
 ("say", "s103d", P, "Um... plants and animals. All of us!", o(pre=.45, post=.3, kw=[["sanimals", "animals"]])),
 ("say", "s103e", M, "And we always need energy! So respiration happens all the time, day and night!", o(pre=.45, post=.4, kw=[["stime", "time"], ["snight", "night"]])),
 ("say", "s103f", B, "Not only at night, then. Noted.", o(pre=.45, post=.3)),
 *card(3, "m103", "Plants respire all the time, just like us.", M),
 ("say", "s104", H, "Now the gases. Which gas does each one take in?", o(pre=.5, post=.3)),
 ("say", "s104b", P, "Um... oxygen, for both?", o(pre=.45, post=.3)),
 ("say", "s104c", H, "Follow each arrow with your finger. What do you find?", o(pre=.5, post=.3)),
 ("say", "s104d", M, "Photosynthesis takes in carbon dioxide!", o(pre=.45, post=.3, kw=[["sco2", "carbon"]])),
 ("say", "s104e", P, "And respiration takes in oxygen. They're not the same!", o(pre=.45, post=.4, kw=[["sox", "oxygen"]])),
 ("say", "s105", B, "Opposite gases. Noted.", o(pre=.45, post=.3)),
 ("say", "s106", M, "Ooh! So in the day, a plant does both?", o(pre=.45, post=.3, kw=[["sboth", "both"]])),
 ("say", "s106b", B, "No. One at a time. They take turns. Obviously.", o(pre=.45, post=.3)),
 ("say", "s107", H, "Look at the day row, in the light. What does it show?", o(pre=.5, post=.4, kw=[["sinlight", "light"]])),
 ("say", "s107b", P, "Um... two things! The plant photosynthesises and respires, together!", o(pre=.45, post=.3)),
 ("say", "s107c", H, "And what does it do in the dark?", o(pre=.5, post=.4, kw=[["sdark", "dark"]])),
 ("say", "s107d", B, "It only respires. So respiration never takes turns. I was wrong. Noted.", o(pre=.45, post=.4)),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, LINE 2 (the script's): "Respiration is just breathing in and out."; v2: Momo finds it from what they saw in the
 #      leaf, Basil says the fix (Heart no longer explains it)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes. One: plants respire all the time, day and night.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: respiration is just breathing in and out.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: photosynthesis happens only in light.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", M, "Line two! Breathing moves air in and out. The leaf has no lungs, but it respires!", o(pre=.2, kw=[["strike", "breathing"]])),
 ("say", "n104b", H, "So what does respiration really do?", o(pre=.5, post=.3)),
 ("say", "n104c", B, "Respiration releases energy from food, in every living thing.", o(pre=.45, kw=[["fixw", "releases"]])),
 ("say", "n105", P, "Um... energy from food. Got it.", o(pre=.5)),
 ("say", "n106", B, "Plants and animals obtain energy from food through respiration.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; the starch grains, many then few; the iodine drop stays brown (LITTLE OR NO STARCH); the plant back on a
 #      sunny sill, new starch glowing; YOU +1, Pip +1; Momo: plants never really rest.
 #      CONCEPT the starch decreases: the picks -> the shrinking grains -> Momo; why: Pip, Basil. CONCEPT the iodine test: Momo's guess (dark
 #      blue) -> the drop -> Pip -> Basil. CONCEPT back in the light: Pip's guess (gone for good) -> the glowing leaves -> Momo
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the starch in the dark? Which number is it?", o(pre=.2, post=.3, kw=[["anumber", "number"]])),
 ("say", "a101b", M, "I picked one. But we saw the grains shrink. So, two! It decreases!", o(pre=.45, post=.3, kw=[["a2", "two"], ["adec", "decreases"]])),
 ("say", "a102", H, "Number two it is! But why? Look at the grains.", o(pre=.5, post=.3)),
 ("say", "a102b", P, "Um... with no light, no new food is made.", o(pre=.45, post=.3, kw=[["anofood", "food"]])),
 ("say", "a102c", B, "And respiration uses up the stored starch for energy. So it can't increase.", o(pre=.45, post=.4, kw=[["auses", "uses"], ["astarch", "starch"]])),
 ("say", "a103", H, "Let's test a leaf with iodine solution after two days. Any guesses?", o(pre=.5, post=.3, kw=[["aiodine", "iodine"]])),
 ("say", "a103b", M, "Ooh! It will turn dark blue, like a sunny leaf!", o(pre=.45, post=.3)),
 ("say", "a103c", H, "Watch the drop. What colour do you see?", o(pre=.5, post=.4)),
 ("say", "a103d", P, "Um... it stays brown.", o(pre=.45, post=.3, kw=[["abrown", "brown"]])),
 ("say", "a103e", B, "Dark blue means starch. Brown means little or no starch is left. Noted.", o(pre=.45, post=.4)),
 ("say", "a104", H, "Now it goes back in the light. Is the starch gone for good?", o(pre=.5, post=.3, kw=[["aback", "light"]])),
 ("say", "a104b", P, "Um... yes? It was used up.", o(pre=.45, post=.3)),
 ("say", "a104c", H, "Look at the leaves on the sunny sill. What do you notice?", o(pre=.5, post=.3)),
 ("say", "a104d", M, "They're glowing! In light, the plant can make food and store starch again!", o(pre=.45, post=.4, kw=[["astore", "store"]])),
 ("say", "a105", H, "Picked two? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", M, "Ooh. Plants never really rest. Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: the same window next morning (a cut): Momo folds the blanket away and sets the plant in the sunshine
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", M, "So THAT's how! You respire all night long. Here's your sunshine for the day!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ynight", "night"], ["ysun", "sunshine"]])),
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
