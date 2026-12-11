"""ep23/make_segments.py: writes ep23_segments.json, EP23 "Why Does Ice Float? Density, And How Fish Survive A Frozen Lake" (TheOneApp,
Explored), plus short1_segments.json ("Why don't fish freeze under a frozen lake?") and short2_segments.json ("Ice is a solid. So why does
it float?").

BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep23/SCRIPT.md section 2 (the vault copy Plans/videos/Explored-EP23-frozen-lake.md
is identical), with ONE change asked for at the build: the `answer` line answers EP22's real Think-about-it ("Why does ice float?"), and
both script copies were updated to match (row `answer`, note 8.1). Names Kokoro says wrongly are fixed in the voice step only
(ep23/voice23.py), never here. "10,000" is written "ten thousand" here (the spoken form, SCRIPT.md section 2); the captions show "10,000".

Format: the EP20 kit (ep20/make_segments.py). "who": heart (default) | pip | momo | basil. "soft": Heart's quiet BE THE THING voice.
"silent": picture-only seconds with natural sound only. A sound can be timed on a WORD of its segment (["ding", "ice"], "word#2",
"word+0.2"), carry a level ("wind@-10" = 10 dB quieter), and "beds" lays a soft music bed from one segment to another
(ep23/build_tl23.py). The journey (countdown -> back to normal size on the shore) has NO music (teacher, 26 Nov 2026); the music returns
softly for the density beat and the world, and drops out under the turn ("Imagine if ice sank").
    python3 ep23/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): a Singapore hawker centre; an iced Milo is set down, CLINK!; the cubes bob and float, ~9/10 under
  {"id": "c0", "scene": "coldOpen", "silent": 3.4, "sfx": [["ep05_kids@-16", 0.0], ["ep06_clink@-2", 0.75], ["ep03_clink@-6", 0.8], ["ep06_plop@-8", 1.0], ["hiss@-18", 1.6], ["bubble@-14", 2.2]]},
  # ---- HOOK (the one question inside 20 s; India and the USA named in the first 10 s)
  {"id": "hook", "scene": "coldOpen", "text": "Ice floats in your drink. In winter, it floats on lakes too, from Kashmir, India, to Minnesota, USA. And under the ice, fish are still alive! So why does ice float, and how do the fish survive?",
   "sfx": [["ep03_clink@-8", "drink"], ["wind@-10", "winter"], ["whoosh", "kashmir"], ["ping", "india"], ["whoosh", "minnesota"], ["ping", "usa"], ["underwater@-10", "under"], ["bubble@-8", "alive"], ["whoosh", "so"]]},
  # ---- LAST TIME'S ANSWER (EP22's "Think about it", as EP22 really ends: "Why does ice float? Answer next time!")
  {"id": "answer", "scene": "answer", "text": "First, last time's question! Why does ice float? Water spreads out when it freezes, so ice is lighter for its size, and floats!",
   "sfx": [["sparkle", "question"], ["crackle@-6", "freezes"], ["pop", "lighter"], ["ep06_plop@-4", "floats"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today: be a tiny bit of lake water in winter, and learn a bonus science word: density!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are a tiny bit of lake water (Heart soft; NATURAL SOUND ONLY, no music: teacher, 26 Nov 2026)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["wind@-12", 0.0], ["sea_wash@-12", 0.1], ["whoosh", 0.9], ["splash@-4", 1.4], ["sparkle", 1.7], ["underwater@-8", 1.9]]},
  {"id": "j1", "scene": "povSurface", "soft": True, "text": "You're a tiny bit of water at the top of Dal Lake, in Srinagar, Kashmir. Winter is coming. You lose heat to the cold air.",
   "sfx": [["ep08_lap@-10", 0.0], ["wind@-8", "winter"], ["wind@-10", "heat"], ["ep09_tick@-6", "cold"]]},
  {"id": "j2", "scene": "povSink", "soft": True, "text": "You shrink a little, so you're heavier for your size than the warmer water below. Down you sink!",
   "sfx": [["squeeze@-6", "shrink"], ["underwater@-8", "warmer"], ["bubble@-8", "below"], ["deep@-8", "down"], ["whoosh@-6", "sink"]]},
  {"id": "j3", "scene": "lakeSide", "silent": 2.4, "sfx": [["tank_swirl@-6", 0.05], ["bubble@-10", 0.8], ["deep@-10", 1.4]]},
  {"id": "j4", "scene": "lakeSide", "soft": True, "text": "Cold water sinks, warmer water rises, again and again. In a lake that freezes, this goes on until the water is about four degrees Celsius, top to bottom.",
   "sfx": [["whoosh@-8", "sinks"], ["bubble@-8", "rises"], ["tank_swirl@-10", "again"], ["ding@-6", "four"]]},
  {"id": "j5", "scene": "povTop", "soft": True, "text": "Back at the top, it gets even colder. But now you don't sink! Below four degrees, water spreads out. So it stays on top.",
   "sfx": [["wind@-8", "colder"], ["thud@-10", "don't"], ["crackle@-14", "spreads"], ["pop@-4", "stays"]]},
  {"id": "j6", "scene": "povFreeze", "silent": 2.4, "sfx": [["wind@-12", 0.0], ["crackle", 0.3], ["ep09_plink", 0.75], ["ep09_plink", 1.05], ["sparkle", 1.3], ["ep09_plink@-4", 1.6]]},
  {"id": "j7", "scene": "povFreeze", "soft": True, "text": "At zero degrees, you freeze into ice, a solid! Your tiny particles lock into a pattern with gaps, like a honeycomb, so you take up more space.",
   "sfx": [["crackle@-6", "freeze"], ["ep09_plink", "solid"], ["click", "lock"], ["pop", "gaps"], ["sparkle", "honeycomb"], ["whoosh@-6", "space"]]},
  {"id": "j8", "scene": "lakeLid", "soft": True, "text": "And ice floats! It makes a lid on the lake. Like a blanket, it helps keep the water below from freezing.",
   "sfx": [["ep06_plop@-6", "floats"], ["crackle@-10", "lid"], ["wind@-12", "blanket"]]},
  {"id": "momo2", "scene": "underIce", "who": "momo", "text": "Look, fish! Are they frozen?", "sfx": [["underwater@-10", 0.0], ["bubble@-6", 0.4]]},
  {"id": "j9", "scene": "underIce", "soft": True, "text": "No! Below the ice, the water is still liquid. In frozen lakes, the bottom water is often about four degrees, the warmest in the lake. Many fish rest there, like these carp.",
   "sfx": [["underwater@-12", 0.0], ["bubble@-8", "liquid"], ["ding@-8", "four"], ["bubble@-10", "carp"]]},
  {"id": "j10", "scene": "underIce", "soft": True, "text": "Fish are cold-blooded. In cold water, they slow down, move less and need less food. They're resting, not asleep.",
   "sfx": [["underwater@-12", 0.0], ["bubble@-10", "slow"], ["bubble@-12", "resting"]]},
  {"id": "j11", "scene": "povGrow", "silent": 2.2, "sfx": [["space_warp@-4", 0.0], ["sparkle", 0.5], ["splash@-8", 0.9], ["wind@-12", 1.2]]},
  # ---- DENSITY (the bonus word; a soft music bed returns)
  {"id": "basil1", "scene": "shore", "who": "basil", "text": "Wait! Solids are heavier than liquids. Ice should sink!", "sfx": [["wind@-16", 0.0], ["ep03_stamp@-6", "sink+0.3"]]},
  {"id": "pip1", "scene": "shore", "who": "pip", "text": "Then why does it float in my iced Milo?", "sfx": [["ep03_clink", "iced"], ["ep06_plop@-8", "milo"]]},
  {"id": "d1", "scene": "density", "text": "Great question! Scientists have a word for it: density. Density is how much mass is packed into a space.",
   "sfx": [["reveal", "density"], ["pop", "mass"], ["squeeze@-6", "packed"], ["pop", "space"]]},
  {"id": "d2", "scene": "density", "text": "Two blocks, the same size: water and ice. The water block has more mass packed in. It's denser!",
   "sfx": [["pop", "two"], ["pop", "water"], ["ep03_clink", "ice"], ["thud@-6", "more"], ["ding", "denser"]]},
  {"id": "d3", "scene": "density", "text": "Less dense than water? It floats, like cooking oil. Denser? It sinks, like a metal spoon.",
   "sfx": [["ep06_slurp@-10", "oil"], ["ep03_clank@-4", "spoon"]]},
  {"id": "d4", "scene": "density", "text": "For most things, Basil's right. But ice is less dense than water! And water is densest at about four degrees: that's the water that sinks to the bottom.",
   "sfx": [["pop", "basil's"], ["ep03_stamp", "less"], ["pop", "densest"], ["whoosh@-6", "sinks"]]},
  # ---- THE TURN: what if ice sank? (music out; a breath; a soft chime)
  {"id": "t1", "scene": "whatIf", "text": "Imagine if ice sank. Each winter, it would pile up on the bottom, and a lake could freeze solid!",
   "sfx": [["riser@-10", "imagine"], ["thud@-6", "pile"], ["thud@-6", "bottom"], ["crackle@-6", "solid"]]},
  {"id": "t2", "scene": "whatIf", "silent": 2.0, "sfx": [["buzz@-10", 0.2], ["ep03_crunch@-6", 1.2]]},
  {"id": "t3", "scene": "lakeBack", "text": "But ice floats, so the lid stays on top, and the fish rest safely below.", "hold": 0.4, "sfx": [["chime", "lid"], ["bubble@-10", "fish"]]},
  # ---- THE WORLD: India, the USA, Singapore (real maps; a soft music bed)
  {"id": "w1", "scene": "worldIN", "text": "In Kashmir, India, Chillai Kalan, the harshest forty days of winter, starts on the twenty-first of December. In January twenty twenty-six, parts of Dal Lake froze.",
   "sfx": [["whoosh", "kashmir"], ["ping", "india"], ["wind@-8", "harshest"], ["pop", "forty"], ["ding", "twenty-first"], ["whoosh", "january"], ["crackle@-6", "froze"]]},
  {"id": "w2", "scene": "worldUS", "text": "In the USA, Minnesota, the Land of ten thousand Lakes, really has more than eleven thousand! In winter they freeze over, and people fish through holes in the ice.",
   "sfx": [["whoosh", "usa"], ["ping", "minnesota"], ["ep03_stamp@-4", "really"], ["ding", "eleven"], ["wind@-10", "winter"], ["splash@-10", "holes"]]},
  {"id": "basil3", "scene": "worldUS", "who": "basil", "text": "Ooh! Let's go skating on the lake!", "sfx": [["whoosh@-6", "skating"]]},
  {"id": "pip2", "scene": "worldUS", "who": "pip", "text": "Not so fast! Only grown-ups who check the ice say when it's safe.", "sfx": [["thud@-8", "fast"]]},
  {"id": "w3", "scene": "worldUS", "text": "Right, Pip! Minnesota's Department of Natural Resources says no ice is ever one hundred percent safe.", "sfx": [["pop", "department"], ["ep03_stamp@-4", "hundred"]]},
  {"id": "w4", "scene": "worldSG", "text": "And Singapore? The coldest it has ever been here is nineteen degrees, so our reservoirs never freeze. Here, the ice that floats is in your drink!", "hold": 0.3,
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["ding", "nineteen"], ["ep08_lap@-8", "reservoirs"], ["ep03_clink", "drink"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row; density kept off the syllabus rows)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Three: some materials float, and some sink. In Primary Four: water can be a solid, a liquid or a gas, and matter has mass and occupies space. Most things contract when they lose heat, but water expands when it freezes! In Primary Five: water freezes at zero degrees Celsius.", "hold": 0.3,
   "sfx": [["ding", "three"], ["ep06_plop@-6", "float"], ["ep03_clank@-6", "sink"], ["ding", "four"], ["pop", "solid"], ["pop", "liquid"], ["pop", "gas"], ["pop", "contract"], ["pop", "expands"], ["ding", "five"], ["crackle@-8", "zero"]]},
  # ---- TRY THIS (plastic cups only)
  {"id": "try", "scene": "try", "text": "Try this with a grown-up! Pour the same amount of water into two plastic cups, and mark the level. Weigh one, then freeze it. Leave the other out. Next day, the ice is above the line, with the same mass! Same mass, more space: less dense. Plastic cups only, never glass!", "hold": 0.4,
   "sfx": [["drip", "pour"], ["click", "mark"], ["ep09_tick", "weigh"], ["door_open@-4", "freeze"], ["ep09_tick", "next"], ["pop", "above"], ["ding", "mass"], ["ep03_stamp@-4", "plastic"]]},
  # ---- THINK ABOUT IT (leads to EP24)
  {"id": "think", "scene": "think", "text": "Think about it! Used fuel from a nuclear power station still has lots of energy left inside. So why do we call it waste? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["hum@-14", "station"], ["power_up@-8", "energy"], ["pop", "waste"], ["sparkle", "answer"]]},
  # ---- CLOSE (back to the opening image: the iced Milo at the hawker centre; then the frozen lake and a resting carp)
  {"id": "close", "scene": "close", "text": "So remember. When water freezes, it spreads out. Ice is less dense, so it floats and makes a lid on the lake. And below it, the fish rest till spring.", "hold": 0.4,
   "sfx": [["ep03_clink", "remember"], ["pop", "spreads"], ["pop", "less"], ["pop", "lid"], ["bubble@-8", "fish"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: a soft wonder bed under the density beat (none in the journey, none under the turn), and under the world tour and the close
BEDS = [["pad_wonder", "basil1", "d4", -15], ["pad_wonder", "w1", "close", -13]]

spec = {"episode": "SAU EP23", "title": "Why does ice float? Density, and how fish survive a frozen lake",
        "tag": "🌏 TheOneApp, Explored · EP 23 · Why does ice float?",
        "intro": {"goals": [["💧", "Be lake water in winter", "lake"], ["⚖️", "Bonus word: DENSITY", "density"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🧊", "Water spreads out when it freezes", "spreads", 0, "#0077b6"], ["⚖️", "Ice is less dense, so it floats", "floats", 0, "#7b2cbf"],
                           ["🐟", "A lid on the lake; fish rest below", "fish", 0, "#2d6a4f"]]},
        "kws": [["j7", "freeze", "FREEZE", "#0077b6"], ["j7", "solid", "SOLID", "#457b9d"], ["j8", "floats", "FLOAT", "#06d6a0"],
                ["d1", "density", "DENSITY · BONUS WORD", "#7b2cbf"], ["d4", "less", "LESS DENSE · BONUS WORD", "#9d4edd"], ["tb", "expands", "EXPAND", "#e85d04"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("basil1")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
assert all(ids.index(b[1]) >= j1 for b in BEDS), "no music bed in the journey"
assert not any(ids.index(b[1]) <= ids.index(t) <= ids.index(b[2]) for b in BEDS for t in ("t1", "t2", "t3")), "no music under the turn"
sc = [s["scene"] for s in SEG]; runs = [x for i, x in enumerate(sc) if i == 0 or sc[i - 1] != x]
assert len(runs) == len(set(runs)), "a scene name used twice apart: " + str([x for x in runs if runs.count(x) > 1])
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
assert "plastic" in E0["try"]["text"].lower() and "never glass" in E0["try"]["text"].lower()

json.dump(spec, open(f"{H}/ep23_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep23_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6; SHORTS_BRIEF): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}     # as EP17, EP19 and EP20's Shorts
# Short 1 (the journey): "Why don't fish freeze under a frozen lake?" (ice floats and makes a lid; cold-blooded fish rest in the liquid water below)
S1 = [{"id": "q1", "scene": "qcard", "text": "Why don't fish freeze under a frozen lake?", "new": True},
      ep("j0", silent=2.0, sfx=[["wind@-12", 0.0], ["whoosh", 0.45], ["splash@-4", 0.8], ["sparkle", 1.1], ["underwater@-8", 1.3]]),
      ep("j7", text="At zero degrees, you freeze into ice, a solid!", new_cut=True, sfx=[["crackle@-6", "freeze"], ["ep09_plink", "solid"], ["sparkle", "solid+0.4"]]),
      ep("j8"), ep("momo2"),
      ep("j9", text="No! Below the ice, the water is still liquid. Many fish rest there, like these carp.", new_cut=True,
         sfx=[["underwater@-12", 0.0], ["bubble@-8", "liquid"], ["bubble@-10", "carp"]]),
      ep("j10"), WATCH, NYK_S, SUB_S]
# Short 2 (the density angle, Singapore): "Ice is a solid. So why does it float?" (ice is less dense than liquid water; most solids are the other way round)
S2 = [{"id": "q2", "scene": "qcard", "text": "Ice is a solid. So why does it float?", "new": True},
      ep("c0", silent=2.0, sfx=[["ep05_kids@-16", 0.0], ["ep06_clink@-2", 0.3], ["ep03_clink@-6", 0.35], ["ep06_plop@-8", 0.55], ["bubble@-14", 1.2]]),
      ep("basil1"), ep("pip1"), ep("d1"), ep("d2"), ep("d4"), WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "Why don't fish freeze under a frozen lake?", [["j7", "freeze", "FREEZE", "#0077b6"], ["j8", "floats", "FLOAT", "#06d6a0"]]),
                            ("short2", S2, "Ice is a solid. So why does it float?", [["d1", "density", "DENSITY · BONUS WORD", "#7b2cbf"], ["d4", "less", "LESS DENSE · BONUS WORD", "#9d4edd"]])):
    json.dump({"episode": f"SAU EP23 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (EP20's measured rates: Heart 2.6 words/s, soft 2.35, buddies 2.9, countdown 4.7 s)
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
