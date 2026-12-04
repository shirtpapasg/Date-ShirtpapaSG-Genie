"""ep15/make_segments.py: writes ep15_segments.json, EP15 "Virus vs Bacteria! Why Won't The Doctor Give Antibiotics For A Cold?"
(TheOneApp, Explored), plus short1_segments.json (Fri: the journey, "Is every germ alive?") and short2_segments.json (Mon: antibiotics).

The teacher's "go" (4 Dec 2026: "go EP 15 & EP 16. Skip water bear and make it EP 17"). The approved script is ep15/SCRIPT.md, built as
written with two changes:
  1. LAST TIME'S ANSWER: the water bear episode moved to EP17 and EP14 stays empty, so EP15 answers EP13's Try-this question ("Which cup
     lost more water, the one in the sun or the one in the shade, and why?") with the answer row written in ep14/SCRIPT.md (0:21), and a
     new bridge line to germs (marked NEW).
  2. TRIMS (the script's own list, to keep the episode near 5:00): the P5 lungs line (lungsPath) and Pip's "They're so small!" are cut;
     the silent shots are about 0.6 s shorter each. "TB" and "BCG" are written "T B" and "B C G" so Kokoro spells them out.
Format: the EP13 kit (ep13/make_segments.py). "who": heart (default) | pip | momo | basil. "soft": Heart's BE THE THING journey voice.
Running order (handbook, 19 Nov 2026): cold open -> hook -> last time's answer -> "Today you'll learn" -> countdown -> the journey
(NATURAL SOUND ONLY, no music: teacher, 26 Nov) -> the news -> the textbook (P3) -> why it matters -> real life -> try this ->
think about it -> close -> "Now you know!".
    python3 ep15/make_segments.py      (from workspace/sau; prints an estimated running time per part)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))

SEG = [
  # ---- 0:00 COLD OPEN (silent): a school field after PE; the pupil rolls up a sleeve: a small round BCG mark on the left upper arm
  {"id": "c0", "scene": "schoolField", "silent": 3.0, "sfx": [["ep07_birds", 0.0], ["ep07_whistle", 0.4], ["footsteps", 1.4]]},
  # ---- HOOK
  {"id": "hook", "scene": "schoolField", "text": "Many of you have a small mark like this on your arm. It's from a vaccine against T B, a disease caused by a bacterium. Another vaccine protects you from measles, caused by a virus. So what's the difference? And why does it matter when you're sick?"},
  {"id": "basil1", "scene": "schoolField", "who": "basil", "text": "Aren't they both just germs?"},
  # ---- LAST TIME'S ANSWER (EP13's Try-this question; the answer row of ep14/SCRIPT.md 0:21; NEW bridge to germs)
  {"id": "answer", "scene": "answer", "text": "First, last time's question. Which cup lost more water: the one in the sun, or the one in the shade? The cup in the sun. It gained more heat, so more of its water evaporated. Today, let's look at things far too small to see: germs!",
   "sfx": [["sun_whoosh", 4.6], ["ding", 7.0]], "new_bridge": "Today, let's look at things far too small to see: germs!"},
  # ---- TODAY YOU'LL LEARN
  {"id": "welcome", "scene": "welcome", "text": "Welcome to TheOneApp, Explored! Today, you'll learn three things. First, what a bacterium is, and what a virus is. Second, how big they are. And third, why it matters when you're sick. Let's go!"},
  {"id": "ready", "scene": "countdown", "excited": True, "text": "Are you ready? Three! Two! One! Go!"},
  # ---- BE THE THING: you are a white blood cell (Heart soft; NATURAL SOUND ONLY, no pad_*: teacher, 26 Nov 2026)
  {"id": "j0", "scene": "povShrink", "silent": 3.4, "sfx": [["breath", 0.0], ["space_warp", 0.7], ["sparkle", 2.7]]},
  {"id": "j1", "scene": "povSac", "soft": True, "text": "You are a white blood cell, one of your body's defenders. You're on patrol in a tiny air sac, deep in the lungs.", "sfx": [["ep07_heart", 0.3], ["hum", 2.0]]},
  {"id": "j2", "scene": "povBreath", "silent": 2.6, "sfx": [["breath", 0.0], ["ep07_heart", 1.4]]},
  {"id": "j3", "scene": "povDrop", "soft": True, "text": "Imagine someone nearby has T B. They cough, and a tiny droplet drifts all the way down here.", "sfx": [["breath", 1.0]]},
  {"id": "j4", "scene": "povDrop", "silent": 2.4, "sfx": [["drip", 0.2], ["hum", 0.6]]},
  {"id": "j5", "scene": "povRod", "soft": True, "text": "Inside it is a tiny rod. This is a T B bacterium, a living thing made of just one cell.", "sfx": [["sparkle", 0.4]]},
  {"id": "j6", "scene": "povSplit", "soft": True, "text": "Watch. Slowly, it grows longer. Then it splits into two. A bacterium can grow and reproduce, all by itself.", "sfx": [["ep09_tick", 1.0], ["ep09_tick", 1.6], ["ep09_tick", 2.2], ["ep08_snap", 4.5]]},
  {"id": "basil2", "scene": "povSplit", "who": "basil", "text": "It made a copy of itself!"},
  {"id": "j7", "scene": "povAsleep", "soft": True, "text": "But your body's defenders gather round it and hold it still. In most people who breathe in T B bacteria, the bacteria just stay asleep, and the person doesn't get sick.", "sfx": [["hum", 0.5]]},
  {"id": "jd", "scene": "povDrop2", "silent": 2.4, "sfx": [["drip", 0.3], ["sparkle", 1.6]]},
  {"id": "j8", "scene": "povVirus", "soft": True, "text": "Now, a different droplet. These tiny balls are measles viruses. More than ten of them could line up along one T B bacterium.", "sfx": [["pop", 6.0]]},
  {"id": "j9", "scene": "povVirus", "soft": True, "text": "A virus can't grow. It can't make copies by itself. It drifts, until it gets inside a body cell."},
  {"id": "j10", "scene": "povCopy", "soft": True, "text": "Inside, the virus uses the cell's own parts to make many new viruses. Then they come out, ready to spread.", "sfx": [["bubble", 4.5], ["bubble", 5.3], ["bubble", 6.1]]},
  {"id": "momo1", "scene": "povCopy", "who": "momo", "text": "So a virus needs a cell to make more of itself!"},
  {"id": "j11", "scene": "povTrain", "soft": True, "text": "But if a vaccine has trained your body's defenders, they know these germs quickly, and can stop them before they make you very sick.", "sfx": [["chime", 2.6]], "hold": 0.2},
  {"id": "j12", "scene": "povGrow", "silent": 2.4, "sfx": [["space_warp", 0.0], ["pop", 0.5], ["ep07_birds", 0.9]]},
  # ---- THE NEWS (the CNA Insider documentary "Outbreak", December 2026; CDA)
  {"id": "news", "scene": "news", "text": "Now, the news. In December twenty twenty-six, a Singapore documentary called Outbreak showed how doctors and scientists here keep familiar germs, like T B and measles, in check. Nurses from Singapore's Communicable Diseases Agency even went to a hawker centre, to check hundreds of people for T B, so anyone with sleeping bacteria could get medicine early. And Singapore's Communicable Diseases Agency says measles cases dropped a lot after measles vaccines became compulsory for children, in nineteen eighty-five.", "hold": 0.4},
  # ---- THE SCIENCE (P3: Diversity of living things)
  {"id": "sci1", "scene": "textbook", "text": "Now for the textbook link! In Primary Three, you learn that bacteria are one of the four main groups of living things. Like other living things, they grow and reproduce. Some bacteria are harmful, but others are useful, like the ones in your body that help to break down food."},
  {"id": "basil3", "scene": "textbook", "who": "basil", "text": "So where do viruses go?"},
  {"id": "sci2", "scene": "textbook", "text": "Not in the four groups! A virus can't grow or reproduce on its own, so scientists don't count it as a living thing in the same way.", "hold": 0.2},
  # ---- WHY IT MATTERS (the antibiotics misconception, said by a buddy and answered at once)
  {"id": "pip2", "scene": "clinic", "who": "pip", "text": "So when I have a cold, I need antibiotics, right?"},
  {"id": "why1", "scene": "clinic", "text": "Not quite, Pip! Antibiotics work on bacteria, not on viruses. Colds and flu are caused by viruses, so antibiotics won't help you get better faster."},
  {"id": "why2", "scene": "clinic", "text": "T B is caused by a bacterium, so it's treated with antibiotics, taken for many months. For measles, there's no medicine that stops the virus. That's why the vaccine is the best protection."},
  # ---- REAL LIFE IN SINGAPORE
  {"id": "sg1", "scene": "sgVaccine", "text": "That little mark is from the B C G vaccine. In Singapore, babies get it soon after birth, to help protect them from T B. Measles vaccines come at one year old, and a few months later. Ask a grown-up to show you your Child Health Booklet."},
  {"id": "sg2", "scene": "sgCanteen", "text": "And here's what you can do. Cover your cough with a tissue. Wash your hands with soap before you eat. And if you feel unwell, wear a mask and see a doctor.", "sfx": [["cough", 1.2], ["ep07_flow", 3.9], ["ep06_squish", 4.78], ["ep06_squish", 5.3]]},
  {"id": "momo2", "scene": "sgCanteen", "who": "momo", "text": "Soap before recess!", "hold": 0.2},
  # ---- TRY THIS
  {"id": "try", "scene": "try", "text": "Try this at home! If a measles virus were as big as a peppercorn, a T B bacterium would be as long as a stick of chalk. And a white blood cell? As big as a beach ball! Line them up, and see the difference.", "hold": 0.5, "sfx": [["ep08_hop", 10.66]]},
  # ---- THINK ABOUT IT (answer: SCRIPT.md section 3, for EP16's opening)
  {"id": "think", "scene": "think", "text": "Think about it! T B medicine is taken for many months. So why must a person keep taking it, even after they feel better? I'll tell you the answer next time.", "hold": 0.2},
  # ---- CLOSE
  {"id": "close", "scene": "close", "text": "So remember. A bacterium is a living thing: it grows and splits in two by itself. A virus is much smaller, and can only make copies inside a body cell. Antibiotics work on bacteria, not viruses. From one little mark on your arm, to the tiniest germs inside you! Next time: more science from your world!", "hold": 0.2, "sfx": [["ep08_snap", 4.11]]},
  {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"},
]

spec = {"episode": "SAU EP15", "title": "Virus vs bacteria! Why won't the doctor give antibiotics for a cold?",
        "tag": "🌏 TheOneApp, Explored · EP 15 · Virus vs bacteria",
        "intro": {"goals": [["🔬", "Bacterium or virus?", "first"], ["📏", "How big are they?", "second"], ["💊", "Why it matters when you're sick", "third"]]},
        "next": ["NEXT TIME", "More science from", "your world! 🌏"], "endChip": "🌏 TheOneApp, Explored · a new episode every Thursday",
        "close": {"rows": [["🦠", "A bacterium grows and splits in two", "bacterium", 0.12, "#2a9d8f"],
                           ["🔬", "A virus copies only inside a cell", "virus", 0.30, "#7209b7"],
                           ["💊", "Antibiotics work on bacteria, not viruses", "antibiotics", 0.50, "#e63946"]],
                  "tease": "🌏 Next time: more science from your world!", "teaseWord": "next"},
        "kws": [["j1", "air", "AIR SAC", "#ef476f"], ["j5", "bacterium", "BACTERIUM", "#2a9d8f"], ["j6", "reproduce", "REPRODUCE", "#3a86ff"],
                ["j8", "viruses", "VIRUS", "#7209b7"], ["why1", "antibiotics", "ANTIBIOTICS", "#e63946"], ["sg1", "vaccine", "VACCINE", "#06a77d"]],
        "segments": SEG, "outro": 4.2}

# ---- checks: the teacher's rules the kit can test
ids = [s["id"] for s in SEG]
assert len(ids) == len(set(ids)), "duplicate ids"
assert SEG[-1] == {"id": "nyk", "scene": "nyk", "excited": True, "text": "Now you know!"}, "rule 1"
j0, j1 = ids.index("ready") + 1, ids.index("news")
assert not any(n.startswith("pad_") for s in SEG for n, _ in s.get("sfx", [])), "no music: the journey has natural sound only"
for sid, w, *_ in spec["kws"]:
    assert w in next(s for s in SEG if s["id"] == sid)["text"].lower(), (sid, w)
for _, _, w, *_ in spec["close"]["rows"]:
    assert w in next(s for s in SEG if s["id"] == "close")["text"].lower(), w
for _, _, w in spec["intro"]["goals"]:
    assert w in next(s for s in SEG if s["id"] == "welcome")["text"].lower(), w
for s in SEG:
    assert "TB" not in s.get("text", "") and "BCG" not in s.get("text", ""), ("spell it T B / B C G", s["id"])

json.dump(spec, open(f"{H}/ep15_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote ep15_segments.json", len(SEG), "segments")

# ---- the Shorts (SHORTS_BRIEF): the episode's own words; "new": a new sentence for the teacher's list
E = {x["id"]: x for x in SEG}
def ep(i, **kw): d = dict(E[i]); d.pop("hold", None); d.pop("shots", None); d.update(kw); return d
WATCH = {"id": "watch", "scene": "povGrow", "text": "Watch the full episode on TheOneApp, Explored.", "hold": 0.3}
# Short 1 (Fri): a bacterium grows and splits by itself; a virus is far smaller and copies only inside a body cell
S1 = [{"id": "q1", "scene": "qcard", "text": "Is every germ alive?", "new": True},
      ep("j0", silent=2.4, sfx=[["breath", 0.0], ["space_warp", 0.5], ["sparkle", 1.9]]),
      ep("j5"), ep("j6"),                        # basil2 left out: the script's rule for a Short over 60 s (shorten the silent shot, then drop basil2)
      ep("j8", text="These tiny balls are measles viruses. More than ten of them could line up along one T B bacterium.", new_cut=True),
      ep("j9"), ep("j10"), ep("momo1", hold=0.3), WATCH, E["nyk"]]
# Short 2 (Mon): antibiotics work on bacteria, not on viruses; colds and flu are caused by viruses
S2 = [{"id": "q2", "scene": "qcard", "text": "Why won't the doctor give you antibiotics for a cold?", "new": True},
      ep("pip2"), ep("why1"), ep("why2", hold=0.3), ep("sg2"), ep("momo2", hold=0.3), WATCH, E["nyk"]]
for n, segs, title, kws in (("short1", S1, "Is every germ alive?", [["j5", "bacterium", "BACTERIUM", "#2a9d8f"], ["j8", "viruses", "VIRUS", "#7209b7"]]),
                            ("short2", S2, "Why no antibiotics for a cold?", [["why1", "antibiotics", "ANTIBIOTICS", "#e63946"]])):
    json.dump({"episode": f"SAU EP15 {n}", "title": title, "tag": "🌏 TheOneApp, Explored", "outro": 2.4, "kws": kws, "segments": segs},
              open(f"{H}/{n}_segments.json", "w"), indent=1, ensure_ascii=False); print("wrote", n, len(segs), "segments")

# ---- estimated running time (EP13's built rates: Heart 2.83 words/s, soft 2.59, buddies 3.1, countdown 4.7 s)
def est(s):
    if s.get("silent"): return s["silent"]
    if s["scene"] == "countdown": return 4.7
    if s["id"] == "nyk": return 0.7
    w = len(s["text"].split()); r = 2.59 if s.get("soft") else 3.1 if s.get("who") else 2.83
    return max(1.3, w / r) + s.get("hold", 0)
for name, segs, outro in (("episode", SEG, 4.2), ("short1", S1, 2.4), ("short2", S2, 2.4)):
    t = 0
    for s in segs: t += est(s) + 0.7
    print(f"{name}: about {int((t + outro) // 60)}:{(t + outro) % 60:04.1f} (estimate, incl. the end card)")
