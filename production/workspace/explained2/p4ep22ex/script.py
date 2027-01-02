"""script.py: P4 EP22 "Expansion and Contraction: Expand, Contract, Melt | How Does Hot Water Open a Stuck Lid? | P4 EP22", the twentieth
new-style "TheOneApp, Explained" episode and the sixth with the cold open. Built line for line from the build-ready script v6 (vault
Plans/videos/P4-new/p4_ep22_explained_script.md, 30 Nov 2026): v4 the cold open (the Help Desk by day: Basil stands Momo's stuck kaya jar
upside down with its metal lid in a bowl of ice water, adding an ice cube, sure that "heat makes things shrink, so cold makes them bigger";
Momo and Pip come in (Momo: "My toast is waiting!"; Pip doubts); Heart: "Hello, I'm Heart! Hmm... how can hot water open a stuck lid? Let's
investigate!") replaces the hook, the trio beat and the welcome; THE PAYOFF before "Tell someone at home!" (Basil's own stuck jam jar
lid-down in hot tap water, then opened with a cloth: "So THAT's how!"). v6: the four Mark Sentence cards each ALONE (card 1 after the
ride, card 2 in the side by side straight after "Heat can also change the state of matter.", card 3 after the ice / water / steam steps,
card 4 after the answer), all read by Basil, each opening with his own "Say it with me!". v5: the like and subscribe line after "Now you know!".
The spot the mistake: Pip's notes ("Roads have gaps so they can contract on hot days." -> "expand"), a different misconception from the
cold open's (heat makes things shrink).
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "heat" (Heat Wave: heat = P4 EP18-22). NO GLITCH; no
costumes; no guest; the buddies wear no items (Pip has no goggles: House-Rules overrides the script's goggles).
THE SHELF AND THE READ-ALONG are the P4 list 22 spelling comb (TheOneApp spell-words.js), five pairs verbatim from the old no. 22 comb:
EXPAND (z104), EXPANSION (z105), CONTRACT and CONTRACTION (z109), MELT (s105), in the order first said.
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
        k = slug(w)
        out += [("say", "hk_" + k, H, w + ".", {"pre": 0}), ("unison", "uk_" + k, w + ".", {"pre": .25, "post": .4, "quiet": True})]
    return out + [("say", "h864", H, "Well done!", {"pre": .2, "post": .7})]
NYK = [("scene", "nyk"),
 ("unison", "u1300", "Say it with us!", {"pre": .7}), ("wait", .8),
 ("say", "h1304a", H, "Ready?", {"pre": 0}),
 ("say", "h1304o", H, "One!", {"pre": .45}),
 ("say", "h1304t", H, "two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 # the teacher, 30 Nov ("yes, add the subscribe line", then "do some amazing animation for the like and subscribe line too"): one Heart line to
 #   the grown-ups under the shared LIKE / bell / SUBSCRIBE beat (../subscribe_end.js, ../SUBSCRIBE.md)
 ("say", "h1306", H, "Grown-ups, if this helped, like and subscribe for the next adventure!", {"pre": 2.0, "post": .3, "kw": [["klike", "like"], ["ksub", "subscribe"]]}),
 ("wait", 2.6)]
KEYWORDS = ["Expand", "Expansion", "Contract", "Contraction", "Melt"]   # = P4 spelling list 22 (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v6): Basil's own "Say it with me!", then the card read by Basil, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", B, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, B, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN (v4): the Help Desk by day; Momo's stuck kaya jar stands upside down, its metal lid in a bowl of ice water; Basil
 #      holds one more ice cube (his sitting painting: the cube between his paws); HOW CAN HOT WATER OPEN IT? and CLUNK! from the first
 #      frame; Basil says what and why (his wrong idea: heat makes things shrink, so cold makes them bigger); Momo and Pip come in; Heart arrives
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Ice bath for the lid! Heat makes things shrink, so cold makes them bigger. Obviously.", {"pre": .2, "post": .3, "kw": [["oice", "ice"], ["oshrink", "shrink"]]}),
 ("say", "o002", M, "Basil, what are you doing? My toast is waiting!", o(pre=.5, kw=[["otoast", "toast"]])),
 ("say", "o003", P, "Um... ice? Really?", o(pre=.45, post=.3)),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h004", H, "Hello, I'm Heart! Hmm... how can hot water open a stuck lid? Let's investigate!", o(pre=.3, post=1.0, kw=[["hlid", "lid"], ["hinv", "investigate"]])),
 # ---- the one pick: the jar upside down, its metal lid in a bowl of hot water: what happens to the lid? (1 tighter, 2 looser, 3 melts)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "The jar stands upside down, with its metal lid in a bowl of hot water.", o(pre=.5, post=.3, kw=[["ljar", "jar"], ["lmetal", "metal"], ["lhot", "hot"]])),
 ("say", "l103", H, "What happens to the lid? One: it grips tighter. Two: it gets looser.", o(pre=.5, post=.2, kw=[["c1", "one"], ["c2", "two"]])),
 ("say", "l104", H, "Three: it melts a little.", o(pre=.4, post=.3, kw=[["c3", "three"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Pip 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. Tighter. Heat makes things shrink. Obviously.", o(pre=.2)),
 ("say", "p102", P, "Two: looser. Metal gets bigger when it's heated.", o(pre=.45)),
 ("say", "p103", M, "Three! It goes soft and gooey, like ice cream!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the metal ball and ring; cold, the ball passes through (CLINK!); a clamp holds it over a
 #      lab burner's flame (FWOOM!); the hot ball is stuck (CLUNK!): EXPAND pops; its volume increases: EXPANSION pops; Momo: heavier?; the
 #      balance: 120 g cold and hot; cooled in cold water (FSSSS!) it slips through again (CLINK!); CONTRACT and CONTRACTION pop
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the ball and ring
 ("say", "z102", H, "A metal ball and a metal ring. Cold, the ball passes through the ring.", o(pre=.4, kw=[["zring", "ring"], ["zcold", "cold"], ["zpass", "passes"]])),
 ("say", "z103", H, "Now the ball gains heat from a flame.", o(pre=.5, kw=[["zgains", "gains"], ["zflame", "flame"]])),
 ("say", "z104", H, "The hot ball is stuck! Objects expand when they gain heat.", o(pre=.5, post=2.2, term=["expand"], kw=[["zstuck", "stuck"], ["kwexpand", "expand"]])),
 ("say", "z105", H, "Its volume increases. That is expansion.", o(pre=.5, post=2.2, term=["expansion"], kw=[["zvol", "volume"], ["kwexpansion", "expansion"]])),
 ("say", "z106", M, "But does the ball get heavier?", o(pre=.5, kw=[["zheavier", "heavier"]])),
 ("say", "z107", H, "No! Its mass stays the same. Only its volume changes.", o(pre=.5, kw=[["zmass", "mass"], ["zonly", "only"]])),
 ("say", "z108", H, "Now it cools in cold water. It loses heat, and slips through again!", o(pre=.5, kw=[["zcools", "cools"], ["zslips", "slips"]])),
 ("say", "z109", H, "Objects contract when they lose heat. That is contraction.", o(pre=.5, post=2.9, term=["contract", "contraction"], kw=[["kwcontract", "contract"], ["kwcontraction", "contraction"]])),
 # ---- THE RIDE INTO A FLASK OF AIR (camera move 2): the Heat Wave shrink into the flask (a balloon over its mouth) on a tray of hot water;
 #      the air gains heat, expands, takes up more space: the balloon inflates and carries Basil and Momo up (SWOOSH!); off the hot water the
 #      air loses heat and contracts: the balloon goes floppy (FLOP!); POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, into a flask of air!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... the air in here is getting warm.", o(pre=.4, kw=[["rwarm", "warm"]])),
 ("say", "r103", H, "The air gains heat. It expands, and takes up more space.", o(pre=.5, kw=[["rexp", "expands"], ["rspace", "space"]], **RIDE)),
 ("say", "r104", B, "The balloon is inflating! Up we go!", o(pre=.45, kw=[["rinfl", "inflating"], ["rup", "up"]])),
 ("say", "r105", H, "Now the flask comes off the hot water. The air loses heat, and contracts.", o(pre=.5, kw=[["roff", "off"], ["rloses", "loses"], ["rcon", "contracts"]], **RIDE)),
 ("say", "r106", M, "The balloon is going floppy! Down we go!", o(pre=.45, kw=[["rflop", "floppy"], ["rdown", "down"]])),
 ("say", "r107", P, "Time to get out! POP!", o(pre=.45, post=.9, kw=[["pop", "pop"]])),   # his "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(1, "m101", "When an object loses heat, it contracts."),
 # ---- SIDE BY SIDE: the coloured water in a test tube (BEFORE | IN HOT WATER); the road joint (COOL DAY | HOT DAY); no gap: CRACKS; the
 #      state of matter (ICE · WATER · STEAM); card 2; HEAT GAINED steps (MELT pops); HEAT LOST steps (Momo); card 3
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Liquids expand too.", o(pre=.2, kw=[["sside", "side"], ["sliq", "liquids"]])),
 ("say", "s102", H, "And roads expand on hot days. That is why roads have gaps.", o(pre=.5, kw=[["sroads", "roads"], ["shot", "hot"], ["sgaps", "gaps"]])),
 ("say", "s103", B, "No gap, and the road would crack!", o(pre=.45, kw=[["scrack", "crack"]])),
 ("say", "s104", H, "Heat can also change the state of matter.", o(pre=.5, kw=[["sstate", "state"]])),
 *card(2, "m102", "Heat can also cause a change in the state of matter."),
 ("say", "s105", H, "Ice gains heat and starts to melt into water. Water gains heat and turns into steam.", o(pre=.5, post=.4, term=["melt"], kw=[["sice", "ice"], ["kwmelt", "melt"], ["swater", "water", 1], ["ssteam", "steam"]])),
 ("say", "s106", M, "And losing heat goes the other way. Steam to water, water to ice!", o(pre=.5, kw=[["slosing", "losing"], ["ssteam2", "steam"], ["swater2", "water", 1], ["sice2", "ice"]])),
 *card(3, "m103", "When ice gains heat, it melts to become water."),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, one mistake ("Roads have gaps so they can contract on hot days."); cross your arms (the
 #      ring); "contract" struck through in red, "expand" written under it in green (Basil says why); Pip shy; Momo reads the mark sentence;
 #      YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: when an object gains heat, it expands.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: roads have gaps so they can contract on hot days.", o(pre=.6, kw=[["l2", "two"], ["ncon", "contract"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", B, "On hot days, the road gains heat and expands. It needs that gap!", o(pre=.2, kw=[["strike", "hot"], ["fixw", "expands"]])),
 ("say", "n105", P, "Oops. Expand, not contract!", o(pre=.5)),
 ("say", "n106", M, "When an object gains heat, it expands.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Pip +1); Momo opens her jar with a cloth (TWIST!), then Basil; card 4
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the lid? Number two: it gets looser!", o(pre=.2, kw=[["atwo", "number"], ["aloose", "looser"]])),
 ("say", "a102", H, "The metal lid gains heat from the hot water and expands. Now it is easier to open.", o(pre=.6, kw=[["agains", "gains"], ["aexp", "expands"], ["aeasy", "easier"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "It opened! Kaya toast time!", o(pre=.5, kw=[["aopened", "opened"], ["atoast", "toast"]])),
 ("say", "a105", B, "Heat makes things expand, not shrink. I'll allow it.", o(pre=.5, kw=[["aallow", "allow"]])),
 *card(4, "m104", "When an object gains heat, it expands."),
 # ---- THE PAYOFF (v4): back at the Help Desk, Basil's own stuck jam jar stands lid-down in a shallow bowl of hot tap water (heat lines into
 #      the lid); then Basil close, the jar open, its lid in a cloth between his paws (POP!): "So THAT's how!"
 ("scene", "payoff"), ("wait", .3), ("mark", "ysoak"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! Lid in hot water, it gains heat and expands. My jam jar opens!", o(pre=.5, post=.9, kw=[["ylid", "lid"], ["yexp", "expands"], ["yopens", "opens"]])),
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
