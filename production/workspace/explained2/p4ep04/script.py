"""script.py: P4 EP4 "TheOneApp, Explained", "The Prickly Patient" (Plants With Superpowers): the APPROVED script v2.1
(../p4/p4_ep04_script.md; the teacher approved it with all 25 recommendations, 28 Nov 2026) as data.
THIS BUILD IS THE SAMPLE ONLY (the teacher, 28 Nov 2026: "animate a small segment"): the cold open (c101-c110) and the title slam (t150),
0:00 to just after the title, so the teacher can judge the NEW CUT-ONLY CAMERA (vault House-Rules: still framings, instant hard cuts to
whoever speaks, two-shots, one wide, no pans / drifts / push-ins), Spike's voice A and the doctor costumes before the full build.
Every spoken line is word for word as in the script's beat table (section 5); the holds are its silent rows.
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name).
Speakers: heart, pip, basil, momo, glitch, spike (Spike = voice A, make_voice.py)."""
import re
H, P, B, M, G, S = "heart", "pip", "basil", "momo", "glitch", "spike"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used (no chant in P4); make_voice imports them
PRON = {}
D = {"pre": .45, "post": .35}
def o(**k): return {**D, **k}

SEQ1 = [
 # ---- cold · THE PROBLEM: a prickly patient, and a robot with tape (a voice in the first second)
 ("scene", "cold"), ("wait", .15),
 ("say", "c101", S, "Doctor, my family loves me too much!", {"pre": .1, "post": .3, "kw": [["ding", "doctor"]]}),
 ("say", "c102", B, "Doctor Basil is in. I'm an expert at plants.", o(pre=.3, kw=[["button", "expert"]])),
 ("say", "c103", H, "Basil got his coat five minutes ago.", o(pre=.35, post=.4)),
 ("say", "c104", S, "They water me every day. They keep me in the dark bathroom. And someone taped plastic leaves on me!",
  o(pre=.3, kw=[["inWater", "water"], ["inDark", "dark"], ["leaves4", "and"]])),
 ("mark", "turn"), ("wait", .5), ("mark", "koo"), ("wait", .7),      # hold 1.2 s: all three turn to GLITCH; the pigeon's KOO!
 ("say", "c106", G, "...Not me.", o(pre=.1, post=.2)),
 ("say", "c107", M, "But WHY are you holding the tape?", o(pre=.3)),
 ("say", "c108", G, "Correction. Leaf blade: not found. Leaf stalk: not found. No leaves, no food. So I installed some.",
  o(pre=.3, kw=[["blade", "blade"], ["stalk", "stalk"], ["nofood", "no"], ["installed", "so"]])),
 ("say", "c109", B, "To be fair, Spike, you don't look like a plant. You look like a cucumber with opinions.", o(pre=.4, post=.1, kw=[["cucumber", "you", 1]])),
 ("mark", "rim"), ("wait", 1.4),                                    # rimshot 1; Pip laughing (the reaction cut)
 ("say", "c110", S, "I AM a plant, thank you!", o(pre=.1, post=.5, kw=[["hop", "plant"]])),
 # ---- title · the title slam (THE PRICKLY / PATIENT! on a clinic clipboard chart)
 ("scene", "title"), ("mark", "title"),
 ("say", "t150", H, "The Prickly Patient!", {"pre": .35, "post": .9}),
 ("wait", .3),
]
# PACING (as EP3): a buddy or guest line with two or more sentences keeps .38 s between its sentences
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G, S) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G, S)})
