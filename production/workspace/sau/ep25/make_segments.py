"""ep25/make_segments.py: writes ep25_segments.json, EP25 "Why Does The Sun Shine? Become An Atom Inside The Sun!" (TheOneApp, Explored),
plus short1_segments.json ("The Sun isn't burning like a fire. So why does it shine?") and short2_segments.json ("Can you look at the Sun
if you wear sunglasses?").

BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep25/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP25-the-sun.md is identical). Names Kokoro says wrongly are fixed in the voice step only (ep25/voice25.py), never
here. Format: ep24/make_segments.py. The journey (countdown -> povPop, the pop back at the playground) has NO music (teacher, 26 Nov
2026); a soft bed returns for the spacecraft and Singapore and drops out under the turn.
    python3 ep25/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): an HDB void deck at noon; the pupil steps out of the shade onto the bright playground and pulls on a cap
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "sfx": [["ep08_birds@-10", 0.0], ["ep05_kids@-16", 0.0], ["footsteps@-6", 0.5], ["whoosh@-10", 2.6], ["pop", 3.1]]},
  {"id": "hook", "scene": "coldOpen", "text": "Step into the sunshine in Singapore: warm! That light and heat came all the way from the Sun. So why does the Sun shine? And how does its energy reach you?",
   "sfx": [["sun_whoosh@-8", "sunshine"], ["chime@-6", "warm"], ["sun_whoosh@-6", "light"], ["ping", "why"], ["ping", "how"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "The Sun's a giant fire, like a barbecue pit!", "sfx": [["crackle@-14", 0.3]]},
  # ---- LAST TIME'S ANSWER (EP24's Think-about-it), Basil's idea fixed first
  {"id": "answer", "scene": "answer", "text": "Not quite, Basil! The Sun isn't burning like a fire. Last time, I asked: what happens to the atoms inside the Sun? They join together! That's called nuclear fusion. In last time's power station, atoms split. In the Sun, they join.",
   "sfx": [["ep03_stamp@-4", "quite"], ["ding", "asked"], ["sparkle", "join"], ["reveal@-4", "fusion"], ["pop", "split"], ["sparkle", "join#2"]]},
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll become a tiny atom inside the Sun, ride its energy to Earth, and visit Singapore, India and the USA. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are one hydrogen atom (Heart soft; NATURAL SOUND ONLY)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["sun_whoosh@-6", 0.0], ["space_warp@-4", 0.8], ["deep@-8", 1.8], ["sparkle", 2.5]]},
  {"id": "j1", "scene": "povCore", "soft": True, "text": "You're one tiny hydrogen atom, deep in the core of the Sun, our star. It's about fifteen million degrees Celsius here, and you're squeezed on every side!",
   "sfx": [["deep@-10", 0.0], ["pop", "hydrogen"], ["sparkle@-6", "star"], ["rumble@-10", "fifteen"], ["squeeze@-8", "squeezed"]]},
  {"id": "j2", "scene": "povCore", "silent": 1.6, "sfx": [["rumble@-8", 0.0], ["pass_by", 0.3], ["pass_by", 0.9]]},
  {"id": "j3", "scene": "povFuse", "soft": True, "text": "Atoms crash together so hard that they join. In a few steps, four hydrogen atoms become one new atom: helium. That's fusion: our extra idea!",
   "sfx": [["deep@-12", 0.0], ["pass_by", "crash"], ["thud@-6", "join"], ["pop", "four"], ["thud@-8", "become"], ["chime@-4", "helium"], ["sparkle", "extra"]]},
  {"id": "j4", "scene": "povFuse", "silent": 2.0, "sfx": [["thud@-4", 0.1], ["sun_whoosh@-8", 0.3], ["sparkle@-4", 1.1]]},
  {"id": "j5", "scene": "povFuse", "soft": True, "text": "The helium is a tiny bit lighter than the hydrogen that made it. That tiny bit of mass becomes a lot of energy!", "hold": 0.6,
   "sfx": [["ep09_tick", "lighter"], ["ep09_tick", "hydrogen"], ["sparkle", "mass"], ["power_up@-8", "energy"]]},
  {"id": "j6", "scene": "povBounce", "soft": True, "text": "You stay in the core. But your energy starts a long trip. Ride along with it!",
   "sfx": [["thud@-10", "stay"], ["sun_whoosh@-6", "energy"], ["whoosh", "ride"]]},
  {"id": "j7", "scene": "povBounce", "silent": 1.6, "sfx": [["ep09_plink", 0.1], ["ep09_plink", 0.5], ["ep09_plink", 0.9], ["ep09_plink", 1.3]]},
  {"id": "j8", "scene": "povBounce", "soft": True, "text": "You bump and bounce, again and again. Getting out of the Sun takes many thousands of years!",
   "sfx": [["ep09_plink", "bump"], ["ep09_plink", "bounce"], ["ep09_plink", "again"], ["ep09_plink", "again#2"], ["whirr@-10", "getting"], ["bubble", "thousands"]]},
  {"id": "j9", "scene": "povSpace", "silent": 1.6, "sfx": [["bubble", 0.0], ["sun_whoosh", 0.4], ["space_warp@-8", 0.8]]},
  {"id": "j10", "scene": "povSpace", "soft": True, "text": "At last, you burst out as sunlight. You race across a hundred and fifty million kilometres of space in about eight minutes and twenty seconds!", "hold": 0.4,
   "sfx": [["sun_whoosh@-6", "sunlight"], ["ep09_tick", "race"], ["ep09_tick", "fifty"], ["ep09_tick", "space"], ["ep09_tick", "eight"], ["ding", "twenty"]]},
  {"id": "j11", "scene": "povEarth", "silent": 1.6, "sfx": [["wind@-8", 0.0], ["ep08_birds@-10", 1.0]]},
  {"id": "j12", "scene": "povEarth", "soft": True, "text": "You land in Singapore. You warm the land and the sea. A leaf catches you to make food. A solar panel turns you into electricity!",
   "sfx": [["ep08_birds@-12", 0.0], ["sea_wash@-10", "warm"], ["ep05_leaf", "leaf"], ["panel_hit@-4", "solar"], ["cable_zip@-6", "electricity"], ["lamp_click", "electricity+0.6"]]},
  {"id": "j13", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-8", 0.0], ["pop", 0.6], ["ep08_birds@-12", 0.7], ["ep05_kids@-18", 0.8]]},
  # ---- BACK AT THE PLAYGROUND (music stays out)
  {"id": "basil2", "scene": "playground", "who": "basil", "text": "Cool! Let's look at the Sun through my binoculars!", "sfx": [["ep03_clink@-6", 0.4]]},
  {"id": "pip1", "scene": "playground", "who": "pip", "text": "No, Basil! Never look straight at the Sun. Not even with sunglasses, and never through binoculars!",
   "sfx": [["ep09_slap@-10", 0.25], ["ep03_stamp@-8", "never"]]},
  {"id": "safe", "scene": "eyes", "text": "Pip's right! Looking at the Sun can hurt your eyes. Sunglasses are not safe for it, and binoculars make it much worse. Scientists use special filters.",
   "sfx": [["ding", "right"], ["ep03_stamp@-6", "sunglasses"], ["ep03_stamp@-6", "binoculars"], ["chime@-6", "special"]]},
  {"id": "momo1", "scene": "eyes", "who": "momo", "text": "So how do scientists study the Sun?"},
  # ---- THE WORLD (a soft music bed)
  {"id": "us1", "scene": "worldUS", "text": "With spacecraft! In December twenty twenty-four, NASA's Parker Solar Probe, from the USA, flew within about six million kilometres of the Sun's surface, faster than anything people have ever built.",
   "sfx": [["whoosh", "spacecraft"], ["ping", "nasa's"], ["sun_whoosh@-6", "flew"], ["ding", "six"], ["whoosh", "faster"]]},
  {"id": "in1", "scene": "worldIN", "text": "In India, ISRO's Aditya L1 watches the Sun all day, every day, from about one point five million kilometres from Earth. In August twenty twenty-six, ISRO said it spotted tiny bright spots that appear hours before big bursts on the Sun. Warnings like these could help keep satellites safe.",
   "sfx": [["whoosh", "india"], ["ping", "isro's"], ["ep09_tick", "day"], ["ep09_tick", "day#2"], ["ding", "earth"], ["sparkle", "tiny"], ["sun_whoosh@-8", "bursts"], ["chime@-6", "safe"]]},
  {"id": "sg1", "scene": "worldSG", "text": "And in Singapore, since twenty twenty-one, solar panels have floated on Tengeh Reservoir, over an area about the size of forty-five football fields: enough for about sixteen thousand four-room HDB flats.",
   "sfx": [["whoosh", "singapore"], ["ping", "tengeh"], ["panel_hit@-6", "floated"], ["ding", "forty-five"], ["power_up@-8", "sixteen"]]},
  # ---- THE TURN (music out)
  {"id": "momo2", "scene": "turn", "who": "momo", "text": "So the sunshine on my face right now: how old is it?", "sfx": [["ep08_birds@-14", 0.0]]},
  {"id": "turn", "scene": "turn", "text": "It left the Sun's surface about eight minutes ago. But its energy was made deep in the core, by atoms joining, many thousands of years ago!", "hold": 0.8,
   "sfx": [["sun_whoosh@-8", "left"], ["ding", "eight"], ["riser@-12", "but"], ["thud@-6", "core"], ["stinger@-6", "thousands"]]},
  # ---- TEXTBOOK LINKS (rule 2; rule 10)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Six, you learn that the Sun provides the Earth with heat and light. It is our primary source of energy. Plants use light to make food by photosynthesis. A solar panel changes light energy into electrical energy.", "hold": 0.3,
   "sfx": [["ding", "six"], ["pop", "heat"], ["pop", "light"], ["sparkle", "primary#2"], ["ep05_leaf", "plants"], ["panel_hit@-6", "solar"], ["pop", "electrical"]]},
  {"id": "try", "scene": "try", "text": "Try this, with a grown-up! Fill two same cups with the same amount of water. Wrap one in a dark cloth, one in a white cloth. Leave both in the morning sun for half an hour, while you wait in the shade. Which water is warmer? Only the colour changed: a fair test! That's why light-coloured clothes help on a hot day. And from eleven to three, find some shade!", "hold": 0.4,
   "sfx": [["pop", "fill"], ["bubble", "water"], ["pop", "dark"], ["pop", "white"], ["ep08_birds@-12", "morning"], ["ep09_tick", "half"], ["ep09_tick", "hour"], ["ding", "warmer"], ["chime@-6", "fair"], ["pop", "shade#2"]]},
  {"id": "think", "scene": "think", "text": "Think about it! A tiny mosquito can find you, even in the dark. How does it know where you are? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["ep09_wings@-14", "mosquito"], ["ping", "dark"], ["sparkle", "know"]]},
  {"id": "close", "scene": "close", "text": "So remember. Deep in the Sun, tiny atoms join: fusion. A tiny bit of mass becomes a lot of energy. It travels here to warm us, feed plants and make electricity. Just never look straight at it!", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "join"], ["pop", "mass"], ["pop", "travels"], ["ep03_stamp@-8", "never"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
BEDS = [["pad_wonder", "us1", "sg1", -16], ["pad_wonder", "tb", "tb", -14]]
NEXTQ = ["NEXT TIME", "A tiny mosquito can find you,", "even in the dark.", "How does it know where you are?"]

spec = {"episode": "SAU EP25", "title": "Why does the Sun shine? Become an atom inside the Sun!",
        "tag": "🌏 TheOneApp, Explored · EP 25 · The Sun",
        "intro": {"goals": [["☀️", "Become a tiny atom in the Sun", "atom"], ["🚀", "Ride its energy to Earth", "ride"], ["🌏", "Singapore, India and the USA", "singapore"]]},
        "next": NEXTQ, "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["☀️", "Atoms join: fusion", "join", 0, "#e85d04"], ["⚡", "A tiny bit of mass becomes a lot of energy", "mass", 0, "#7b2cbf"], ["🌏", "It warms us, feeds plants, makes electricity", "travels", 0, "#2d6a4f"]]},
        "kws": [["answer", "fusion", "FUSION", "#e85d04"], ["j1", "hydrogen", "HYDROGEN", "#e63946"], ["j3", "helium", "HELIUM", "#3a86ff"],
                ["j12", "solar", "SOLAR PANEL", "#0077b6"], ["tb", "primary", "PRIMARY SOURCE OF ENERGY", "#f4a261"], ["tb", "photosynthesis", "PHOTOSYNTHESIS", "#2d6a4f"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("basil2")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
assert "A tiny mosquito can find you, even in the dark. How does it know where you are?" in E0["think"]["text"]
json.dump(spec, open(f"{H}/ep25_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep25_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
S1 = [{"id": "q1", "scene": "qcard", "text": "The Sun isn't burning like a fire. So why does it shine?", "new": True},
      ep("j0", silent=1.5, sfx=[["sun_whoosh@-6", 0.0], ["space_warp@-6", 0.4], ["sparkle", 1.1]]),
      ep("j1", id="j1s", text="You're one tiny hydrogen atom, deep in the core of the Sun, our star.", new_cut=True, sfx=[["deep@-10", 0.0], ["pop", "hydrogen"], ["sparkle@-6", "star"]]),
      ep("j3"), ep("j5"),
      ep("j10", id="j10s", text="At last, you burst out as sunlight. You reach Earth in about eight minutes and twenty seconds!", new_cut=True,
         sfx=[["sun_whoosh@-6", "sunlight"], ["ep09_tick", "reach"], ["ep09_tick", "earth"], ["ep09_tick", "eight"], ["ding", "twenty"]]),
      {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}, NYK_S, SUB_S]
S2 = [{"id": "q2", "scene": "qcard", "text": "Can you look at the Sun if you wear sunglasses?", "new": True},
      ep("pip1", id="pip1s", scene="eyes", text="Never look straight at the Sun. Not even with sunglasses, and never through binoculars!", new_cut=True, sfx=[["ep03_stamp@-8", "never"]]),
      ep("safe"), ep("momo1"), ep("us1"),
      {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "Why does the Sun shine?! Not fire!", [["j1s", "hydrogen", "HYDROGEN", "#e63946"], ["j3", "helium", "HELIUM", "#3a86ff"]]),
                            ("short2", S2, "Sunglasses: safe to look at the Sun?", [])):
    json.dump({"episode": f"SAU EP25 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.35 if s.get("soft") else 2.9 if s.get("who") else 2.6
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0
    for s in segs: t += est(s) + .55
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate)")
