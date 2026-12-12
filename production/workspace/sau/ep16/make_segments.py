"""ep16/make_segments.py: writes ep16_segments.json, EP16 "The Fruit Bat Mystery! How Did A Virus Get From Bats To People?" (TheOneApp,
Explored), plus short1_segments.json (Fri: the journey, from a fruit bat to a pig) and short2_segments.json (Mon: the 1999 disease-detective case).

Built 4 Dec 2026 after the teacher's "go" ("go EP 15 & EP 16 ... build make it live"), with SCRIPT.md's own cut list to land near 5:00:
Pip's "flying taxi" line, Momo's "Tip it out" line and the Think-about-it clue sentence dropped, every silent shot 0.4 s shorter. The
last-time question is said as EP15 asked it (ep15_segments.json "think"; SCRIPT.md section 3 of EP15), the answer word for word. The breakdown, sources and the
"to confirm" list are in ep16/SCRIPT.md. Every fact in the narration is from a source listed there.

Format: the EP13 kit (ep13/make_segments.py), as ep14/ (now ep17/) and ep15/. "who": heart (default) | pip | momo | basil (the saved
Character Voice Kit recipes, via a copy of ep13/voice13.py). "soft": Heart's quiet BE THE THING journey voice. "silent": picture-only
seconds with natural sound only.
Running order (handbook, 19 Nov 2026): cold open -> hook -> last time's answer -> "Today you'll learn" -> countdown -> the first-person
journey (NO music: teacher, 26 Nov) -> the news -> the science (P3, P6) -> real life in Singapore -> try this -> think about it -> close
-> "Now you know!".
    python3 ep16/make_segments.py      (from workspace/sau; prints an estimated running time per part)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): dusk at an HDB block; a small fruit bat flits into a fruiting tree and a half-eaten fruit drops by the pupil
  {"id": "c0", "scene": "dusk", "silent": 3.2, "sfx": [["ep08_birds", 0.0], ["whoosh", 1.0], ["ep06_plop", 2.3], ["footsteps", 2.8]]},
  # ---- HOOK
  {"id": "hook", "scene": "dusk", "text": "Plop! A fruit bat dropped this. Fruit bats spread seeds, and help new trees grow. But in nineteen ninety-nine, a new virus from fruit bats reached people in Singapore, through pigs! How can a germ get from an animal to a person? And how do we stop it?", "hold": 0.5},
  {"id": "basil1", "scene": "dusk", "who": "basil", "text": "Wait. Should I be scared of that bat?"},
  {"id": "hook2", "scene": "dusk", "text": "No, Basil! Singapore checks its bats, and hasn't found germs in them that spread to people.", "hold": 0.3},
  # ---- LAST TIME'S ANSWER (EP15's "Think about it": ep15/SCRIPT.md section 3, spoken form)
  {"id": "answer", "scene": "answer", "text": "First, last time's question. Why must a person keep taking T B medicine for months, even after they feel better? Some T B bacteria are still alive. Stop too early, and they can grow back, and the medicine may stop working. So people finish the whole course.",
   "sfx": [["ep09_tick", 1.0], ["ep09_tick", 1.6], ["ding", 15.6]]},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll learn three things. First, how a virus got from fruit bats to pigs. Second, how doctors solved the mystery. And third, how you can break the chain. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are a mango (Heart soft; NATURAL SOUND ONLY, no pad_wonder / pad_tension: teacher, 26 Nov 2026).
  #      The journey stops at the pigs: no person is ever shown ill; the people part is Heart's "detective" story in the news.
  {"id": "j0", "scene": "povShrink", "silent": 3.0, "sfx": [["space_warp", 0.2], ["sparkle", 2.0], ["wind", 2.6]]},
  {"id": "j1", "scene": "povTree", "soft": True, "text": "Imagine you are a ripe mango, on a tree at a pig farm in Malaysia, in nineteen ninety-eight. It's night. Below you, pigs sleep in their pens.",
   "sfx": [["wind", 0.0], ["ep08_ff", 4.0]]},
  {"id": "j2", "scene": "povBat", "silent": 2.6, "sfx": [["blade_whoosh", 0.4], ["whoosh", 1.4], ["ep05_leaf", 2.4]]},
  {"id": "j3", "scene": "povBat", "soft": True, "text": "A fruit bat lands beside you. It's a big bat called a flying fox. It nibbles you, and lets you drop!", "sfx": [["ep08_nibble", 5.85]]},
  {"id": "momo1", "scene": "povBat", "who": "momo", "text": "Hey! Don't waste food!"},
  {"id": "j4", "scene": "povFall", "silent": 2.0, "sfx": [["whoosh", 0.1], ["thud", 1.6], ["ep05_leaf", 1.8]]},
  {"id": "j5", "scene": "povLook", "soft": True, "text": "Look closer. Where the bat nibbled you, its spit has left tiny viruses. Nipah viruses. They are far too small to see.",
   "sfx": [["sparkle", 2.3], ["reveal", 6.3]], "hold": 0.6},
  {"id": "pip1", "scene": "povLook", "who": "pip", "text": "Tiny passengers!"},
  {"id": "j6", "scene": "povPig", "silent": 2.2, "sfx": [["ep07_sniff", 0.4], ["ep07_sniff", 1.1], ["footsteps", 1.5], ["ep07_sniff", 1.9]]},
  {"id": "j7", "scene": "povPig", "soft": True, "text": "A pig sniffs you, and gobbles you up! Now the virus is inside the pig. Pigs live close together, so it spreads from pig to pig.",
   "sfx": [["ep06_chomp", 1.4]]},
  {"id": "basil2", "scene": "povPig", "who": "basil", "text": "So the bat never even met the pigs!"},
  {"id": "j8", "scene": "povTruck", "silent": 2.2, "sfx": [["rumble", 0.0], ["pass_by", 1.0]]},
  {"id": "j9", "scene": "povTruck", "soft": True, "text": "Some of these pigs were sold, and taken all the way to Singapore."},
  {"id": "j10", "scene": "povGrow", "silent": 2.4, "sfx": [["space_warp", 0.1], ["reveal", 1.6], ["sparkle", 2.2]]},
  # ---- THE NEWS (CNA "Outbreak", Dec 2026; the facts from MOH 1999, CDC MMWR 1999 and WHO): a disease-detective story with case cards
  {"id": "news1", "scene": "news", "text": "Now, the news. In December twenty twenty-six, a Singapore documentary called Outbreak told how doctors here solved a mystery, in nineteen ninety-nine.", "hold": 0.4},
  {"id": "news2", "scene": "caseFile", "text": "In March nineteen ninety-nine, some workers who handled pigs from Malaysia fell ill. The doctors' first suspect was Japanese encephalitis, a virus spread by mosquitoes that bite pigs. But the tests said no. This was something new.",
   "sfx": [["ep03_stamp", 0.6], ["ep09_buzz", 7.3], ["ep03_stamp", 13.3]]},
  {"id": "pip2", "scene": "caseFile", "who": "pip", "text": "A mystery! Who's the next suspect?"},
  {"id": "news3", "scene": "newVirus", "text": "Samples were sent to a lab in the USA. It was a virus no one had seen before, and it was named Nipah. Scientists found that it lives in fruit bats, without making the bats sick.",
   "sfx": [["ep03_slide", 0.8], ["reveal", 6.0]], "hold": 0.4},
  {"id": "news4", "scene": "caseClosed", "text": "So Singapore stopped bringing in live pigs, and closed and cleaned the places where pigs were prepared for meat. After that, there were no new cases. And the virus did not spread from person to person. Case closed!",
   "sfx": [["ep03_clank", 1.0], ["ep03_stamp", 12.6], ["tada", 12.9]]},
  # ---- THE SCIENCE: textbook links, level and topic said aloud (rule 2). P3: dengue and the mosquito's life cycle; P6: habitats
  {"id": "sci1", "scene": "dengue", "text": "Now for the textbook link! Nipah came from an animal. Dengue, another virus, is carried by an animal: the Aedes mosquito. In Primary Three, you learn that dengue fever is spread by infected mosquitoes, such as Aedes aegypti.",
   "sfx": [["ep09_buzz", 7.2]]},
  {"id": "sci2", "scene": "lifeCycle", "text": "A mosquito's life cycle has four stages: egg, larva, pupa and adult. Its eggs are laid in stagnant water. A female Aedes mosquito that bites a person with dengue picks up the virus, and can later pass it on.",
   "sfx": [["ep09_plink", 2.85], ["ep09_plink", 3.4], ["ep09_plink", 4.05], ["ep09_plink", 4.6]], "hold": 0.4},
  {"id": "sci3", "scene": "wolbachia", "text": "So Singapore releases male Wolbachia mosquitoes, as you saw in Episode Nine, to cut their numbers. By October twenty twenty-six, the releases covered more than half of all homes.", "hold": 0.3},
  {"id": "sci4", "scene": "habitat", "text": "In Primary Six, you learn how people affect the environment. One example is deforestation, when forests are cut down.", "hold": 0.3},
  {"id": "sci5", "scene": "habitat", "text": "In the documentary, a doctor said most new diseases come from animals, because we destroy their habitats.", "hold": 0.4},
  {"id": "sci6", "scene": "habitat", "text": "With Nipah, pig farms had spread close to where fruit bats lived. Bats, pigs and people ended up close together, and the virus could jump.",
   "sfx": [["ep05_leaf", 1.0]]},
  {"id": "basil3", "scene": "habitat", "who": "basil", "text": "So the bats were just having dinner!"},
  # ---- REAL LIFE IN SINGAPORE
  {"id": "sg1", "scene": "sgBats", "text": "Exactly, Basil! Fruit bats live all over Singapore, in parks and even near H D B blocks. They pollinate flowers and spread seeds. Enjoy watching them, but never touch one.", "hold": 0.3},
  {"id": "sg2", "scene": "sgHabits", "text": "And here's how you can break the chain. Wash your hands with soap after touching any animal, even a pet. And every week, tip out stagnant water from flowerpot plates and pails, so mosquitoes can't breed.",
   "sfx": [["bubble", 3.4], ["splash", 7.6]]},
  # ---- TRY THIS
  {"id": "try", "scene": "try", "text": "Try this at home! Draw two chains. Chain one: fruit bat, fruit, pig, person. Chain two: stagnant water, mosquito, person. Now, with a red pencil, cut each chain where people can break it!", "hold": 0.6,
   "sfx": [["pop", 3.6], ["pop", 7.3], ["ep08_snap", 11.5]]},
  # ---- THINK ABOUT IT (answer, for EP17's opening: SCRIPT.md section 3)
  {"id": "think", "scene": "think", "text": "Think about it! A mosquito that picks up the dengue virus can't pass it on for about a week. Why not? I'll tell you the answer next time."},
  # ---- CLOSE (back to the opening image: the dropped fruit under the tree at the HDB block)
  {"id": "close", "scene": "close", "text": "So remember. Nipah came from fruit bats, through pigs. Dengue is carried by Aedes mosquitoes. And people stop these germs by breaking the chain. From one dropped fruit, to a mystery solved! Next time: more science from your world!", "hold": 0.4},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
]

spec = {"episode": "SAU EP16", "title": "The fruit bat mystery! How did a virus get from bats to people?",
        "tag": "🌏 TheOneApp, Explored · EP 16 · From animals to people",
        "intro": {"goals": [["🦇", "From fruit bats to pigs", "first"], ["🔍", "How doctors solved the mystery", "second"], ["⛓️", "How you can break the chain", "third"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every Thursday",
        "close": {"rows": [["🦇", "Nipah came from fruit bats, through pigs", "bats", 0.12, "#6d597a"],
                           ["🦟", "Dengue is carried by Aedes mosquitoes", "mosquitoes", 0.30, "#e63946"],
                           ["⛓️", "Break the chain: stop the pigs, stop the water", "chain", 0.50, "#2a9d8f"]],
                  "tease": "🌏 Next time: more science from your world!", "teaseWord": "next"},
        "kws": [["j5", "nipah", "NIPAH VIRUS", "#6d597a"], ["sci1", "dengue", "DENGUE", "#e63946"], ["sci2", "life", "LIFE CYCLE", "#3a86ff"],
                ["sci4", "deforestation", "DEFORESTATION", "#bc6c25"], ["sci5", "habitats", "HABITAT", "#2d6a4f"],
                ["sg2", "stagnant", "STAGNANT WATER", "#0077b6"]],
        "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-1] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"}, "rule 1"
j0, j1 = ids.index("ready") + 1, ids.index("news1")
assert not any(n.startswith("pad_") for s in SEG for n, _ in s.get("sfx", [])), "no music: the journey has natural sound only"
assert not any(s.get("who") for s in SEG[j0:j1] if s["scene"] in ("povGrow",)), "the POP! back is picture only"
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
for s in SEG:   # rule 3 (gentle): no deaths, no symptoms; TB / HDB spelled for Kokoro
    t = s.get("text", "").lower()
    assert not any(b in t for b in ("died", "death", "dead", "fever and", "coma", "ebola", "hiv", "sars")), ("rule 3", s["id"])
    assert "TB" not in s.get("text", "") and "HDB" not in s.get("text", ""), ("spell it T B / H D B", s["id"])

json.dump(spec, open(f"{H}/ep16_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep16_segments.json", len(SEG), "segments")

# ---- the Shorts (SHORTS_BRIEF): the episode's own words wherever possible; "new": a new sentence for the teacher's list
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "povGrow", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.3}
# Short 1 (Fri): one surprising fact: a virus got from a fruit bat to a pig without the bat ever meeting the pig (on a dropped fruit)
S1 = [{"id": "q1", "scene": "qcard", "text": "How can a virus get from a bat to a pig?", "new": True},
      ep("j0", silent=1.6, sfx=[["space_warp", 0.1], ["sparkle", 1.2]]),
      ep("j1"), ep("j2", silent=1.8, sfx=[["blade_whoosh", 0.1], ["whoosh", 0.7], ["ep05_leaf", 1.4]]), ep("j3"),
      ep("j4", silent=1.3, sfx=[["whoosh", 0.1], ["thud", 0.9]]), ep("j5"),
      ep("j6", silent=1.3, sfx=[["ep07_sniff", 0.2], ["ep07_sniff", 0.8]]), ep("j7"), WATCH, E["nyk"]]   # basil2 dropped, silent shots shorter: SCRIPT.md section 6, "if it runs over, shorten the silent shots first, then drop basil2" (it voiced at 63.8 s)
# Short 2 (Mon): a second fact: in 1999 Singapore's doctors' first suspect (a mosquito virus) was wrong; it was a new virus from fruit bats
S2 = [{"id": "q2", "scene": "qcard", "text": "In nineteen ninety-nine, Singapore's doctors had a mystery. Can you solve it?", "new": True},
      ep("news2"), ep("pip2"), ep("news3"), ep("news4"), WATCH, E["nyk"]]
for n, segs, title, kws in (("short1", S1, "From a bat to a pig, on a mango!", [["j5", "nipah", "NIPAH VIRUS", "#6d597a"]]),
                            ("short2", S2, "The 1999 virus mystery", [["news3", "nipah", "NIPAH VIRUS", "#6d597a"]])):
    json.dump({"episode": f"SAU EP16 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 2.4, "kws": kws, "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (calibrated on EP13's built timeline: Heart 2.83 words/s, soft 2.59, buddies 3.1, countdown 4.7 s)
def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.59 if s.get("soft") else 3.1 if s.get("who") else 2.83
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 2.4), ("short2", S2, 2.4)):
    t = 0; rows = []
    for s in segs:
        rows.append(f"  {int(t // 60)}:{t % 60:04.1f}  {s['id']:8s} {s['scene']}"); t += est(s)
    if name == "episode": print("\n".join(rows))
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
