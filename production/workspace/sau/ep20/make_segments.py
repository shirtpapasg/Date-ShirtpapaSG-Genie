"""ep20/make_segments.py: writes ep20_segments.json, EP20 "True Or Fake?! Can You Trust An AI Science Channel?" (TheOneApp, Explored),
plus short1_segments.json ("Can AI sound sure, and still be wrong?") and short2_segments.json ("Does a cloth make ice melt faster?").

DRAFT 1 (10 Dec 2026), BUILT 10 Dec 2026 after the teacher's go, words exactly as in ep20/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP20-ai-channel.md is identical). The made-up channel "Sure-O-Matic Science", its robot logo, the three tips and the
open ending are as settled in SCRIPT.md section 8. Names Kokoro says wrongly are respelled in the voice step only (ep20/voice20.py RESPELL),
never here.

Format: the EP19 kit (ep19/make_segments.py). "who": heart (default) | pip | momo | basil. "soft": Heart's quiet BE THE THING voice.
"silent": picture-only seconds with natural sound only. A sound can be timed on a WORD of its segment (["ding", "video"], "word#2",
"word+0.2"), carry a level ("hum@-10" = 10 dB quieter), and "beds" lays a soft music bed from one segment to another
(ep20/build_tl20.py). The journey (countdown -> DING on Pip's phone) has NO music (teacher, 26 Nov 2026).
    python3 ep20/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): night in an HDB living room, Momo's face lit by a phone; DING, DING, DING; Pip and Basil lean in
  {"id": "c0", "scene": "coldOpen", "silent": 3.6, "sfx": [["hum@-12", 0.0], ["whirr@-16", 0.0], ["ding@-4", 0.45], ["ding@-4", 1.55], ["ding@-4", 2.65], ["pop", 2.8]]},
  # ---- HOOK (the one question inside 20 s)
  {"id": "hook", "scene": "coldOpen", "text": "Pip, Momo and Basil love a new channel: Sure-O-Matic Science! A new video every few minutes! Some of its tips help. Some are totally wrong. And it always sounds sure! So how can you tell?",
   "sfx": [["whoosh", "channel"], ["reveal", "sure-o-matic"], ["ep03_slide", "video"], ["ding@-6", "minutes"], ["pop", "help"], ["sad_trombone_quick@-6", "wrong"], ["ep03_stamp", "sure"], ["whoosh", "tell"]]},
  {"id": "momo1", "scene": "coldOpen", "who": "momo", "text": "Ooh! Another new video!", "sfx": [["ding", 0.0]]},
  # ---- LAST TIME'S ANSWER (EP19's "Think about it", ep19/SCRIPT.md section 4, cut to fit)
  {"id": "answer", "scene": "answer", "text": "First, last time's question! Why don't we get snow in Singapore? Snow does form high up in our storm clouds. But it falls through several kilometres of warm air, gains heat, and melts into rain!",
   "sfx": [["sparkle", "snow#2"], ["wind@-6", "falls"], ["sun_whoosh@-4", "heat"], ["drip", "melts"], ["rain@-4", "rain"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today: how an AI video is made in seconds, how scientists check a claim, and how AI helps, and fools, people in Singapore, India and the USA. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are one made-up fact (Heart soft; NATURAL SOUND ONLY, no music: teacher, 26 Nov 2026)
  {"id": "j0", "scene": "povDive", "silent": 2.6, "sfx": [["whoosh", 0.1], ["space_warp", 0.6], ["sparkle", 1.3], ["hum@-6", 1.7]]},
  {"id": "j1", "scene": "povInside", "soft": True, "text": "You're a tiny word, inside the AI that makes Sure-O-Matic's videos. It has read millions of sentences. But it doesn't look anything up.",
   "sfx": [["hum@-10", 0.0], ["pass_by", "tiny"], ["pass_by", "read"], ["sparkle", "millions"], ["thud@-4", "doesn't"]]},
  {"id": "j2", "scene": "povGuess", "soft": True, "text": "It guesses which word most likely comes next. Like: twinkle, twinkle, little... star!",
   "sfx": [["ep09_tick", "guesses"], ["ep09_tick", "next"], ["pop", "twinkle"], ["pop", "twinkle#2"], ["pop", "little"], ["sparkle", "star"], ["ding", "star+0.1"]]},
  {"id": "j3", "scene": "povGuess", "silent": 2.2, "sfx": [["click", 0.1], ["click", 0.5], ["click", 0.9], ["click", 1.3], ["ding", 1.7]]},
  {"id": "j4", "scene": "povGuess", "soft": True, "text": "Magnets stick to all metals! It sounds right: lots of metal things do stick to magnets. But nobody checked.",
   "sfx": [["ep03_clink", "lots"], ["ep03_clink", "things"], ["ep03_clink", "stick#2"], ["thud", "nobody"]]},
  {"id": "j5", "scene": "povPost", "silent": 2.0, "sfx": [["ep09_zip", 0.15], ["pop", 0.6], ["ep03_stamp", 1.2]]},
  {"id": "j6", "scene": "povPost", "soft": True, "text": "In seconds, a computer voice and pictures are added. Other channels copy it, again and again. Off you go!",
   "sfx": [["zap", "voice"], ["pop", "pictures"], ["ep03_press", "copy"], ["pop", "again"], ["pop", "again#2"], ["whoosh", "off"]]},
  {"id": "j7", "scene": "povCable", "silent": 2.2, "sfx": [["cable_zip", 0.05], ["ding", 1.45], ["sparkle", 1.55], ["pop", 1.7]]},
  # ---- TIP 1: THE ICE (TRUE) -> a BENEFIT (a soft music bed returns for the story: SCRIPT.md)
  {"id": "momo2", "scene": "picnic", "who": "momo", "text": "New tip! Wrap your ice in a cloth, and it stays frozen longer!", "sfx": [["ding", 0.0], ["ep03_clink@-4", "ice"]]},
  {"id": "basil1", "scene": "picnic", "who": "basil", "text": "But cloths keep things warm! It'll melt faster!", "sfx": [["drip@-4", "melt"]]},
  {"id": "h1", "scene": "iceTest", "text": "Let's do a fair test! Two ice cubes, the same size, in the same room. Change only one thing: wrap one in a cloth.",
   "sfx": [["ep03_clink", "two"], ["ep03_clink", "cubes"], ["pop", "size"], ["pop", "room"], ["whoosh", "wrap"]]},
  {"id": "tl", "scene": "iceTest", "silent": 2.0, "sfx": [["ep09_tick", 0.05], ["ep09_tick", 0.4], ["ep09_tick", 0.75], ["drip", 1.0], ["drip", 1.5]]},
  {"id": "h2", "scene": "iceTest", "text": "The bare one is nearly all water. The wrapped one is still ice! We repeat it: the same result. The tip was true!",
   "sfx": [["drip", "water"], ["ep03_clink", "ice"], ["pop", "repeat"], ["pop", "same"], ["ep03_stamp", "true"], ["tada", "true+0.25"]]},
  {"id": "h3", "scene": "iceWhy", "text": "The cloth traps air, and air is a poor conductor of heat. So heat from the warm room flows into the ice more slowly.",
   "sfx": [["whoosh", "cloth"], ["pop", "air"], ["pop", "poor"], ["wind@-12", "flows"]]},
  {"id": "pip1", "scene": "ecp", "who": "pip", "text": "Cold drinks all picnic! Thanks, Sure-O-Matic!", "sfx": [["sea_wash@-6", 0.0], ["ep08_birds@-8", 0.2], ["ep03_clink", 0.4]]},
  # ---- TIP 2: THE MAGNET (FALSE) -> SUFFER (a wasted afternoon at the void deck)
  {"id": "pip2", "scene": "voidDeck", "who": "pip", "text": "New tip! Magnets attract all metals. My magnet will pick up every can for recycling!", "sfx": [["ding", 0.0], ["footsteps@-8", 0.6]]},
  {"id": "mont", "scene": "voidDeck", "silent": 3.0, "sfx": [["ep03_clank", 0.3], ["ep03_slide@-6", 0.95], ["jiggle@-4", 1.25], ["breath@-4", 1.75], ["sad_trombone_quick", 2.2]]},
  {"id": "pip3", "scene": "voidDeck", "who": "pip", "text": "My magnet is broken!"},
  {"id": "momo3", "scene": "voidDeck", "who": "momo", "text": "Or the tip is wrong!", "sfx": [["click", "tip"]]},
  {"id": "h4", "scene": "magnetTest", "text": "Fair test! The same magnet, held the same way. Change only one thing: what the object is made of.",
   "sfx": [["pop", "magnet"], ["pop", "way"], ["whoosh", "change"], ["pop", "made"]]},
  {"id": "tests", "scene": "magnetTest", "silent": 2.2, "sfx": [["click", 0.2], ["ep03_clank", 0.75], ["thud@-10", 1.3], ["thud@-10", 1.85]]},
  {"id": "h5", "scene": "magnetTest", "text": "Steel sticks. Aluminium and copper don't! They're metals, but they're non-magnetic. The tip was false.",
   "sfx": [["ep03_clank", "steel"], ["pop", "aluminium"], ["pop", "copper"], ["ep03_stamp", "false"]]},
  {"id": "pip4", "scene": "voidFlop", "who": "pip", "text": "I wasted a whole afternoon!", "sfx": [["thud", "afternoon+0.5"]]},
  # ---- TIP 3: FORTY DEGREES ON THE EQUINOX (FALSE) -> SUFFER (Basil indoors all afternoon); the one mock-epic moment
  {"id": "basil3", "scene": "flat", "who": "basil", "text": "Sure-O-Matic says: on the equinox, Singapore hits forty degrees! Stay indoors!", "sfx": [["ding", 0.0]]},
  {"id": "hide", "scene": "flat", "silent": 2.8, "sfx": [["stinger", 0.05], ["whirr@-6", 0.9], ["ep05_kids@-10", 1.1]]},
  {"id": "momo4", "scene": "flat", "who": "momo", "text": "Let's check a trusted source: Singapore's weather service!", "sfx": [["click", "check"], ["ding@-6", "weather"]]},
  {"id": "h6", "scene": "equinox", "text": "The equinox comes every March and September. Singapore's highest reading ever is thirty-seven degrees. And in twenty sixteen, NEA said a message just like this was not true.",
   "sfx": [["pop", "march"], ["pop", "september"], ["whoosh", "highest"], ["ding", "thirty-seven"], ["whoosh", "twenty"], ["ep03_stamp", "true"]]},
  {"id": "basil4", "scene": "flatBack", "who": "basil", "text": "I hid indoors... for nothing?!", "sfx": [["whirr@-10", 0.0], ["ep05_kids@-14", 0.2]]},
  {"id": "h7", "scene": "indiaFake", "text": "Rumours like this spread in India too. In May twenty twenty-five, posts claimed an alert for fifty-five degrees. PIB Fact Check said: fake!",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["ding", "posts"], ["ep03_beep", "alert"], ["ep03_stamp", "fake"]]},
  # ---- THE TURN (a soft tension bed under it)
  {"id": "basil5", "scene": "turn", "who": "basil", "text": "One tip right, two tips wrong. I'm unfollowing!", "sfx": [["click", "unfollowing+0.4"]]},
  {"id": "pip5", "scene": "turn", "who": "pip", "text": "But the ice tip was great. And it's so fast!"},
  {"id": "h8", "scene": "turn", "text": "AI tools can sound very sure, and still be wrong. They guess; they don't check. But when people check them, AI can really help!", "hold": 0.3,
   "sfx": [["ep03_stamp@-4", "wrong"], ["ep09_tick", "guess"], ["thud@-6", "check"], ["sparkle", "people"], ["reveal", "help"]]},
  # ---- THE WORLD: Singapore, India, the USA (real maps; a soft music bed)
  {"id": "w1", "scene": "worldSG", "text": "In Singapore, in twenty thirteen, NEA began using a computer program that learns from past data. It warned of big dengue outbreaks more than ten weeks early, so people could act sooner.",
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["click", "computer"], ["whoosh", "warned"], ["ding", "ten"], ["splash@-6", "act"]]},
  {"id": "w2", "scene": "worldIN", "text": "In India, in twenty twenty-five, AI forecasts told thirty-eight million farmers, by text message, when the monsoon rains would start, up to four weeks ahead. They even warned that the rains would pause, and they did!",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["ep03_beep", "message"], ["rain@-8", "monsoon"], ["ding", "pause"], ["tada@-4", "did"]]},
  {"id": "w3", "scene": "worldUS", "text": "In the USA, in December twenty twenty-five, NOAA, the US weather agency, started using AI weather models. And in tests, mixing AI with the older way did better than either one alone!",
   "sfx": [["whoosh", "usa"], ["ping", "noaa"], ["whoosh", "mixing"], ["pop", "older"], ["tada", "better"]]},
  {"id": "w4", "scene": "worldUS", "text": "And a famous myth: lightning never strikes the same place twice. False! The US National Weather Service says the Empire State Building is hit about twenty-three times a year!", "hold": 0.3,
   "sfx": [["ping", "myth"], ["ep03_stamp", "false"], ["whoosh", "empire"], ["zap", "hit"], ["thunder@-12", "hit+0.3"], ["ding", "twenty-three"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row)
  {"id": "tb", "scene": "recap", "text": "Now for the textbook links! In Primary Three: the fair test, and magnets attract iron and steel. In Primary Four: air is a poor conductor of heat.", "hold": 0.3,
   "sfx": [["ding", "three"], ["pop", "fair"], ["ep03_clank", "iron"], ["ding", "four"], ["pop", "poor"]]},
  # ---- TRY THIS (safe, cheap, clear)
  {"id": "try", "scene": "try", "text": "Try this with a grown-up! A fridge magnet, a paper clip, some foil and a pencil. Guess which will stick, then test!", "hold": 0.6,
   "sfx": [["pop", "magnet"], ["pop", "clip"], ["pop", "foil"], ["pop", "pencil"], ["ep09_tick", "guess"], ["click", "test"], ["ep03_clink", "test+0.6"]]},
  # ---- THINK ABOUT IT (open: no single right answer)
  {"id": "think", "scene": "think", "text": "Think about it! Basil wants to unfollow. Pip wants to keep watching. Momo says: keep watching, but check every tip. What would you do?", "hold": 0.4,
   "sfx": [["chime", 0.2], ["pop", "basil"], ["pop", "pip"], ["pop", "momo"], ["sparkle", "you"]]},
  # ---- CLOSE (back to the opening image: the living room at night, DING, and this time a magnifying glass)
  {"id": "close", "scene": "close", "text": "So remember. A video can sound very sure, and still be wrong. So ask: Who made it? Where's the evidence? And does a fair test agree?", "hold": 0.4,
   "sfx": [["ding", "remember"], ["sparkle", "wrong"], ["pop", "who"], ["pop", "where's"], ["pop", "fair"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: one soft bed under the picnic set-up (the story starts), a tension bed under the turn, a wonder bed under the world tour and the close
BEDS = [["pad_wonder", "momo2", "basil1", -15], ["pad_tension", "basil5", "h8", -15], ["pad_wonder", "w1", "close", -12]]

spec = {"episode": "SAU EP20", "title": "True or fake?! Can you trust an AI science channel?",
        "tag": "🌏 TheOneApp, Explored · EP 20 · True or fake?",
        "intro": {"goals": [["🤖", "How an AI video is made", "made"], ["🔬", "How scientists check a claim", "check"], ["🌏", "Singapore, India and the USA", "singapore"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🤖", "Who made it?", "who", 0, "#7b2cbf"], ["🔎", "Where's the evidence?", "where's", 0, "#3a86ff"], ["🧪", "Does a fair test agree?", "fair", 0, "#2d6a4f"]]},
        "kws": [["h1", "fair", "FAIR TEST", "#3a86ff"], ["h3", "poor", "POOR CONDUCTOR OF HEAT", "#e85d04"], ["h5", "non-magnetic", "NON-MAGNETIC", "#7b2cbf"],
                ["momo4", "trusted", "TRUSTED SOURCE", "#2d6a4f"], ["h6", "equinox", "EQUINOX", "#f4a261"], ["close", "evidence", "EVIDENCE", "#06d6a0"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("momo2")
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

json.dump(spec, open(f"{H}/ep20_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep20_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6; SHORTS_BRIEF): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}     # as EP17 and EP19's Shorts
# Short 1 (the journey): "Can AI sound sure, and still be wrong?" (an AI guesses likely words and never checks; a fair test shows only iron and steel stick)
S1 = [{"id": "q1", "scene": "qcard", "text": "Can AI sound totally sure, and still be wrong?", "new": True},
      ep("j0", silent=2.0, sfx=[["whoosh", 0.05], ["space_warp", 0.4], ["sparkle", 1.0]]),
      ep("j2"), ep("j3", silent=2.0, sfx=[["click", 0.1], ["click", 0.45], ["click", 0.8], ["click", 1.15], ["ding", 1.5]]), ep("j4"),
      ep("j5", silent=1.5, sfx=[["ep09_zip", 0.1], ["pop", 0.45], ["ep03_stamp", 0.9]]),
      ep("h4"), ep("tests"), ep("h5"), WATCH, NYK_S, SUB_S]
# Short 2 (a "try this" angle): "Does a cloth make ice melt faster?" (the surprising TRUE tip: trapped air is a poor conductor of heat)
S2 = [{"id": "q2", "scene": "qcard", "text": "Does a cloth make your ice melt faster, or slower?", "new": True},
      ep("momo2"), ep("basil1"), ep("h1"), ep("tl"),
      ep("h2", text="The bare one is nearly all water. The wrapped one is still ice! The tip was true!", new_cut=True,
         sfx=[["drip", "water"], ["ep03_clink", "ice"], ["ep03_stamp", "true"], ["tada", "true+0.25"]]),
      ep("h3"), WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "Can AI sound sure, and still be wrong?", [["h5", "non-magnetic", "NON-MAGNETIC", "#7b2cbf"]]),
                            ("short2", S2, "Does a cloth make ice melt faster?", [["h1", "fair", "FAIR TEST", "#3a86ff"], ["h3", "poor", "POOR CONDUCTOR OF HEAT", "#e85d04"]])):
    json.dump({"episode": f"SAU EP20 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (EP19's measured rates: Heart 2.6 words/s, soft 2.35, buddies 2.9, countdown 4.7 s)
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
