"""ep28xmas/make_segments.py: writes ep28x_segments.json, EP28 "Why Is Christmas Hot In Singapore But Cold In New York?" (TheOneApp, Explored),
plus short1_segments.json ("Why is Christmas hot in Singapore, but cold in New York?") and short2_segments.json ("Where does Christmas Day
start first?").

EP28 (re-cut 11 Dec 2026 of the built EP21 for Tue 22 Dec 2026; ep21/ is left as it is): only the number, last time's line and the
"Think about it" changed. Words exactly as in ep28xmas/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP28-christmas-around-the-world.md is identical). Names Kokoro says wrongly are respelled in the voice step only
(ep28xmas/voice28.py), never here.

Format: the EP20 kit (ep20/make_segments.py). "who": heart (default) | pip | momo | basil. "soft": Heart's quiet BE THE THING voice.
"silent": picture-only seconds with natural sound only. A sound can be timed on a WORD of its segment (["ding", "video"], "word#2",
"word+0.2"), carry a level ("hum@-10" = 10 dB quieter), and "beds" lays a soft music bed from one segment to another
(ep28xmas/build_tl28.py). The journey (countdown -> the tilt) has NO music (teacher, 26 Nov 2026).
    python3 ep28xmas/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): three pictures of "Christmas" side by side: Pip in snow, Basil on a sunny beach, Momo under the lights
  {"id": "c0", "scene": "coldOpen", "silent": 3.4, "sfx": [["wind@-8", 0.0], ["whoosh", 0.15], ["sea_wash@-8", 1.0], ["whoosh", 1.05], ["sparkle", 1.95], ["chime@-6", 2.1], ["pop", 2.9]]},
  {"id": "pip1", "scene": "coldOpen", "who": "pip", "text": "Christmas means snow!", "sfx": [["wind@-10", 0.0]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "No way! Christmas means the beach!", "sfx": [["sea_wash@-10", 0.0]]},
  {"id": "momo1", "scene": "coldOpen", "who": "momo", "text": "Christmas means lights! Lots and lots of lights!", "sfx": [["sparkle", 0.2], ["lamp_click", "lights#2"]]},
  # ---- HOOK (the one question inside 20 s)
  {"id": "hook", "scene": "hook", "text": "Same day: the twenty-fifth of December. So why is it winter in New York, summer in Sydney, and warm all year in Singapore? And who gets Christmas first?",
   "sfx": [["ep03_stamp", "same"], ["whoosh", "winter"], ["wind@-8", "new"], ["sun_whoosh", "summer"], ["ping", "singapore"], ["ep09_tick", "who"], ["ding", "first"]]},
  # ---- LAST TIME (EP28, re-cut 11 Dec 2026 for Tue 22 Dec: no longer EP20's answer; the teacher's line, word for word)
  {"id": "answer", "scene": "answer", "text": "Last time, I asked: on Christmas Day, it's hot in Singapore but cold in New York. How can the same day be so different? It's all about how sunlight lands on our tilted Earth. Let's find out!",
   "sfx": [["ding", "asked"], ["sun_whoosh@-4", "hot"], ["wind@-8", "cold"], ["ep09_tick", "how"], ["whoosh", "sunlight"], ["ep03_stamp", "tilted"], ["pop", "find"]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today: why Christmas is hot in some places and cold in others, how Singapore, India and the USA celebrate, and who gets Christmas first. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are a beam of sunlight (Heart soft; NATURAL SOUND ONLY, no music: teacher, 26 Nov 2026)
  {"id": "j0", "scene": "povDive", "silent": 2.6, "sfx": [["sun_whoosh", 0.05], ["roar@-14", 0.3], ["space_warp", 1.2], ["sparkle", 1.9]]},
  {"id": "j1", "scene": "povSpace", "soft": True, "text": "You're a beam of sunlight, racing away from the Sun. In just over eight minutes, there it is: the Earth! And today is Christmas Day.",
   "sfx": [["rush@-10", 0.0], ["pass_by", "racing"], ["ep09_tick", "eight"], ["reveal", "earth"], ["chime@-6", "christmas"]]},
  {"id": "j2", "scene": "povSG", "soft": True, "text": "First stop: Singapore, near the equator. You come down from high in the sky. All your light lands on one small spot. Warm!",
   "sfx": [["whoosh", "first"], ["ping", "singapore"], ["rush@-8", "down"], ["panel_hit@-4", "lands"], ["sun_whoosh@-4", "warm"]]},
  {"id": "j3", "scene": "povHop", "silent": 2.0, "sfx": [["whoosh", 0.05], ["pass_by", 0.6], ["wind@-10", 1.3], ["ping", 1.7]]},
  {"id": "j4", "scene": "povNY", "soft": True, "text": "Now, New York. Here you come in at a low slant. The same light spreads over about twice as much ground. Weaker, so colder!",
   "sfx": [["wind@-8", 0.0], ["whoosh", "slant"], ["squeeze@-6", "spreads"], ["pop", "twice"], ["wind@-6", "colder"]]},
  {"id": "j5", "scene": "povSYD", "silent": 1.8, "sfx": [["whoosh", 0.05], ["pass_by", 0.5], ["sea_wash@-10", 1.2]]},
  {"id": "j6", "scene": "povSYD", "soft": True, "text": "Last stop: Sydney, in Australia. High in the sky again. It's summer there!",
   "sfx": [["ping", "sydney"], ["rush@-8", "high"], ["sun_whoosh", "summer"], ["sea_wash@-10", "summer+0.3"]]},
  {"id": "j7", "scene": "povTilt", "silent": 2.4, "sfx": [["whoosh", 0.05], ["space_warp@-4", 0.4], ["reveal", 1.4], ["sparkle", 1.6]]},
  # ---- THE SCIENCE (outside, Heart's normal voice): the tilt
  {"id": "tilt", "scene": "tilt", "text": "Why? The Earth is tilted. In December, the northern half leans away from the Sun: winter in New York. The southern half leans towards it: summer in Sydney. And Singapore, near the equator, has the Sun high in the sky all year, so it's warm all year!", "hold": 0.3,
   "sfx": [["ep03_stamp", "tilted"], ["whoosh", "away"], ["wind@-8", "winter"], ["whoosh", "towards"], ["sun_whoosh@-4", "summer"], ["ping", "singapore"], ["sparkle", "warm"]]},
  {"id": "pip2", "scene": "tiltBuds", "who": "pip", "text": "So no snowy Christmas for Singapore!", "sfx": [["sad_trombone_quick@-8", "singapore+0.5"]]},
  {"id": "momo2", "scene": "tiltBuds", "who": "momo", "text": "That's okay. We have lights!", "sfx": [["lamp_click", "lights"], ["sparkle", "lights+0.1"]]},
  # ---- SINGAPORE (a soft music bed returns for the world tour)
  {"id": "sg1", "scene": "orchard", "text": "Christmas is a Christian festival that celebrates the birth of Jesus. In Singapore, people of every race and religion enjoy the lights, and Christmas Day is a public holiday.",
   "sfx": [["chime@-6", "christmas"], ["sparkle", "singapore"], ["ep05_kids@-14", "people"], ["ding@-6", "holiday"]]},
  {"id": "sg2", "scene": "orchard", "text": "Since nineteen eighty-four, Orchard Road has lit up every year!", "sfx": [["lamp_click", "orchard"], ["sparkle", "lit"], ["tada@-6", "year"]]},
  {"id": "momo3", "scene": "orchard", "who": "momo", "text": "How do all those lights work?"},
  {"id": "circ", "scene": "circuit", "text": "Each string of LED lights is a closed circuit. The current flows all the way round, so the lights glow. Open the switch, make a gap, and they all go out!",
   "sfx": [["click", "closed"], ["power_up@-6", "current"], ["sparkle", "glow"], ["click", "open"], ["thud@-8", "out"]]},
  # ---- INDIA (most viewers)
  {"id": "in1", "scene": "india", "text": "In India, Christmas Day is a holiday too. In Kerala, a bright Christmas star glows in front of many homes. And in Kolkata, Park Street sparkles with lights.",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["ping", "kerala"], ["sparkle", "star"], ["ping", "kolkata"], ["sparkle", "sparkles"]]},
  {"id": "in2", "scene": "india", "text": "In parts of South India, some families decorate a banana or a mango tree!", "sfx": [["pop", "banana"], ["pop", "mango"], ["sparkle", "tree"]]},
  {"id": "basil2", "scene": "mango", "who": "basil", "text": "A mango tree? Now that's my kind of Christmas tree!", "sfx": [["ep08_hop", "tree#2+0.3"]]},
  # ---- THE USA: Thanksgiving (already past), then New York's cold Christmas
  {"id": "us1", "scene": "thanks", "text": "In the USA, the holidays start early. Last month, on the fourth Thursday of November, families gave thanks at Thanksgiving: a feast that began as a harvest thank-you.",
   "sfx": [["whoosh", "usa"], ["ping", "usa+0.4"], ["pop", "fourth"], ["ep03_clink", "feast"], ["ep05_munch@-8", "harvest"]]},
  {"id": "us2", "scene": "thanks", "text": "In India and Singapore, Pongal, in January, is a harvest festival of thanks too.", "sfx": [["whoosh", "pongal"], ["bubble", "january"], ["tada@-8", "thanks"]]},
  {"id": "pip3", "scene": "newYork", "who": "pip", "text": "And then, Christmas in New York! With snow!", "sfx": [["footsteps@-8", 0.2], ["wind@-10", "snow"]]},
  {"id": "ny1", "scene": "newYork", "text": "New York is cold in December: at night, it's often close to freezing. But snow on Christmas Day is actually rare there!",
   "sfx": [["wind@-8", "cold"], ["ping", "freezing"], ["sad_trombone_quick@-6", "rare"]]},
  {"id": "pip4", "scene": "newYork", "who": "pip", "text": "Rare?!", "sfx": [["jiggle@-6", 0.0]]},
  # ---- ADAPTATIONS (P6): the fir and the reindeer
  {"id": "fir", "scene": "fir", "text": "Many families put up a fir tree. Its needle-like leaves have a waxy coat, so they lose little water in the winter. And its cone shape helps heavy snow slide off.",
   "sfx": [["pop", "fir"], ["whoosh", "needle-like"], ["sparkle", "waxy"], ["drip@-6", "water"], ["whoosh", "slide"], ["thud@-8", "off"]]},
  {"id": "rein", "scene": "reindeer", "text": "And reindeer, from the Santa story many children love, are real animals of the far north. Hollow hairs trap air to keep them warm, and wide hooves spread out like snowshoes. These are structural adaptations!", "hold": 0.3,
   "sfx": [["ep05_bell@-8", "reindeer"], ["sparkle", "story"], ["wind@-10", "north"], ["pop", "hollow"], ["pop", "trap"], ["footsteps@-6", "hooves"], ["ep03_stamp", "structural"]]},
  # ---- AUSTRALIA (Basil, a quick cut)
  {"id": "basil3", "scene": "sydney", "who": "basil", "text": "And in Sydney, Christmas is in summer. Beach time!", "sfx": [["sea_wash@-6", 0.0], ["ep07_birds@-10", 0.3], ["splash@-6", "beach+0.4"]]},
  # ---- THE SPIN: who gets Christmas first? (P3 day and night)
  {"id": "spin0", "scene": "spin", "silent": 2.2, "sfx": [["whoosh", 0.05], ["coil_spin@-6", 0.3], ["ep09_tick", 1.2], ["ep09_tick", 1.6], ["ding", 2.0]]},
  {"id": "spin1", "scene": "spin", "text": "So who gets Christmas first? The Earth spins once every twenty-four hours, so the new day sweeps around the world.",
   "sfx": [["ding", "first"], ["coil_spin@-6", "spins"], ["ep09_tick", "twenty-four"], ["whoosh", "sweeps"]]},
  {"id": "spin2", "scene": "kiribati", "text": "Christmas Day starts first in Kiribati, on the island of Kiritimati. Its name means Christmas! Singapore gets there six hours later, and New York, nineteen hours later.",
   "sfx": [["ping", "kiribati"], ["sea_wash@-10", "island"], ["tada@-4", "means"], ["ep09_tick", "six"], ["ep09_tick", "nineteen"]]},
  {"id": "spin3", "scene": "kiribati", "text": "One of the last is American Samoa: twenty-five hours after Kiritimati!", "hold": 0.3,
   "sfx": [["ping", "samoa"], ["ep09_tick", "twenty-five"], ["ding", "kiritimati"]]},
  # ---- THE TURN: who was right?
  {"id": "momo4", "scene": "turn", "who": "momo", "text": "So who was right about Christmas?", "sfx": [["ep09_tick", "right"]]},
  {"id": "turn", "scene": "turn", "text": "You all were! Same date, different weather: that's the tilt. Different times: that's the spin.", "hold": 0.3,
   "sfx": [["tada", "all"], ["whoosh", "tilt"], ["coil_spin@-6", "spin"]]},
  # ---- THE TEXTBOOK LINKS (rule 2: levels said aloud; rule 10: one kind of label per row)
  {"id": "tb", "scene": "recap", "text": "Now for the textbook links! In Primary Three: day and night happen because the Earth rotates, once every twenty-four hours. In Primary Five: a closed circuit lets the current flow. In Primary Six: structural adaptations help the fir and the reindeer cope with the cold.", "hold": 0.3,
   "sfx": [["ding", "three"], ["coil_spin@-8", "rotates"], ["ding", "five"], ["click", "closed"], ["ding", "six"], ["pop", "fir"], ["pop", "reindeer"]]},
  # ---- TRY THIS (safe, cheap, clear)
  {"id": "try", "scene": "try", "text": "Try this with a grown-up! In a dark room, shine a torch straight down at some paper, then at a slant. Trace both spots. Which one is bigger, and dimmer?", "hold": 0.6,
   "sfx": [["lamp_click", "dark"], ["click", "torch"], ["whoosh", "slant"], ["pop", "trace"], ["pop", "bigger"], ["sparkle", "dimmer"]]},
  # ---- THINK ABOUT IT (EP28: New Year fireworks; far-away bursts, soft distant pops only, no bangs near people)
  {"id": "think", "scene": "think", "text": "Think about it! New Year fireworks come in red, green, gold and blue. Where do the colours come from? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["sparkle", "fireworks"], ["pop@-12", "red"], ["pop@-12", "green"], ["pop@-12", "gold"], ["pop@-12", "blue"], ["crackle@-18", "blue+0.2"], ["ep09_tick", "where"], ["ding", "next"]]},
  # ---- CLOSE (back to the opening picture: the three Christmases)
  {"id": "close", "scene": "close", "text": "So remember. Christmas is on the same date everywhere. The Earth's tilt makes it winter in New York and summer in Sydney. Its spin brings Christmas Day to Kiritimati first. And Singapore, near the equator, stays warm all year!", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "tilt"], ["pop", "spin"], ["pop", "equator"], ["sparkle", "year"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  # the teacher, 5 Dec 2026: "click like and subscribe" at the end of ALL videos (Heart, to the grown-ups; the beat is S.subx)
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: none in the journey; a soft wonder bed for the world tour (Singapore to Sydney), a soft bed under the spin and the close
BEDS = [["pad_wonder", "sg1", "basil3", -15], ["pad_wonder", "turn", "close", -13]]

spec = {"episode": "SAU EP28", "title": "Why is Christmas hot in Singapore but cold in New York?",
        "tag": "🌏 TheOneApp, Explored · EP 28 · Christmas around the world",
        "intro": {"goals": [["☀️", "Why hot or cold?", "hot"], ["🎄", "Singapore, India and the USA", "singapore"], ["🌏", "Who gets Christmas first?", "first"]]},
        "next": ["NEXT TIME", "New Year fireworks:", "where do the colours", "come from? 🎆"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🌍", "The tilt: winter or summer", "tilt", 0, "#3a86ff"], ["🔄", "The spin: who's first", "spin", 0, "#7b2cbf"], ["☀️", "Near the equator: warm all year", "equator", 0, "#e85d04"]]},
        "kws": [["tilt", "tilted", "TILT", "#3a86ff"], ["circ", "closed", "CLOSED CIRCUIT", "#2d6a4f"], ["rein", "structural", "STRUCTURAL ADAPTATION", "#7b2cbf"],
                ["spin1", "spins", "ROTATION", "#e85d04"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4      # the cheer after "Now you know!" before the like-and-subscribe beat (set after the check)
j0, j1 = ids.index("ready"), ids.index("sg1")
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

json.dump(spec, open(f"{H}/ep28x_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep28x_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6; SHORTS_BRIEF): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2}
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}     # as EP17, EP19 and EP20's Shorts
# Short 1 (the journey): be a sunbeam on Christmas Day: Singapore, New York, Sydney; the tilt
S1 = [{"id": "q1", "scene": "qcard", "text": "Why is Christmas hot in Singapore, but cold in New York?", "new": True},
      ep("j0", silent=2.0, sfx=[["sun_whoosh", 0.05], ["space_warp", 0.7], ["sparkle", 1.4]]),
      ep("j2"), ep("j3", silent=1.8, sfx=[["whoosh", 0.05], ["pass_by", 0.5], ["ping", 1.5]]), ep("j4"),
      ep("j5", silent=1.5, sfx=[["whoosh", 0.05], ["pass_by", 0.45], ["sea_wash@-10", 1.0]]), ep("j6"),
      ep("tilt", text="Why? The Earth is tilted. In December, the northern half leans away from the Sun: winter in New York. The southern half leans towards it: summer in Sydney.", new_cut=True,
         sfx=[["ep03_stamp", "tilted"], ["whoosh", "away"], ["wind@-8", "winter"], ["whoosh", "towards"], ["sun_whoosh@-4", "summer"]]),
      WATCH, NYK_S, SUB_S]
# Short 2 (a different angle): who gets Christmas Day first? the spin; Kiritimati
S2 = [{"id": "q2", "scene": "qcard", "text": "Which place gets Christmas Day first?", "new": True},
      ep("spin0"), ep("spin1", text="The Earth spins once every twenty-four hours, so the new day sweeps around the world.", new_cut=True,
                      sfx=[["coil_spin@-6", "spins"], ["ep09_tick", "twenty-four"], ["whoosh", "sweeps"]]),
      ep("spin2"), ep("spin3"), WATCH, NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "Hot in Singapore, cold in New York?", [["tilt", "tilted", "TILT", "#3a86ff"]]),
                            ("short2", S2, "Who gets Christmas Day first?", [["spin1", "spins", "ROTATION", "#e85d04"]])):
    json.dump({"episode": f"SAU EP28 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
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
