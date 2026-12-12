"""ep22/make_segments.py: writes ep22_segments.json, EP22 "Geminids! How Does A Speck Of Dust Become A Shooting Star?" (TheOneApp, Explored),
plus short1_segments.json ("A shooting star isn't a star. So what is it?") and short2_segments.json ("Want to see a shooting star? Here's how!").

DRAFT 1 (11 Dec 2026), BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep22/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP22-geminids.md is identical). The choices in SCRIPT.md section 8 stand (squashing first, rubbing second; a thin
crescent Moon; the past tense for the peak; meteors silent from the ground; no strobe, no white flash). Names Kokoro says wrongly are
respelled in the voice step only (ep22/voice22.py RESPELL), never here.

Format: the EP20 kit (ep20/make_segments.py). "who": heart (default) | pip | momo | basil. "soft": Heart's quiet BE THE THING voice.
"silent": picture-only seconds with natural sound only. A sound can be timed on a WORD of its segment (["ding", "video"], "word#2",
"word+0.2"), carry a level ("hum@-10" = 10 dB quieter), and "beds" lays a soft music bed from one segment to another
(ep22/build_tl22.py). The journey (countdown -> back on the beach) has NO music (teacher, 26 Nov 2026).
Sound rule 9: from the ground every meteor is SILENT (waves and crickets only); the hiss and roar are only inside the first-person shots.
    python3 ep22/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

NIGHT = [["sea_wash@-8", 0.0], ["crickets@-6", 0.0]]
SEG = [
  # ---- 0:00 COLD OPEN (silent 4.0 s): East Coast Park at night; a thin yellow streak slides silently across the stars; the pupil gasps and points
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "sfx": NIGHT + [["sea_wash@-10", 2.6], ["gasp", 2.35]]},
  # ---- HOOK (the one question inside 20 s)
  {"id": "hook", "scene": "coldOpen", "text": "A shooting star! It zipped across the sky, and it was gone. And it was made by a speck of space dust, maybe no bigger than a grain of sand! So how can something so tiny light up the night sky?",
   "sfx": [["sea_wash@-12", 0.0], ["crickets@-10", 0.5], ["sparkle", "speck"], ["pop", "grain"], ["reveal", "so"], ["ping@-4", "sky"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "A star fell down! I'm going to find it!", "sfx": [["ep08_hop", 0.1], ["ep03_clank@-6", "find"], ["footsteps@-8", "it+0.1"]]},
  # ---- LAST TIME'S ANSWER (EP21's "Think about it": "Is a shooting star really a star?", SCRIPT.md section 4)
  {"id": "answer", "scene": "answer", "text": "First, last time's question! Is a shooting star really a star? No! A real star is a giant, hot, glowing ball, like our Sun, far, far away. A shooting star, or meteor, is a tiny bit of space dust, burning up high in our air. Sorry, Basil: nothing left to find!",
   "sfx": [["chime", 0.1], ["ep03_stamp", "no"], ["sun_whoosh@-4", "giant"], ["whoosh", "far#2"], ["sparkle", "meteor"], ["pop", "dust"], ["sad_trombone_quick@-8", "sorry"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll become a speck of space dust, find out why it glows, and see how to watch December's Geminid meteor shower in Singapore, India and the USA. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: one grain of space dust (Heart soft; NATURAL SOUND ONLY, no music: teacher, 26 Nov 2026)
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["deep@-10", 0.0], ["space_warp", 0.9], ["whoosh", 1.6], ["sparkle", 2.4]]},
  {"id": "j1", "scene": "povTrail", "soft": True, "text": "You are one tiny grain of space dust. Long ago, you broke off a giant space rock, an asteroid called Phaethon. Scientists are still working out exactly how.",
   "sfx": [["deep@-12", 0.0], ["pass_by@-4", "tiny"], ["pass_by@-6", "dust"], ["rumble@-10", "giant"], ["pass_by@-6", "asteroid"], ["ep09_tick@-6", "scientists"]]},
  {"id": "j2", "scene": "povTrail", "soft": True, "text": "Now you drift round the Sun with lots of other bits of dust, spread out along Phaethon's path, like crumbs left behind.",
   "sfx": [["sun_whoosh@-8", "sun"], ["sparkle@-6", "dust"], ["pop", "path"], ["sparkle@-8", "crumbs"]]},
  {"id": "j3", "scene": "povOrbit", "silent": 2.4, "sfx": [["hum@-6", 0.0], ["riser@-6", 0.3], ["click", 1.25], ["pop", 1.3]]},
  {"id": "j4", "scene": "povOrbit", "soft": True, "text": "Every December, Earth ploughs right through this trail of dust. And right now, Earth is heading straight for you!",
   "sfx": [["hum@-8", 0.0], ["whoosh", "ploughs"], ["riser@-4", "right#2"], ["deep@-6", "heading"]]},
  {"id": "j5", "scene": "povApproach", "soft": True, "text": "You hit the top of our air at thirty-five kilometres every second. That's right across Singapore in under two seconds!",
   "sfx": [["wind@-10", 0.0], ["ping@-4", "singapore"], ["ep09_zip", "across"], ["ding@-6", "seconds"]]},
  {"id": "j6", "scene": "povEntry", "silent": 2.6, "sfx": [["hiss", 0.1], ["rush@-2", 0.4], ["wind@-6", 0.2]]},
  {"id": "j7", "scene": "povEntry", "soft": True, "hold": 0.6, "text": "You slam into the air so fast that the air in front of you gets squashed, and rubs past you. Squashed air heats up, a lot! It gets so hot, it glows.",
   "sfx": [["rush@-4", 0.0], ["thud@-6", "slam"], ["squeeze@-8", "squashed"], ["hiss@-4", "rubs"], ["roar@-8", "heats"], ["flame_roar@-10", "glows"]]},
  {"id": "j8", "scene": "povBurn", "soft": True, "text": "You heat up too, hotter and hotter, until you melt and turn into hot gas, bit by bit.",
   "sfx": [["roar@-4", 0.0], ["flame_roar@-6", "hotter"], ["crackle@-6", "melt"], ["hiss@-4", "gas"]]},
  {"id": "j9", "scene": "povBurn", "silent": 2.2, "sfx": [["breath@-12", 0.2]]},
  {"id": "j10", "scene": "povStreak", "soft": True, "hold": 0.8, "text": "That long, bright streak isn't really you. It's mostly the glowing hot air around you, much bigger than you are. About a hundred kilometres up, way higher than any plane flies, you burn up completely.",
   "sfx": [["wind@-14", 0.0], ["reveal", "streak"], ["pop", "air"], ["whoosh", "hundred"], ["pass_by@-8", "plane"], ["chime@-6", "completely"]]},
  {"id": "j11", "scene": "povGrow", "silent": 2.2, "sfx": [["space_warp@-4", 0.0], ["sparkle", 0.8], ["pop", 1.4]] + [["sea_wash@-8", 0.9], ["crickets@-6", 0.9]]},
  # ---- BACK ON THE BEACH (a soft music bed returns for the news and the world tour)
  {"id": "momo1", "scene": "beach", "who": "momo", "text": "So the glow is mostly hot air? Wow!", "sfx": [["sea_wash@-12", 0.0], ["sparkle@-6", "wow"]]},
  {"id": "e1", "scene": "energy", "text": "Yes! And that's energy changing. The moving dust's kinetic energy changes into heat energy and light energy.",
   "sfx": [["pop", "moving"], ["whoosh", "heat"], ["pop", "heat"], ["pop", "light"], ["chime@-4", "light+0.4"]]},
  {"id": "momo2", "scene": "news", "who": "momo", "text": "Does this happen every year?", "sfx": [["ping@-6", 0.0]]},
  {"id": "n1", "scene": "news", "text": "Every December! It's called the Geminid meteor shower, because the shooting stars seem to come from the stars of Gemini. Most meteor showers come from comets, but the Geminids come from an asteroid: Phaethon. The American Meteor Society says it's usually the strongest meteor shower of the year.",
   "sfx": [["ding", "december"], ["sparkle", "gemini"], ["whoosh", "comets"], ["pop", "asteroid"], ["ping", "american"], ["tada@-4", "strongest"]]},
  {"id": "n2", "scene": "news", "text": "In twenty twenty-six, it peaked on the nights of the thirteenth and fourteenth of December. And the Moon was only a thin crescent that set before midnight, so the sky stayed nice and dark.",
   "sfx": [["pop", "thirteenth"], ["pop", "fourteenth"], ["whoosh", "moon"], ["sparkle@-6", "dark"]]},
  # ---- THE WORLD: Singapore, India, the USA (real maps)
  {"id": "sg1", "scene": "worldSG", "text": "Can you see it from Singapore? Yes! But our city is very bright at night. In twenty sixteen, scientists found Singapore the most light-polluted country in the world. So in the city, you may see only the brightest shooting stars.",
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["ding", "yes"], ["power_up@-8", "bright"], ["ep03_stamp@-4", "light-polluted"], ["sparkle@-8", "brightest"]]},
  {"id": "sg2", "scene": "worldSG", "text": "So go with a grown-up to a dark, open place, like a beach park, late at night. And check for clear skies: December is Singapore's rainiest month.",
   "sfx": [["sea_wash@-10", "beach"], ["crickets@-8", "night"], ["rain@-8", "rainiest"]]},
  {"id": "in1", "scene": "worldIN", "text": "In India, the best nights were the thirteenth and the fourteenth, away from city lights. One of India's darkest places is Hanle, in Ladakh. In twenty twenty-two, it became India's first dark sky reserve, where lights are kept low to protect the night sky.",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["ping", "hanle"], ["wind@-12", "ladakh"], ["chime", "reserve"], ["click", "low"]]},
  {"id": "us1", "scene": "worldUS", "text": "In the USA, NASA said that at the peak, under clear, dark skies, you could see about fifty shooting stars an hour. NASA's tips: give your eyes thirty minutes to get used to the dark, stay away from phone screens, and wrap up warm.",
   "sfx": [["whoosh", "usa"], ["ping", "usa+0.4"], ["ding", "fifty"], ["sparkle@-6", "hour"], ["ep09_tick", "thirty"], ["click", "phone"], ["wind@-12", "warm"]]},
  {"id": "pip1", "scene": "worldUS", "who": "pip", "text": "And I'll watch with a grown-up, never alone at night!", "sfx": [["pop", 0.1]]},
  {"id": "safe", "scene": "worldUS", "text": "Good plan, Pip! Watching the sky is safe, and you only need your eyes. Missed the peak? NASA says a few Geminids keep coming until the seventeenth of December. And they come back every December!",
   "sfx": [["ding", "good"], ["pop", "eyes"], ["ep09_tick", "missed"], ["pop", "seventeenth"], ["sparkle", "back"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row)
  {"id": "tb", "scene": "recap", "hold": 0.3, "text": "Now for the textbook links! In Primary Four: the Sun and the stars are natural sources of light. A shooting star's glowing air gives out its own light too. In Primary Six: energy conversion. The dust's kinetic energy changes into heat energy and light energy.",
   "sfx": [["ding", "four"], ["pop", "sun"], ["pop", "stars"], ["sparkle", "shooting"], ["ding", "six"], ["pop", "kinetic"], ["pop", "heat"], ["pop", "light#3"]]},
  # ---- TRY THIS (safe, free, any home)
  {"id": "try", "scene": "try", "hold": 0.4, "text": "Try this! Rub your hands together, fast, for ten seconds. Feel them get warm? In Primary Six, you learn that friction changes some kinetic energy into heat energy. Space dust heats up much more, mostly by squashing the air!",
   "sfx": [["pop", "rub"], ["rub", "together"], ["ep09_tick", "ten"], ["ding@-6", "warm"], ["pop", "friction"], ["whoosh", "space"], ["roar@-14", "squashing"]]},
  # ---- THINK ABOUT IT (answered in EP23)
  {"id": "think", "scene": "think", "hold": 0.4, "text": "Think about it! In some very cold places, lakes freeze over in winter. But the ice stays on top, and fish keep swimming underneath. Why does ice float? Answer next time!",
   "sfx": [["chime", 0.2], ["wind@-10", "cold"], ["ep03_clink", "ice"], ["bubble", "fish"], ["sparkle", "float"]]},
  # ---- CLOSE (back to the opening image: East Coast Park at night, one silent yellow streak, everyone points)
  {"id": "close", "scene": "close", "hold": 0.4, "text": "So remember. A shooting star isn't a star. It's a speck of space dust hitting our air so fast that the air glows, and the dust burns up, high above you.",
   "sfx": [["sea_wash@-12", 0.0], ["crickets@-10", 0.0], ["ding", "remember"], ["pop", "speck"], ["pop", "glows"], ["pop", "high"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: soft wonder beds under the news and the world tour, and under the close (none in the journey, the burn-up or the Try this)
BEDS = [["pad_wonder", "n1", "safe", -15], ["pad_wonder", "close", "close", -15]]

spec = {"episode": "SAU EP22", "title": "Geminids! How does a speck of dust become a shooting star?",
        "tag": "🌏 TheOneApp, Explored · EP 22 · Geminids",
        "intro": {"goals": [["✨", "Become a speck of space dust", "speck"], ["🔥", "Why it glows", "glows"], ["🌏", "Watch in Singapore, India, USA", "singapore"]]},
        "next": ["NEXT TIME", "Why does ice", "float? 🧊"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["✨", "A speck of space dust", "speck", 0, "#7b2cbf"], ["🔥", "Squashed air glows", "glows", 0, "#e85d04"], ["⬆️", "It burns up high above you", "high", 0, "#3a86ff"]]},
        "kws": [["answer", "meteor", "METEOR", "#7b2cbf"], ["j1", "asteroid", "ASTEROID", "#6c757d"], ["e1", "kinetic", "KINETIC ENERGY", "#3a86ff"],
                ["e1", "heat", "HEAT ENERGY", "#e85d04"], ["e1", "light", "LIGHT ENERGY", "#f4a261"], ["sg1", "light-polluted", "LIGHT POLLUTION", "#2d6a4f"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("momo1")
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
# rule 9 (sound): no whoosh, roar or hiss on a streak seen from the ground (the cold open, the beach, the close)
for s in SEG:
    if s["scene"] in ("coldOpen", "close", "beach"):
        assert not any(n.split("@")[0] in ("roar", "hiss", "rush", "flame_roar", "whoosh") for n, _ in s.get("sfx", [])), ("meteors are silent from the ground", s["id"])

json.dump(spec, open(f"{H}/ep22_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep22_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6; SHORTS_BRIEF): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line.
# A cut keeps its episode id, so the scenes' word cues and the buddies' lip-sync still work.
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}     # as EP17, EP19 and EP20's Shorts
# Short 1 (the journey): "A shooting star isn't a star. So what is it?" (the streak is mostly glowing hot air round a speck of dust)
S1 = [{"id": "q1", "scene": "qcard", "text": "A shooting star isn't a star. So what is it?", "new": True},
      ep("j0", silent=2.0, sfx=[["space_warp", 0.2], ["whoosh", 0.9], ["sparkle", 1.5]]),
      ep("j1", text="You are one tiny grain of space dust.", new_cut=True, sfx=[["deep@-12", 0.0], ["pass_by@-4", "tiny"], ["pass_by@-6", "dust"]]),
      ep("j5"), ep("j6", silent=2.0, sfx=[["hiss", 0.05], ["rush@-2", 0.3], ["wind@-6", 0.1]]), ep("j7"),
      ep("j10", text="That long, bright streak isn't really you. It's mostly the glowing hot air around you, much bigger than you are.", new_cut=True,
         sfx=[["wind@-14", 0.0], ["reveal", "streak"], ["pop", "air"], ["chime@-6", "are"]]),
      WATCH, NYK_S, SUB_S]
# Short 2 (a real-life angle): "Want to see a shooting star? Here's how!" (Singapore is the most light-polluted country; dark place, clear skies, 30 minutes)
S2 = [{"id": "q2", "scene": "qcard", "text": "Want to see a shooting star? Here's how!", "new": True},
      ep("c0", silent=2.5, sfx=NIGHT + [["gasp", 1.6]]),
      ep("sg1", text="In twenty sixteen, scientists found Singapore the most light-polluted country in the world. So in the city, you may see only the brightest shooting stars.", new_cut=True,
         sfx=[["whoosh", "twenty"], ["ping", "singapore"], ["ep03_stamp@-4", "light-polluted"], ["sparkle@-8", "brightest"]]),
      ep("sg2"),
      ep("us1", text="NASA's tips: give your eyes thirty minutes to get used to the dark, stay away from phone screens, and wrap up warm.", new_cut=True,
         sfx=[["ping", "nasa's"], ["ep09_tick", "thirty"], ["click", "phone"], ["wind@-12", "warm"]]),
      ep("pip1"),
      ep("safe", text="Watching the sky is safe, and you only need your eyes.", new_cut=True, sfx=[["ding", "watching"], ["pop", "eyes"]]),
      {"id": "back", "scene": "worldUS", "text": "The Geminids come back every December!", "new": True, "sfx": [["sparkle", "back"], ["ding@-4", "december"]]},
      WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "A shooting star isn't a star. So what is it?", [["j7", "squashed", "SQUASHED AIR GLOWS", "#e85d04"]]),
                            ("short2", S2, "Want to see a shooting star? Here's how!", [["sg1", "light-polluted", "LIGHT POLLUTION", "#2d6a4f"]])):
    json.dump({"episode": f"SAU EP22 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (EP19/EP20's measured rates: Heart 2.6 words/s, soft 2.35, buddies 2.9, countdown 4.7 s)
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
