"""ep19/make_segments.py: writes ep19_segments.json, EP19 "Waterspouts, Hail And Lightning! Where Does Wild Weather Come From?"
(TheOneApp, Explored), plus short1_segments.json (hail: "How big can a hailstone get?") and short2_segments.json ("Is a waterspout a tornado?").

DRAFT 2 (10 Dec 2026), BUILT 10 Dec 2026 after the teacher's go ("go for EP19, globe with US inset"), words exactly as approved in
ep19/SCRIPT.md (section 2; the vault copy Plans/videos/Explored-EP19-special-weather.md is identical). Length about 6:06 accepted; the km AND
miles line and "eight inches" (20 cm on screen) kept; EP19 answers EP17's Think-about-it (EP18 on hold). The breakdown, sources and the
"to confirm" list are in SCRIPT.md. Names Kokoro says wrongly are respelled in the voice step only (ep19/voice19.py RESPELL), never here.

Format: the EP17 kit (ep17/make_segments.py). "who": heart (default) | pip | momo | basil. "soft": Heart's quiet BE THE THING voice.
"silent": picture-only seconds with natural sound only. EP19 additions (ep19/build_tl19.py): a sound can be timed on a WORD of its
segment (["thunder", "boom"], or "boom+0.2"), a sound name can carry a level ("pad_wonder@-12" = 12 dB quieter), and "beds" lays a soft
music bed from one segment to another. The journey (countdown -> back to normal size) has NO music (teacher, 26 Nov 2026); music returns
softly for the world tour and the close (SCRIPT.md).
    python3 ep19/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): a sunny morning at East Coast Park; a cloud over the sea grows into a storm tower; a far rumble; a funnel
  {"id": "c0", "scene": "coldOpen", "silent": 4.4, "sfx": [["sea_wash", 0.0], ["ep08_birds@-6", 0.3], ["wind@-4", 1.6], ["rumble", 2.6], ["sea_wash", 3.6]]},
  # ---- HOOK (India and the USA named inside 15 s)
  {"id": "hook", "scene": "coldOpen", "text": "A spinning column, from a storm cloud down to the sea. It's a waterspout. They spin off Singapore, and off Florida in the USA. And storms bring lightning and hail from Singapore to India. So how does one sunny morning turn into weather this wild?",
   "sfx": [["wind", 0.0], ["hiss", "waterspout"], ["whoosh", "florida"], ["thunder@-8", "lightning"], ["ep09_plink", "hail"], ["whoosh", "wild"]]},
  {"id": "pip1", "scene": "coldOpen", "who": "pip", "text": "Wild weather? I'll watch from indoors!", "hold": 0.3},
  # ---- LAST TIME'S ANSWER (EP17's "Think about it", ep17/SCRIPT.md section 3, cut to fit)
  {"id": "answer", "scene": "answer", "text": "First, last time's question. Why can't a water bear stay a tun forever? As a tun, it can't eat, grow, or have young. So when the rain comes, it wakes up! Today: where does rain come from?",
   "sfx": [["pop", "eat"], ["pop", "grow"], ["pop", "young"], ["rain", "rain"], ["sparkle", "wakes"], ["ding", "today"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll learn three things. First, how a giant storm cloud grows. Second, how it makes lightning, thunder and hail. And third, where wild weather happens around the world. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are a tiny bit of water (Heart soft; NATURAL SOUND ONLY, no music: teacher, 26 Nov 2026)
  {"id": "j0", "scene": "povShrink", "silent": 3.0, "sfx": [["space_warp", 0.1], ["sparkle", 1.7], ["splash", 2.3], ["underwater", 2.6]]},
  {"id": "j1", "scene": "povSea", "soft": True, "text": "You are a tiny bit of water in the sea off East Coast Park. The Sun warms you, and you evaporate into water vapour, a gas nobody can see.",
   "sfx": [["underwater", 0.0], ["bubble", 2.0], ["sun_whoosh", "sun"], ["sparkle", "evaporate"], ["wind@-6", "vapour"]]},
  {"id": "j2", "scene": "povRise", "soft": True, "text": "The air near the sea warms up too. Warm air expands and rises, like a hot-air balloon, carrying you up.",
   "sfx": [["wind", 0.0], ["sea_wash@-8", 0.2], ["whoosh", "rises"], ["wind", "carrying"]]},
  {"id": "j3", "scene": "povCondense", "soft": True, "text": "Higher up, the air is cooler. You lose heat and condense into a tiny droplet of water. Millions of droplets make a cloud!",
   "sfx": [["wind", 0.0], ["pop", "droplet"], ["sparkle", "millions"], ["reveal", "cloud"]]},
  {"id": "j4", "scene": "povTower", "soft": True, "text": "More warm, wet air rushes up under you. The cloud grows into a giant thunderstorm cloud, taller than Mount Everest! Near the top, it's below zero, even above sunny Singapore. You lose more heat and freeze into a tiny bit of ice, a solid!",
   "sfx": [["rush", 0.0], ["riser", "grows"], ["rumble@-4", "giant"], ["wind", "top"], ["crackle", "freeze"], ["ep09_plink", "solid"]]},
  {"id": "j5", "scene": "povBump", "soft": True, "text": "Bits of ice and soft hail bump and rub as the air rushes up and down. The bumps build up electric charge, like a balloon rubbed on your hair.",
   "sfx": [["wind", 0.0], ["ep03_clink", "bump"], ["ep09_plink", "rub"], ["ep03_clink", "down"], ["spark", "charge"], ["zap", "balloon"]]},
  {"id": "j6", "scene": "povFlash", "silent": 2.6, "sfx": [["spark", 0.3], ["flash", 0.35], ["thunder", 0.55]]},
  {"id": "j7", "scene": "povLightning", "soft": True, "text": "Lightning! It's a giant electric spark. It heats the air around it hotter than the surface of the Sun. The hot air expands so fast, it makes a huge boom. That's thunder!", "hold": 0.8,
   "sfx": [["zap", "spark"], ["ep05_sizzle@-6", "heats"], ["whoosh", "expands"], ["boom", "boom"], ["thunder", "thunder"]]},
  {"id": "j8", "scene": "povHail", "soft": True, "text": "Now, back to you. Rising air carries you up again. Ice-cold droplets hit you and freeze on, layer after layer. You're growing into a hailstone!",
   "sfx": [["wind", 0.0], ["whoosh", "up"], ["ep09_plink", "hit"], ["crackle", "freeze"], ["ep09_plink", "layer"], ["ep09_plink", "layer#2"], ["reveal", "hailstone"]]},
  {"id": "j10", "scene": "povFall", "soft": True, "text": "At last, you're too heavy for the rising air. You fall! In the warm air below, you gain heat and melt into a raindrop. Most hailstones melt before they reach Singapore's ground.",
   "sfx": [["wind", 0.0], ["whoosh", "fall"], ["rush", "fall"], ["drip", "raindrop"], ["rain", "most"]]},
  {"id": "j11", "scene": "povSplash", "silent": 2.0, "sfx": [["splash", 0.35], ["rain", 0.5], ["underwater@-4", 0.6]]},
  {"id": "j12", "scene": "povSpin", "soft": True, "text": "You're back in the sea. But look up! Under the cloud, the rising air has started to spin.",
   "pad_to": 8.519,   # 12 Dec: "Splash!" is a sound, not Heart's word (teacher): dropped from the line, the kit splash plays there; the line keeps its old length
   "sfx": [["splash", 0.0], ["sea_wash", 0.0], ["rain@-6", 0.0], ["wind", "spin"]]},
  {"id": "j13", "scene": "povSpout", "silent": 3.6, "sfx": [["wind", 0.0], ["rush", 0.6], ["hiss", 1.5], ["sea_wash", 2.0]]},
  {"id": "j14", "scene": "povSpout", "soft": True, "text": "A waterspout! As the spinning air gets thinner, it spins faster, like a skater pulling in her arms. Inside the spin, water vapour cools and condenses into tiny droplets, so we can see it.", "hold": 0.8,
   "sfx": [["wind", 0.0], ["whoosh", "faster"], ["blade_whoosh", "skater"], ["wind", "inside"], ["sparkle", "condenses"]]},
  {"id": "basil3", "scene": "povSpout", "who": "basil", "text": "Cool! Let's swim closer!", "sfx": [["splash", 0.6]]},
  {"id": "pip3", "scene": "povSpout", "who": "pip", "text": "No way! Even boats steer away from a waterspout!", "sfx": [["whoosh", "steer"], ["sea_wash@-4", "boats"]]},
  {"id": "momo2", "scene": "povSpout", "who": "momo", "text": "Is it sucking up the sea?", "sfx": [["wind@-4", 0.0]]},
  {"id": "j15", "scene": "spoutCut", "soft": True, "text": "No! Only the spray at the bottom is sea water, thrown up by the wind. The tall grey funnel is made of tiny droplets, just like a cloud. Minutes later, it reaches the coast and fades away.",
   "sfx": [["hiss", "spray"], ["sea_wash", "thrown"], ["sparkle", "droplets"], ["sea_wash", "coast"], ["sun_whoosh", "fades"]]},
  {"id": "j17", "scene": "povGrow", "silent": 2.2, "sfx": [["space_warp", 0.1], ["reveal", 1.0], ["sea_wash", 1.2], ["ep08_birds@-6", 1.4]]},
  # ---- WILD WEATHER AROUND THE WORLD (the real globe; a soft music bed returns: SCRIPT.md)
  {"id": "f1", "scene": "globeTour", "text": "Now, wild weather around the world! Singapore has lightning on about one hundred and seventy-six days a year, about every other day. And in India, in Kolkata and across West Bengal, April and May bring the Kal Baisakhi: sudden afternoon storms with lightning, wind and sometimes hail.",
   "sfx": [["whoosh", "world"], ["ping", "singapore"], ["ep03_stamp", "days"], ["whoosh", "india"], ["ping", "kolkata"], ["wind", "sudden"], ["thunder@-6", "lightning"], ["ep09_plink", "hail"]]},
  {"id": "pip4", "scene": "inKolkata", "who": "pip", "text": "So when thunder roars, I go indoors!", "sfx": [["rain", 0.0], ["thunder@-8", 0.2], ["door_open", "indoors"]]},
  {"id": "f2", "scene": "safeLightning", "text": "Yes, Pip, and keep away from trees and water. In many Singapore schools, lightning warning lights tell everyone to go under shelter. In India, the Damini app shows where lightning is striking nearby.",
   "sfx": [["ep03_beep", "trees"], ["ep03_beep", "water"], ["ep05_bell@-6", "lights"], ["footsteps", "shelter"], ["click", "app"], ["ping", "striking"]]},
  {"id": "f3", "scene": "hailWorld", "text": "Hail is rare in Singapore, but it fell in Bukit Batok in June twenty thirteen. In the USA, in July twenty ten, a hailstone eight inches across fell in Vivian, South Dakota. As big as a volleyball, it's the biggest ever measured in the USA!",
   "sfx": [["ep09_plink", "fell"], ["ping", "bukit"], ["whoosh", "usa"], ["ping", "vivian"], ["thud", "fell#2"], ["ep08_hop", "volleyball"], ["tada", "biggest"]]},
  {"id": "f4", "scene": "spoutWorld", "text": "About three waterspouts are seen near Singapore each year, like one off East Coast in July twenty twenty-one. The Florida Keys in the USA may have more than anywhere in the world, mostly the gentler, fair-weather kind.",
   "sfx": [["sea_wash", 0.0], ["ping", "east"], ["whoosh", "florida"], ["ping", "keys"], ["sea_wash", "gentler"]]},
  {"id": "momo3", "scene": "tornado", "who": "momo", "text": "Is a waterspout a tornado?"},
  {"id": "f5", "scene": "tornado", "text": "Almost! A tornado is a spinning column of air from a thunderstorm down to the ground. A waterspout is like a tornado over water. The USA gets about twelve hundred tornadoes a year, many on the Great Plains, in states like Oklahoma and Kansas.",
   "sfx": [["ding", "almost"], ["wind", "spinning"], ["sea_wash", "water"], ["whoosh", "usa"], ["ping", "oklahoma"], ["ping", "kansas"], ["wind@-6", "plains"]]},
  {"id": "f6", "scene": "tornadoSafe", "text": "If you live there and there's a tornado warning, go to a basement, a safe room, or an inside room away from windows.",
   "sfx": [["ep03_beep", "warning"], ["footsteps", "basement"], ["door_open", "room"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row)
  {"id": "tb", "scene": "recap", "text": "Now for the textbook links! In Primary Four: air expands when it gains heat, and matter can be a solid, a liquid or a gas. You were all three! In Primary Five: the water cycle. You evaporated, condensed, froze and melted. In Primary Six: energy conversion. Lightning changes electrical energy into light, heat and sound energy.", "hold": 0.5,
   "sfx": [["ding", "four"], ["pop", "solid"], ["pop", "liquid"], ["pop", "gas"], ["ding", "five"], ["pop", "evaporated"], ["pop", "condensed"], ["pop", "froze"], ["pop", "melted"], ["ding", "six"], ["pop", "light"], ["pop", "heat#2"], ["pop", "sound"]]},
  # ---- TRY THIS (indoors only)
  {"id": "try", "scene": "try", "text": "Why do we see the flash first? Light travels much faster than sound, so the flash reaches you first. Try this at home! In a storm, stay indoors by a window. Count the seconds from the flash to the thunder, and divide by three. That's about how many kilometres away the lightning is. In the USA, divide by five for miles!", "hold": 0.5,
   "sfx": [["flash", "flash"], ["whoosh", "light"], ["rain@-6", "storm"], ["flash", "flash#3"], ["ep09_tick", "seconds"], ["ep09_tick", "seconds+0.6"], ["ep09_tick", "seconds+1.2"], ["thunder@-6", "thunder"], ["ding", "three"], ["ding", "five"]]},
  # ---- THINK ABOUT IT (answer, for EP20's opening: SCRIPT.md section 4)
  {"id": "think", "scene": "think", "text": "Think about it! The top of a storm cloud over Singapore is below zero. So why don't we get snow? I'll tell you the answer next time.",
   "sfx": [["chime", 0.2], ["sparkle", "snow"]]},
  # ---- CLOSE (back to the opening image: East Coast Park on a new sunny morning)
  {"id": "close", "scene": "close", "text": "So remember. Warm, wet air rising from the sea builds a giant thunderstorm cloud. And that one cloud can make lightning, thunder, hail, and even a waterspout! Next time: more science from your world!", "hold": 0.4,
   "sfx": [["sea_wash", 0.0], ["pop", "lightning"], ["pop", "thunder"], ["pop", "hail"], ["pop", "waterspout"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# a soft music bed under the world tour and the close (SCRIPT.md: "Music returns, softly, for the world tour and the close")
BEDS = [["pad_wonder", "f1", "close", -11]]

spec = {"episode": "SAU EP19", "title": "Waterspouts, hail and lightning! Where does wild weather come from?",
        "tag": "🌏 TheOneApp, Explored · EP 19 · Wild weather",
        "intro": {"goals": [["☁️", "How a giant storm cloud grows", "first"], ["⚡", "Lightning, thunder and hail", "second"], ["🌏", "Wild weather around the world", "third"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["☁️", "Warm, wet air builds a storm cloud", "warm", 0.1, "#3a86ff"], ["⚡", "Lightning and thunder", "lightning", 0.4, "#7b2cbf"],
                           ["🧊", "Hail", "hail", 0.5, "#118ab2"], ["🌪️", "A waterspout", "waterspout", 0.6, "#2d6a4f"]],
                  "tease": "🌏 See you next time!", "teaseWord": "next"},
        "kws": [["j1", "vapour", "WATER VAPOUR", "#118ab2"], ["j3", "condense", "CONDENSE", "#3a86ff"], ["j7", "lightning", "LIGHTNING", "#7b2cbf"],
                ["j7", "thunder", "THUNDER", "#5a189a"], ["j8", "hailstone", "HAILSTONE", "#0096c7"], ["j10", "melt", "MELT", "#ef476f"],
                ["j14", "waterspout", "WATERSPOUT", "#2d6a4f"], ["f5", "tornado", "TORNADO", "#6c757d"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("f1")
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

json.dump(spec, open(f"{H}/ep19_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep19_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6; SHORTS_BRIEF): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}     # as EP17's Shorts
# Short 1: "How big can a hailstone get?" (hail grows layer by layer; the US record, Vivian, South Dakota, 2010)
S1 = [{"id": "q1", "scene": "qcard", "text": "How big can a hailstone get?", "new": True},
      ep("j8"),
      ep("j10", text="At last, you're too heavy for the rising air. You fall!", new_cut=True, sfx=[["wind", 0.0], ["whoosh", "fall"], ["rush", "fall"]]),
      ep("f3", text="In the USA, in July twenty ten, a hailstone eight inches across fell in Vivian, South Dakota. As big as a volleyball, it's the biggest ever measured in the USA!", new_cut=True,
         sfx=[["whoosh", "usa"], ["ping", "vivian"], ["thud", "fell"], ["ep08_hop", "volleyball"], ["tada", "biggest"]]),
      ep("pip4"), WATCH, NYK_S, SUB_S]
# Short 2: "Is a waterspout a tornado?" (like a tornado over water, but its funnel is droplets made by condensation; the Florida Keys)
S2 = [{"id": "q2", "scene": "qcard", "text": "Is a waterspout a tornado?", "new": True},
      ep("j12"), ep("j13", silent=3.0, sfx=[["wind", 0.0], ["rush", 0.4], ["hiss", 1.2], ["sea_wash", 1.6]]),
      ep("j14", text="A waterspout! Inside the spin, water vapour cools and condenses into tiny droplets, so we can see it.", new_cut=True,
         sfx=[["wind", 0.0], ["sparkle", "condenses"]]),
      ep("momo2"),
      ep("j15", text="No! Only the spray at the bottom is sea water, thrown up by the wind. The tall grey funnel is made of tiny droplets, just like a cloud.", new_cut=True,
         sfx=[["hiss", "spray"], ["sea_wash", "thrown"], ["sparkle", "droplets"]]),
      ep("f5", text="A tornado is a spinning column of air from a thunderstorm down to the ground. A waterspout is like a tornado over water.", new_cut=True,
         sfx=[["wind", "spinning"], ["sea_wash", "water"]]),
      ep("f4", text="The Florida Keys in the USA may have more waterspouts than anywhere in the world.", new_cut=True, new_word="waterspouts",
         sfx=[["whoosh", "florida"], ["ping", "keys"], ["sea_wash", "waterspouts"]]),
      WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "How big can a hailstone get?", [["j8", "hailstone", "HAILSTONE", "#0096c7"]]),
                            ("short2", S2, "Is a waterspout a tornado?", [["j14", "waterspout", "WATERSPOUT", "#2d6a4f"], ["f5", "tornado", "TORNADO", "#6c757d"]])):
    json.dump({"episode": f"SAU EP19 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (EP17's measured rates: Heart 2.83 words/s, soft 2.59, buddies 3.1, countdown 4.7 s)
def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.59 if s.get("soft") else 3.1 if s.get("who") else 2.83
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0; rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s) + .55
    if name == "episode": print("\n".join(rows))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
