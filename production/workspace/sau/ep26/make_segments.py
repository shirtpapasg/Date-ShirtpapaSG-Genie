"""ep26/make_segments.py: writes ep26_segments.json, EP27 "How Does A Mosquito Find You? Be A Mosquito!" (TheOneApp, Explored; the folder
keeps its old name, ep26), plus short1_segments.json ("How does a mosquito find you?") and short2_segments.json ("Why would Singapore let
out MORE mosquitoes?").

v2, 18 Dec 2026 (ep26/SCRIPT_v2_socratic.md; handbook "Rule 17 Dec 2026"; the model is the Sun episode's rework in ep25): the Socratic
rewrite. Heart only asks, points and names; Pip, Momo and Basil guess, get it wrong, test the guess against what they see, and say each idea
themselves: the daytime biter (cold open), last time's question "How does a mosquito find you?" (Momo's idea: it follows our breath), the
journey (you are one Aedes egg; the buddies ride along in their own bubbles; ep26/mw26.js), the turn (stop the water), B-L-O-C-K, Project
Wolbachia, India, the USA, the textbook links, the Try this and the close. Real-world facts are read out by a buddy from a card Heart
points at. EP27 goes out on 24 December 2026 (10:00Z); its Think about it leads to the ERP episode. Names Kokoro says wrongly are fixed in
the voice step only (ep26/voice26.py), never here. v1 (11 Dec) is in git history.
Format: the EP20 kit, as ep25/make_segments.py. "who": heart (default) | pip | momo | basil. "soft": Heart's quiet journey voice.
"silent": picture-only seconds. A sound can be timed on a WORD of its segment (["ding", "egg"], "word#2", "word+0.2"), carry a level
("wind@-10"), and "beds" lays a soft music bed from one segment to another (ep26/build_tl26.py). The journey (countdown -> the pop back at
the corridor) has NO music, and neither do the turn and B-L-O-C-K: the journey's layered sound is made by ep26/amb26.py from the timeline.
Line ids the v1 pictures key on (hook, j1, j3, j5, j7, j8, j10, j12, pip1, momo1, sg1, sg2, basil2, sg3, in1, us1, tb, try, think,
close) are kept; v1 words now said in several lines are found through XAL (and single words through XAW) in ep26/lib26.js.
18 Dec 2026 (the checker's NOT READY list): Heart's five telling lines became questions a buddy answers (hook -> hookP, j1 -> j1p,
j7 -> j7m, j8 -> j8a and j8r, sg2 -> basil2); the USA keeps only the Florida Keys (us2, basilU and pip2 are cut: they repeated the
weekly rule), India is one question and one card, Basil's "looking for a person" (j8b) is cut, and the close's row 3 comes in on
"grows". About 24 s shorter.
    python3 ep26/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): an HDB corridor, afternoon; the pupil waters a potted plant; water trickles into the flowerpot plate; a faint whine
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "hold": 0.6, "sfx": [["hum@-16", 0.0], ["rumble@-20", 0.2], ["drip@-6", 1.0], ["drip@-8", 1.6], ["ep09_buzz@-14", 2.3], ["whoosh@-10", 3.1], ["ep09_buzz@-6", 3.3]]},
  {"id": "hook", "scene": "coldOpen", "text": "See that little bit of water in the flowerpot plate? What's growing in there?",
   "sfx": [["drip", "water"], ["ping", "growing"]]},
  {"id": "hookP", "scene": "coldOpen", "who": "pip", "text": "Baby mosquitoes, wriggling in the water! And look, one just flew out!",
   "sfx": [["squeeze@-10", "wriggling"], ["ep09_wings@-8", "flew"], ["ep09_buzz@-8", "out"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Easy! Mosquitoes only come out at night. In the daytime, I'm safe!", "sfx": [["jiggle@-6", 0.2], ["whoosh@-8", "daytime"]]},
  {"id": "heartC", "scene": "coldOpen", "text": "Are you sure, Basil? What time does that clock say? And what just flew past your nose?",
   "sfx": [["ep09_tick@-6", "clock"], ["ep09_buzz@-4", "flew"], ["whoosh@-10", "nose"]]},
  {"id": "basilC", "scene": "coldOpen", "who": "basil", "text": "Half past three in the afternoon. And that's a mosquito! In the daytime?!", "sfx": [["ding@-6", "three"], ["jiggle@-6", "mosquito"]]},
  {"id": "heartD", "scene": "coldOpen", "text": "Pip, read the poster on the wall!", "sfx": [["ping", "poster"]]},
  {"id": "pipC", "scene": "coldOpen", "who": "pip", "text": "The Aedes mosquito can spread a disease called dengue. And it bites mostly in the daytime!",
   "sfx": [["pop", "aedes"], ["pop", "dengue"], ["sun_whoosh@-8", "daytime"]]},
  {"id": "basilE", "scene": "coldOpen", "who": "basil", "text": "Uh-oh. So how does it find me?", "sfx": [["ep09_buzz@-12", 0.1]]},
  # ---- LAST TIME'S QUESTION (the Sun episode's Think about it), worked out by the buddies
  {"id": "last", "scene": "lastQ", "text": "That was last time's question too! Even in the dark, a tiny mosquito knows where you are. How does a mosquito find you?",
   "sfx": [["sparkle", "question"], ["whoosh@-10", "dark"], ["ep09_buzz@-10", "tiny"], ["ping", "how"]]},
  {"id": "basilL", "scene": "lastQ", "who": "basil", "text": "It sees me! It has big eyes!", "sfx": [["pop", "sees"]]},
  {"id": "pipL", "scene": "lastQ", "who": "pip", "text": "In the dark? Nobody can see much in the dark. It must sense something else!",
   "sfx": [["lamp_click@-6", "dark"], ["ep03_stamp@-8", "nobody"], ["ping", "else"]]},
  {"id": "heartL", "scene": "lastQ", "text": "Here's a clue. Breathe out onto your hand. What do you feel? And what's in that breath?",
   "sfx": [["ding", "clue"], ["breath@-6", "breathe"], ["ping", "feel"]]},
  {"id": "momoL", "scene": "lastQ", "who": "momo", "text": "It's warm and damp! And we breathe out carbon dioxide. Maybe the mosquito follows our breath!", "hold": 0.3,
   "sfx": [["breath@-8", "warm"], ["sparkle@-6", "carbon"], ["chime@-6", "maybe"]]},
  # ---- TODAY
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, we'll shrink as small as a mosquito egg, test Momo's idea, and see Singapore, India and the USA fight back!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are one Aedes egg; the buddies ride along in their own bubbles (ep26/mw26.js; Heart soft; NATURAL SOUND ONLY)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["hum@-14", 0.0], ["whoosh", 0.5], ["space_warp", 1.1], ["sparkle", 2.2], ["drip@-6", 2.6]]},
  {"id": "j1", "scene": "povEgg", "soft": True, "text": "You're one tiny mosquito egg! Pip, where are we? And what are those little black things beside you?",
   "sfx": [["drip@-10", 0.0], ["pop", "egg"], ["ping", "black"]]},
  {"id": "j1p", "scene": "povEgg", "who": "pip", "text": "We're on the wet wall of a flowerpot plate! And look, more eggs, a whole row, stuck to the wall like glue, just above the water!",
   "sfx": [["drip@-10", "wet"], ["pop", "eggs"], ["ep03_clink@-8", "glue"], ["drip@-8", "water"]]},
  {"id": "j1q", "scene": "povEgg", "soft": True, "text": "So why aren't they hatching? What are they waiting for?", "sfx": [["ping", "waiting"]]},
  {"id": "j1b", "scene": "povEgg", "who": "basil", "text": "Water! Maybe they're waiting for the water to reach them!", "sfx": [["drip", "water"], ["drip@-4", "reach"]]},
  {"id": "j2", "scene": "povSplash", "silent": 2.4, "sfx": [["splash", 0.1], ["pipe_rush@-8", 0.3], ["ep05_gulp@-6", 1.0], ["underwater@-6", 1.2]]},
  {"id": "j2b", "scene": "povHatch", "who": "basil", "text": "The water covered the eggs, and look, they hatch! I was right!",
   "sfx": [["underwater@-12", 0.0], ["ep05_crack@-6", "hatch"], ["bubble@-6", "right"]]},
  {"id": "j3", "scene": "povHatch", "soft": True, "text": "Look at it wriggle! This is called a larva, or a wriggler. Momo, why does it keep swimming up to the surface?",
   "sfx": [["squeeze@-10", "wriggle"], ["bubble@-6", "larva"], ["bubble@-8", "surface"]]},
  {"id": "j3m", "scene": "povHatch", "who": "momo", "text": "Look at its tail! A little tube pokes up through the surface. It's breathing air!",
   "sfx": [["bubble@-6", "tail"], ["pop", "tube"], ["breath@-12", "breathing"]]},
  {"id": "j4", "scene": "povPupa", "soft": True, "text": "Pip, read the calendar. How many days has it been a larva?", "sfx": [["underwater@-14", 0.0], ["ping", "calendar"]]},
  {"id": "j4p", "scene": "povPupa", "who": "pip", "text": "About four days! And look, it's changed shape!", "sfx": [["ep09_tick", "about"], ["ep09_tick", "four"], ["sparkle@-8", "shape"]]},
  {"id": "j5", "scene": "povPupa", "soft": True, "text": "This new shape is called a pupa. Momo, is it eating?", "sfx": [["ding@-6", "pupa"], ["ping", "eating"]]},
  {"id": "j5m", "scene": "povPupa", "who": "momo", "text": "No! It doesn't eat. It just seems to float near the surface, and change.",
   "sfx": [["bubble@-8", "float"], ["sparkle@-6", "change"]]},
  {"id": "j6", "scene": "povEmerge", "silent": 2.6, "sfx": [["ep05_crack", 0.2], ["squeeze@-6", 0.8], ["bubble@-10", 1.9]]},
  {"id": "j7", "scene": "povEmerge", "soft": True, "text": "What's it doing now, Momo?", "sfx": [["ping", "doing"]]},
  {"id": "j7m", "scene": "povEmerge", "who": "momo", "text": "It's standing on the water! And now, it flies!",
   "sfx": [["bubble@-10", "standing"], ["ep09_wings@-6", "flies"], ["whoosh", "flies+0.2"]]},
  {"id": "j7b", "scene": "povEmerge", "who": "basil", "text": "Egg, larva, pupa, adult! Four stages!",
   "sfx": [["pop", "egg"], ["pop", "larva"], ["pop", "pupa"], ["pop", "adult"]]},
  {"id": "j7p", "scene": "povEmerge", "who": "pip", "text": "Two more days: about a week!",
   "sfx": [["ep09_tick", "two"], ["ding", "week"]]},
  {"id": "j8", "scene": "povNeed", "soft": True, "text": "Basil, what's that one doing on the flower?",
   "sfx": [["ep09_buzz@-14", 0.0], ["ping", "doing"]]},
  {"id": "j8a", "scene": "povNeed", "who": "basil", "text": "Sipping from it! But ours flies straight past. Why?",
   "sfx": [["ep06_slurp@-8", "sipping"], ["whoosh@-8", "past"]]},
  {"id": "j8r", "scene": "povNeed", "soft": True, "text": "Pip, read NEA's card. What does she need?", "sfx": [["ping", "need"]]},
  {"id": "j8p", "scene": "povNeed", "who": "pip", "text": "Males drink only plant juices. But the female bites! She needs blood, to make her eggs.",
   "sfx": [["ep06_slurp@-10", "juices"], ["pop", "female"], ["pop", "eggs"]]},
  {"id": "j9", "scene": "povHunt", "silent": 2.0, "sfx": [["ep09_buzz@-10", 0.0], ["wind@-14", 0.2], ["whirr@-16", 0.6]]},
  {"id": "j10", "scene": "povHunt", "soft": True, "text": "Momo, it's your idea. Where is she flying now?", "sfx": [["ep09_buzz@-12", 0.0], ["ping", "where"]]},
  {"id": "j10m", "scene": "povHunt", "who": "momo", "text": "Along those blue curls! It's carbon dioxide, breathed out by someone nearby. She's going to follow it! My idea was right!",
   "sfx": [["ep07_exhale@-6", "carbon"], ["sparkle@-8", "breathed"], ["whoosh", "follow"], ["chime@-4", "right"]]},
  {"id": "j10p", "scene": "povHunt", "who": "pip", "text": "The card says a mosquito can sense it from more than nine metres away!", "sfx": [["pop", "nine"]]},
  {"id": "j11", "scene": "povClose", "silent": 1.6, "sfx": [["ep09_buzz@-8", 0.0], ["rumble@-12", 0.3], ["riser@-10", 0.5]]},
  {"id": "j12", "scene": "povClose", "soft": True, "text": "Closer now. What else is she sensing?", "sfx": [["ep09_buzz@-8", 0.0], ["ping", "else"]]},
  {"id": "j12b", "scene": "povClose", "who": "basil", "text": "She can smell the skin! And it's warm. She can feel the warmth!",
   "sfx": [["ep07_sniff@-4", "smell"], ["sun_whoosh@-8", "warmth"]]},
  {"id": "j12m", "scene": "povClose", "who": "momo", "text": "First our breath, then our smell, then our warmth. That's how she finds us!", "sfx": [["ep09_buzz@-4", "finds"]]},
  {"id": "j13", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-6", 0.0], ["pop", 0.55], ["hum@-16", 0.7], ["ep09_buzz@-18", 0.9]]},
  # ---- BACK AT THE CORRIDOR, THE TURN (music stays out)
  {"id": "pip1", "scene": "corridor", "who": "pip", "text": "Phew, no bite! And it all started in one little flowerpot plate!", "sfx": [["pop", "flowerpot"]]},
  {"id": "turnQ", "scene": "corridor", "text": "So, buddies: what did every egg need, before it could hatch?", "sfx": [["ping", "need"]]},
  {"id": "basilT", "scene": "corridor", "who": "basil", "text": "Water! No water, no hatching!", "sfx": [["drip", "water"]]},
  {"id": "turnR", "scene": "turn", "text": "How much water? Pip, read NEA's card!", "sfx": [["riser@-8", 0.0], ["ping", "card"]]},
  {"id": "pipT", "scene": "turn", "who": "pip", "text": "Aedes mosquitoes breed in clean, stagnant water, even as little as a twenty-cent coin!",
   "sfx": [["drip", "stagnant"], ["ep03_coin", "coin"]]},
  {"id": "momo1", "scene": "turn", "who": "momo", "text": "Then let's stop the water! No water, no new mosquitoes!", "hold": 0.3, "sfx": [["splash@-6", "no"], ["tada@-4", "mosquitoes"]]},
  # ---- SINGAPORE: B-L-O-C-K (no music)
  {"id": "sg1", "scene": "wipeout", "text": "In Singapore, NEA, the National Environment Agency, calls this the Mozzie Wipeout. Basil, read the first two letters!",
   "sfx": [["whoosh", "singapore"], ["ep03_stamp@-6", "wipeout"], ["ping", "letters"]]},
  {"id": "wB", "scene": "wipeout", "who": "basil", "text": "B: break up hardened soil in plant pots. L: lift and empty flowerpot plates.",
   "sfx": [["ep05_crack@-8", "break"], ["splash@-8", "empty"]]},
  {"id": "wO", "scene": "wipeout", "who": "momo", "text": "O: overturn pails. C: change the water in vases.", "sfx": [["thud@-6", "overturn"], ["drip", "change"]]},
  {"id": "wK", "scene": "wipeout", "who": "pip", "text": "K: keep roof gutters clear. And do it all at least once a week!", "sfx": [["whoosh@-6", "keep"], ["ding", "week"]]},
  # ---- WOLBACHIA (a soft music bed returns)
  {"id": "sg2", "scene": "wolbachia", "text": "And Singapore has a second trick. Look at that box: what's coming out?", "sfx": [["reveal@-6", "trick"], ["ping", "box"], ["ep09_swarm@-10", "coming"]]},
  {"id": "basil2", "scene": "wolbachia", "who": "basil", "text": "More mosquitoes?! They'll bite everyone!", "sfx": [["jiggle@-6", 0.2]]},
  {"id": "sgQ", "scene": "wolbachia", "text": "Pip, read the box. Are these males, or females?", "sfx": [["ping", "box"], ["ep09_swarm@-12", "these"]]},
  {"id": "sg3", "scene": "wolbachia", "who": "pip", "text": "Males! Project Wolbachia males, carrying a natural bacterium called Wolbachia. And males don't bite!",
   "sfx": [["ep09_swarm@-8", "project"], ["sparkle", "bacterium"], ["pop", "don't"]]},
  {"id": "sgM", "scene": "wolbachia", "text": "When these males meet wild females, what happens to the eggs? Momo, watch!", "sfx": [["ping", "eggs"]]},
  {"id": "momoW", "scene": "wolbachia", "who": "momo", "text": "The eggs don't hatch! So fewer and fewer mosquitoes grow up!", "sfx": [["ep09_tick", "hatch"], ["pop", "fewer#2"]]},
  {"id": "sgR", "scene": "wolbachia", "text": "Did it work? Basil, read the results!", "sfx": [["ping", "work"]]},
  {"id": "basilW", "scene": "wolbachia", "who": "basil", "text": "By October twenty twenty-six, it covered more than half of Singapore's homes. In release areas, the risk of dengue fell by more than seventy per cent!",
   "sfx": [["ding", "october"], ["lamp_click", "half"], ["tada@-6", "seventy"]]},
  # ---- INDIA
  {"id": "in0", "scene": "worldIN", "text": "And in India? Momo, read the card: where do mosquitoes breed there?", "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["ping", "where"]]},
  {"id": "in1", "scene": "worldIN", "who": "momo", "text": "In water coolers and tanks! India's dengue experts say: once a week, empty, scrub and dry the coolers, and cover the tanks.",
   "sfx": [["whirr@-10", "coolers"], ["splash@-6", "empty"], ["squeeze@-8", "scrub"], ["thud@-6", "cover"]]},
  # ---- THE USA
  {"id": "us1", "scene": "worldUS", "text": "And in the USA? Pip, read the news from the Florida Keys!", "sfx": [["whoosh", "usa"], ["ping", "keys"]]},
  {"id": "pipU", "scene": "worldUS", "who": "pip", "text": "In June twenty twenty-five, the Florida Keys released male Wolbachia mosquitoes too!",
   "sfx": [["ep09_swarm@-10", "released"]]},
  # ---- TEXTBOOK LINKS
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Three, you learn about life cycles. Basil, what were the mosquito's stages?", "sfx": [["ding", "three"], ["ping", "stages"]]},
  {"id": "tbB", "scene": "recap", "who": "basil", "text": "An egg, a larva, a pupa, and an adult. And round again!",
   "sfx": [["pop", "egg"], ["pop", "larva"], ["pop", "pupa"], ["pop", "adult"], ["whoosh@-10", "round"]]},
  {"id": "tbS", "scene": "recap", "text": "In Primary Six, you learn about populations. Momo, what happens to a population when fewer eggs hatch?",
   "sfx": [["ding", "six"], ["ep09_tick", "fewer"]]},
  {"id": "tbM", "scene": "recap", "who": "momo", "text": "It gets smaller! Fewer eggs hatching, fewer mosquitoes!", "sfx": [["ep09_tick", "smaller"]]},
  {"id": "try", "scene": "try", "text": "Try this, with a grown-up: a water hunt at home! How many hiding places for water can you find?", "sfx": [["pop", "try"], ["ping", "find"]]},
  {"id": "tryB", "scene": "try", "who": "basil", "text": "None! Our home is dry!", "sfx": [["jiggle@-6", "none"]]},
  {"id": "tryP", "scene": "try", "who": "pip", "text": "Not so fast! I found three: flowerpot plates, pails and vases!", "sfx": [["pop", "plates"], ["pop", "pails"], ["pop", "vases"]]},
  {"id": "tryM", "scene": "try", "who": "momo", "text": "So tip out the water, and scrub the sides, where eggs stick. Leave anything up high to grown-ups. Every week!", "hold": 0.4,
   "sfx": [["splash@-8", "tip+0.4"], ["splash@-11", "tip+0.85"], ["thud@-14", "tip+1.4"], ["squeeze@-8", "sides"], ["ding", "every"]]},   # 18 Dec: on the plate's stream reaching the drain, the pail's water, the pail landing, the brush
  {"id": "think", "scene": "think", "text": "Think about it! A car drives under an ERP gantry without stopping. How does an ERP gantry know a car has paid? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["pass_by@-4", "drives"], ["sparkle", "know"]]},
  {"id": "close", "scene": "close", "text": "So, buddies: how does a mosquito find you?", "sfx": [["ding", "buddies"]]},
  {"id": "closeB", "scene": "close", "who": "basil", "text": "She follows the carbon dioxide we breathe out!", "sfx": [["pop", "carbon"]]},
  {"id": "closeM", "scene": "close", "who": "momo", "text": "Then she smells our skin, and feels our warmth!", "sfx": [["pop", "smells"]]},
  {"id": "closeP", "scene": "close", "who": "pip", "text": "And she grows up in a little water. So from today, every week, stop the water!", "hold": 0.4,
   "sfx": [["pop", "every"], ["splash@-8", "stop"], ["sparkle", "water#2"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
BEDS = [["pad_wonder", "sg2", "pipU", -17], ["pad_wonder", "tb", "closeP", -15]]
THINK = "Think about it! A car drives under an ERP gantry without stopping. How does an ERP gantry know a car has paid? Answer next time!"
NEXTQ = ["NEXT TIME", "How does an ERP gantry", "know a car has paid?"]

spec = {"episode": "SAU EP27", "title": "How does a mosquito find you? Be a mosquito!",
        "tag": "🌏 TheOneApp, Explored · EP 27 · Dengue mosquitoes",
        "intro": {"goals": [["🥚", "Shrink to a mosquito egg", "shrink"], ["💡", "Test Momo's idea", "test"], ["🌏", "Singapore, India, USA fight back", "fight"]]},
        "next": NEXTQ, "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["💨", "She follows our carbon dioxide", "carbon", 0, "#3a86ff"], ["👃", "Then our smell and warmth", "smells", 0, "#2d6a4f"], ["💧", "She grows up in a little water", "grows", 0, "#e85d04"]]},
        "kws": [["momoL", "carbon", "CARBON DIOXIDE", "#0077b6"], ["j3", "larva", "LARVA", "#b5651d"], ["j5", "pupa", "PUPA", "#7a5a3c"],
                ["pipT", "stagnant", "STAGNANT WATER", "#2a9d8f"], ["tb", "life", "LIFE CYCLE", "#2d6a4f"], ["tbS", "population", "POPULATION", "#7b2cbf"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("pip1")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
assert not any(ids.index(b[1]) <= ids.index(t) <= ids.index(b[2]) for b in BEDS for t in ("turnQ", "pipT", "momo1", "sg1", "wB", "wO", "wK")), "no music under the turn or B-L-O-C-K"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w.split("#")[0] in E0[sid]["text"].lower(), (sid, w)
CLOSE = " ".join(E0[i]["text"].lower() for i in ("close", "closeB", "closeM", "closeP"))
for _, _, w, *_ in spec["close"]["rows"]: assert w in CLOSE, w
for _, _, w in spec["intro"]["goals"]: assert w in E0["welcome"]["text"].lower(), w
assert E0["think"]["text"] == THINK and "How does an ERP gantry know a car has paid?" in THINK and THINK.endswith("Answer next time!"), "the ERP episode answers this"
assert "How does a mosquito find you?" in E0["last"]["text"] and "Even in the dark, a tiny mosquito knows where you are." in E0["last"]["text"], "the Sun episode's Think about it"
# THE SOCRATIC RULE (teacher, 17 Dec 2026): Heart only asks, points and names. Every Heart line must hold a question, or be on the short
# list below: a pointing line that hands the reading to a buddy ("Pip, read ..."), a naming line, or the fixed series lines.
NAMES_OR_POINTS = {"heartD": "points: Pip reads the poster", "sg1": "names NEA's Mozzie Wipeout; Basil reads the letters",
                   "welcome": "series line", "ready": "series line", "think": "series line", "nyk": "series line", "sub": "series line"}
def heart_tells(segs):
    return [x["id"] for x in segs if not x.get("who") and x.get("text") and "?" not in x["text"] and x["id"] not in NAMES_OR_POINTS and x["id"] != "watch"]
assert not heart_tells(SEG), ("Heart only asks, points and names", heart_tells(SEG))
for i in ("heartD", "sg1", "j4", "j8r", "turnR", "sgQ", "sgR", "in0", "us1"): assert "read" in E0[i]["text"].lower(), i
# no Heart line may carry a told fact that a buddy says later (the old v1 habits): "because", "is made of", "that means" fail the build
for x in SEG:
    if not x.get("who") and x.get("text"): assert not any(k in x["text"].lower() for k in ("because", "is made of", "that means")), ("Heart explains", x["id"])
# the science each buddy reaches (SCRIPT_v2_socratic.md section 1): said by a buddy, never by Heart
for i, w in (("pipC", "daytime"), ("momoL", "carbon dioxide"), ("j1p", "glue"), ("j2b", "hatch"), ("j3m", "breathing air"), ("j5m", "doesn't eat"),
             ("j7b", "four stages"), ("j7p", "about a week"), ("j7m", "standing on the water"), ("j8a", "sipping"), ("hookP", "mosquitoes"), ("j1p", "flowerpot"), ("basil2", "more mosquitoes"), ("j8p", "blood"), ("j10m", "carbon dioxide"), ("j12b", "warmth"), ("basilT", "water"),
             ("pipT", "twenty-cent"), ("sg3", "don't bite"), ("momoW", "don't hatch"), ("tbM", "smaller")):
    assert E0[i].get("who") and w in E0[i]["text"].lower(), (i, w)

json.dump(spec, open(f"{H}/ep26_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep26_segments.json", len(SEG), "segments")

# ---- the Shorts: Socratic too (the rule covers every video). The episode's own pictures; lines cut from the episode ("new_cut") or new.
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
# Short 1 (the hunt): she needs blood; she follows the carbon dioxide (from 9 m), then smell and warmth
S1 = [{"id": "q1", "scene": "qcard", "text": "How does a mosquito find you? Let's follow one!", "new": True},
      ep("j6", silent=2.0, sfx=[["ep05_crack", 0.15], ["squeeze@-6", 0.5], ["ep09_wings@-6", 1.2]]),
      ep("j8", id="j8s", text="Why does ours fly straight past the flower? Pip, read the card: what does she need?", new_cut=True, sfx=[["ep09_buzz@-14", 0.0], ["whoosh@-8", "past"], ["ping", "need"]]), ep("j8p"),
      ep("j10", id="j10s", text="Where is she flying now?", new_cut=True),
      ep("j10m", id="j10ms", text="Along those blue curls! It's carbon dioxide, breathed out by someone nearby. She's going to follow it!", new_cut=True,
         sfx=[["ep07_exhale@-6", "carbon"], ["sparkle@-8", "breathed"], ["whoosh", "follow"]]),
      ep("j10p"), ep("j12"), ep("j12b"),
      ep("j12m", id="j12ms", text="First our breath, then our smell, then our warmth!", new_cut=True, sfx=[["ep09_buzz@-4", "warmth"]]),
      ep("j13"), WATCH, NYK_S, SUB_S]
# Short 2 (Project Wolbachia): why let out more mosquitoes?
S2 = [{"id": "q2", "scene": "qcard", "text": "Why would Singapore let out more mosquitoes?", "new": True},
      ep("basil2"), ep("sgQ"), ep("sg3"), ep("sgM"), ep("momoW"), ep("sgR"), ep("basilW"), WATCH, NYK_S, SUB_S]
for S_ in (S1, S2):
    bad = heart_tells(S_)
    assert not bad, ("Shorts: Heart only asks, points and names", bad)      # fails the build if Heart tells a fact in a Short
for n, segs, title, kws in (("short1", S1, "How does a mosquito find you?", [["j10ms", "carbon", "CARBON DIOXIDE", "#0077b6"]]),
                            ("short2", S2, "Why let out MORE mosquitoes?", [["sg3", "wolbachia", "WOLBACHIA", "#7b2cbf"]])):
    json.dump({"episode": f"SAU EP27 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.35 if s.get("soft") else 2.9 if s.get("who") else 2.6
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0; rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s) + .55
    if name == "episode": print("\n".join(rows))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
