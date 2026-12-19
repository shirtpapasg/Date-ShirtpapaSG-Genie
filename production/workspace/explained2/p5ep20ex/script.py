"""v2 SOCRATIC REWRITE (19 Dec 2026). The teacher, 17 Dec: "ALL scientific concepts are to be self-realised instead of told directly by
Heart. It must have 2-3 ways of conversations between the buddies or Heart herself. Include the Socratic way of learning by the buddies
instead. If episodes require being 1-2 minutes longer, it is OK."

What changed: from the pick to the answer, every concept is now worked out by the buddies in a 2-3 way exchange. A buddy guesses (often
wrongly). Heart asks them to look at or test something on screen. Another buddy notices what it shows. A buddy says the idea in their own
words. Only then does Heart name the textbook word. Heart only asks, points and names. Every v1 Heart line that stated a fact (l102,
z101-z106, r103, r105, s102, s103, s105, n104, a101-a103) is now a question, a pointer, a naming line or a buddy's line.

The concepts and who reaches them (the full table is in SCRIPT_v2_socratic.md):
- TRANSPORT: Basil says trees just stand there -> how do the top leaves get water, and what about you? -> Momo, Pip -> Basil: plants and
  humans both move things around. Named at l102h.
- SUBSTANCES: Basil says the plant carries only water -> Momo sees food travel too -> Pip. Named at z101e.
- SEPARATE TUBES: Pip guesses one big tube like a straw -> Basil sees two kinds, blue and orange -> Momo: to keep water and food apart.
  Named at z104c.
- BLOOD VESSELS: Basil guesses a food tube and a water tube -> Momo: our tubes carry blood -> Pip: blood tubes. Named at z105e.
- Many substances together in the blood: Momo reads the riders -> Basil drops his guess -> Pip.
- The heart is a pump (the ride): Basil says blood flows by itself -> Pip feels the push -> Momo: the heart pumps it. Named at r104e.
- To every part and back: Pip thinks the blood stops at the fingers -> the small map -> Momo, then Basil: a loop.
- What the blood drops off and picks up: Momo -> Pip -> Basil, Momo -> Pip.
- The same job: Momo says different jobs -> Pip -> Basil, then card 1; Momo takes back her guess (s106).
- The spot-the-mistake fix is now PIP's, from the twig; Heart no longer says it.
- Card 2: Momo says it first in her own words (n108b).
- The answer: Pip says a tall tree surely needs a pump -> Basil sees the water rise with no heart -> Pip. Basil takes back his pick (a102d).

Kept word for word: the cold open and the welcome, the pick question and options, the lock-in, the picks, both Mark Sentence cards (same
wording, same readers: Basil, then Momo; never back to back), Momo's three notes and the countdown, Basil's strip, the point lines, the
payoff, the close, the key-word read-along and the like-and-subscribe end. KEYWORDS and the shelf order are unchanged; the pops and the
term highlights move to Heart's naming lines.

Build notes:
- Only v1 scene names are used.
- Rewritten v1 lines keep their slot id (as in P5 EP18 v2), so any cue keyed to a line id still fires. Every added line has its own new id.
- No new line has a sound word. v1's o001 "Shh!" and y101 "Thump-thump" stay as written, because the cold open and the payoff are kept
  exactly.
- No line is over about 20 words.
- 127 spoken lines (v1: 67). By estimate the episode grows by roughly 2.5-3 min; the build timeline gives the exact length. Cuts that
  would bring it within +2 min are listed in SCRIPT_v2_socratic.md.

v1 (3 Dec 2026): P5 EP20 "Transport in Plants and Humans: Separate Tubes, a Pump | Does a Tree Need a Heart? | P5 EP20", the NEW TheOneApp,
Explained episode for P5 EP20. There is NO old P5 video on this topic (no old P5 no. 20): a NEW upload, and in the app a NEW entry no: 20
right after no. 19 on the 'Respiratory System' shelf (never an 'NB' entry). Built line for line from the build-ready script (vault
Plans/videos/P5-new/p5_ep20_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end). The cold open is at a park
connector by a tall tembusu tree (Pip presses a toy stethoscope to its trunk, listening for its pump; SHHH!; DOES A TREE NEED A HEART?
from the first frame; Momo and Basil have come in; Heart: "Hello, I'm Heart! Hmm... does a tree need a heart, like you? Let's
investigate!"). TWO Mark Sentence cards, each ALONE (card 1 after the side by side; card 2 after the spot-the-mistake fix). The spot the
mistake is on MOMO's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 2 (EP19 line 1): "A plant's tubes are blood vessels,
like ours." -> "A plant's tubes are water-carrying tubes and food-carrying tubes." (v2: Pip says the fix, n104). Line 1 is the script's
("Plants and humans both transport food and water."); line 3 was written at build time from the ZOOM IN! ("Blood carries digested food,
water, oxygen and carbon dioxide."; 4.10; it gives nothing of the pick away). Basil reads the mark sentence strip (4.11's second sentence,
as the script). THE PAYOFF: a short WIDE at the tembusu, where Pip listens to his own chest (THUMP-THUMP!); then the MEDIUM, the stethoscope
on his chest, then on the trunk: "So THAT's how! Thump-thump: my heart is a pump. The tree is quiet. No pump!". The like and subscribe line
comes after "Now you know!". No GLITCH; no costumes; no guest (the tembusu, the joggers, the twig section and the body outline are code
art). The buddies wear no items (the toy stethoscope is a prop held in Pip's talking painting, as EP19's bottle). The ride uses the shared
SHRINK / POP! transition kit (../transitions.js), style "flow" (Flow Rush: the theme map's style for plant and human systems; the script
names none), tint "blood" (a ride inside a blood vessel).

CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script had Pip read both):
- Card 1 (4.11 a, "The transport systems in both plants and humans involve the transport of substances such as food and water."):
  BASIL. In the side by side just before, he says "Two kinds of tubes, or one kind. Noted." and then works out the same job himself
  (v2: s105e). He had thought blood just flows by itself.
- Card 2 (4.11 c, "The tubes in humans that help to transport substances are the blood vessels."): MOMO. She had it wrong in her notes
  just before (a plant's tubes are blood vessels); v2: she says it first in her own words (n108b).
- Never Heart, never back to back.

THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 20 (TheOneApp spell-words.js), in the order first said (the shelf pops in that
order and the read-along reads it in the same order): PUMP (o001, Pip's "its pump" in the cold open, as the script), TRANSPORT (l102h; v1
l102), SUBSTANCES (z101e; v1 z101), SEPARATE TUBES (z104c; v1 z103), BLOOD VESSELS (z105e; v1 z105). (The script's list starts with
transport, but pump is said first.)

NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.

Long lines are voiced as two lines at a sentence break where needed (no line over 8 s).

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
KEYWORDS = ["Pump", "Transport", "Substances", "Separate tubes", "Blood vessels"]   # = the P5 spelling list 20 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN (kept word for word): a park connector by day: Pip presses a toy stethoscope to the trunk of a tall tembusu tree
 #      (SHHH!); DOES A TREE NEED A HEART? from the first frame; Momo and Basil have come in (a cut); Heart arrives. PUMP pops at Pip's "its pump".
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", P, "Shh! Water has to get up this tall tree somehow. I'm listening for its pump!", {"pre": .2, "post": 2.4, "kw": [["oshh", "shh"], ["otall", "tall"], ["kwpump", "pump"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Trees don't need a pump. Neither do we. Blood just flows by itself. Obviously.", o(pre=.45, kw=[["oflows", "flows"]])),
 ("say", "o004", M, "Hmm. Hear anything yet?", o(pre=.45, post=.3, kw=[["ohear", "hear"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... does a tree need a heart, like you? Let's investigate!", o(pre=.3, post=1.2, kw=[["hheart", "heart", 1], ["hinv", "investigate"]])),
 # ---- the one pick: which of them has a pump?
 #      v2 SOCRATIC (19 Dec 2026; the teacher, 17 Dec: every concept is worked out by the buddies, a guess tested against what they see or
 #      think through, then a buddy says the idea; Heart only asks, points and names the textbook word afterwards).
 #      CONCEPT transport: Basil's guess (trees just stand there) -> Heart: the top leaves? and you? -> Momo (water must travel up inside the
 #      tree) -> Pip (food and water reach every part of me) -> Basil (plants and humans both move things around) -> Heart names TRANSPORT
 #      (the pop moves here from v1 l102). Then the pick question and options, kept.
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "But first: does anything travel inside Pip's tree?", o(pre=.5, post=.3, kw=[["ltravel", "travel"], ["ltree", "tree"]])),
 ("say", "l102b", B, "No. Trees just stand there. Obviously.", o(pre=.45, post=.3, kw=[["lstand", "stand"]])),
 ("say", "l102c", H, "Then how do the top leaves get water?", o(pre=.5, post=.3, kw=[["ltop", "top"]])),
 ("say", "l102d", M, "Ooh! Water must travel up inside the tree!", o(pre=.45, post=.3, kw=[["lup", "up"]])),
 ("say", "l102e", H, "And inside you?", o(pre=.5, post=.3, kw=[["lyou", "you"]])),
 ("say", "l102f", P, "Um... food and water reach every part of me.", o(pre=.45, post=.3, kw=[["lfood", "food"], ["lwater", "water"]])),
 ("say", "l102g", B, "Hmm. So plants and humans both move things around. Noted.", o(pre=.45, post=.3, kw=[["lplants", "plants"], ["lhumans", "humans"]])),
 ("say", "l102h", H, "Well worked out! Your textbook calls this a transport system.", o(pre=.5, post=2.4, term=["transport"], kw=[["kwtransport", "transport"]])),
 ("say", "l103", H, "Which of them has a pump to move things along?", o(pre=.5, post=.4, kw=[["lpump", "pump"]])),
 ("say", "l104", H, "Both, neither, or only the human?", o(pre=.5, post=.4, kw=[["c1", "both"], ["c2", "neither"], ["c3", "only"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 2, Momo 3: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... both? Water has to get up the tree somehow.", o(pre=.2)),
 ("say", "p102", B, "Two. Neither. Blood just flows by itself. Obviously.", o(pre=.45)),
 ("say", "p103", M, "Three! Only the human! The heart is our pump!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the plant and the body side by side; the trio by a potted sapling; the dive onto a twig, cut across; the
 #      twig section (blue and orange tubes); a wrist, one blood vessel lit; the blood vessel cut away with its riders.
 #      CONCEPT substances: Basil's guess (in the plant, only water) -> Heart: look at both -> Momo (food travels too) -> Pip (both carry food
 #      and water to all parts) -> Heart names SUBSTANCES. Why: Momo (to stay alive and grow) -> Basil (every part gets what it needs).
 #      CONCEPT separate tubes: Pip's guess (one big tube, like a straw) -> the twig cut across -> Basil (two kinds, blue and orange) -> Heart:
 #      why two? -> Momo (to keep water and food apart) -> Pip (mineral salts go with the water) -> Heart names SEPARATE TUBES.
 #      CONCEPT blood vessels: Basil's guess (a food tube and a water tube, like the twig) -> the wrist -> Momo (our tubes carry blood) -> Pip
 #      (blood tubes) -> Heart names BLOOD VESSELS. CONCEPT many substances together: the riders -> Momo reads them -> Heart: where is the food
 #      tube? -> Basil drops his guess (everything rides together) -> Pip.
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Look at both. What travels inside them?", o(pre=.2, post=.3, kw=[["zboth", "both"]])),
 ("say", "z101b", B, "In the plant? Only water. Obviously.", o(pre=.45, post=.3, kw=[["zonly", "only"]])),
 ("say", "z101c", M, "Ooh! Look again! Food travels too, in both!", o(pre=.45, post=.3, kw=[["zfood", "food"]])),
 ("say", "z101d", P, "Um... so both carry food and water to all parts.", o(pre=.45, post=.3, kw=[["zall", "all"]])),
 ("say", "z101e", H, "Well spotted! Your textbook calls things like food and water substances.", o(pre=.5, post=2.4, term=["substances"], kw=[["kwsub", "substances"]])),
 ("say", "z102", H, "Why do all parts need them?", o(pre=.5, post=.3, kw=[["zwhy", "why"]])),
 ("say", "z102b", M, "Ooh! To stay alive and grow!", o(pre=.45, post=.3, kw=[["zalive", "alive"]])),
 ("say", "z102c", B, "Hmm. So every part gets what it needs. Noted.", o(pre=.45, post=.3, kw=[["zneeds", "needs"]])),
 ("say", "z102d", H, "How does a plant carry them? Look at this twig. ZOOM IN!", o(pre=.5, post=.1, kw=[["ztwig", "twig"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the twig
 ("say", "z103", H, "Here's the twig, cut across. What do you see?", o(pre=.4, post=.3, kw=[["zcut", "cut"]])),
 ("say", "z103b", P, "Um... one big tube, like a straw?", o(pre=.45, post=.3, kw=[["zstraw", "straw"]])),
 ("say", "z103c", B, "Hmm. Not one tube. Two kinds: blue ones and orange ones.", o(pre=.45, post=.3, kw=[["zblue", "blue"], ["zorange", "orange"]])),
 ("say", "z103d", H, "Why would a plant need two kinds?", o(pre=.5, post=.3, kw=[["ztwo", "two"]])),
 ("say", "z104", M, "Ooh! To keep things apart! Water in one kind, food in the other!", o(pre=.45, post=.3, kw=[["zwater", "water"], ["zfood2", "food"]])),
 ("say", "z104b", P, "Um... and mineral salts go up with the water.", o(pre=.45, post=.3, kw=[["zsalts", "salts"]])),
 ("say", "z104c", H, "Yes! Separate tubes: water-carrying tubes and food-carrying tubes.", o(pre=.5, post=2.4, term=["separate"], kw=[["kwsep", "separate"], ["zwat", "water-carrying"], ["zfoodt", "food-carrying"]])),
 ("say", "z104d", M, "Ooh! Pip's tembusu has them too, all the way up!", o(pre=.45, post=.3, kw=[["ztemb", "tembusu"]])),
 ("say", "z105", H, "Now you. Look at this wrist. What carries substances in you?", o(pre=.45, post=.3, kw=[["zwrist", "wrist"]])),
 ("say", "z105b", B, "Same as the twig. A food tube and a water tube. Obviously.", o(pre=.45, post=.3, kw=[["zsame", "same"]])),
 ("say", "z105c", M, "Ooh! But our tubes carry blood. Look at your wrist!", o(pre=.45, post=.3, kw=[["zblood0", "blood"]])),
 ("say", "z105d", P, "Um... so ours are blood tubes?", o(pre=.45, post=.3, kw=[["zbt", "tubes"]])),
 ("say", "z105e", H, "Good thinking! Your textbook calls them blood vessels.", o(pre=.5, post=2.4, term=["vessels"], kw=[["kwbv", "vessels"]])),
 ("say", "z106", H, "Look inside one. What rides in the blood?", o(pre=.45, post=.3, kw=[["zblood", "blood"]])),
 ("say", "z106b", M, "Ooh! Digested food, water, oxygen and carbon dioxide!", o(pre=.45, post=.3, kw=[["zdf", "digested"], ["zwa", "water"], ["zox", "oxygen"], ["zco", "carbon"]])),
 ("say", "z106c", H, "Basil, where is the food tube? The water tube?", o(pre=.5, post=.3, kw=[["zwhere", "where"]])),
 ("say", "z106d", B, "Hmm. There are none. Everything rides together, in the blood.", o(pre=.45, post=.3, kw=[["ztogether", "together"]])),
 ("say", "z106e", P, "Um... so blood vessels carry many substances at once!", o(pre=.45, post=.3, kw=[["zmany", "many"]])),
 # ---- THE RIDE INSIDE A BLOOD VESSEL (camera move 2): the stage, the big body outline, the wrist lit; the Flow Rush shrink into the blood
 #      vessel at the wrist; the trio tiny among the riders (SPLOOSH!; Basil: crowded); a surge on the heartbeat (THUMP-THUMP!, the small map);
 #      Pip and Momo hold on to a DIGESTED FOOD rider; the branching blood vessels (the map lights the loop); the Flow Rush POP! back.
 #      CONCEPT the heart is a pump: Basil's guess (blood flows by itself; also o003, p102) -> Heart: hold on, watch the next beat -> Pip
 #      (a push with every beat, kept r104) -> Basil (it surges; it doesn't flow by itself) -> Momo (the heart pumps it) -> Heart: a pump.
 #      CONCEPT every part and back: Pip's guess (the blood stops at the fingers and toes) -> the small map -> Momo (to every part) -> Basil
 #      (back to the heart: a loop). CONCEPT drop off and pick up: Momo's guess (drop off all the riders) -> Pip's question (does every part
 #      need carbon dioxide?) -> Basil (the parts give it out; to the lungs) -> Momo (breathed out; oxygen gets on) -> Pip says it all.
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride inside a blood vessel!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Crowded in here. Everything rides together.", o(pre=.4, kw=[["rcrowd", "crowded"], ["rtogether", "together"]])),
 ("say", "r103", H, "Did you feel that? What happened to the blood?", o(pre=1.86, post=.3, kw=[["rfeel", "feel"]])),   # the heartbeat sfx + the THUMP! word art play in the 1.86 s gap before the line (fix 12 Dec: Heart never says a sound word)
 ("say", "r103b", B, "Nothing. Blood just flows by itself. Obviously.", o(pre=.45, post=.3, kw=[["rflows", "flows"]])),
 ("say", "r103c", H, "Hold on tight. Watch the next beat.", o(pre=.5, post=.6, kw=[["rhold", "hold"]])),
 ("say", "r103d", M, "Ooh! Hold on to this digested food rider!", o(pre=.45, post=.3, kw=[["rdf", "digested"]])),
 ("say", "r104", P, "Um... a push with every beat!", o(pre=.45, post=.3, kw=[["rpush", "push"], ["rbeat", "beat"]])),
 ("say", "r104b", B, "Hmm. It surges forward each time. It doesn't flow by itself!", o(pre=.45, post=.3, kw=[["rsurges", "surges"]])),
 ("say", "r104c", H, "So what is doing the pushing?", o(pre=.5, post=.3, kw=[["rwho", "pushing"]])),
 ("say", "r104d", M, "Ooh! The heart! It pumps the blood along!", o(pre=.45, post=.3, kw=[["rpumps", "pumps"]])),
 ("say", "r104e", H, "Yes! Your heart is a pump.", o(pre=.5, post=1.2, kw=[["rpump", "pump"]])),
 ("say", "r105", H, "Watch the small map. Where do the blood vessels go?", o(pre=.5, post=.3, kw=[["rmap", "map"]])),
 ("say", "r105b", P, "Um... out to the fingers and toes. Then the blood stops?", o(pre=.45, post=.3, kw=[["rstops", "stops"]])),
 ("say", "r105c", M, "Ooh! No, look! They branch out to every part!", o(pre=.45, post=.3, kw=[["revery", "every"]])),
 ("say", "r105d", B, "Hmm. Then back to the heart. A loop. Noted.", o(pre=.45, post=.3, kw=[["rback", "back"], ["rheart", "heart"]])),
 ("say", "r105e", H, "Why visit every part?", o(pre=.5, post=.3, kw=[["rvisit", "visit"]])),
 ("say", "r105f", M, "Ooh! To drop off all the riders!", o(pre=.45, post=.3, kw=[["rdrop", "drop"]])),
 ("say", "r105g", P, "Um... all of them? Does every part need carbon dioxide?", o(pre=.45, post=.3, kw=[["rco2", "carbon"]])),
 ("say", "r105h", B, "Hmm. No. Every part gives it out. The blood takes it to the lungs.", o(pre=.45, post=.3, kw=[["rlungs", "lungs"]])),
 ("say", "r105i", H, "And what happens at the lungs?", o(pre=.5, post=.3, kw=[["rwhat", "happens"]])),
 ("say", "r105j", M, "Ooh! We breathe it out! And oxygen gets on there.", o(pre=.45, post=.3, kw=[["rbreathe", "breathe"], ["roxy", "oxygen"]])),
 ("say", "r105k", P, "Um... so blood drops off digested food, water and oxygen, and picks up carbon dioxide.", o(pre=.45, post=.4, kw=[["rpicks", "picks"]])),
 ("say", "r106", M, "Every part! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a plant's tubes and your blood vessels. Heart asks; Momo (the plant: water and mineral salts in one kind, food in the
 #      other), Pip (the blood vessels: everything together); Basil (two kinds, or one kind). CONCEPT the same job: Momo's guess (different
 #      tubes, different jobs) -> Heart: where do the food and water end up? -> Pip (every part of both) -> Basil (both carry substances to
 #      every part: the same job) -> card 1 (Basil) -> Momo takes back her guess.
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a plant's tubes and your blood vessels.", o(pre=.2, post=.4, kw=[["sside", "side"], ["splant", "plant's"], ["sves", "vessels"]])),
 ("say", "s102", H, "Start with the plant. What travels in its tubes?", o(pre=.5, post=.3, kw=[["stravel", "travels"]])),
 ("say", "s102b", M, "Water and mineral salts in one kind. Food in the other.", o(pre=.45, post=.3, kw=[["swater", "water"], ["sfood", "food"]])),
 ("say", "s103", H, "And in your blood vessels?", o(pre=.5, post=.3, kw=[["syour", "your"]])),
 ("say", "s103b", P, "Um... everything together, in the blood.", o(pre=.45, post=.4, kw=[["severy", "everything"], ["sblood", "blood"]])),
 ("say", "s104", B, "Two kinds of tubes, or one kind. Noted.", o(pre=.3, post=.3, kw=[["stwo", "two"], ["sone", "one"]])),
 ("say", "s105", H, "Different tubes. So, different jobs?", o(pre=.5, post=.3, kw=[["sdiff", "different"]])),
 ("say", "s105b", M, "Ooh! Yes! Different tubes, different jobs!", o(pre=.45, post=.3, kw=[["sjobs", "jobs"]])),
 ("say", "s105c", H, "Look at both again. Where do the food and water end up?", o(pre=.5, post=.3, kw=[["send", "end"]])),
 ("say", "s105d", P, "Um... in every part. Of the plant, and of the body.", o(pre=.45, post=.3, kw=[["spart", "part"]])),
 ("say", "s105e", B, "Hmm. Both carry substances to every part. The same job!", o(pre=.45, post=.4, kw=[["sboth", "both"], ["sjob", "job"]])),
 *card(1, "m101", "The transport systems in both plants and humans involve the transport of substances such as food and water.", B),
 ("say", "s106", M, "Ooh. Different tubes, but the same job!", o(pre=.4, post=.4, kw=[["ssame", "same"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "A plant's tubes are blood vessels, like ours."; v2: Pip fixes it from the twig they cut
 #      open (Heart no longer says the fix); Heart asks Momo whose tubes are blood vessels; she says it in her own words; card 2 (Momo)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: plants and humans both transport food and water.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: a plant's tubes are blood vessels, like ours.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: blood carries digested food, water, oxygen and carbon dioxide.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Line two! Plants have no blood. The twig had water-carrying tubes and food-carrying tubes.", o(pre=.2, kw=[["strike", "blood"], ["fixw", "tubes"]])),
 ("say", "n105", M, "Oops! A tree with blood. Silly me.", o(pre=.5)),
 ("say", "n106", B, "The tubes in plants that help to transport substances are the food-carrying tubes and water-carrying tubes.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 ("say", "n108", H, "So, Momo, whose tubes are blood vessels?", o(pre=.5, post=.3, kw=[["nwhose", "whose"]])),
 ("say", "n108b", M, "Ours! In humans, the blood vessels carry the substances.", o(pre=.45, post=.3, kw=[["nours", "ours"]])),
 *card(2, "m102", "The tubes in humans that help to transport substances are the blood vessels.", M),
 # ---- THE ANSWER: the heart PUMP | the tembusu NO PUMP; water rising up the tembusu's water-carrying tubes; card 3 lights; YOU +1, Momo +1.
 #      CONCEPT only the human has a pump: Heart points (the heart, then the tembusu) -> Momo (the heart pumps; we felt every push) -> Pip's
 #      guess (a tall tree surely needs a pump; also p101) -> Heart: watch its water-carrying tubes -> Basil (the water rises to the top
 #      leaves, no heart anywhere) -> Pip (a plant's transport system has no pump; only the human has one) -> Basil takes back his pick ->
 #      Heart gives the answer and the score; Pip: trees are amazing
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which one has a pump? Look at the heart, then the tembusu.", o(pre=.2, post=.3, kw=[["apump", "pump"], ["atemb", "tembusu"]])),
 ("say", "a101b", M, "The heart pumps our blood. We felt every push!", o(pre=.45, post=.3, kw=[["aheart", "heart"]])),
 ("say", "a101c", P, "Um... but the tembusu is so tall. Surely it needs a pump?", o(pre=.45, post=.3, kw=[["atall", "tall"]])),
 ("say", "a102", H, "Watch its water-carrying tubes. What does the water do?", o(pre=.5, post=.4, kw=[["awct", "water-carrying"]])),
 ("say", "a102b", B, "Hmm. It rises up to the top leaves. And no heart anywhere!", o(pre=.45, post=.3, kw=[["aup", "up"], ["atop", "top"], ["anoheart", "heart"]])),
 ("say", "a102c", P, "Um... so a plant's transport system has no pump. Only the human has one!", o(pre=.45, post=.3, kw=[["aplant", "plant's"], ["anopump", "pump"]])),
 ("say", "a102d", B, "And I picked neither. Hmm. Our heart is a pump. Noted.", o(pre=.45, post=.4, kw=[["aneither", "neither"]])),
 ("say", "a103", H, "Number three: only the human!", o(pre=.4, post=.3, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a104", H, "Picked three? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", P, "Um... no pump at all? Trees are amazing.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF (kept): a short WIDE at the tembusu: Pip listens to his own chest (THUMP-THUMP!); then the MEDIUM: his chest, then the
 #      trunk (quiet)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", P, "So THAT's how! Thump-thump: my heart is a pump. The tree is quiet. No pump!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ythump", "thump-thump"], ["yheart", "heart"], ["ytree", "tree"], ["yquiet", "quiet"], ["ynopump", "pump", 1]])),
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
