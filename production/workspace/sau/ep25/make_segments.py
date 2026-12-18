"""ep25/make_segments.py: writes ep25_segments.json, EP26 "Why Does The Sun Shine? Shrink Into The Sun's Core!" (TheOneApp, Explored; the
folder keeps its old name, ep25), plus short1_segments.json ("Why does the Sun shine? Shrink into its core!") and short2_segments.json
("Can you look at the Sun if you wear sunglasses?").

v2, 18 Dec 2026 (ep25/SCRIPT_v2_socratic.md; handbook "Rule 17 Dec 2026"): the Socratic rewrite. Heart only asks, points and names; the
buddies guess, get it wrong, test the guess against what they see, and say each idea themselves: last time's answer (the Christmas
episode's "What happens to the atoms inside the Sun?"), the journey (the micro-journey in ep25/mw25.js: you and the buddies are hydrogen
nuclei in the Sun's core, each in a glowing bubble), the Sun-safety rule, fission against fusion, fusion on Earth (ITER, NIF), the turn,
the textbook links, the Try this and the close. Real-world news is read out by a buddy from a card Heart points at. EP26 goes out on
23 December 2026 (10:00Z); its own Think about it leads to the Dengue episode. Names Kokoro says wrongly are fixed in the voice step only
(ep25/voice25.py), never here.

Format: the EP20 kit, as ep23/make_segments.py. "who": heart (default) | pip | momo | basil. "soft": Heart's quiet journey voice.
"silent": picture-only seconds. A sound can be timed on a WORD of its segment (["ding", "sun"], "word#2", "word+0.2"), carry a level
("wind@-10"), and "beds" lays a soft music bed from one segment to another (ep25/build_tl25.py). The journey (countdown -> the pop back
at the playground) has NO music: its layered sound is made by ep25/amb25.py from the timeline.
    python3 ep25/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): an HDB void deck at noon; the pupil steps out of the shade onto the bright playground and pulls on a cap
  {"id": "c0", "scene": "coldOpen", "silent": 3.4, "sfx": [["ep08_birds@-10", 0.0], ["ep05_kids@-16", 0.0], ["footsteps@-6", 0.4], ["whoosh@-10", 2.2], ["pop", 2.7]]},
  {"id": "hook", "scene": "coldOpen", "text": "Step into the sunshine in Singapore: warm! You can feel the Sun's light and heat on your skin. So why does the Sun shine? And how does its energy reach you?",
   "sfx": [["sun_whoosh@-8", "sunshine"], ["chime@-6", "warm"], ["sun_whoosh@-6", "light"], ["ping", "why"], ["ping", "how"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Easy! The Sun's a giant fire, like a barbecue pit!", "sfx": [["crackle@-14", 0.3]]},
  # ---- LAST TIME'S QUESTION (the Christmas episode's Think about it), worked out by the buddies
  {"id": "last", "scene": "lastQ", "text": "Hold that thought, Basil! First, last time's question. A nuclear power station splits atoms. The Sun gets energy from atoms in a different way. What happens to the atoms inside the Sun?",
   "sfx": [["sparkle", "question"], ["hum@-14", "station"], ["pop", "splits"], ["sun_whoosh@-8", "sun"], ["ping", "what"]]},
  {"id": "pipA", "scene": "lastQ", "who": "pip", "text": "It can't be a fire, Basil! A fire needs air. Look, the candle goes out. And there's no air in space!",
   "sfx": [["ep03_clink@-6", "look"], ["hiss@-12", "out"], ["space_warp@-12", "space"]]},
  {"id": "heartB", "scene": "lastQ", "text": "Here's a clue. What does the power station do to a big atom? And what's the opposite of that?",
   "sfx": [["ding", "clue"], ["ping", "atom"], ["ping", "opposite"]]},
  {"id": "basilB", "scene": "lastQ", "who": "basil", "text": "It splits it into two smaller atoms!", "sfx": [["split_boom@-12", "splits"], ["pop", "two"]]},
  {"id": "momoA", "scene": "lastQ", "who": "momo", "text": "And the opposite of splitting is joining! Maybe in the Sun, small atoms join together!", "hold": 0.3, "sfx": [["ep03_stamp@-4", "joining"], ["chime@-6", "together"]]},
  # ---- TODAY
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today: shrink into the core of the Sun, ride its light to Earth, and test Momo's idea!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- THE MICRO-JOURNEY (ep25/mw25.js; Heart soft; natural sound only, made by ep25/amb25.py)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["sun_whoosh@-6", 0.0], ["space_warp@-4", 0.8], ["deep@-8", 1.8], ["sparkle", 2.5]]},
  {"id": "j1a", "scene": "mwCore", "soft": True, "text": "We've shrunk! We're deep in the core of the Sun. Each of us is the tiny centre of a hydrogen atom: a nucleus. Pip, read the thermometer!"},
  {"id": "j1b", "scene": "mwCore", "who": "pip", "text": "Fifteen million degrees Celsius! No wonder we're zooming about so fast!"},
  {"id": "j1c", "scene": "mwCore", "soft": True, "text": "And how much room do we have?"},
  {"id": "j1d", "scene": "mwCore", "who": "momo", "text": "Hardly any! We're squeezed on every side.", "hold": 0.3},
  {"id": "j2", "scene": "mwFuse", "silent": 3.2},
  {"id": "j2a", "scene": "mwFuse", "soft": True, "text": "Slow motion! What happened to those two?"},
  {"id": "j2b", "scene": "mwFuse", "who": "basil", "text": "They were so fast that they crashed, and stuck together!"},
  {"id": "j2c", "scene": "mwFuse", "soft": True, "text": "Why do they crash so hard in here?"},
  {"id": "j2d", "scene": "mwFuse", "who": "momo", "text": "It's so hot that we zoom super fast, and so squeezed that we can't dodge! I was right: in the Sun, atoms join!", "hold": 0.3},
  {"id": "j2e", "scene": "mwFuse", "soft": True, "text": "Joining has a name: fusion. Now count. How many hydrogen go in, and what comes out?"},
  {"id": "j2f", "scene": "mwFuse", "silent": 2.6},
  {"id": "j2g", "scene": "mwFuse", "who": "pip", "text": "Four hydrogen go in. One bigger nucleus comes out!"},
  {"id": "j3a", "scene": "mwMass", "soft": True, "text": "Its name is helium. Now weigh them: four hydrogen, and one helium. Which is heavier?"},
  {"id": "j3b", "scene": "mwMass", "who": "basil", "text": "They'll be the same! Nothing fell off."},
  {"id": "j3c", "scene": "mwMass", "who": "pip", "text": "Look closely! The helium is a tiny bit lighter. Some mass is missing!"},
  {"id": "j3d", "scene": "mwMass", "soft": True, "text": "So where did the missing mass go? Remember the flash."},
  {"id": "j3e", "scene": "mwMass", "who": "momo", "text": "It turned into energy! A tiny bit of mass became a lot of light and heat. That's why the Sun shines!", "hold": 0.5},
  {"id": "j4a", "scene": "mwOut", "soft": True, "text": "Now follow that light. Is it flying straight out of the Sun?"},
  {"id": "j4b", "scene": "mwOut", "who": "basil", "text": "No! Bump! Bounce! It keeps crashing into the crowd. It's like a maze!"},
  {"id": "j4c", "scene": "mwOut", "soft": True, "text": "Pip, read the calendar while it bounces."},
  {"id": "j4d", "scene": "mwOut", "who": "pip", "text": "A thousand years. Ten thousand. A hundred thousand! Getting out takes ages!", "hold": 0.3},
  {"id": "j5", "scene": "mwSurf", "silent": 2.2},
  {"id": "j5a", "scene": "mwSurf", "soft": True, "text": "The surface, at last! Basil, do you see any flames, or smoke?"},
  {"id": "j5b", "scene": "mwSurf", "who": "basil", "text": "No flames. No smoke. It's bubbling, like hot porridge! It isn't burning. It glows because it's so hot!", "hold": 0.3},
  {"id": "j6", "scene": "mwSpace", "silent": 1.8},
  {"id": "j6a", "scene": "mwSpace", "soft": True, "text": "Now the light is free. Start the clock! How far is it to Earth?"},
  {"id": "j6b", "scene": "mwSpace", "who": "momo", "text": "A hundred and fifty million kilometres! There goes Mercury. And Venus!"},
  {"id": "j6c", "scene": "mwSpace", "who": "pip", "text": "Earth! Stop the clock! Eight minutes and twenty seconds.", "hold": 0.5},
  {"id": "j7", "scene": "mwEarth", "silent": 1.6},
  {"id": "j7a", "scene": "mwEarth", "soft": True, "text": "We've landed in Singapore! What does our light do here?"},
  {"id": "j7b", "scene": "mwEarth", "who": "momo", "text": "It warms the land and the sea!"},
  {"id": "j7c", "scene": "mwEarth", "who": "basil", "text": "A leaf catches it to make food!"},
  {"id": "j7d", "scene": "mwEarth", "who": "pip", "text": "And a solar panel turns it into electricity!", "hold": 0.3},
  {"id": "jG", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-8", 0.0], ["pop", 0.6], ["ep08_birds@-12", 0.7], ["ep05_kids@-18", 0.8]]},
  # ---- BACK AT THE PLAYGROUND: the Sun-safety rule (no music)
  {"id": "basil2", "scene": "playground", "who": "basil", "text": "Cool! Let's look at the Sun through my binoculars!", "sfx": [["ep03_clink@-6", 0.4]]},
  {"id": "pip1", "scene": "playground", "who": "pip", "text": "No, Basil! Never look straight at the Sun. Not even with sunglasses, and never through binoculars!",
   "sfx": [["ep09_slap@-10", 0.25], ["ep03_stamp@-8", "never"]]},
  {"id": "safeQ", "scene": "eyes", "text": "Pip's right! Think back to our trip. How much energy is in that light?", "sfx": [["ding", "right"], ["sun_whoosh@-10", "energy"]]},
  {"id": "safeM", "scene": "eyes", "who": "momo", "text": "Enough to warm the whole Earth! It could burn your eyes. And binoculars gather even more light.",
   "sfx": [["ep03_stamp@-6", "burn"], ["ep03_stamp@-6", "binoculars"]]},
  {"id": "momo1", "scene": "eyes", "who": "momo", "text": "So how do scientists study the Sun?"},
  {"id": "usA", "scene": "eyes", "who": "basil", "text": "Not with sunglasses! With special Sun filters? Or by sending a spacecraft?", "sfx": [["pop", "filters"], ["whoosh@-6", "spacecraft"]]},
  # ---- THE WORLD (a soft music bed): Heart points and names; a buddy reads the card
  {"id": "us1", "scene": "worldUS", "text": "Look! This is NASA's Parker Solar Probe, from the USA. Pip, read its record!",
   "sfx": [["whoosh", "look"], ["ping", "nasa's"], ["sun_whoosh@-6", "probe"]]},
  {"id": "us2", "scene": "worldUS", "who": "pip", "text": "December twenty twenty-four: it flew within about six million kilometres of the Sun's surface, faster than anything people have ever built!",
   "sfx": [["ding", "six"], ["whoosh", "faster"]]},
  {"id": "in1", "scene": "worldIN", "text": "And this is Aditya L1, from ISRO, in India. Momo, what did it spot?",
   "sfx": [["whoosh", "india"], ["ping", "isro"]]},
  {"id": "in2", "scene": "worldIN", "who": "momo", "text": "It watches the Sun all day, every day. In August twenty twenty-six, ISRO said it spotted tiny bright spots, hours before big bursts on the Sun!",
   "sfx": [["ep09_tick", "day"], ["ep09_tick", "day#2"], ["sparkle", "tiny"], ["sun_whoosh@-8", "bursts"]]},
  {"id": "in3", "scene": "worldIN", "who": "basil", "text": "An early warning! That could help keep satellites safe.", "hold": 0.3, "sfx": [["ding", "warning"], ["ping", "safe"]]},
  # ---- FISSION AGAINST FUSION (the buddies put the two side by side; Heart names fission)
  {"id": "vs1", "scene": "versus", "text": "Now put the nuclear power station next to the Sun. Splitting has a name too: fission. So what's different?", "sfx": [["pop", "station"], ["pop", "sun"], ["reveal@-4", "fission"]]},
  {"id": "vs2", "scene": "versus", "who": "pip", "text": "Fission splits big atoms, like uranium. Fusion joins the smallest atoms, hydrogen!", "sfx": [["split_boom@-12", "splits"], ["thud@-8", "joins"], ["sparkle", "hydrogen"]]},
  {"id": "vs5", "scene": "versus", "who": "basil", "text": "Split or join, a tiny bit of mass goes missing, and becomes lots of energy!", "hold": 0.3, "sfx": [["chime@-4", "energy"]]},
  # ---- FUSION ON EARTH (real research, told fairly; a soft music bed)
  {"id": "lab1", "scene": "lab", "who": "momo", "text": "If the Sun can do it, can people make fusion on Earth?"},
  {"id": "lab4", "scene": "lab", "text": "Let's see! This is ITER, being built in France. Pip, read its card!", "sfx": [["whoosh", "france"], ["ping", "card"]]},
  {"id": "lab5", "scene": "lab", "who": "pip", "text": "Seven members, including India and the USA. The plan: heat hydrogen to a hundred and fifty million degrees: ten times hotter than the Sun's core!",
   "sfx": [["ping", "india"], ["ping", "usa"], ["power_up@-8", "hundred"], ["ding", "ten"]]},
  {"id": "labQ", "scene": "lab", "text": "Ten times hotter than the Sun? Why does it need to be so hot?", "sfx": [["ping", "why"]]},
  {"id": "labB", "scene": "lab", "who": "basil", "text": "The Sun's huge weight squeezes its core. We can't squeeze that hard on Earth, so it needs more heat!",
   "sfx": [["squeeze@-8", "squeezes"], ["thud@-8", "can't"], ["power_up@-10", "heat"]]},
  {"id": "lab6", "scene": "lab", "text": "And this is the National Ignition Facility, in California, USA. Momo, what happened in December twenty twenty-two?", "sfx": [["whoosh", "california"], ["ping", "usa"]]},
  {"id": "lab7", "scene": "lab", "who": "momo", "text": "One hundred and ninety-two lasers squeezed a tiny pellet of hydrogen. For the first time, more fusion energy came out than the laser light put in!",
   "sfx": [["zap@-8", "lasers"], ["squeeze@-8", "squeezed"], ["sparkle", "more"]]},
  {"id": "lab8", "scene": "lab", "text": "So can we plug into fusion power now?", "sfx": [["pop", "plug"]]},
  {"id": "lab9", "scene": "lab", "who": "pip", "text": "Not yet! Powering those lasers took about a hundred times more electricity than the fusion gave back. These are still experiments. A fusion power station is many years away.",
   "hold": 0.3, "sfx": [["thud@-8", "hundred"], ["ep09_tick", "years"]]},
  # ---- THE TURN (no music; a breath)
  {"id": "momo2", "scene": "turn", "who": "momo", "text": "So the sunshine on my face right now: how old is it?", "sfx": [["ep08_birds@-14", 0.0]]},
  {"id": "turnP", "scene": "turn", "who": "pip", "text": "Eight minutes and twenty seconds through space. But before that, many thousands of years, bouncing inside the Sun!",
   "sfx": [["ding", "eight"], ["riser@-12", "but"], ["thud@-6", "bouncing"]]},
  {"id": "turnB", "scene": "turn", "who": "basil", "text": "So this sunshine is older than the pyramids! Whoa.", "hold": 0.8, "sfx": [["stinger@-6", "older"]]},
  # ---- TEXTBOOK LINKS (levels said aloud; the buddies give the answers)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Six, you learn about our primary source of energy. What is it, and what two things does it give the Earth?",
   "sfx": [["ding", "six"], ["sparkle", "primary#2"], ["ping", "what"]]},
  {"id": "tbB", "scene": "recap", "who": "basil", "text": "The Sun! It gives us heat and light.", "sfx": [["pop", "heat"], ["pop", "light"]]},
  {"id": "tbM", "scene": "recap", "who": "momo", "text": "Plants use the light to make food. That's photosynthesis!", "sfx": [["ep05_leaf", "plants"]]},
  {"id": "tbP", "scene": "recap", "who": "pip", "text": "And a solar panel changes light energy into electrical energy.", "hold": 0.3, "sfx": [["panel_hit@-6", "solar"], ["pop", "electrical"]]},
  # ---- TRY THIS (Heart sets it up and asks; the buddies guess, check and explain)
  {"id": "try", "scene": "try", "text": "Try this, with a grown-up! Fill two same cups with the same amount of water. Wrap one in a dark cloth, one in a white cloth. Leave both in the morning sun for half an hour, while you wait in the shade. Which water will be warmer?",
   "sfx": [["pop", "fill"], ["bubble", "water"], ["pop", "dark"], ["pop", "white"], ["ep08_birds@-12", "morning"], ["ep09_tick", "half"], ["ep09_tick", "hour"], ["ping", "which"]]},
  {"id": "tryB", "scene": "try", "who": "basil", "text": "The same! They got the same sunshine."},
  {"id": "tryP", "scene": "try", "who": "pip", "text": "Let's check. The dark one is warmer!", "sfx": [["ding", "warmer"]]},
  {"id": "tryM", "scene": "try", "who": "momo", "text": "Only the colour changed, so it's a fair test. Dark colours take in more light, and it turns into heat. So wear light colours on a hot day!", "hold": 0.4, "sfx": [["chime@-6", "fair"], ["pop", "heat"]]},
  # ---- THINK ABOUT IT (the Dengue episode answers it)
  {"id": "think", "scene": "think", "text": "Think about it! Even in the dark, a tiny mosquito knows where you are. How does a mosquito find you? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["ep09_wings@-14", "mosquito"], ["ping", "dark"], ["sparkle", "find"]]},
  # ---- CLOSE (Heart asks; the buddies say it back)
  {"id": "close", "scene": "close", "text": "So, buddies: why does the Sun shine?", "sfx": [["ding", "buddies"]]},
  {"id": "closeB", "scene": "close", "who": "basil", "text": "It isn't a fire! Deep in its core, hydrogen joins into helium: fusion.", "sfx": [["pop", "joins"]]},
  {"id": "closeM", "scene": "close", "who": "momo", "text": "A tiny bit of mass becomes a lot of energy.", "sfx": [["pop", "mass"]]},
  {"id": "closeP", "scene": "close", "who": "pip", "text": "It travels here to warm us, feed plants and make electricity. Just never look straight at it!", "hold": 0.4, "sfx": [["pop", "travels"], ["ep03_stamp@-8", "never"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: a soft wonder bed under the world tour, fusion on Earth and the textbook links (none in the journey, the safety rule, fission
# against fusion, the turn or the Try this)
BEDS = [["pad_wonder", "us1", "in3", -15], ["pad_wonder", "lab4", "lab9", -16], ["pad_wonder", "tb", "tbP", -14]]
THINK = "Think about it! Even in the dark, a tiny mosquito knows where you are. How does a mosquito find you? Answer next time!"
NEXTQ = ["NEXT TIME", "How does a mosquito", "find you?"]

spec = {"episode": "SAU EP26", "title": "Why does the Sun shine? Shrink into the Sun's core!",
        "tag": "🌏 TheOneApp, Explored · EP 26 · The Sun",
        "intro": {"goals": [["☀️", "Shrink into the Sun's core", "core"], ["🚀", "Ride its light to Earth", "ride"], ["💡", "Test Momo's idea", "test"]]},
        "next": NEXTQ, "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["☀️", "Hydrogen joins into helium: fusion", "joins", 0, "#e85d04"], ["⚡", "A tiny bit of mass becomes a lot of energy", "mass", 0, "#7b2cbf"], ["🌏", "It warms us, feeds plants, makes electricity", "travels", 0, "#2d6a4f"]]},
        "kws": [["j1a", "nucleus", "NUCLEUS", "#e63946"], ["j2e", "fusion", "FUSION", "#e85d04"], ["j3a", "helium", "HELIUM", "#3a86ff"], ["vs1", "fission", "FISSION", "#7b2cbf"],
                ["tb", "primary#2", "PRIMARY SOURCE OF ENERGY", "#f4a261"], ["tbM", "photosynthesis", "PHOTOSYNTHESIS", "#2d6a4f"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("basil2")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
assert not any(ids.index(b[1]) <= ids.index(t) <= ids.index(b[2]) for b in BEDS for t in ("momo2", "turnP", "turnB")), "no music under the turn"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w.split("#")[0] in E0[sid]["text"].lower(), (sid, w)
CLOSE = " ".join(E0[i]["text"].lower() for i in ("close", "closeB", "closeM", "closeP"))
for _, _, w, *_ in spec["close"]["rows"]: assert w in CLOSE, w
for _, _, w in spec["intro"]["goals"]: assert w in E0["welcome"]["text"].lower(), w
assert E0["think"]["text"] == THINK and "How does a mosquito find you?" in THINK and THINK.endswith("Answer next time!"), "the Dengue episode answers this"
assert "What happens to the atoms inside the Sun?" in E0["last"]["text"] and "splits atoms" in E0["last"]["text"], "the Christmas episode's Think about it"
assert "never look straight at the sun" in E0["pip1"]["text"].lower(), "the Sun-safety rule"
# THE SOCRATIC RULE (teacher, 17 Dec 2026): Heart only asks, points and names. Every Heart line must hold a question, or be on the short
# list below: a pointing line that hands the reading to a buddy ("Pip, read ..."), a naming line, or the fixed series lines.
NAMES_OR_POINTS = {"j1a": "names the nucleus; hands the thermometer to Pip", "j4c": "points: Pip reads the calendar",
                   "us1": "points and names the probe; Pip reads its record", "us1s": "the Short's cut of us1",
                   "lab4": "points and names ITER; Pip reads its card",
                   "hook": "the series hook: what you can feel, then the two questions", "welcome": "series line", "ready": "series line",
                   "think": "series line", "nyk": "series line", "sub": "series line"}
def heart_tells(segs):
    return [x["id"] for x in segs if not x.get("who") and x.get("text") and "?" not in x["text"] and x["id"] not in NAMES_OR_POINTS and x["id"] != "watch"]
assert not heart_tells(SEG), ("Heart only asks, points and names", heart_tells(SEG))
for i in ("j1a", "j4c", "us1", "lab4"): assert "read" in E0[i]["text"].lower(), i
# every NAMES_OR_POINTS line must hand the reading on, name something or be a fixed series line; and no Heart line may carry a told fact
# that a buddy says later (the old v1 habits): "is called", "is made of", "because" in Heart's mouth fail the build
for x in SEG:
    if not x.get("who") and x.get("text"): assert not any(k in x["text"].lower() for k in ("because", "is made of", "that means")), ("Heart explains", x["id"])

json.dump(spec, open(f"{H}/ep25_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep25_segments.json", len(SEG), "segments")

# ---- the Shorts: Socratic too (the rule covers every video). The episode's own pictures; lines cut from the episode ("new_cut") or new.
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
# Short 1 (the journey): the crash, the join, the missing mass
S1 = [{"id": "q1", "scene": "qcard", "text": "Why does the Sun shine? Let's shrink into its core and see!", "new": True},
      ep("j0", silent=1.6, sfx=[["sun_whoosh@-6", 0.0], ["space_warp@-6", 0.4], ["sparkle", 1.1]]),
      ep("j2", silent=2.8),
      ep("j2a", id="s2a", text="We're in the Sun's core, in slow motion. What happened to those two hydrogen nuclei?", new_cut=True),
      ep("j2b", id="s2b", text="They crashed so hard that they stuck together!", new_cut=True),
      ep("j2e", id="s2e", text="Joining is called fusion. Count: how many hydrogen go in?", new_cut=True),
      ep("j2f", silent=2.2),
      ep("j2g", id="s2g", text="Four go in. One helium comes out!", new_cut=True),
      ep("j3a", id="s3a", text="Now weigh them. Which is heavier?", new_cut=True),
      ep("j3c", id="s3c", text="The helium is a tiny bit lighter. Some mass is missing!", new_cut=True),
      ep("j3d", id="s3d", text="So where did it go?", new_cut=True),
      ep("j3e", id="s3e", text="It turned into energy! That's why the Sun shines!", new_cut=True),
      WATCH, NYK_S, SUB_S]
# Short 2 (the safety rule)
S2 = [{"id": "q2", "scene": "qcard", "text": "Can you look at the Sun if you wear sunglasses?", "new": True},
      ep("basil2", id="b2s", text="Sure! And binoculars make it bigger!", new_cut=True),
      ep("pip1"),
      ep("safeQ", id="sQs", text="Pip's right! How much energy is in that light?", new_cut=True),
      ep("safeM"), ep("momo1"), ep("usA"),
      ep("us1", id="us1s", text="Look! This is NASA's Parker Solar Probe. Pip, read its record!", new_cut=True),
      ep("us2", id="us2s", text="December twenty twenty-four: about six million kilometres from the Sun's surface!", new_cut=True, sfx=[["ding", "six"]]),
      WATCH, NYK_S, SUB_S]
for S_ in (S1, S2):
    bad = heart_tells(S_)
    assert not bad, ("Shorts: Heart only asks, points and names", bad)      # fails the build if Heart tells a fact in a Short
for n, segs, title, kws in (("short1", S1, "Why does the Sun shine?", [["s2e", "fusion", "FUSION", "#e85d04"], ["s2g", "helium", "HELIUM", "#3a86ff"]]),
                            ("short2", S2, "Can you look at the Sun?", [])):
    json.dump({"episode": f"SAU EP26 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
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
