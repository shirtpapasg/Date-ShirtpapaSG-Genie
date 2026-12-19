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
18 Dec 2026 (checker, NOT READY -> fixed): Heart no longer tells in the hook, last time's question or the core (each is now a question and
a buddy says the idea: Momo the warmth, Pip the candle, Basil the split, Momo the join and the nucleus); the welcome and countdown are
cut (the dive starts after "Shall we shrink into the Sun's core and see?"); the tour, the lab and the Try this are tightened (no ITER
members line); the third "warms / feeds plants / makes electricity" (the close) is replaced by the 8-minute trip; Basil says "primary
source of energy" himself (its key word pops on his line); the Try this checks with thermometers; tighter gaps (0.45 / 0.6 s).
    python3 ep25/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): an HDB void deck at noon; the pupil steps out of the shade onto the bright playground and pulls on a cap
  {"id": "c0", "scene": "coldOpen", "silent": 2.8, "sfx": [["ep08_birds@-10", 0.0], ["ep05_kids@-16", 0.0], ["footsteps@-6", 0.4], ["whoosh@-10", 2.2], ["pop", 2.7]]},
  {"id": "hook", "scene": "coldOpen", "text": "Step into the sunshine in Singapore. What can you feel on your skin?",
   "sfx": [["sun_whoosh@-8", "sunshine"], ["ping", "feel"]]},
  {"id": "hookM", "scene": "coldOpen", "who": "momo", "text": "It's warm! That's the Sun's light and heat!", "sfx": [["chime@-6", "warm"], ["sun_whoosh@-6", "light"]]},
  {"id": "hookQ", "scene": "coldOpen", "text": "So why does the Sun shine? And how does its energy reach us?", "sfx": [["ping", "why"], ["ping", "how"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Easy! The Sun's a giant fire, like a barbecue pit!", "sfx": [["crackle@-14", 0.3]]},
  # ---- LAST TIME'S QUESTION (the Christmas episode's Think about it), worked out by the buddies: Pip tests the fire guess (candle and
  # jar), Basil says what the power station does, Momo says the opposite; then straight into the dive (no welcome, no countdown)
  {"id": "last", "scene": "lastQ", "text": "A fire? Pip, what does a fire need?", "sfx": [["ping", "need"]]},
  {"id": "pipA", "scene": "lastQ", "who": "pip", "text": "Air! Look: cover the candle, and it goes out. And there's no air in space!",
   "sfx": [["ep03_clink@-6", "cover"], ["hiss@-12", "out"], ["space_warp@-12", "space"]]},
  {"id": "lastQ2", "scene": "lastQ", "text": "So, last time's question: what happens to the atoms inside the Sun? Basil, what does a nuclear power station do to a big atom?",
   "sfx": [["sparkle", "question"], ["sun_whoosh@-8", "sun"], ["hum@-14", "station"], ["ping", "big"]]},
  {"id": "basilB", "scene": "lastQ", "who": "basil", "text": "It splits it into two smaller atoms!", "sfx": [["split_boom@-12", "splits"], ["pop", "two"]]},
  {"id": "heartB", "scene": "lastQ", "text": "And what's the opposite of splitting?", "sfx": [["ping", "opposite"]]},
  {"id": "momoA", "scene": "lastQ", "who": "momo", "text": "Joining! Maybe in the Sun, small atoms join together!", "sfx": [["ep03_stamp@-4", "joining"], ["chime@-6", "together"]]},
  {"id": "go", "scene": "lastQ", "text": "Shall we shrink into the Sun's core and see?", "hold": 0.2, "sfx": [["riser@-12", "shrink"]]},
  # ---- THE MICRO-JOURNEY (ep25/mw25.js; Heart soft; natural sound only, made by ep25/amb25.py)
  {"id": "j0", "scene": "povDive", "silent": 2.6, "sfx": [["sun_whoosh@-6", 0.0], ["space_warp@-4", 0.8], ["deep@-8", 1.8], ["sparkle", 2.5]]},
  {"id": "j1a", "scene": "mwCore", "soft": True, "text": "We've shrunk into the Sun's core! Momo, read our label. What are we now?"},
  {"id": "j1m", "scene": "mwCore", "who": "momo", "text": "Each of us is a nucleus: the tiny centre of a hydrogen atom!"},
  {"id": "j1t", "scene": "mwCore", "soft": True, "text": "Pip, read the thermometer!"},
  {"id": "j1b", "scene": "mwCore", "who": "pip", "text": "Fifteen million degrees Celsius! No wonder we're zooming about so fast!"},
  {"id": "j1c", "scene": "mwCore", "soft": True, "text": "And how much room do we have?"},
  {"id": "j1d", "scene": "mwCore", "who": "momo", "text": "Hardly any! We're squeezed on every side.", "hold": 0.3},
  {"id": "j2", "scene": "mwFuse", "silent": 3.0},
  {"id": "j2a", "scene": "mwFuse", "soft": True, "text": "Slow motion! What happened to those two?"},
  {"id": "j2b", "scene": "mwFuse", "who": "basil", "text": "They were so fast that they crashed, and stuck together!"},
  {"id": "j2c", "scene": "mwFuse", "soft": True, "text": "Why do they crash so hard in here?"},
  {"id": "j2d", "scene": "mwFuse", "who": "momo", "text": "It's so hot that we zoom super fast, and so squeezed that we can't dodge! I was right: atoms join!", "hold": 0.3},
  {"id": "j2e", "scene": "mwFuse", "soft": True, "text": "Joining has a name: fusion. Now count. How many hydrogen go in, and what comes out?"},
  {"id": "j2f", "scene": "mwFuse", "silent": 2.4},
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
  {"id": "j5", "scene": "mwSurf", "silent": 2.0},
  {"id": "j5a", "scene": "mwSurf", "soft": True, "text": "The surface, at last! Basil, do you see any flames, or smoke?"},
  {"id": "j5b", "scene": "mwSurf", "who": "basil", "text": "No flames. No smoke. It's bubbling, like hot porridge! It isn't burning. It glows because it's so hot!", "hold": 0.3},
  {"id": "j6", "scene": "mwSpace", "silent": 1.6},
  {"id": "j6a", "scene": "mwSpace", "soft": True, "text": "Now the light is free. Start the clock! How far is it to Earth?"},
  {"id": "j6b", "scene": "mwSpace", "who": "momo", "text": "A hundred and fifty million kilometres! There goes Mercury. And Venus!"},
  {"id": "j6c", "scene": "mwSpace", "who": "pip", "text": "Earth! Stop the clock! Eight minutes and twenty seconds.", "hold": 0.3},
  {"id": "j7", "scene": "mwEarth", "silent": 1.4},
  {"id": "j7a", "scene": "mwEarth", "soft": True, "text": "We've landed in Singapore! What does our light do here?"},
  {"id": "j7b", "scene": "mwEarth", "who": "momo", "text": "It warms the land and the sea!", "hold": 0.3},   # 18 Dec 2026: the leaf and the solar panel are now said once, in the Textbook links
  {"id": "jG", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-4", 0.0], ["pop", 0.6], ["sparkle", 0.65], ["ep08_birds@-10", 0.7], ["ep05_kids@-14", 0.8]]},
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
  {"id": "us1", "scene": "worldUS", "text": "This is NASA's Parker Solar Probe, from the USA. Pip, read its record!",
   "sfx": [["whoosh", 0.0], ["ping", "nasa's"], ["sun_whoosh@-6", "probe"]]},
  {"id": "us2", "scene": "worldUS", "who": "pip", "text": "In December twenty twenty-four, it flew within about six million kilometres of the Sun's surface, faster than anything ever built!",
   "sfx": [["ding", "six"], ["whoosh", "faster"]]},
  {"id": "in1", "scene": "worldIN", "text": "And this is Aditya L1, from ISRO, in India. Momo, what did it spot?",
   "sfx": [["whoosh", "india"], ["ping", "isro"]]},
  {"id": "in2", "scene": "worldIN", "who": "momo", "text": "It watches the Sun all day. In August twenty twenty-six, ISRO said it saw tiny bright spots, hours before big bursts: an early warning for satellites!",
   "hold": 0.3, "sfx": [["ep09_tick", "day"], ["sparkle", "tiny"], ["sun_whoosh@-8", "bursts"], ["ding", "warning"], ["ping", "satellites"]]},   # 18 Dec 2026: Basil's in3 folded in (a tighter tour)
  # ---- FISSION AGAINST FUSION (the buddies put the two side by side; Heart names fission)
  {"id": "vs1", "scene": "versus", "text": "Now put the nuclear power station next to the Sun. Splitting has a name too: fission. So what's different?", "sfx": [["pop", "station"], ["pop", "sun"], ["reveal@-4", "fission"]]},
  {"id": "vs2", "scene": "versus", "who": "pip", "text": "Fission splits big atoms, like uranium. Fusion joins the smallest atoms, hydrogen!", "sfx": [["split_boom@-12", "splits"], ["thud@-8", "joins"], ["sparkle", "hydrogen"]]},
  {"id": "vs5", "scene": "versus", "who": "basil", "text": "Split or join, a tiny bit of mass goes missing, and becomes lots of energy!", "hold": 0.3, "sfx": [["chime@-4", "energy"]]},
  # ---- FUSION ON EARTH (real research, told fairly; a soft music bed)
  {"id": "lab1", "scene": "lab", "who": "momo", "text": "If the Sun can do it, can people make fusion on Earth?"},
  {"id": "lab4", "scene": "lab", "text": "This is ITER, being built in France. Pip, read its card!", "sfx": [["whoosh", "france"], ["ping", "card"]]},
  {"id": "lab5", "scene": "lab", "who": "pip", "text": "The plan: heat hydrogen to a hundred and fifty million degrees. That's ten times hotter than the Sun's core!",
   "sfx": [["power_up@-8", "hundred"], ["ding", "ten"]]},
  {"id": "labQ", "scene": "lab", "text": "Why does it need to be hotter than the Sun?", "sfx": [["ping", "why"]]},
  {"id": "labB", "scene": "lab", "who": "basil", "text": "The Sun's huge weight squeezes its core. We can't squeeze that hard on Earth, so it needs more heat!",
   "sfx": [["squeeze@-8", "squeezes"], ["thud@-8", "can't"], ["power_up@-10", "heat"]]},
  {"id": "lab6", "scene": "lab", "text": "And this is the National Ignition Facility, in the USA. Momo, what happened here in twenty twenty-two?", "sfx": [["whoosh", "national"], ["ping", "usa"]]},
  {"id": "lab7", "scene": "lab", "who": "momo", "text": "Giant lasers squeezed a tiny pellet of hydrogen. For the first time, more fusion energy came out than the laser light put in!",
   "sfx": [["zap@-8", "lasers"], ["squeeze@-8", "squeezed"], ["sparkle", "more"]]},
  {"id": "lab8", "scene": "lab", "text": "So can we plug into fusion power now?", "sfx": [["pop", "plug"]]},
  {"id": "lab9", "scene": "lab", "who": "pip", "text": "Not yet! The lasers used far more electricity than the fusion gave back. Fusion power is still many years away.",
   "hold": 0.3, "sfx": [["thud@-8", "far"], ["ep09_tick", "years"]]},
  # ---- THE TURN (no music; a breath)
  {"id": "momo2", "scene": "turn", "who": "momo", "text": "So the sunshine on my face right now: how old is it?", "sfx": [["ep08_birds@-14", 0.0]]},
  {"id": "turnP", "scene": "turn", "who": "pip", "text": "Eight minutes and twenty seconds through space. But before that, many thousands of years, bouncing inside the Sun!",
   "sfx": [["ding", "eight"], ["riser@-12", "but"], ["thud@-6", "bouncing"]]},
  {"id": "turnB", "scene": "turn", "who": "basil", "text": "So this sunshine is older than the pyramids! Whoa.", "hold": 0.6, "sfx": [["stinger@-6", "older"]]},
  # ---- TEXTBOOK LINKS (levels said aloud; the buddies give the answers)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Six, what is our primary source of energy? And what two things does it give the Earth?",
   "sfx": [["ding", "six"], ["ping", "what"]]},
  {"id": "tbB", "scene": "recap", "who": "basil", "text": "The Sun is our primary source of energy! It gives us heat and light.", "sfx": [["sparkle", "primary"], ["pop", "heat"], ["pop", "light"]]},
  {"id": "tbM", "scene": "recap", "who": "momo", "text": "Plants use the light to make food. That's photosynthesis!", "sfx": [["ep05_leaf", "plants"]]},
  {"id": "tbP", "scene": "recap", "who": "pip", "text": "And a solar panel changes light energy into electrical energy.", "hold": 0.3, "sfx": [["panel_hit@-6", "solar"], ["pop", "electrical"]]},
  # ---- TRY THIS (Heart sets it up and asks; the buddies guess, check and explain)
  {"id": "try", "scene": "try", "text": "Try this, with a grown-up! Fill two same cups with the same water. Wrap one in a dark cloth, and one in a white cloth. Leave both in the morning sun for half an hour, and wait in the shade. Which will be warmer?",
   "sfx": [["pop", "fill"], ["bubble", "water"], ["pop", "dark"], ["pop", "white"], ["ep08_birds@-12", "morning"], ["ep09_tick", "half"], ["ep09_tick", "hour"], ["ping", "which"]]},
  {"id": "tryB", "scene": "try", "who": "basil", "text": "The same! They got the same sunshine."},
  {"id": "tryP", "scene": "try", "who": "pip", "text": "Let's check with thermometers. The dark one is warmer!", "sfx": [["ding", "warmer"]]},
  {"id": "tryM", "scene": "try", "who": "momo", "text": "Only the colour changed, so it's a fair test. Dark colours take in more light, and it turns into heat. So wear light colours on a hot day!", "hold": 0.4, "sfx": [["chime@-6", "fair"], ["pop", "heat"]]},
  # ---- THINK ABOUT IT (the Dengue episode answers it)
  {"id": "think", "scene": "think", "text": "Think about it! Even in the dark, a tiny mosquito knows where you are. How does a mosquito find you? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["ep09_wings@-14", "mosquito"], ["ping", "dark"], ["sparkle", "find"]]},
  # ---- CLOSE (Heart asks; the buddies say it back)
  {"id": "close", "scene": "close", "text": "So, buddies: why does the Sun shine?", "sfx": [["ding", "buddies"]]},
  {"id": "closeB", "scene": "close", "who": "basil", "text": "It isn't a fire! Deep in its core, hydrogen joins into helium: fusion.", "sfx": [["pop", "joins"]]},
  {"id": "closeM", "scene": "close", "who": "momo", "text": "A tiny bit of mass becomes a lot of energy.", "sfx": [["pop", "mass"]]},
  {"id": "closeP", "scene": "close", "who": "pip", "text": "Its light travels to us in about eight minutes. Just never look straight at it!", "hold": 0.4, "sfx": [["pop", "travels"], ["ep03_stamp@-8", "never"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: a soft wonder bed under the world tour, fusion on Earth and the textbook links (none in the journey, the safety rule, fission
# against fusion, the turn or the Try this). 18 Dec 2026 (checker, round 2): the lab's bed starts on its first line (lab1, was lab4), so the
# pause after Momo's question is not silent; build_tl25.py puts the beds on their own track and amb25.py ducks it under the voices
BEDS = [["pad_wonder", "us1", "in2", -15], ["pad_wonder", "lab1", "lab9", -16], ["pad_wonder", "tb", "tbP", -14]]
THINK = "Think about it! Even in the dark, a tiny mosquito knows where you are. How does a mosquito find you? Answer next time!"
NEXTQ = ["NEXT TIME", "How does a mosquito", "find you?"]

spec = {"episode": "SAU EP26", "title": "Why does the Sun shine? Shrink into the Sun's core!",
        "tag": "🌏 TheOneApp, Explored · EP 26 · The Sun",
        "intro": {"goals": [["☀️", "Shrink into the Sun's core", "core"], ["🚀", "Ride its light to Earth", "ride"], ["💡", "Test Momo's idea", "test"]]},
        "next": NEXTQ, "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["☀️", "Hydrogen joins into helium: fusion", "joins", 0, "#e85d04"], ["⚡", "A tiny bit of mass becomes a lot of energy", "mass", 0, "#7b2cbf"], ["🌏", "Its light travels to Earth in about 8 minutes", "travels", 0, "#2d6a4f"]]},
        "kws": [["j1m", "nucleus", "NUCLEUS", "#e63946"], ["j2e", "fusion", "FUSION", "#e85d04"], ["j3a", "helium", "HELIUM", "#3a86ff"], ["vs1", "fission", "FISSION", "#7b2cbf"],
                ["tbB", "primary", "PRIMARY SOURCE OF ENERGY", "#f4a261"], ["tbM", "photosynthesis", "PHOTOSYNTHESIS", "#2d6a4f"]],
        "beds": BEDS, "segments": SEG, "outro": 4.0, "gaps": [0.42, 0.58]}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.0
j0, j1 = ids.index("j0"), ids.index("basil2")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
assert not any(ids.index(b[1]) <= ids.index(t) <= ids.index(b[2]) for b in BEDS for t in ("momo2", "turnP", "turnB")), "no music under the turn"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w.split("#")[0] in E0[sid]["text"].lower(), (sid, w)
CLOSE = " ".join(E0[i]["text"].lower() for i in ("close", "closeB", "closeM", "closeP"))
for _, _, w, *_ in spec["close"]["rows"]: assert w in CLOSE, w
assert E0["think"]["text"] == THINK and "How does a mosquito find you?" in THINK and THINK.endswith("Answer next time!"), "the Dengue episode answers this"
assert "what happens to the atoms inside the sun?" in E0["lastQ2"]["text"].lower() and "splits" in E0["basilB"]["text"], "the Christmas episode's Think about it"
assert not any(x["scene"] in ("welcome", "countdown") for x in SEG), "18 Dec 2026: no welcome or countdown (cut for length)"
assert "never look straight at the sun" in E0["pip1"]["text"].lower(), "the Sun-safety rule"
# THE SOCRATIC RULE (teacher, 17 Dec 2026): Heart only asks, points and names. Every Heart line must hold a question, or be on the short
# list below: a pointing line that hands the reading to a buddy ("Pip, read ..."), a naming line, or the fixed series lines.
NAMES_OR_POINTS = {"j1t": "points: Pip reads the thermometer", "j4c": "points: Pip reads the calendar",
                   "us1": "points and names the probe; Pip reads its record", "us1s": "the Short's cut of us1",
                   "lab4": "points and names ITER; Pip reads its card",
                   "think": "series line", "nyk": "series line", "sub": "series line"}
def heart_tells(segs):
    return [x["id"] for x in segs if not x.get("who") and x.get("text") and "?" not in x["text"] and x["id"] not in NAMES_OR_POINTS and x["id"] != "watch"]
assert not heart_tells(SEG), ("Heart only asks, points and names", heart_tells(SEG))
for i in ("j1a", "j1t", "j4c", "us1", "lab4"): assert "read" in E0[i]["text"].lower(), i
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
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s) + .5
    if name == "episode": print("\n".join(rows))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
