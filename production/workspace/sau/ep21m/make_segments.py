"""ep21m/make_segments.py: writes ep21m_segments.json, EP21 "Monsoon Surge! Why Does Singapore Get So Much Rain (And Floods) In December?"
(TheOneApp, Explored), plus short1_segments.json ("How does a drop of sea water become rain in Singapore?") and short2_segments.json
("Why do flash floods happen in Singapore?").

BUILT 11 Dec 2026 after the teacher's go, words exactly as in ep21m/SCRIPT.md section 2 (the vault copy
Plans/videos/Explored-EP21-monsoon-surge.md is identical). Folder ep21m (ep21/ is the older Christmas episode, never touched). Names Kokoro
says wrongly are fixed in the voice step only (ep21m/voice21m.py), never here. Format: the EP24 kit (ep24/make_segments.py). The journey
(countdown -> povPop, the pop back at the void deck) has NO music (teacher, 26 Nov 2026); a soft bed returns for the wind map, drops out under
the flood and safety beat, and comes back at the turn for the world and the close.
    python3 ep21m/make_segments.py      (from workspace/sau; prints an estimated running time)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

def rainbed(n, lv=-12, every=4.4, start=0.0, name="rain"):   # the rain sound (5 s) laid end to end under a beat (natural sound)
    return [[f"{name}@{lv}", round(start + i * every, 2)] for i in range(n)]

SEG = [
  # ---- 0:00 COLD OPEN (silent): an HDB void deck in December, rain blowing in sideways; the pupil zips up a jacket; a leaf skitters
  {"id": "c0", "scene": "coldOpen", "silent": 4.0, "sfx": rainbed(2, -6) + [["wind@-4", 0.3], ["ep06_gurgle@-12", 1.2], ["ep03_slide@-8", 2.2], ["whoosh@-6", 2.9]]},
  {"id": "hook", "scene": "coldOpen", "text": "December in Singapore: it rains and rains, the wind blows, and some days even feel cool! Sometimes a road floods for a while. So why does Singapore get so much rain in December?",
   "sfx": rainbed(3, -14) + [["wind@-10", "wind"], ["pop", "cool"], ["ep08_lap@-8", "floods"], ["ding", "why"]]},
  # ---- LAST TIME'S ANSWER (EP20's open question), exactly as EP20's section 4
  {"id": "last", "scene": "answer", "text": "Last time, I asked: would you keep following Sure-O-Matic? There's no one right answer! But whatever you chose, you can check: who made it, where's the evidence, and does a fair test agree?",
   "sfx": [["chime", 0.1], ["pop", "following"], ["sparkle", "answer"], ["ep09_tick", "who"], ["ep09_tick", "where's"], ["ep09_tick", "fair"]]},
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll ride a monsoon surge as a drop of water, then visit rainy places in India and the USA. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: be one drop of water, v2 (17 Dec 2026, SCRIPT_v2_socratic.md): the buddies shrink with you and travel beside you, each in
  # their own drop; Heart only asks, points and names, every idea lands on a buddy's line. Scenes mw* are in ep21m/mw21m.js. NATURAL SOUND ONLY:
  # the layered beds per place, whooshes, plinks, the splat and the "aha" chimes are made by ep21m/amb21m.py from the timeline (no sfx here).
  {"id": "j0", "scene": "povDive", "silent": 3.0, "sfx": [["sea_wash@-8", 0.0], ["wind@-10", 0.0], ["whoosh", 0.7], ["space_warp@-4", 1.3], ["sparkle", 2.0], ["splash", 2.55]]},
  {"id": "j1a", "scene": "mwSea", "soft": True, "text": "Look around. We're tiny drops in the South China Sea. Feel that wind? What do you think it will do to us?"},
  {"id": "j1b", "scene": "mwSea", "who": "basil", "text": "Easy! It'll blow us into a giant wave!"},
  {"id": "j1c", "scene": "mwSea", "who": "momo", "text": "Hmm. On a windy day, Mum's laundry dries really fast. So maybe the wind takes water away?"},
  {"id": "j1d", "scene": "mwSea", "who": "pip", "text": "Look! The drops at the top are disappearing into the air. And so are we!"},
  {"id": "j1e", "scene": "mwSea", "soft": True, "text": "So what is the water turning into?"},
  {"id": "j1f", "scene": "mwSea", "who": "momo", "text": "A gas! Water vapour! The wind is making us evaporate faster!"},
  {"id": "j2", "scene": "mwSurge", "silent": 2.2},
  {"id": "j3a", "scene": "mwSurge", "who": "pip", "text": "This wind is so strong, and it's been pushing us for ages!"},
  {"id": "j3b", "scene": "mwSurge", "soft": True, "text": "Where is it coming from? Look at the map."},
  {"id": "j3c", "scene": "mwSurge", "who": "basil", "text": "From up there! The cold land, central China!"},
  {"id": "j3d", "scene": "mwSurge", "who": "pip", "text": "And it's not just a breeze. It's lasted two days already!"},
  {"id": "j3e", "scene": "mwSurge", "soft": True, "text": "A big push of wind from the northeast that lasts for days. Scientists call it a monsoon surge."},
  {"id": "j4", "scene": "mwRise", "silent": 2.4},
  {"id": "j5a", "scene": "mwRise", "who": "basil", "text": "Hey, we're going up! And, brrr, it's getting cold!"},
  {"id": "j5b", "scene": "mwRise", "soft": True, "text": "What happens to water vapour when it loses heat? Think of a cold can of drink on a hot day."},
  {"id": "j5c", "scene": "mwRise", "who": "momo", "text": "Little drops of water appear on the can!"},
  {"id": "j5d", "scene": "mwRise", "who": "pip", "text": "So up here, we're losing heat too... We're turning back into tiny drops! I can see my reflection again!"},
  {"id": "j5e", "scene": "mwRise", "who": "momo", "text": "Condensation! And thousands of drops together make a cloud!"},
  {"id": "j6", "scene": "mwFall", "silent": 2.6},
  {"id": "j7a", "scene": "mwFall", "who": "basil", "text": "We keep bumping into drops and sticking. I'm getting heavier!"},
  {"id": "j7b", "scene": "mwFall", "soft": True, "text": "What happens when you're too heavy to float?"},
  {"id": "j7c", "scene": "mwFall", "who": "pip", "text": "We fall! It's raining, and we're the rain!", "hold": 1.2},
  {"id": "j8", "scene": "mwDrain", "silent": 3.4},
  {"id": "j9a", "scene": "mwDrain", "who": "momo", "text": "Splash! We're in a drain. Where is all this water going?"},
  {"id": "j9b", "scene": "mwDrain", "soft": True, "text": "Read the signs as we go."},
  {"id": "j9c", "scene": "mwDrain", "who": "basil", "text": "Pelton Canal... Kallang River... it keeps getting wider!"},
  {"id": "j9d", "scene": "mwDrain", "who": "pip", "text": "All the water flows the same way, downhill, to Marina Reservoir!", "hold": .8},
  {"id": "j10", "scene": "mwBarrage", "silent": 2.2},
  {"id": "j11a", "scene": "mwBarrage", "who": "basil", "text": "Uh-oh, a wall! And the sea on the other side is higher than us!"},
  {"id": "j11b", "scene": "mwBarrage", "soft": True, "text": "The reservoir keeps filling with rain. If the sea is high, how can the extra water get out?"},
  {"id": "j11c", "scene": "mwBarrage", "who": "pip", "text": "Water can't flow uphill by itself, so something must push it out. Giant pumps!"},
  {"id": "j11d", "scene": "mwBarrage", "who": "momo", "text": "And when the sea is low, they just open the gates and let it flow out!"},
  {"id": "j11e", "scene": "mwBarrage", "soft": True, "text": "That's how Marina Barrage works. And us?"},
  {"id": "j11f", "scene": "mwBarrage", "who": "momo", "text": "We stay in the reservoir. One day, we'll be someone's drinking water!", "hold": 1.0},
  {"id": "j12", "scene": "povPop", "silent": 1.6, "sfx": [["space_warp@-6", 0.0], ["pop", 0.6], ["rain@-12", 0.7]]},
  # ---- BACK AT THE VOID DECK: what a monsoon is, worked out by the buddies (v2; music stays out here; rain)
  {"id": "m1", "scene": "voidDeck", "who": "basil", "text": "Monsoon is just a fancy word for lots of rain!", "sfx": rainbed(1, -16) + [["jiggle@-6", 0.2], ["pop", "rain"]]},
  {"id": "m2", "scene": "voidDeck", "who": "pip", "text": "Then why is February, still monsoon season, dry and windy?", "sfx": rainbed(1, -18) + [["ep03_slide@-6", 0.3], ["wind@-12", "windy"]]},
  # ---- WHAT A MONSOON IS (a soft music bed): Heart asks, the buddies work it out
  {"id": "m3", "scene": "monsoonMap", "text": "Good point. So what stays the same in December and February?", "sfx": [["whoosh", "december"], ["whoosh", "february"]]},
  {"id": "m4", "scene": "monsoonMap", "who": "momo", "text": "The wind! It blows from the northeast both times.", "sfx": [["sparkle", "wind"], ["wind@-12", "blows"], ["ding", "both"]]},
  {"id": "m5", "scene": "monsoonMap", "text": "Now watch June.", "sfx": [["whoosh", "june"]]},
  {"id": "m6", "scene": "monsoonMap", "who": "pip", "text": "It turned around! Now it comes from the southwest. So a monsoon is a wind that changes direction with the seasons!",
   "sfx": [["ep03_slide@-6", "turned"], ["wind@-12", "southwest"], ["sparkle", "monsoon"], ["chime@-6", "seasons"]]},
  {"id": "m7", "scene": "monsoonMap", "who": "basil", "text": "But why does it come from the cold land in December?", "sfx": [["pop", "cold"]]},
  {"id": "m8", "scene": "monsoonMap", "text": "Here's a clue. At night, which gets cold faster: the sand on the beach, or the sea?", "sfx": [["sparkle", "clue"], ["ep08_lap@-12", "sea"], ["pop", "sand"]]},
  {"id": "m9", "scene": "monsoonMap", "who": "momo", "text": "The sand! So in December the land up north gets really cold, and the cold, heavy air spreads out towards us!",
   "sfx": [["ding", "sand"], ["ep09_tick", "cold"], ["wind@-8", "spreads"], ["whoosh", "towards"]]},
  {"id": "sci3", "scene": "monsoonMap", "text": "In December twenty twenty-six, Singapore's weather service said several surges may come: strong winds, cool days and lots of rain.",
   "sfx": [["ding", "twenty"], ["pop", "several"], ["wind@-10", "strong"], ["ep09_tick", "cool"], ["rain@-12", "rain"]]},
  # ---- FLASH FLOODS: the sink test (v2; music out)
  {"id": "f1", "scene": "sinkTest", "text": "What happens if the tap runs faster than the plughole can drain?", "sfx": [["ep07_flow@-10", "tap"], ["drip", "plughole"]]},
  {"id": "f2", "scene": "sinkTest", "who": "basil", "text": "The sink overflows! Splash!", "sfx": [["ep08_lap@-6", "overflows"], ["splash", "splash"]]},
  {"id": "f3", "scene": "sinkTest", "who": "pip", "text": "So if rain falls faster than the drains can carry it away...", "sfx": rainbed(1, -14) + [["ep07_flow@-10", "drains"]]},
  {"id": "f4", "scene": "sinkTest", "who": "momo", "text": "The water spills onto the road. A flash flood!", "hold": 1.4, "sfx": [["ep08_lap@-6", "spills"], ["thud@-10", "flash"], ["ep09_tick", 2.6], ["chime@-8", 3.4]]},
  {"id": "rec1", "scene": "record", "text": "In January twenty twenty-five, a surge brought Singapore's wettest January day on record: about two hundred and forty-two millimetres of rain at Pulau Tekong. That's up to twenty-four centimetres on your ruler!",
   "sfx": rainbed(3, -16) + [["whoosh", "january"], ["ping", "pulau"], ["bubble", "millimetres"], ["riser@-12", "that's"], ["tada@-4", "ruler"]]},
  {"id": "basil2", "scene": "record", "who": "basil", "text": "Whoa! Let's go and look at the canal!", "sfx": [["jiggle@-6", 0.1]]},
  {"id": "pip2", "scene": "record", "who": "pip", "text": "No way! When it pours, I stay away from drains, canals and flooded roads.", "sfx": [["ep03_stamp@-6", 0.15], ["pop", "drains"], ["pop", "canals"], ["pop", "flooded"]]},
  {"id": "safe1", "scene": "record", "text": "Right, Pip! In heavy rain, drains and canals can fill up very fast. Never walk through flood water, and ask a grown-up to check PUB's flood alerts.",
   "sfx": [["ding", "right"], ["ep07_flow@-12", "fill"], ["ep03_stamp@-6", "never"], ["click", "check"], ["ping", "alerts"]]},
  # ---- THE TURN, then THE WORLD (music back, softly)
  {"id": "turn", "scene": "reservoir", "text": "And here's the twist: that same rain fills our reservoirs!", "hold": 0.5, "sfx": [["reveal@-6", "twist"], ["ep08_lap@-10", "fills"], ["sparkle", "reservoirs"]]},
  {"id": "in1", "scene": "worldIN", "text": "India gets about three-quarters of its rain from June to September. But Tamil Nadu, where Chennai is, gets almost half its rain from October to December, when the winds blow from the northeast. In twenty twenty-six, that rain began on the fifteenth of October.",
   "sfx": [["whoosh", "india"], ["pop", "three-quarters"], ["ping", "chennai"], ["pop", "half"], ["wind@-12", "winds"], ["ding", "fifteenth"]]},
  {"id": "us1", "scene": "worldUS", "text": "In the USA, many of California's big winter rains come from atmospheric rivers: long rivers of water vapour in the sky. At the mountains, the air rises, cools, and pours down as rain or snow.",
   "sfx": [["whoosh", "usa"], ["ping", "california's"], ["rush@-12", "atmospheric"], ["whoosh", "mountains"], ["ep09_tick", "cools"], ["rain@-14", "pours"], ["sparkle", "snow"]]},
  {"id": "us2", "scene": "worldUS", "text": "The USA's own monsoon comes in summer, in Arizona!", "sfx": [["whoosh", "summer"], ["ping", "arizona"]]},
  # ---- TEXTBOOK LINKS (rule 2; rule 10)
  {"id": "tb", "scene": "recap", "text": "Textbook links! In Primary Five, you learn about the water cycle. Evaporation and condensation are two important processes in it. And when there is wind, water evaporates faster!", "hold": 0.3,
   "sfx": [["ding", "five"], ["pop", "cycle"], ["pop", "evaporation"], ["pop", "condensation"], ["wind@-12", "wind"], ["sparkle", "faster"]]},
  {"id": "try", "scene": "try", "text": "Try this with a grown-up! Tape a ruler to a clear plastic cup with straight sides: a rain gauge! Put it on open ground, away from drains and ledges. After the rain stops, read the millimetres.", "hold": 0.4,
   "sfx": [["pop", "ruler"], ["ep03_slide@-6", "tape"], ["ding", "gauge"], ["click", "open"], ["rain@-12", "after"], ["ep09_tick", "read"], ["chime@-6", "millimetres"]]},
  {"id": "think", "scene": "think", "text": "Think about it! Is a shooting star really a star? Answer next time!", "hold": 0.6,
   "sfx": [["chime", 0.2], ["whoosh", "shooting"], ["sparkle", "star#2"], ["ding", "answer"]]},
  {"id": "close", "scene": "close", "text": "So remember. Northeast winds and monsoon surges bring Singapore its heavy December rain. Drains and canals carry it away, and we stay safely away from them!", "hold": 0.4,
   "sfx": [["ding", "remember"], ["pop", "northeast"], ["pop", "heavy"], ["pop", "drains"], ["sparkle", "safely"]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
  {"id": "sub", "scene": "subx", "text": "Grown-ups, if you liked this, click like and subscribe for more science from your world!"},
]
# v1 lines the Shorts still cut from (SCRIPT.md section 6; the episode now has the v2 lines above)
OLD = [{"id": "j1", "scene": "povSea", "soft": True, "text": "You're a drop of water in the South China Sea. A strong wind blows over you, and wind makes water evaporate faster. Now you're water vapour, a gas!"},
  {"id": "j3", "scene": "povSurge", "soft": True, "text": "This is a monsoon surge: extra-strong winds from the northeast, for two or three days. They push you all the way to Singapore.",
   "sfx": [["wind@-8", 0.0], ["wind@-8", 5.5], ["whoosh", "surge"], ["pop", "northeast"], ["ep09_tick", "two"], ["ep09_tick", "three"], ["rush@-10", "push"], ["ping", "singapore"]]},
  {"id": "j5", "scene": "povRise", "soft": True, "text": "Over Singapore, the air is pushed up. As you rise, you lose heat and condense into a tiny droplet of water. You're part of a cloud!"},
  {"id": "j7", "scene": "povFall", "soft": True, "text": "You join other droplets and grow heavy. Down you fall as rain, onto a rooftop in Bidadari."},
  {"id": "flood1", "scene": "flood", "text": "Drains, rivers and canals carry rain away: Singapore has about eight thousand kilometres of them! But if rain falls faster than they can carry it, water spills over: a flash flood. Most go down within an hour.", "hold": 0.6}]
BEDS = [["pad_wonder", "m3", "sci3", -17], ["pad_wonder", "turn", "us2", -16], ["pad_wonder", "tb", "close", -15]]

spec = {"episode": "SAU EP21", "title": "Monsoon Surge! Why does Singapore get so much rain (and floods) in December?",
        "tag": "🌏 TheOneApp, Explored · EP 21 · Monsoon surge",
        "intro": {"goals": [["💧", "Ride a monsoon surge", "ride"], ["🌏", "Rainy places: India and the USA", "india"]]},
        "next": ["NEXT TIME", "Is a shooting star", "really a star? 🌠"], "endChip": "🌏 TheOneApp, Explored · a new episode every week",
        "close": {"rows": [["💨", "Northeast winds and monsoon surges", "northeast", 0, "#3a86ff"], ["🌧", "Water vapour rises, cools, condenses: heavy rain", "heavy", 0, "#0077b6"],
                           ["🛡", "Drains carry it away; we stay away", "drains", 0, "#2d6a4f"]]},
        "kws": [["j1f", "evaporate", "EVAPORATION", "#e85d04"], ["j3e", "surge", "MONSOON SURGE", "#3a86ff"], ["j5e", "condensation", "CONDENSATION", "#0077b6"],
                ["m6", "monsoon", "MONSOON", "#7b2cbf"], ["f4", "flash", "FLASH FLOOD", "#d62828"], ["tb", "cycle", "WATER CYCLE", "#2d6a4f"]],
        "beds": BEDS, "segments": SEG, "outro": 4.2}

ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-2] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"} and SEG[-1]["id"] == "sub", "rule 1, then like and subscribe"
E0 = {x["id"]: x for x in SEG}; E0["nyk"]["hold"] = 1.4
j0, j1 = ids.index("ready"), ids.index("m1")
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
json.dump(spec, open(f"{H}/ep21m_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep21m_segments.json", len(SEG), "segments")

# ---- the Shorts (SCRIPT.md section 6): the episode's own words; "new": a new sentence; "new_cut": a cut of an episode line
E = {x["id"]: x for x in OLD}; E.update({x["id"]: x for x in SEG if x["id"] not in E})
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
NYK_S = dict(E["nyk"], hold=0.6)
SUB_S = dict(E["sub"])      # the episode's like-and-subscribe line (script section 6: "nyk, sub: as the episode")
S1 = [{"id": "q1", "scene": "qcard", "text": "How does a drop of sea water become rain in Singapore?", "new": True},
      ep("j0", silent=1.5, sfx=[["sea_wash@-8", 0.0], ["whoosh", 0.3], ["space_warp@-6", 0.6], ["sparkle", 1.0], ["splash", 1.25]]),
      ep("j1", id="j1s", text="You're a drop of water in the South China Sea. Wind makes water evaporate faster. Now you're water vapour, a gas!", new_cut=True,
         sfx=[["sea_wash@-12", 0.0], ["sea_wash@-12", 4.6], ["wind@-6", "wind"], ["sparkle@-4", "evaporate"], ["sparkle@-6", "gas"]]),
      ep("j3"),
      ep("j5", id="j5s", text="As you rise, you lose heat and condense into a tiny droplet of water. You're part of a cloud!", new_cut=True,
         sfx=[["wind@-12", 0.0], ["riser@-10", "rise"], ["ep09_tick", "lose"], ["sparkle", "condense"], ["bubble", "droplet"], ["chime@-6", "cloud"]]),
      ep("j7", id="j7s", text="Down you fall as rain!", new_cut=True, sfx=rainbed(1, -8) + [["whoosh", "down"], ["pass_by", "fall"]]),
      {"id": "watch1", "scene": "povFall", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.2, "sfx": rainbed(1, -12)},
      NYK_S, SUB_S]
S2 = [{"id": "q2", "scene": "qcard", "text": "Why do flash floods happen in Singapore?", "new": True},
      ep("flood1", id="flood1s", text="But if rain falls faster than drains and canals can carry it, water spills over: a flash flood. Most go down within an hour.", new_cut=True,
         sfx=[["ep07_flow@-8", "rain"], ["drip", "faster"], ["ep08_lap@-6", "spills"], ["thud@-10", "flash"], ["ep09_tick", "within"], ["chime@-8", "hour"]]),
      ep("rec1"),
      ep("pip2", id="pip2s", text="When it pours, I stay away from drains, canals and flooded roads.", new_cut=True, sfx=[["pop", "drains"], ["pop", "canals"], ["pop", "flooded"]]),
      ep("safe1", id="safe1s", text="In heavy rain, drains and canals can fill up very fast. Never walk through flood water, and ask a grown-up to check PUB's flood alerts.", new_cut=True,
         sfx=[["ep07_flow@-12", "fill"], ["ep03_stamp@-6", "never"], ["click", "check"], ["ping", "alerts"]]),
      {"id": "watch2", "scene": "record", "text": "See the whole story in the full episode on TheOneApp, Explored.", "new": True, "hold": 0.2},
      NYK_S, SUB_S]
for n, segs, title, kws in (("short1", S1, "How does sea water become rain?", [["j1s", "evaporate", "EVAPORATION", "#e85d04"], ["j5s", "condense", "CONDENSATION", "#0077b6"]]),
                            ("short2", S2, "Why do flash floods happen?", [["flood1s", "flash", "FLASH FLOOD", "#d62828"]])):
    json.dump({"episode": f"SAU EP21 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 1.6, "kws": kws, "gaps": [0.45, 0.6], "segments": segs},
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
