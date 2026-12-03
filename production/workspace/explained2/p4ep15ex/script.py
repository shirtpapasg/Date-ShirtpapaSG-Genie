"""script.py: P4 EP15 "How Are Shadows Formed? Light Travels in Straight Lines | P4 Science", the thirteenth new-style "TheOneApp,
Explained" episode (script about 4:10 before the key-word pops and the card holds). Built line for line from the build-ready script v3
(vault Plans/videos/P4-new/p4_ep15_explained_script.md, 30 Nov 2026: + the spot-the-mistake beat, Basil's notes; v3: the four Mark Sentence
cards SPREAD through the episode: card 1 after the ZOOM IN!, cards 2 and 3 after the side by side, card 4 after the answer; all four read by
Pip (the script's reader); each card opens with his own "Say it with me!" (the brief: one per card)).
Modelled on P4 EP14 Explained (../p4ep14ex): the same hook, pick, ZOOM IN!, ride, side by side, spot the mistake, answer, Mark Sentence
cards and close, the key-word shelf. NO GLITCH; no costumes; no guest. Every line is the script's.
THE SHELF AND THE READ-ALONG are the 15B spelling list (TheOneApp spell-words.js), no. 15's six pairs verbatim (Heart's clips already in
spell.pack): SHADOW, STRAIGHT LINES, BLOCKED, OPAQUE, TRANSLUCENT, TRANSPARENT, in the order first said or shown (SHADOW pops at the pick,
"the darkest shadow", as EP12 popped MASS: the shelf is hidden in the hook; OPAQUE, TRANSLUCENT, TRANSPARENT pop as their small bracketed
labels appear in the side by side). The script's read-along named four (STRAIGHT LINES, BLOCKED, DARK SHADOW, FAINT SHADOW: not in the
list); the shelf, the read-along and the comb are one list of six (the brief), so the read-along reads all six.
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name)."""
import re
H, P, B, M, G = "heart", "pip", "basil", "momo", "glitch"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used; make_voice imports them
PRON = {}
D = {"pre": .45, "post": .35}
def o(**k): return {**D, **k}

RIDE = {"speed": .88, "soft": True, "gap": .6}
slug = lambda w: re.sub(r"[^a-z]+", "_", w.lower()).strip("_")
def kwrecap(words):
    out = [("scene", "kwrecap"), ("say", "h860", H, "Let's read today's key words together! Ready?", {"pre": .7, "post": .5})]
    for w in words:
        k = slug(w); pr = {"pron": {"Opaque.": "Oh-pake."}} if w == "Opaque" else {}   # P3 EP11: Kokoro's own "opaque" came out "oh-pack"; "oh-pake" decodes as opaque
        out += [("say", "hk_" + k, H, w + ".", {"pre": 0, **pr}), ("unison", "uk_" + k, w + ".", {"pre": .25, "post": .4, "quiet": True, **pr})]
    return out + [("say", "h864", H, "Well done!", {"pre": .2, "post": .7})]
NYK = [("scene", "nyk"),
 ("unison", "u1300", "Say it with us!", {"pre": .7}), ("wait", .8),
 ("say", "h1304a", H, "Ready?", {"pre": 0}),
 ("say", "h1304o", H, "One!", {"pre": .45}),
 ("say", "h1304t", H, "two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 ("wait", 4.0)]
KEYWORDS = ["Shadow", "Straight lines", "Blocked", "Opaque", "Translucent", "Transparent"]   # = the 15B spelling list (TheOneApp spell-words.js), in the order first said or shown: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v3): its own "Say it with me!", then the card read by Pip, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", P, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, P, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE HOOK: the void deck wall at night, lit by a torch; a shadow bird flaps across it; WHY DOES A SHADOW FORM?
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "A shadow bird!", {"pre": .1, "post": .3, "kw": [["bird", "bird"]]}),
 ("say", "h002", H, "Why does a shadow form?", o(pre=.5, post=.2, kw=[["why0", "why"]])),
 # ---- the quick trio beat (no GLITCH): Momo's shadow bunny (BOING!); Basil's "dragon" (ROAR!) is just a lizard
 ("say", "p001", M, "Look! A bunny!", o(pre=.4, kw=[["bunny", "bunny"]])),
 ("say", "p002", B, "And here's a fearsome dragon. ROAR!", o(pre=.5, kw=[["roar", "roar"]])),
 ("say", "p003", P, "Um... that's a lizard, Basil.", o(pre=.5, post=.4)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's find out how shadows are formed.", o(pre=.5, post=.5)),
 # ---- the one pick: which makes the darkest shadow? 1 the wooden board, 2 tracing paper, 3 clear glass (SHADOW pops)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A wooden board, tracing paper, and clear glass. Which makes the darkest shadow?", o(pre=.5, post=2.6, kw=[["c1", "wooden"], ["c2", "tracing"], ["c3", "clear"], ["kwshadow", "shadow"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Momo 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. The wooden board. Wood blocks all the light. Obviously.", o(pre=.2)),
 ("say", "p102", M, "Two! Tracing paper! It's thin and floppy!", o(pre=.45)),
 ("say", "p103", P, "Three. Clear glass. It's thick and heavy.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive along the torch beam: STRAIGHT LINES, an object BLOCKS the light, behind it a SHADOW forms;
 #      Momo: why doesn't it bend round?; BLOCKED (completely or partially); Basil: is a shadow my reflection?
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive along the torch beam
 ("say", "z102", H, "Light travels in straight lines.", o(pre=.4, post=2.4, term=["straight lines"], kw=[["kwstr", "straight"]])),
 ("say", "z103", H, "When an object is in the way, it blocks the light.", o(pre=.6, kw=[["zobj", "object"], ["zblocks", "blocks"]])),
 ("say", "z104", H, "Behind it, where the light cannot reach, a shadow forms.", o(pre=.6, kw=[["behind", "behind"], ["zshadow", "shadow"]])),
 ("say", "z105", M, "But WHY doesn't the light just bend round?", o(pre=.5)),
 ("say", "z106", H, "Light travels in straight lines. It cannot curve round the paw.", o(pre=.5, kw=[["zstr2", "straight"], ["curve", "curve"]])),
 ("say", "z107", H, "A shadow is formed when light is completely or partially blocked by an object.", o(pre=.6, post=2.2, term=["blocked"], kw=[["completely", "completely"], ["kwblk", "blocked"]])),
 ("say", "z108", B, "So is a shadow my reflection?", o(pre=.5)),
 ("say", "z109", H, "No! A reflection is light bouncing back. A shadow is where light is blocked.", o(pre=.5, kw=[["zrefl", "reflection"], ["zsh2", "shadow"]])),
 # ---- MARK SENTENCE CARD 1 of 4 (v3: after the ZOOM IN!); Pip reads it
 *card(1, "m101", "A shadow is formed when light is completely or partially blocked by an object."),
 # ---- THE RIDE ON A RAY OF TORCH LIGHT (camera move 2): shrink onto one ray; no steering (ZOOM!); the rays beside them hit Momo's paw and
 #      stop (BONK!); their ray skims past the paw's edge to the wall (DING!); the dark patch behind: the shadow, the shape of the paw; POP!
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop onto a ray of torch light, everyone, and shrink!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the ray
 ("say", "r102", P, "Um... can we steer?", o(pre=.4)),
 ("say", "r103", H, "No steering. Light travels in a straight line.", o(pre=.5, kw=[["rstr", "straight"]], **RIDE)),
 ("say", "r104", B, "Look! Those rays hit Momo's paw and stopped!", o(pre=.45, kw=[["rpaw", "paw"]])),
 ("say", "r105", H, "Our ray just misses the paw, and flies on to the wall.", o(pre=.5, kw=[["misses", "misses"], ["rwall", "wall"]], **RIDE)),
 ("say", "r106", M, "We're on the wall! Behind us, it's dark!", o(pre=.45, kw=[["rdark", "dark"]])),
 ("say", "r107", H, "No rays reach that patch. That's the shadow.", o(pre=.5, kw=[["patch", "patch"], ["rshadow", "shadow"]], **RIDE)),
 ("say", "r108", P, "It's the shape of Momo's paw! POP!", o(pre=.5, post=.5, kw=[["shape", "shape"], ["pop", "pop"]])),
 # ---- SIDE BY SIDE: three shadows from one torch: the WOODEN BOARD (dark, opaque), TRACING PAPER (faint, translucent), CLEAR GLASS (very
 #      faint, transparent); Pip; the STRAIGHT TUBE vs the BENT TUBE; STRAIGHT LINES
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, three shadows, side by side.", o(pre=.2)),
 ("say", "s102", H, "The wooden board blocks all the light. Its shadow is dark.", o(pre=.5, post=.9, kw=[["kwopq", "wooden"], ["sdark", "dark"]])),
 ("say", "s103", H, "Tracing paper lets some light through. Its shadow is faint.", o(pre=.5, post=.9, kw=[["kwtrl", "tracing"], ["sfaint", "faint"]])),
 ("say", "s104", H, "Clear glass lets most light through. Its shadow is very faint.", o(pre=.5, post=.9, kw=[["kwtrp", "clear"], ["svfaint", "very"]])),
 ("say", "s105", P, "Um... so even glass makes a tiny shadow!", o(pre=.5)),
 ("say", "s106", H, "One more test. A torch through a straight tube, and a bent tube.", o(pre=.5, kw=[["stube", "straight"], ["btube", "bent"]])),
 ("say", "s107", M, "Light comes out of the straight one. None from the bent one!", o(pre=.5, kw=[["sout", "out"], ["snone", "none"]])),
 ("say", "s108", H, "Light travels in straight lines. It can't follow the bend.", o(pre=.5, post=.4, kw=[["sstr", "straight"], ["sbend", "bend"]])),
 # ---- MARK SENTENCE CARDS 2 and 3 of 4 (v3: after the side by side); Pip reads them
 *card(2, "m102", "Light travels in straight lines."),
 *card(3, "m103", "An object that lets some light through makes a faint shadow."),
 # ---- SPOT THE MISTAKE (v2): Basil's MY NOTES easel, one mistake ("A shadow forms on the same side as the torch."); cross your arms (the
 #      ring); the words struck through in red, "behind the object, away from the torch" written under them in green (Momo says why); Basil
 #      shy; Pip reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: light travels in straight lines.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: a shadow forms on the same side as the torch.", o(pre=.6, kw=[["l2", "two"], ["side", "side"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", M, "Light can't reach behind your paws. That's where the shadow is!", o(pre=.2, kw=[["strike", "light"], ["fixw", "behind"]])),
 ("say", "n105", B, "Oops. My dragon was behind my paws!", o(pre=.5)),
 ("say", "n106", P, "A shadow is formed when light is completely or partially blocked by an object.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Basil +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which makes the darkest shadow? Number one: the wooden board!", o(pre=.2, kw=[["one", "one"]])),
 ("say", "a102", H, "It blocks all the light, so no light reaches its shadow.", o(pre=.6, kw=[["ablocks", "blocks"], ["ashadow", "shadow"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "So thin and floppy doesn't mean dark!", o(pre=.5)),
 ("say", "a105", B, "And my dragon was very dark. Very fearsome.", o(pre=.5, post=1.3, kw=[["adragon", "dragon"]])),   # post: ROAR! after the line, in the gap
 # ---- MARK SENTENCE CARD 4 of 4 (v3: after the answer); Pip reads it
 *card(4, "m104", "An object that blocks all the light makes a dark shadow."),
 # ---- THE CLOSE (the P3 ritual)
 ("scene", "home"), ("wait", .2),
 ("say", "c901", H, "Tell someone at home!", o(pre=.2, post=.5)),
 *kwrecap(KEYWORDS),
 *NYK,
]
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G)})
