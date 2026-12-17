"""ep22/make_segments.py: writes ep22_segments.json, EP22 "Geminids! How Does A Speck Of Dust Become A Shooting Star?" (TheOneApp, Explored),
plus short1_segments.json ("A shooting star isn't a star. So what is it?") and short2_segments.json ("Want to see a shooting star? Here's how!").

v2, 17 Dec 2026 (ep22/SCRIPT_v2_socratic.md; handbook "Rule 17 Dec 2026"): the Socratic rewrite. Heart only asks, points and names; the buddies
guess, get it wrong, test it against what they see, and say each idea themselves: last time's answer (is a shooting star a star?), the journey
(now the micro-journey in ep22/mw22.js: the buddies ride grains of space dust beside you, each in a glassy space bubble), the energy change,
light pollution and the Try this. Everything else is v1 as in ep22/SCRIPT.md section 2 (draft 1 of 11 Dec 2026, the vault copy
Plans/videos/Explored-EP22-geminids.md). The Think about it stays exactly as written (EP23, Ice, answers it). EP22 now goes out on 19 December,
after the shower's last nights, so the "until the seventeenth of December" line is gone. Names Kokoro says wrongly are respelled in the voice
step only (ep22/voice22.py RESPELL), never here.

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
  # ---- HOOK (v2: the question only; the answer is found on the journey, never told here)
  {"id": "hook", "scene": "coldOpen", "text": "A shooting star! It zipped across the sky, and it was gone. What was it? And how did it light up the night sky?",
   "sfx": [["sea_wash@-12", 0.0], ["crickets@-10", 0.5], ["reveal", "what"], ["ping@-4", "night"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "A star fell down! I'm going to find it!", "sfx": [["ep08_hop", 0.1], ["ep03_clank@-6", "find"], ["footsteps@-8", "it+0.1"]]},
  # ---- LAST TIME'S ANSWER (EP21's "Think about it": "Is a shooting star really a star?"), v2: Heart asks, the buddies work it out
  {"id": "last", "scene": "answer", "text": "Hold on, Basil! That's last time's question. Is a shooting star really a star? What do you think?",
   "sfx": [["chime", 0.1], ["pop", "question"], ["ding@-4", "think"]]},
  {"id": "momoA", "scene": "answer", "who": "momo", "text": "Hmm. Our Sun is a star. It's a giant, hot, glowing ball!", "sfx": [["sun_whoosh@-4", "sun"], ["pop", "giant"]]},
  {"id": "pipA", "scene": "answer", "who": "pip", "text": "And the stars at night are suns too, just very, very far away. Each one is much bigger than Earth!",
   "sfx": [["sparkle", "stars"], ["whoosh@-6", "far"], ["pop", "bigger"]]},
  {"id": "basilA", "scene": "answer", "who": "basil", "text": "Oh! Something that big could never fall into our sky. So a shooting star isn't a real star! Then what is it?",
   "sfx": [["ep03_stamp@-4", "never"], ["chime@-6", "isn't"], ["ping@-4", "what"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll shrink down to find out what a shooting star really is, and why it glows. Then we'll see how to watch the Geminid meteor shower in Singapore, India and the USA. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING, v2 (17 Dec 2026, SCRIPT_v2_socratic.md): you and the buddies shrink and ride grains of space dust, each buddy in a glassy
  # space bubble beside you; Heart only asks, points and names, every idea lands on a buddy's line. Scenes mw* are in ep22/mw22.js. NATURAL SOUND
  # ONLY: the layered beds per place, whooshes, the rising hiss and roar of the air, the crackle and the "aha" chimes are made by ep22/amb22.py
  # from the timeline (no sfx here). Rule 9: the hiss and roar are only inside the first-person shots; from far away (mwStreak) it is quiet.
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["deep@-10", 0.0], ["space_warp", 0.9], ["whoosh", 1.6], ["sparkle", 2.4]]},
  {"id": "j1a", "scene": "mwTrail", "soft": True, "text": "Look around. We've shrunk down, and we're floating in deep space. What are we riding on?"},
  {"id": "j1b", "scene": "mwTrail", "who": "basil", "text": "A star! We're riding a baby star!"},
  {"id": "j1c", "scene": "mwTrail", "who": "momo", "text": "But stars glow, Basil. This is dark and bumpy. And it's tiny, like a grain of sand!"},
  {"id": "j1d", "scene": "mwTrail", "who": "pip", "text": "And there are millions of them, all drifting the same way, like a river of dust. Look, a giant rock up ahead, on the same path!"},
  {"id": "j1e", "scene": "mwTrail", "soft": True, "text": "That giant rock is an asteroid called Phaethon. So where did all this dust come from?"},
  {"id": "j1f", "scene": "mwTrail", "who": "momo", "text": "From Phaethon! We're tiny crumbs that broke off it. We're riding space dust!", "hold": 0.4},
  {"id": "j2", "scene": "mwOrbit", "silent": 2.2},
  {"id": "j3a", "scene": "mwOrbit", "soft": True, "text": "Here's our trail, all the way round the Sun. The blue circle is Earth's path. Where do they meet?"},
  {"id": "j3b", "scene": "mwOrbit", "who": "pip", "text": "Right there! And Earth goes round the Sun once every year."},
  {"id": "j3c", "scene": "mwOrbit", "soft": True, "text": "So when does Earth reach that spot?"},
  {"id": "j3d", "scene": "mwOrbit", "who": "momo", "text": "Look at the months. In December! At the same time, every year!"},
  {"id": "j3e", "scene": "mwOrbit", "who": "basil", "text": "So that's why the shooting stars come back every December!", "hold": 0.3},
  {"id": "j4", "scene": "mwOrbit", "who": "pip", "text": "Uh-oh. Here comes Earth, and it's heading straight for us!"},
  {"id": "j5a", "scene": "mwApproach", "soft": True, "text": "We're moving at thirty-five kilometres every second. Singapore is about fifty kilometres across. How long would we take to cross it?"},
  {"id": "j5b", "scene": "mwApproach", "who": "basil", "text": "Less than two seconds! That's super fast!", "hold": 0.4},
  {"id": "j5c", "scene": "mwApproach", "who": "pip", "text": "Look, a thin blue glow around Earth. That's the air!"},
  {"id": "j6", "scene": "mwEntry", "silent": 2.4},
  {"id": "j7a", "scene": "mwEntry", "who": "basil", "text": "Whoa! It's getting hot! Is the Sun too close?"},
  {"id": "j7b", "scene": "mwEntry", "who": "momo", "text": "No, the Sun is on the other side of Earth. The heat is in front of us, where we're crashing into the air!"},
  {"id": "j7c", "scene": "mwEntry", "soft": True, "text": "Here's a clue. When you pump up a bicycle tyre fast, what happens to the pump?"},
  {"id": "j7d", "scene": "mwEntry", "who": "pip", "text": "It gets warm, because the air inside gets squashed!"},
  {"id": "j7e", "scene": "mwEntry", "who": "momo", "text": "So we're squashing the air in front of us. And squashed air heats up, so hot that it glows!", "hold": 0.6},
  {"id": "j8a", "scene": "mwBurn", "who": "basil", "text": "Hey! My rock is getting smaller!"},
  {"id": "j8b", "scene": "mwBurn", "soft": True, "text": "Look closely. Where is it going?"},
  {"id": "j8c", "scene": "mwBurn", "who": "pip", "text": "It's so hot that it's melting, and turning into hot gas, bit by bit. It's burning up!"},
  {"id": "j8d", "scene": "mwBurn", "who": "basil", "text": "It's all gone! So that's why I couldn't find the fallen star!"},
  {"id": "j9", "scene": "mwBurn", "silent": 2.0},
  {"id": "j10", "scene": "mwStreak", "silent": 1.8},
  {"id": "j11a", "scene": "mwStreak", "soft": True, "text": "Now look at us from far away. How long is our streak? And how big were our grains?"},
  {"id": "j11b", "scene": "mwStreak", "who": "momo", "text": "The streak is kilometres long! But our grains were as tiny as grains of sand."},
  {"id": "j11c", "scene": "mwStreak", "who": "pip", "text": "So most of that bright light isn't the grain at all. It's the glowing hot air around it!", "hold": 0.4},
  {"id": "j11d", "scene": "mwStreak", "soft": True, "text": "That streak is called a meteor. And how high up are we? Check the ruler."},
  {"id": "j11e", "scene": "mwStreak", "who": "basil", "text": "About a hundred kilometres! Way, way above that plane!", "hold": 0.6},
  {"id": "j12", "scene": "povGrow", "silent": 2.2, "sfx": [["space_warp@-4", 0.0], ["sparkle", 0.8], ["pop", 1.4]] + [["sea_wash@-8", 0.9], ["crickets@-6", 0.9]]},
  # ---- BACK ON THE BEACH: the energy change, worked out by the buddies (v2)
  {"id": "e1a", "scene": "beach", "text": "Welcome back! Let's think about energy. Before we hit the air, we were moving super fast. What energy does a moving thing have?",
   "sfx": [["sea_wash@-12", 0.0], ["crickets@-10", 0.0], ["ding@-4", "energy"], ["pop", "moving#2"]]},
  {"id": "e1b", "scene": "energy", "who": "pip", "text": "Kinetic energy!", "sfx": [["pop", "kinetic"]]},
  {"id": "e1c", "scene": "energy", "text": "And what did we feel and see when we hit the air?", "sfx": [["ping@-6", "feel"], ["ping@-6", "see"]]},
  {"id": "e1d", "scene": "energy", "who": "momo", "text": "Heat and light! So the dust's kinetic energy changed into heat energy and light energy!",
   "sfx": [["pop", "heat"], ["pop", "light"], ["whoosh@-4", "changed"], ["chime@-4", "light#2+0.4"]]},
  {"id": "e1e", "scene": "energy", "who": "basil", "text": "And the glowing air gives out its own light. So a shooting star is a source of light!", "sfx": [["sparkle", "glowing"], ["ding@-4", "source"]]},
  # ---- THE NEWS (a soft music bed from n1)
  {"id": "momo2", "scene": "news", "who": "momo", "text": "Does this December shower have a name?", "sfx": [["ping@-6", 0.0]]},
  {"id": "n1", "scene": "news", "text": "It does! It's called the Geminid meteor shower, because the shooting stars seem to come from the stars of Gemini. Most meteor showers come from comets, but the Geminids come from an asteroid: Phaethon, the rock you saw! The American Meteor Society says it's usually the strongest meteor shower of the year.",
   "sfx": [["ding", "does"], ["sparkle", "gemini"], ["whoosh", "comets"], ["pop", "asteroid"], ["ping", "american"], ["tada@-4", "strongest"]]},
  {"id": "n2", "scene": "news", "text": "In twenty twenty-six, it peaked on the nights of the thirteenth and fourteenth of December. And the Moon was only a thin crescent that set before midnight, so the sky stayed nice and dark.",
   "sfx": [["pop", "thirteenth"], ["pop", "fourteenth"], ["whoosh", "moon"], ["sparkle@-6", "dark"]]},
  # ---- THE WORLD: Singapore (v2: the buddies find out why the city hides them), India, the USA (real maps)
  {"id": "sg1", "scene": "worldSG", "text": "Can you see the Geminids from Singapore? Yes! But look at our city at night. Basil, can you spot the faint shooting stars?",
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["ding", "yes"], ["power_up@-8", "city"], ["sparkle@-8", "faint"]]},
  {"id": "sgB", "scene": "worldSG", "who": "basil", "text": "I can't see them! The sky is too bright.", "sfx": [["ep03_slide@-8", "can't"]]},
  {"id": "sgM", "scene": "worldSG", "who": "momo", "text": "It's like looking for a torch in a room with all the lights on. The city lights hide the faint ones!",
   "sfx": [["click", "torch"], ["click@-4", "lights"], ["sparkle@-8", "faint"]]},
  {"id": "sg1b", "scene": "worldSG", "text": "Scientists call that light pollution. In twenty sixteen, they found Singapore the most light-polluted country in the world.",
   "sfx": [["pop", "pollution"], ["whoosh@-4", "twenty"], ["ep03_stamp@-4", "light-polluted"]]},
  {"id": "sg2", "scene": "worldSG", "text": "So to watch shooting stars, go with a grown-up to a dark, open place, like a beach park, late at night. And check for clear skies: December is Singapore's rainiest month.",
   "sfx": [["sea_wash@-10", "beach"], ["crickets@-8", "night"], ["rain@-8", "rainiest"]]},
  {"id": "in1", "scene": "worldIN", "text": "In India, the best nights were the thirteenth and the fourteenth, away from city lights. One of India's darkest places is Hanle, in Ladakh. In twenty twenty-two, it became India's first dark sky reserve, where lights are kept low to protect the night sky.",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["ping", "hanle"], ["wind@-12", "ladakh"], ["chime", "reserve"], ["click", "low"]]},
  {"id": "us1", "scene": "worldUS", "text": "In the USA, NASA said that at the peak, under clear, dark skies, you could see about fifty shooting stars an hour. NASA's tips: give your eyes thirty minutes to get used to the dark, stay away from phone screens, and wrap up warm.",
   "sfx": [["whoosh", "usa"], ["ping", "usa+0.4"], ["ding", "fifty"], ["sparkle@-6", "hour"], ["ep09_tick", "thirty"], ["click", "phone"], ["wind@-12", "warm"]]},
  {"id": "pip1", "scene": "worldUS", "who": "pip", "text": "And I'll watch with a grown-up, never alone at night!", "sfx": [["pop", 0.1]]},
  # 17 Dec 2026: EP22 now goes out on 19 December, after the shower's last nights: no more "until the seventeenth of December"
  {"id": "safe", "scene": "worldUS", "text": "Good plan, Pip! Watching the sky is safe, and you only need your eyes. Missed it this year? The Geminids come back every December!",
   "sfx": [["ding", "good"], ["pop", "eyes"], ["ep09_tick", "missed"], ["sparkle", "back"], ["ding@-4", "december"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row)
  {"id": "tb", "scene": "recap", "hold": 0.3, "text": "Now for the textbook links! In Primary Four: the Sun and the stars are natural sources of light. A shooting star's glowing air gives out its own light too. In Primary Six: energy conversion. The dust's kinetic energy changes into heat energy and light energy.",
   "sfx": [["ding", "four"], ["pop", "sun"], ["pop", "stars"], ["sparkle", "shooting"], ["ding", "six"], ["pop", "kinetic"], ["pop", "heat"], ["pop", "light#3"]]},
  # ---- TRY THIS (safe, free, any home), v2: Heart asks, the buddies feel it and explain it
  {"id": "try", "scene": "try", "text": "Try this! Rub your hands together, fast, for ten seconds. What do you feel?",
   "sfx": [["pop", "rub"], ["rub", "together"], ["ep09_tick", "ten"], ["ping@-6", "feel"]]},
  {"id": "tryB", "scene": "try", "who": "basil", "text": "My paws are getting warm!", "sfx": [["rub@-4", 0.0], ["ding@-6", "warm"]]},
  {"id": "tryP", "scene": "try", "who": "pip", "text": "That's friction! Rubbing changes some kinetic energy into heat energy.", "sfx": [["pop", "friction"], ["pop", "heat"]]},
  {"id": "tryM", "scene": "try", "who": "momo", "text": "But space dust gets much hotter, mostly by squashing the air, like the bicycle pump!", "sfx": [["whoosh@-4", "space"], ["pop", "pump"]]},
  {"id": "try2", "scene": "try", "hold": 0.4, "text": "Well done! You'll learn more about friction in Primary Six.", "sfx": [["ding", "well"], ["sparkle@-6", "six"]]},
  # ---- THINK ABOUT IT (answered in EP23; kept exactly as written)
  {"id": "think", "scene": "think", "hold": 0.4, "text": "Think about it! In some very cold places, lakes freeze over in winter. But the ice stays on top, and fish keep swimming underneath. Why does ice float? Answer next time!",
   "sfx": [["chime", 0.2], ["wind@-10", "cold"], ["ep03_clink", "ice"], ["bubble", "fish"], ["sparkle", "float"]]},
  # ---- CLOSE (back to the opening image: East Coast Park at night, one silent yellow streak, everyone points)
  {"id": "close", "scene": "close", "hold": 0.4, "text": "So remember. A shooting star isn't a star. It's a speck of space dust hitting our air so fast that the air glows, and the dust burns up, high above you.",
   "sfx": [["sea_wash@-12", 0.0], ["crickets@-10", 0.0], ["ding", "remember"], ["pop", "speck"], ["pop", "glows"], ["pop", "high"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# v1 lines the Shorts still cut from (SCRIPT.md section 6; the episode now has the v2 lines above). Short 1 keeps v1's first-person journey
# (pov.js povTrail, povApproach, povEntry, povStreak), as the EP21 pilot's Shorts kept theirs.
OLD = [{"id": "j1", "scene": "povTrail", "soft": True, "text": "You are one tiny grain of space dust. Long ago, you broke off a giant space rock, an asteroid called Phaethon. Scientists are still working out exactly how."},
  {"id": "j5", "scene": "povApproach", "soft": True, "text": "You hit the top of our air at thirty-five kilometres every second. That's right across Singapore in under two seconds!",
   "sfx": [["wind@-10", 0.0], ["ping@-4", "singapore"], ["ep09_zip", "across"], ["ding@-6", "seconds"]]},
  {"id": "j6", "scene": "povEntry", "silent": 2.6, "sfx": [["hiss", 0.1], ["rush@-2", 0.4], ["wind@-6", 0.2]]},
  {"id": "j7", "scene": "povEntry", "soft": True, "text": "You slam into the air so fast that the air in front of you gets squashed, and rubs past you. Squashed air heats up, a lot! It gets so hot, it glows.",
   "sfx": [["rush@-4", 0.0], ["thud@-6", "slam"], ["squeeze@-8", "squashed"], ["hiss@-4", "rubs"], ["roar@-8", "heats"], ["flame_roar@-10", "glows"]]},
  {"id": "j10", "scene": "povStreak", "soft": True, "text": "That long, bright streak isn't really you. It's mostly the glowing hot air around you, much bigger than you are. About a hundred kilometres up, way higher than any plane flies, you burn up completely."}]
# music: soft wonder beds under the news and the world tour, and under the close (none in the journey, the energy talk or the Try this)
BEDS = [["pad_wonder", "n1", "safe", -15], ["pad_wonder", "close", "close", -15]]

spec = {"episode": "SAU EP22", "title": "Geminids! How does a speck of dust become a shooting star?",
        "tag": "🌏 TheOneApp, Explored · EP 22 · Geminids",
        "intro": {"goals": [["🔍", "What a shooting star really is", "really"], ["🔥", "Why it glows", "glows"], ["🌏", "Watch in Singapore, India, USA", "singapore"]]},
        "next": ["NEXT TIME", "Why does ice", "float? 🧊"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["✨", "A speck of space dust", "speck", 0, "#7b2cbf"], ["🔥", "Squashed air glows", "glows", 0, "#e85d04"], ["⬆️", "It burns up high above you", "high", 0, "#3a86ff"]]},
        "kws": [["j1e", "asteroid", "ASTEROID", "#6c757d"], ["j1f", "dust", "SPACE DUST", "#9d4edd"], ["j11d", "meteor", "METEOR", "#7b2cbf"], ["e1b", "kinetic", "KINETIC ENERGY", "#3a86ff"],
                ["e1d", "heat", "HEAT ENERGY", "#e85d04"], ["e1d", "light", "LIGHT ENERGY", "#f4a261"], ["sg1b", "pollution", "LIGHT POLLUTION", "#2d6a4f"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("e1a")      # v2: the journey ends back on the beach (e1a)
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
# v2: the Think about it stays exactly as written (EP23 answers it); no date after the shower's last nights (EP22 goes out on 19 December)
assert next(s for s in SEG if s["id"] == "think")["text"] == "Think about it! In some very cold places, lakes freeze over in winter. But the ice stays on top, and fish keep swimming underneath. Why does ice float? Answer next time!"
assert not any("seventeenth" in s.get("text", "") for s in SEG), "EP22 goes out on 19 December"
# rule 9 (sound): no whoosh, roar or hiss on a streak seen from the ground (the cold open, the beach, the close)
for s in SEG:
    if s["scene"] in ("coldOpen", "close", "beach"):
        assert not any(n.split("@")[0] in ("roar", "hiss", "rush", "flame_roar", "whoosh") for n, _ in s.get("sfx", [])), ("meteors are silent from the ground", s["id"])

json.dump(spec, open(f"{H}/ep22_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep22_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6; SHORTS_BRIEF): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line.
# A cut keeps its episode id, so the scenes' word cues and the buddies' lip-sync still work.
E = {x["id"]: x for x in OLD}; E.update({x["id"]: x for x in SEG if x["id"] not in E})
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
# Short 2 (a real-life angle): "Want to see a shooting star? Here's how!" (Singapore is the most light-polluted country, and Momo's torch
# explains why that hides them; a dark place, clear skies, 30 minutes; the Geminids come back every December)
S2 = [{"id": "q2", "scene": "qcard", "text": "Want to see a shooting star? Here's how!", "new": True},
      ep("c0", silent=2.2, sfx=NIGHT + [["gasp", 1.5]]),
      ep("sg1b", text="In twenty sixteen, scientists found Singapore the most light-polluted country in the world.", new_cut=True,
         sfx=[["whoosh", "twenty"], ["ping", "singapore"], ["ep03_stamp@-4", "light-polluted"]]),
      ep("sgM"),
      ep("sg2", text="So to watch shooting stars, go with a grown-up to a dark, open place, like a beach park, late at night.", new_cut=True,
         sfx=[["sea_wash@-10", "beach"], ["crickets@-8", "night"]]),
      ep("us1", text="NASA's tips: give your eyes thirty minutes to get used to the dark, stay away from phone screens, and wrap up warm.", new_cut=True,
         sfx=[["ping", "nasa's"], ["ep09_tick", "thirty"], ["click", "phone"], ["wind@-12", "warm"]]),
      ep("pip1"),
      ep("safe", text="Watching the sky is safe, and you only need your eyes. The Geminids come back every December!", new_cut=True,
         sfx=[["ding", "watching"], ["pop", "eyes"], ["sparkle", "back"], ["ding@-4", "december"]]),
      WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "A shooting star isn't a star. So what is it?", [["j7", "squashed", "SQUASHED AIR GLOWS", "#e85d04"]]),
                            ("short2", S2, "Want to see a shooting star? Here's how!", [["sg1b", "light-polluted", "LIGHT POLLUTION", "#2d6a4f"]])):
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
