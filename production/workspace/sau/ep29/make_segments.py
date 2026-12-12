"""ep29/make_segments.py: writes ep29_segments.json, EP29 "Where Do Firework Colours Come From? And Why Is The Bang Late?"
(TheOneApp, Explored), plus short1_segments.json ("Why are fireworks red, green or blue?") and short2_segments.json ("Why do you see
fireworks before you hear them?").

BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep29/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP29-new-year-fireworks.md is identical). Names Kokoro says wrongly are fixed in the voice step only (ep29/voice29.py),
never here. Format: the EP24 kit (ep24/make_segments.py). The journey (countdown -> povPop, the pop back on the promenade) has NO music
(teacher, 26 Nov 2026): water, the lift thump, the fuse hiss, the burst, the far crowd. A soft bed returns for the world tour and drops out
under the textbook line. Sounds marked fw_* / crowd_ooh / lid_clang / water_lap are EP29's own (ep29/sfx29.py -> ep29/sfx29/).
Rule 3 (photosensitivity): every burst opens over about half a second, never a white flash; the booms are deep, rounded and mixed low.
    python3 ep29/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent 4.0 s): Marina Bay, New Year's Eve; a red burst far across the water; the count 1, 2, 3; then BOOM (1 km: 3 s)
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "sfx": [["water_lap@-6", 0.0], ["crowd_murmur@-12", 0.0], ["fw_launch@-10", 0.0], ["fw_tick@-8", 1.3], ["fw_tick@-8", 2.3], ["fw_boom@-4", 3.3], ["crowd_ooh@-10", 3.5]]},
  {"id": "hook", "scene": "coldOpen", "pauses": {"1": 1.0}, "text": "A flash of red, high over Marina Bay. And only then... On New Year's Eve, fireworks light up skies around the world. But where do their colours come from? And why do we see the flash before we hear the bang?",
   "sfx": [["sparkle@-6", "flash"], ["fw_boom@-2", "then+0.75"], ["fw_crackle@-10", "fireworks"], ["ping", "colours"], ["ep09_tick", "flash#2"], ["pop", "bang"]]},
  {"id": "basil1", "scene": "coldOpen", "who": "basil", "text": "Easy! The colours are just paint on the outside of the firework!", "sfx": [["jiggle@-6", 0.2]]},
  # ---- LAST TIME'S ANSWER (EP28's Think-about-it), Basil's idea fixed first
  {"id": "answer", "scene": "answer", "text": "Not paint, Basil! And that was last time's question: where do the colours come from? Different metals glow different colours when they get very hot. Strontium glows red, barium green, copper blue, and sodium a bright yellow. And the gold sparks? Tiny bits of charcoal or iron, glowing hot!", "hold": 0.4,
   "sfx": [["ep03_stamp@-4", "paint"], ["ding", "question"], ["whoosh", "metals"], ["pop", "strontium"], ["pop", "barium"], ["pop", "copper"], ["pop", "sodium"], ["sparkle", "gold"], ["fw_crackle@-10", "charcoal"]]},
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll become a tiny firework star, find out how you glow, and why the bang comes late. And we'll see fireworks in Singapore, India and the USA. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are one firework star (Heart soft; NATURAL SOUND ONLY)
  {"id": "j0", "scene": "povDive", "silent": 2.7, "sfx": [["water_lap@-6", 0.0], ["whoosh", 0.8], ["space_warp", 1.4], ["sparkle", 2.1]]},
  {"id": "j1", "scene": "povShell", "soft": True, "text": "You're one tiny firework star: a little pellet of chemicals, packed with lots of other stars inside a round paper shell. And inside you, there's a metal: strontium.",
   "sfx": [["pop", "star"], ["ep03_clink@-6", "packed"], ["ep03_slide@-8", "shell"], ["sparkle@-6", "strontium"]]},
  {"id": "j2", "scene": "povLaunch", "silent": 2.0, "sfx": [["lift_thump", 0.1], ["pipe_rush@-6", 0.3], ["rush@-8", 1.1]]},
  {"id": "j3", "scene": "povLaunch", "soft": True, "lead": 0.8, "text": "A lift charge below you burns, and launches your shell high into the sky. Chemical potential energy becomes kinetic energy. You're moving fast!",
   "sfx": [["fw_launch", 0.0], ["lift_thump", 0.05], ["lift_thump@-6", "burns"], ["rush@-10", "launches"], ["pop", "chemical"], ["pop", "kinetic"], ["pass_by", "fast"]]},
  {"id": "j4", "scene": "povFuse", "silent": 1.8, "sfx": [["fuse_hiss@-4", 0.0], ["wind@-14", 0.0]]},
  {"id": "j5", "scene": "povFuse", "soft": True, "text": "Inside the shell, a slow fuse is burning, like a timer. High above the bay, it reaches the bursting charge in the middle.",
   "sfx": [["fuse_hiss@-8", 0.0], ["ep09_tick", "timer"], ["ep09_tick", "timer+0.6"], ["riser@-8", "reaches"]]},
  {"id": "j6", "scene": "povBurst", "silent": 2.0, "sfx": [["fw_boom_near@-4", 0.15], ["rush@-8", 0.5], ["fw_crackle@-8", 0.9]]},
  {"id": "j7", "scene": "povGlow", "soft": True, "text": "Burst! You fly out, and you start to burn. You get very, very hot, and you glow... red! That's the strontium in you.",
   "sfx": [["pass_by", "fly"], ["fw_crackle@-10", "burn"], ["sun_whoosh@-6", "hot"], ["sparkle", "red"], ["ping", "strontium"]]},
  {"id": "j8", "scene": "povAtom", "soft": True, "text": "Here's an extra idea: everything is made of tiny particles called atoms. When the strontium in you gets very hot, its tiny particles take in energy, and give it out as light, in their own colour: red!", "hold": 0.6,
   "sfx": [["space_warp@-6", 0.0], ["sparkle", "atoms"], ["sun_whoosh@-8", "take"], ["power_up@-8", "energy"], ["reveal", "light"], ["ding", "red"]]},
  {"id": "j9", "scene": "povWide", "silent": 1.6, "sfx": [["fw_crackle@-8", 0.0], ["crowd_ooh@-10", 0.3], ["water_lap@-10", 0.0]]},
  {"id": "j10", "scene": "povEnergy", "soft": True, "text": "As the shell bursts and you burn, chemical potential energy changes into light energy, heat energy, and sound energy. And you're flying, so you have kinetic energy too.", "hold": 0.4, "pauses": {"0": 0.8},
   "sfx": [["pop", "chemical"], ["pop", "light"], ["pop", "heat"], ["pop", "sound"], ["fw_boom_near@-2", "energy#4+0.85"], ["pass_by", "flying"], ["pop", "kinetic"]]},
  {"id": "j11", "scene": "povRace", "soft": True, "text": "Now watch closely. Your light zooms away, and reaches people almost at once. The bang sets off too, but sound is much, much slower.",
   "sfx": [["ep09_tick", "watch"], ["zap@-8", "zooms"], ["ding", "once"], ["fw_boom@-14", "bang"], ["wind@-12", "slower"]]},
  {"id": "j12", "scene": "povRace", "silent": 3.4, "sfx": [["water_lap@-8", 0.0], ["wind@-12", 0.0], ["fw_tick@-8", 1.0], ["fw_tick@-8", 2.0], ["fw_tick@-8", 3.0], ["fw_boom@-4", 3.0]]},
  {"id": "j13", "scene": "bayRace", "soft": True, "text": "Across the bay, people see your red light at once. But the bang takes about three seconds to reach someone one kilometre away. Flash first, then the bang.", "hold": 0.8,
   "sfx": [["zap@-8", "light"], ["ep09_tick", "three"], ["ep09_tick", "seconds"], ["fw_boom@-8", "kilometre+0.4"], ["ding", "flash"], ["fw_boom@-10", "bang#2"]]},
  {"id": "j14", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-6", 0.0], ["pop", 0.6], ["crowd_ooh@-10", 0.8]]},
  # ---- BACK ON THE PROMENADE (music stays out)
  {"id": "momo0", "scene": "promenade", "who": "momo", "text": "Ooh! Which colour is the hardest to make?", "sfx": [["sparkle@-6", 0.1]]},
  {"id": "blue", "scene": "promenade", "text": "Blue! Copper gives blue light, but if the flame gets too hot, the blue fades away. So blue fireworks need very careful work.",
   "sfx": [["ping", "blue"], ["fw_pop@-10", "copper"], ["sun_whoosh@-8", "hot"], ["whoosh", "fades"], ["ep09_tick", "careful"]]},
  {"id": "pip1", "scene": "promenade", "who": "pip", "text": "Remember: fireworks are only for trained grown-ups. We just watch, from far away!", "sfx": [["ding@-6", "trained"], ["pop", "far"]]},
  {"id": "momo1", "scene": "promenade", "who": "momo", "text": "I love the colours... but the bangs are so loud! My ears!", "sfx": [["fw_boom@-16", "bangs"], ["jiggle@-8", "ears"]]},
  {"id": "pets", "scene": "petsHome", "text": "Lots of pets are scared of the bangs, Momo. On fireworks nights, keep pets indoors, in a quiet room, with some soft music on.",
   "sfx": [["fw_boom@-20", "bangs"], ["door_open@-10", "indoors"], ["click", "quiet"], ["chime@-10", "music"]]},
  # ---- THE WORLD (a soft music bed)
  {"id": "sg1", "scene": "worldSG", "text": "In Singapore, on the thirty-first of December, the Marina Bay Singapore Countdown will light up the bay with a fireworks show in four parts, from ten thirty at night into the first minutes of twenty twenty-seven.",
   "sfx": [["whoosh", "singapore"], ["ping", "singapore+0.4"], ["ding", "countdown"], ["fw_pop@-10", "four"], ["ep09_tick", "ten"], ["sparkle", "twenty-seven"]]},
  {"id": "sg2", "scene": "worldSG", "text": "Here, fireworks need a licence from the police. So families simply watch, from a safe distance.", "hold": 0.3,
   "sfx": [["ep03_stamp@-4", "licence"], ["pop", "police"], ["pop", "families"]]},
  {"id": "in1", "scene": "worldIN", "text": "In India, fireworks light up festivals like Diwali. Indian scientists have made green crackers, which give out less dust and smoke. And India has a law that limits how loud crackers can be.",
   "sfx": [["whoosh", "india"], ["ping", "india+0.4"], ["sparkle", "diwali"], ["pop", "green"], ["whoosh", "less"], ["ep09_tick", "law"], ["ding", "loud"]]},
  {"id": "us1", "scene": "worldUS", "text": "In the USA, the Fourth of July, Independence Day, is famous for fireworks. Americans have set them off on that day since seventeen seventy-seven, and July twenty twenty-six was the two hundred and fiftieth Independence Day!",
   "sfx": [["whoosh", "usa"], ["ping", "usa+0.4"], ["fw_pop@-10", "fireworks"], ["ping", "seventeen"], ["tada@-6", "fiftieth"]]},
  {"id": "us2", "scene": "worldUS", "text": "The US Consumer Product Safety Commission says the safest way is to leave fireworks to the professionals, and enjoy a public show.",
   "sfx": [["ep03_stamp@-4", "safest"], ["pop", "professionals"], ["fw_pop@-12", "show"]]},
  # ---- BASIL: the lightning link (EP19)
  {"id": "basil2", "scene": "count", "who": "basil", "text": "Hey, it's just like lightning and thunder! Let's count the seconds!", "sfx": [["thunder@-18", "thunder"], ["ep09_tick", "seconds"]]},
  {"id": "count", "scene": "count", "text": "Yes, Basil! Remember our wild weather episode? Count from the flash to the bang, and divide by three. That's about how many kilometres away the firework is. In the USA, divide by five for miles!",
   "sfx": [["ding", "yes"], ["thunder@-16", "weather"], ["ep09_tick", "flash"], ["fw_boom@-12", "bang"], ["pop", "three"], ["pop", "five"]]},
  # ---- TEXTBOOK LINKS (rule 2; rule 10); music out
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Six, you learn that energy can be converted from one form to another. A firework's chemical potential energy becomes light energy, heat energy, sound energy and kinetic energy. And in Primary Four, you learn that we see an object when light from it enters our eyes. The light reaches your eyes long before the sound reaches your ears!", "hold": 0.4,
   "sfx": [["ding", "six"], ["pop", "chemical"], ["pop", "light"], ["pop", "heat"], ["pop", "sound"], ["pop", "kinetic"], ["ding", "four"], ["zap@-10", "enters"], ["sparkle", "ears"]]},
  {"id": "try", "scene": "try", "text": "Try this, with a grown-up! In a big, open field, stand far apart, about two hundred big steps. The grown-up bangs two pot lids together, just once. Watch closely: you'll see the lids meet, and hear the clang a moment later! Light is faster than sound.", "hold": 0.4,
   "sfx": [["ep07_birds@-14", 0.0], ["footsteps@-8", "apart"], ["ep09_tick", "watch"], ["lid_clang@-8", "bangs+1.15"], ["lid_clang@-4", "meet+0.85"], ["ding", "faster"]]},
  {"id": "think", "scene": "think", "text": "Think about it! Sunlight looks white. But after the rain, a rainbow shows red, orange, yellow, green, blue, indigo and violet. Where do a rainbow's colours come from? Answer next time!", "hold": 0.4,
   "sfx": [["chime", 0.2], ["rain@-16", "rain"], ["sparkle", "rainbow"], ["pop@-6", "red"], ["pop@-6", "orange"], ["pop@-6", "yellow"], ["pop@-6", "green"], ["pop@-6", "blue"], ["pop@-6", "violet"], ["ding", "next"]]},
  {"id": "close", "scene": "close", "text": "So remember. Different metals glow different colours. A firework's chemical potential energy becomes light, heat, sound and kinetic energy. And light is much faster than sound, so you see the flash before you hear the bang. Happy New Year!", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "metals"], ["pop", "chemical"], ["pop", "faster"], ["fw_pop@-10", "happy"], ["crowd_ooh@-12", "year"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# music: none in the journey or back on the promenade; a soft wonder bed for the world tour (Singapore to the count), out under the
# textbook line, a soft bed again under the close
BEDS = [["pad_wonder", "sg1", "count", -16], ["pad_wonder", "close", "close", -15]]

spec = {"episode": "SAU EP29", "title": "Where do firework colours come from? And why is the bang late?",
        "tag": "🌏 TheOneApp, Explored · EP 29 · New Year fireworks",
        "intro": {"goals": [["🎆", "Become a firework star", "star"], ["🌈", "How you glow", "glow"], ["🔊", "Why the bang comes late", "late"],
                            ["🌏", "Singapore, India and the USA", "singapore"]]},
        "next": ["NEXT TIME", "Where do a rainbow's", "colours come from? 🌈"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["🎨", "Different metals, different colours", "metals", 0, "#e63946"],
                           ["⚡", "Chemical potential energy → light, heat, sound, kinetic", "chemical", 0, "#7b2cbf"],
                           ["🔊", "Flash first, then bang", "faster", 0, "#0077b6"]]},
        "kws": [["answer", "metals", "METAL", "#e85d04"], ["j3", "chemical", "CHEMICAL POTENTIAL ENERGY", "#7b2cbf"], ["j3", "kinetic", "KINETIC ENERGY", "#2d6a4f"],
                ["j10", "light", "LIGHT ENERGY", "#f4a261"], ["j10", "heat", "HEAT ENERGY", "#e63946"], ["j10", "sound", "SOUND ENERGY", "#0077b6"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("momo0")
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
json.dump(spec, open(f"{H}/ep29_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep29_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = {"id": "sub", "scene": "subx", "text": "Grown-ups, click like and subscribe!"}
# Short 1 (the journey): be a firework star; you glow red; why (atoms); the four metals
S1 = [{"id": "q1", "scene": "qcard", "text": "Why are fireworks red, green or blue?", "new": True},
      ep("j0", silent=2.0, sfx=[["water_lap@-6", 0.0], ["whoosh", 0.5], ["space_warp", 1.0], ["sparkle", 1.6]]),
      ep("j1", id="j1s", text="You're one tiny firework star. And inside you, there's a metal: strontium.", new_cut=True, sfx=[["pop", "star"], ["sparkle@-6", "strontium"]]),
      ep("j2", silent=1.6, sfx=[["lift_thump", 0.05], ["pipe_rush@-6", 0.2], ["rush@-8", 0.8]]),
      ep("j6"), ep("j7"), ep("j8"),
      {"id": "cols", "scene": "povAtom", "text": "Strontium glows red, barium green, copper blue, and sodium a bright yellow.", "new_cut": True,
       "sfx": [["pop", "strontium"], ["pop", "barium"], ["pop", "copper"], ["pop", "sodium"]]},
      {"id": "watch", "scene": "povWide", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2, "sfx": [["crowd_ooh@-12", 0.3]]},
      NYK_S, SUB_S]
# Short 2 (the race): flash first, then bang; count and divide
S2 = [{"id": "q2", "scene": "qcard", "text": "Why do you see fireworks before you hear them?", "new": True},
      ep("c0"), ep("j11"), ep("j12"), ep("j13"),
      ep("count", id="count2", text="Count from the flash to the bang, and divide by three. That's about how many kilometres away the firework is. In the USA, divide by five for miles!", new_cut=True,
         sfx=[["ep09_tick", "flash"], ["fw_boom@-12", "bang"], ["pop", "three"], ["pop", "five"]]),
      {"id": "watch", "scene": "watchS", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2},
      NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "Why are fireworks red, green or blue?", [["j8", "atoms", "ATOMS (EXTRA)", "#7b2cbf"]]),
                            ("short2", S2, "Why do you see fireworks first?", [["j13", "three", "SOUND: ABOUT 3 S FOR 1 KM", "#0077b6"]])):
    json.dump({"episode": f"SAU EP29 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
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
