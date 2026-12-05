"""ep17/make_segments.py: writes ep17_segments.json, EP17 "Water Bears! Could This Tiny Animal Survive On Mars?" (TheOneApp, Explored),
plus short1_segments.json (Fri: the journey, dry out and wake up) and short2_segments.json (Mon: the Mars test).

DRAFT 1 (3 Dec 2026; renumbered EP14 -> EP17 on 4 Dec 2026: the teacher, "Skip water bear and make it EP 17"). BUILT 5 Dec 2026 after the
teacher's go ("go EP 15 & EP 16. Skip water bear and make it EP 17" ... "Then EP 17 11/12, Saturday 8am"), words as approved. The breakdown, sources and the
"to confirm" list are in ep17/SCRIPT.md. Every fact in the narration is from a source listed there.

Format: the EP13 kit (ep13/make_segments.py). "who": heart (default) | pip | momo | basil (the saved Character Voice Kit recipes, via a
copy of ep13/voice13.py). "soft": Heart's quiet BE THE THING journey voice. "silent": picture-only seconds with natural sound only.
Running order (handbook, 19 Nov 2026): cold open -> hook -> last time's answer -> "Today you'll learn" -> countdown -> the first-person
journey (NO music: teacher, 26 Nov) -> the news -> the science (P3, P6) -> real life in Singapore -> try this -> think about it -> close
-> "Now you know!".
    python3 ep17/make_segments.py      (from workspace/sau; prints an estimated running time per part)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): after the rain at a void deck; a pupil kneels by a green patch of moss on the wall with a hand lens
  {"id": "c0", "scene": "voidDeck", "silent": 3.6, "sfx": [["rain", 0.0], ["drip", 1.2], ["ep07_birds", 1.6], ["drip", 2.4], ["footsteps", 2.6]]},
  # ---- HOOK
  {"id": "hook", "scene": "voidDeck", "text": "After the rain, this moss on a void deck wall looks empty. But tiny animals may be living inside it. They are called water bears, some of the toughest animals on Earth. Could they even survive on Mars?", "hold": 0.6},   # built 5 Dec: the hook's pictures change with cuts on Heart's words in scenes.js (no camera "shots")
  {"id": "pip1", "scene": "voidDeck", "who": "pip", "text": "Bears? At our void deck?"},
  {"id": "basil1", "scene": "voidDeck", "who": "basil", "text": "Maybe they're very, very small.", "hold": 0.3},
  # ---- LAST TIME'S ANSWER (EP16's "Think about it": ep16/SCRIPT.md section 3, spoken form; until 4 Dec 2026 this answered EP13's cups question)
  {"id": "answer", "scene": "answer", "text": "First, last time's question. Why can't a mosquito pass on the dengue virus straight away? The virus first has to make copies inside the mosquito's cells, and travel to its spit. That takes about a week. Only then can it pass the virus on. Today: an animal that survives when water dries up.",
   "sfx": [["ep09_buzz", 1.0], ["ep09_tick", 7.0], ["ep09_tick", 7.6], ["ding", 12.5]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll learn three things. First, what a water bear is. Second, how it survives when its home dries out. And third, what happened when scientists tested it in Mars-like conditions. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are a water bear (Heart soft; NATURAL SOUND ONLY, no pad_wonder / pad_tension: teacher, 26 Nov 2026)
  {"id": "j0", "scene": "povShrink", "silent": 3.4, "sfx": [["space_warp", 0.2], ["sparkle", 2.2], ["drip", 2.9]]},
  {"id": "j1", "scene": "povMoss", "soft": True, "text": "You are a water bear. You are no bigger than a full stop. This moss is your forest, and each drop of water is bigger than you.", "sfx": [["drip", 0.4], ["drip", 3.4], ["drip", 6.0]]},
  {"id": "j2", "scene": "povWalk", "soft": True, "text": "You walk on eight stubby legs with tiny claws, through a thin layer of water between the leaves.", "sfx": [["ep08_scuttle", 0.6], ["bubble", 3.2]]},
  {"id": "j3", "scene": "povSun", "silent": 4.0, "sfx": [["sun_whoosh", 0.1], ["wind", 1.2], ["ep07_birds", 2.0]]},
  {"id": "j4", "scene": "povDry", "soft": True, "text": "Day after day, there is no rain. The water around you evaporates. The moss leaves curl up and turn dry.", "sfx": [["wind", 0.0], ["crackle", 4.6]]},
  {"id": "momo2", "scene": "povDry", "who": "momo", "text": "I'm thirsty just watching!"},
  {"id": "j5", "scene": "povTun", "soft": True, "text": "So you do something amazing. You pull in your legs, curl up into a little ball, and dry out. Now you are a tun.", "sfx": [["squeeze", 2.8], ["pop", 6.2]]},
  {"id": "j6", "scene": "povTun", "soft": True, "text": "Inside a tun, your body slows down almost to a stop. You can wait like this for years.", "hold": 0.8},
  {"id": "pip3", "scene": "povTun", "who": "pip", "text": "Wake us up when it rains!"},
  {"id": "j7", "scene": "povWait", "silent": 3.0, "sfx": [["wind", 0.0], ["ep09_tick", 0.5], ["ep09_tick", 1.2], ["ep09_tick", 1.9], ["ep09_tick", 2.6]]},
  {"id": "j8", "scene": "povRain", "silent": 4.0, "sfx": [["thunder", 0.3], ["rain", 0.8], ["splash", 2.0], ["drip", 3.0]]},
  {"id": "j9", "scene": "povWake", "soft": True, "text": "Then, rain! Water soaks into the moss, and into you. In a few hours, you swell up, uncurl, stretch your eight legs, and walk away.", "sfx": [["drip", 0.0], ["bubble", 3.0], ["sparkle", 6.4]]},
  {"id": "basil2", "scene": "povWake", "who": "basil", "text": "Best nap ever!"},
  {"id": "j10", "scene": "povGrow", "silent": 2.8, "sfx": [["space_warp", 0.1], ["reveal", 1.6], ["sparkle", 2.2]]},
  # ---- THE NEWS (Penn State, 2 Dec 2026)
  {"id": "news1", "scene": "news", "text": "Now, the news. In December twenty twenty-six, scientists at Penn State University in the USA and in Europe shared a new test. Could a water bear, dried into a tun, survive on Mars?", "hold": 0.5},
  {"id": "news2", "scene": "mars", "text": "Mars is cold and dry. Its air is very thin, and mostly carbon dioxide. And strong ultraviolet light from the Sun reaches the ground.", "sfx": [["wind", 0.0]]},
  {"id": "news3", "scene": "lab", "text": "In a lab on Earth, they packed nearly six thousand tuns into small boxes. For twenty-eight days, some got Mars-like air, some got strong ultraviolet light, and some got both. They also tested radiation. Then they added water, and waited a day to see who woke up.",
   "sfx": [["ep03_slide", 1.0], ["click", 3.0], ["ep09_tick", 8.0], ["drip", 17.0]]},
  {"id": "news4", "scene": "results", "text": "The Mars-like air did not harm them. Strong radiation did: the more they got, the fewer woke up.", "hold": 0.6,
   "sfx": [["ding", 1.4], ["pop", 4.0]]},
  {"id": "momo3", "scene": "results", "who": "momo", "text": "So can water bears live on Mars?"},
  {"id": "news5", "scene": "thousand", "text": "Not quite. From their results, the scientists worked out that a tun kept out of the ultraviolet light could last more than a thousand years on Mars. But that is an estimate, from a test on Earth. No water bear has been to Mars. And to wake up, a tun still needs water.", "hold": 0.8},
  # ---- THE SCIENCE: textbook links, level and topic said aloud (rule 2)
  {"id": "sci1", "scene": "textbook", "text": "Now for the textbook link! In Primary Three, you learn that living things need water, food and air. Living things also respond to changes in the environment. When its moss dries out, a water bear responds: it curls into a tun.", "hold": 0.5},
  {"id": "sci2", "scene": "adapt", "text": "In Primary Six, you learn about adaptations. Adaptations help living things survive. When their environment becomes unfavourable, living things may adapt and survive, move to other places, or die. A water bear can't go far to find water, so it survives as a tun.", "hold": 0.5},
  {"id": "basil3", "scene": "adapt", "who": "basil", "text": "Like me, hiding in the shade at noon!"},
  {"id": "sci3", "scene": "adapt", "text": "Yes, Basil! The shade helps you cope with the heat. A tun helps a water bear cope with the dry.", "hold": 0.5},
  # ---- REAL LIFE IN SINGAPORE
  {"id": "sg", "scene": "sgMoss", "text": "Water bears live all over the world, even in moss in parks and gardens. So after it rains, look closely at the moss on a void deck wall or a raintree trunk. A hand lens shows you a tiny green forest. To spot a water bear, you need a microscope.", "hold": 0.4},
  # ---- TRY THIS
  {"id": "try", "scene": "try", "text": "Try this at home! Draw a few raisins. Put them in a cup of water overnight, then draw them again. What changed? A raisin is a dried grape, and it can take in water again. But a raisin is not alive. A water bear is!", "hold": 0.6,
   "sfx": [["pop", 3.0], ["ep06_plop", 6.5], ["ep09_tick", 9.0], ["sparkle", 13.0]]},
  # ---- THINK ABOUT IT (answer, for EP18's opening: SCRIPT.md)
  {"id": "think", "scene": "think", "text": "Think about it! A tun can wait for years. So why can't a water bear just stay a tun forever? I'll tell you the answer next time."},
  # ---- CLOSE (back to the opening image: the moss on the void deck wall)
  {"id": "close", "scene": "close", "text": "So remember. When a water bear's moss dries out, it curls into a tun and waits for the rain. And a tun kept out of ultraviolet light may last more than a thousand years on Mars. From your void deck wall, all the way to Mars! Next time: more science from your world!", "hold": 0.4},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "for ALL videos, add in the 'click like and subscribe' word at the end of the video": Heart, to the grown-ups
  # (Made for Kids), after "Now you know!" and the cheer (the hold), before the end card; the beat is S.subx (scenes.js)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]

spec = {"episode": "SAU EP17", "title": "Water bears! Could this tiny animal survive on Mars?",
        "tag": "🌏 TheOneApp, Explored · EP 17 · Water bears",
        "intro": {"goals": [["🔬", "What a water bear is", "first"], ["💧", "How it survives drying out", "second"], ["🔴", "The Mars test", "third"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every Thursday",
        "close": {"rows": [["🐻", "A water bear dries into a tun", "tun", 0.12, "#2d6a4f"],
                           ["💧", "Rain wakes it up again", "rain", 0.30, "#3a86ff"],
                           ["🔴", "A shielded tun may last 1,000+ years on Mars", "mars", 0.55, "#e63946"]],
                  "tease": "🌏 Next time: more science from your world!", "teaseWord": "next"},
        "kws": [["j1", "bear", "WATER BEAR", "#2d6a4f"], ["j4", "evaporates", "EVAPORATION", "#ef476f"], ["j5", "tun", "TUN", "#bc6c25"],
                ["news2", "ultraviolet", "ULTRAVIOLET LIGHT", "#7b2cbf"], ["sci1", "respond", "RESPOND TO CHANGES", "#3a86ff"],
                ["sci2", "adaptations", "ADAPTATIONS", "#06d6a0"]],
        "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready") + 1, ids.index("news1")
assert not any(n.startswith("pad_") for s in SEG[j0:j1] for n, _ in s.get("sfx", [])), "journey: natural sound only"
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w

json.dump(spec, open(f"{H}/ep17_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep17_segments.json", len(SEG), "segments")

# ---- the Shorts (SHORTS_BRIEF): the episode's own words wherever possible; "new": a new sentence for the teacher's list
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "sgMoss", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.3}
# 5 Dec (the teacher: "click like and subscribe" at the end of ALL videos): in a Short the beat is short (about 3 s): a short cheer after
# "Now you know!", Heart's short line to the grown-ups, a 1.6 s tail. To stay under 60 s: Short 1's silent shots are 0.6 s shorter and
# Basil's line has no hold; Short 2 drops the last sentence of news5 ("And to wake up, a tun still needs water.").
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
# Short 1 (Fri): one surprising fact: an animal that dries up into a tun and wakes up when it rains
S1 = [{"id": "q1", "scene": "qcard", "text": "Can an animal dry up, and then wake up again?", "new": True},
      ep("j0", silent=2.0, sfx=[["space_warp", 0.1], ["sparkle", 1.8], ["drip", 2.3]]),
      ep("j1"), ep("j4"), ep("j5"), ep("j6", text="You can wait like this for years.", new_cut=True),
      ep("j8", silent=2.4, sfx=[["thunder", 0.2], ["rain", 0.4], ["splash", 1.5]]),
      ep("j9"), ep("basil2"), WATCH, NYK_S, SUB_S]
# Short 2 (Mon): a second fact: in a lab test, Mars-like air did not harm dried water bears; a model says 1,000+ years if shielded
S2 = [{"id": "q2", "scene": "qcard", "text": "Could a water bear survive on Mars?", "new": True},
      ep("sci1", scene="povTun", text="When its moss dries out, a water bear responds: it curls into a tun.", new_cut=True, sfx=[["squeeze", 2.6]]),
      ep("news3", text="In a lab on Earth, scientists packed nearly six thousand tuns into small boxes. For twenty-eight days, some got Mars-like air, some got strong ultraviolet light, and some got both. They also tested radiation. Then they added water, and waited a day to see who woke up.", new_cut=True),
      ep("news4"),
      ep("momo3"), ep("news5", text=E["news5"]["text"].replace(" And to wake up, a tun still needs water.", ""), new_cut=True), dict(WATCH, hold=0), NYK_S, SUB_S]   # built 5 Dec: it voiced at 60.9 s, so no holds and tighter gaps (below) to stay under 60 s
for n, segs, title, kws in (("short1", S1, "Can an animal dry up and wake up?", [["j1", "bear", "WATER BEAR", "#2d6a4f"], ["j5", "tun", "TUN", "#bc6c25"]]),
                            ("short2", S2, "Could a water bear survive on Mars?", [["sci1", "tun", "TUN", "#bc6c25"], ["news3", "ultraviolet", "ULTRAVIOLET LIGHT", "#7b2cbf"]])):
    json.dump(dict({"episode": f"SAU EP17 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "segments": segs},
                   **({"gaps": [0.4, 0.55]} if n == "short2" else {})),
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (calibrated on EP13's built timeline: Heart 2.83 words/s, soft 2.59, buddies 3.1, countdown 4.7 s)
def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.59 if s.get("soft") else 3.1 if s.get("who") else 2.83
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 1.6), ("short2", S2, 1.6)):
    t = 0; rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s)
    if name == "episode": print("\n".join(rows))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
