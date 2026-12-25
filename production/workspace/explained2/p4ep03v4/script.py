"""script.py: P4 EP3 "The Case of the Mystery Leaf", script v3 (29 Nov 2026), THE v4 TEST CLIP ONLY (phase 1 of 2: the teacher OKs the new
script and the new shot method before the full build). Two pieces of the v3 script (../p4/p4_ep03_script.md; the vault's
Plans/videos/P4-new/p4_ep03_script.md), word for word:
  1. the cold open, c101-c105 (the leaf with no owner, GLITCH rolls in with his tape, the taped mango leaf on Momo's pandan, SKRITCH!),
  2. a one-second bridge card, then the new ZOOM IN! beat: z701 (Basil: "ZOOM IN!"), z702 (Basil: the leaf blade), z703 (Pip: the leaf stalk), z704 (Heart: stem vs
     leaf stalk), z706 (Momo: the main vein), z708 (Basil: the edge).
Filmed with the NEW SHOT METHOD (STAGED shots, kit/stage.js): every shot is composed, not cropped; cuts only in the gaps between lines.
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name)."""
import re
H, P, B, M, G = "heart", "pip", "basil", "momo", "glitch"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used (no chant in P4); make_voice imports them
PRON = {}
D = {"pre": .45, "post": .35}
def o(**k): return {**D, **k}

SEQ1 = [
 # ---- cold · THE PROBLEM: a leaf with no owner, and a robot with sticky tape (a voice in the first second)
 ("scene", "cold"), ("wait", .15),
 ("say", "c101", B, "A leaf with no owner. Finally, a case for Detective Basil!", {"pre": .1, "post": .3, "kw": [["cap", "finally"]]}),
 ("wait", .2), ("mark", "skr"), ("wait", 1.0),                       # hold 1.0 s: GLITCH rolls in, SKRRRITCH! (a cut on the action)
 ("say", "c103", G, "Fallen leaf detected. Colour: green. Size: big. Owner: the mango tree.", o(pre=.3, gap=.2, kw=[["owner", "owner"]])),
 ("say", "c104", M, "Wait. Did you tape a mango leaf onto my pandan?", o(pre=.35)),
 ("mark", "pandan"), ("wait", 1.1),                                  # hold 1.1 s: INSERT, the taped mango leaf on the pandan
 ("say", "c105", G, "Correct. Thirty-one leaves returned.", o(pre=.3, post=.2, kw=[["rip", "thirty-one"]])),
 ("mark", "react"), ("wait", 1.3),                                   # REACTION (silent): Pip and Momo, horrified (a two-shot reaction)
 # ---- bridge · a one-second card (the test clip jumps to the middle of the episode)
 ("scene", "later"), ("mark", "later"), ("wait", 1.1),
 # ---- zoom · ZOOM IN! (Dr Binocs style: the leaf big on a plain backdrop, one part at a time, red traces on the lines)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z701", B, "Then we read the leaf, part by part. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                    # CAMERA MOVE 1 of 2: through the magnifier to the leaf
 ("say", "z702", B, "This flat, wide part is the leaf blade. It's usually the biggest part.", o(pre=.3, kw=[["blade", "blade"]])),
 ("say", "z703", P, "This short stalk is the leaf stalk. It attaches the leaf to the stem.", o(pre=.35, kw=[["stalk", "leaf", 1], ["stem", "stem"]])),
 ("say", "z704", H, "The stem belongs to the plant. The leaf stalk belongs to the leaf.", o(pre=.5, kw=[["plant", "plant"], ["leafst", "leaf", 1]])),
 ("say", "z706", M, "This line down the middle is the main vein. It starts at the leaf stalk.", o(pre=.45, kw=[["main", "main"], ["starts", "starts"]])),
 ("say", "z708", B, "And all the way round the leaf blade is its edge.", o(pre=.45, post=1.2, kw=[["round", "round"], ["edge", "edge"]])),
]
# PACING (as EP3): a buddy line with two or more sentences keeps .38 s between its sentences
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G)})
