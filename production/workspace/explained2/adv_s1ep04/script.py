"""script.py: TheOneApp, ADVENTURE, Season 1 EP4 "The Prickly Patient" (the pilot): THE ~30 s TEST CLIP ONLY (1 Dec 2026).
The series rule (vault Plans/videos/Adventure/README.md): a one-page outline (approved: the teacher's "ok", 1 Dec 2026) -> a ~30 s test
clip (THIS build) -> the full build; the teacher's OK locks each step. This build is the opening of the pilot, 0:00 to the title slam,
from the pilot script (vault Plans/videos/Adventure/s1_ep04_prickly_patient_script.md, cut from the approved P4 EP4 story script v2.1).
Changes from the story script's cold open, all from the approved outline (pilot_outline.md; plan questions 1, 4, 5, 6):
  - plain buddies (no doctor coats): c103 is "Basil has been a doctor for five minutes." (was "Basil got his coat five minutes ago.");
  - the hook frame: WHO TAPED THESE ON? and DING! in the first frame, Spike's voice in the first second;
  - c109 is the outline's short form: "You look like a cucumber with opinions.";
  - two long lines are split at a sentence break so every line is under 8 s and a cut can fall between them (cuts only between lines):
    c104 -> c104a / c104b (the leaves close-up), c108 -> c108a (his USING LOG panel) / c108b (GLITCH, proud) / c108c (the 2 s flashback). The words are unchanged.
SEQ items: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name).
Speakers: heart, pip, basil, momo, glitch, spike (Spike = voice A, make_voice.py)."""
import re
H, P, B, M, G, S = "heart", "pip", "basil", "momo", "glitch", "spike"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used; make_voice imports them
PRON = {}
D = {"pre": .45, "post": .35}
def o(**k): return {**D, **k}
KEYWORDS = []   # Adventure has no key-word shelf and no read-along

SEQ1 = [
 # ---- 0:00 THE HOOK (5 s): Spike on the Help Desk, leaning in his glossy blue pot of soggy soil, three plastic leaves taped on, one tape end
 #      flapping; WHO TAPED THESE ON? and DING! (he bumps the desk bell) in the first frame; his voice in the first second
 ("scene", "cold"), ("wait", .15),
 ("say", "c101", S, "Doctor, my family loves me too much!", {"pre": .1, "post": .3, "kw": [["ding", "doctor"]]}),
 ("say", "c102", B, "Doctor Basil is in. I'm an expert at plants.", o(pre=.35, kw=[["expert", "expert"]])),
 ("say", "c103", H, "Basil has been a doctor for five minutes.", o(pre=.45, post=.4)),
 ("say", "c104a", S, "They water me every day. They keep me in the dark bathroom.", o(pre=.45, kw=[["inWater", "water"], ["inDark", "dark"]])),
 ("say", "c104b", S, "And someone taped plastic leaves on me!", o(pre=.5, post=.3, kw=[["leaves4", "taped"]])),
 # ---- 0:18 THE VILLAIN: all three turn to GLITCH (the pigeon: KOO!), the tape roll in his arms, LEAF RETURN SERVICE on his screen
 ("mark", "turn"), ("wait", .5), ("mark", "koo"), ("wait", .7),
 ("say", "c106", G, "...Not me.", o(pre=.1, post=.25)),
 ("say", "c107", M, "But WHY are you holding the tape?", o(pre=.45)),
 ("say", "c108a", G, "Correction. Leaf blade: not found. Leaf stalk: not found.", o(pre=.45, kw=[["blade", "blade"], ["stalk", "stalk"]])),
 ("say", "c108b", G, "No leaves, no food.", o(pre=.5, kw=[["nofood", "no"]])),
 ("say", "c108c", G, "So I installed some.", o(pre=.5, kw=[["installed", "installed"]])),
 # ---- 0:32 THE STAKE: the cucumber (rimshot), and Spike's hop
 ("say", "c109", B, "You look like a cucumber with opinions.", o(pre=.5, post=.1, kw=[["cucumber", "cucumber"]])),
 ("mark", "rim"), ("wait", 1.3),
 ("say", "c110", S, "I AM a plant, thank you!", o(pre=.1, post=.5, kw=[["hop", "plant"]])),
 # ---- ~0:40 THE TITLE SLAM: THE PRICKLY PATIENT! on a clinic clipboard, with the TheOneApp, Adventure card
 ("scene", "title"), ("mark", "title"),
 ("say", "t150", H, "The Prickly Patient!", {"pre": .35, "post": 1.2}),
 ("wait", .6),
]
# PACING (as EP3): a buddy or guest line with two or more sentences keeps .38 s between its sentences
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G, S) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G, S)})
