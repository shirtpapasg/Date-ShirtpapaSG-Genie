"""script.py: P4 EP3, the FIRST new-style "TheOneApp, Explained" episode, "Parts of a Leaf: Blade, Stalk, Veins, Edge" (about 5:00; the
teacher approved the one-page outline, all six choices "yes", 29 Nov 2026: vault Plans/videos/P4-new/p4_ep03_explained_outline.md).
THIS BUILD IS THE HOOK TEST CLIP ONLY (0:00-0:26): the 5-s hook (the backlit leaf, "WHOSE LEAF?", Heart's question in the first second),
the one GLITCH tape gag, Heart's welcome. Staged shots (../kit/stage.js). The rest of the episode comes from ../p4ep03lab/ (THE LAB) and
the outline's close after the teacher's OK of this clip.
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name)."""
import re
H, P, B, M, G = "heart", "pip", "basil", "momo", "glitch"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used; make_voice imports them
PRON = {}
D = {"pre": .45, "post": .35}
def o(**k): return {**D, **k}

SEQ1 = [
 # ---- 0:00 THE HOOK: the question with a striking picture (a voice in the first second)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "This leaf fell on our desk.", {"pre": .1, "post": .1}),
 ("say", "h002", H, "Which plant did it come from?", o(pre=.75, post=.2, kw=[["which", "which"]])),
 # ---- 0:05 THE ONE GLITCH GAG: he scans colour and size, tapes it onto the mango tree, and takes it off again
 ("mark", "skr"), ("wait", 1.0),                                       # SKRRRITCH! GLITCH rolls in (cut on the action)
 ("say", "g001", G, "Green. Big. Mango tree.", o(pre=.2, gap=.25)),
 ("mark", "tape"), ("wait", 1.1),                                      # INSERT: the leaf slapped onto the mango trunk (SKRITCH!)
 ("say", "g002", P, "Um... you can't just tape it on!", o(pre=.2)),
 ("say", "g003", B, "And it's not even a mango leaf.", o(pre=.45)),
 ("say", "g004", G, "...Removing tape.", o(pre=.5, post=.2)),
 ("mark", "peel"), ("wait", 1.0),                                      # SKRITCH! he peels it off and rolls away
 # ---- 0:18 WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's read this leaf like a scientist.", o(pre=.5, post=.8)),
]
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G)})
