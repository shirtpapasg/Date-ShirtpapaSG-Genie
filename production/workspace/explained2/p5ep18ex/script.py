"""script.py: P5 EP18 "Plants, Fish and Humans: Tiny Openings, Gills, Lungs | How Does a Fish Breathe Underwater? | P5 EP18", the NEW
TheOneApp, Explained episode for P5 EP18 (3 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 18): a NEW upload, and in the
app a NEW entry no: 18 right after no. 17 on the 'Respiratory System' shelf (never an 'NB' entry). Built line for line from the build-ready
script (vault Plans/videos/P5-new/p5_ep18_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end, cards never back
to back): the cold open at a kitchen counter at home (Momo tips another small bag of goldfish into her crowded goldfish bowl, no bubbler
(SPLOOSH!): "More friends for Goldie! Water is water, so there's plenty for everyone."; Basil and Pip have come in; Heart: "Hello, I'm Heart!
Hmm... how does a fish breathe underwater? Let's investigate!"); TWO Mark Sentence cards, each ALONE (card 1 in the side by side, straight
after "All three take in oxygen and give out carbon dioxide."; card 2 after the side by side); the spot the mistake on BASIL's notes, THREE
statements (teacher, 1 Dec), the wrong one on LINE 2 (EP15 line 3, EP16 line 2, EP17 line 3): "Plants take in only carbon dioxide." ->
"Plants also take in oxygen and give out carbon dioxide."; the third (correct) line written at build time, as line 3: "We take in oxygen
from the air through our lungs." (the episode's own words: s104, "We take in oxygen from the air", and s102 "You use your lungs"); Pip reads
the mark sentence strip (4.7, as the script); THE PAYOFF (a short WIDE in the kitchen: Momo's goldfish now in a big tank with a bubbler
(BLUB-BLUB!), only two left in the bowl; then the MEDIUM: "So THAT's how! A bigger tank, a bubbler and fewer fish each. Happy gills!"); the
like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the goldfish, the tank, the leaf and the beaker are code
art; the fish never talk); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "flow"
(Flow Rush: the theme map's style for plant and human systems, P5 EP15-21; the script names none), tint "water" (a fish's water).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script had Momo read both): card 1 (4.7,
"Plants, fish and humans take in oxygen and give out carbon dioxide differently.") PIP (the ride just before: "Um... the oxygen was hiding in
the water!": he found out that a fish takes in oxygen too, from the water; he had thought more fish make more bubbles); card 2 ("Plants use
tiny openings on their leaves, fish use gills, and humans use lungs.") BASIL (just before the card: "Different parts. Same job. Noted.").
Never Heart. Pip also reads the spot-the-mistake strip (4.7 again, as the script: said twice on purpose).
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 18 (TheOneApp spell-words.js), in the order first said (the shelf pops in that
order and the read-along reads it in the same order): TINY OPENINGS (z103), CARBON DIOXIDE (z104), GILLS (z106), DISSOLVED OXYGEN (r104),
LUNGS (s102). No key word is said in the cold open, the pick or the payoff (the script's rule).
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s): r104 / r104b (the gills take in dissolved oxygen /
carbon dioxide passes out), a102 / a102b.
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
KEYWORDS = ["Tiny openings", "Carbon dioxide", "Gills", "Dissolved oxygen", "Lungs"]   # = the P5 spelling list 18 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a kitchen counter at home; Momo tips another small bag of goldfish into her crowded goldfish bowl (no bubbler;
 #      SPLOOSH!); HOW DOES A FISH BREATHE UNDERWATER? from the first frame; Basil and Pip have come in (a cut); Heart arrives. No key word.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "More friends for Goldie! Water is water, so there's plenty for everyone.", {"pre": .2, "post": .9, "kw": [["ofriends", "friends"], ["owater", "water"], ["oplenty", "plenty"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... more fish, more bubbles. That helps, right?", o(pre=.45, kw=[["obub", "bubbles"]])),
 ("say", "o004", B, "Hmm. That bowl is getting crowded.", o(pre=.45, post=.3, kw=[["ocrowd", "crowded"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... how does a fish breathe underwater? Let's investigate!", o(pre=.3, post=.6, kw=[["hfish", "fish"], ["hinv", "investigate"]])),
 # ---- the one pick: more goldfish in the same water, no bubbler: the oxygen in the water?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Like Momo's bowl: more and more goldfish go into the same water, with no bubbler.", o(pre=.5, post=.4, kw=[["lmore", "more"], ["lsame", "same"], ["lnobub", "bubbler"]])),
 ("say", "l103", H, "Over time, what happens to the oxygen in the water?", o(pre=.5, post=.3, kw=[["loxy", "oxygen"]])),
 ("say", "l104", H, "It increases, it stays the same, or it decreases?", o(pre=.5, post=.3, kw=[["c1", "increases"], ["c2", "stays"], ["c3", "decreases"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Momo 2, Basil 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... more fish, more bubbles?", o(pre=.2)),
 ("say", "p102", M, "Two! Water is water. The fish just swim in it!", o(pre=.45)),
 ("say", "p103", B, "Three. It decreases. Every fish takes some. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): a leaf dropped into a beaker of warm water (PLINK!); the trio by the beaker, tiny bubbles on the leaf; ZOOM
 #      IN! (the dive onto the leaf); the leaf surface: TINY OPENINGS (pops); one opening close: OXYGEN in, CARBON DIOXIDE out (arrows; pops);
 #      Momo: tiny doors?; the goldfish side view, the gill cover lifted: GILLS (pops), GILL COVER
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. First, a plant. Drop a leaf into warm water.", o(pre=.2, post=.3, kw=[["zplant", "plant"], ["zdrop", "drop"], ["zwarm", "warm"]])),
 ("say", "z102", H, "Tiny bubbles appear on the leaf! Where do they come from? ZOOM IN!", o(pre=.5, post=.1, kw=[["zbub", "bubbles"], ["zwhere", "where"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the leaf
 ("say", "z103", H, "Tiny openings on the leaf! Gases move in and out through them.", o(pre=.4, post=2.4, term=["openings"], kw=[["kwto", "tiny"], ["zgases", "gases"], ["zin", "in"], ["zout", "out"]])),
 ("say", "z104", H, "A plant takes in oxygen and gives out carbon dioxide through its tiny openings.", o(pre=.5, post=2.4, term=["carbon"], kw=[["zoxy", "oxygen"], ["kwco2", "carbon"], ["zthrough", "through"]])),
 ("say", "z105", M, "Ooh! Like tiny doors on a leaf?", o(pre=.45, post=.3, kw=[["zdoors", "doors"]])),
 ("say", "z106", H, "A bit like tiny doors! Now a fish. Under its gill cover are its gills.", o(pre=.45, post=2.4, term=["gills"], kw=[["zfish", "fish"], ["zcover", "cover"], ["kwgills", "gills"]])),
 # ---- THE RIDE THROUGH A FISH (camera move 2): the goldfish in a tank at the kitchen; the Flow Rush shrink at its open mouth; in through the
 #      mouth (GLUG!; Basil: politely); over the red feathery gills (SWOOSH!); the gills take in dissolved oxygen (DISSOLVED OXYGEN pops),
 #      carbon dioxide passes out; Pip: the oxygen was hiding in the water!; out under the gill cover (WHOOSH!); Momo: bubbly! (then they wave);
 #      the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the water through a fish!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "In through the mouth. Politely.", o(pre=.4, kw=[["rmouth", "mouth"], ["rpol", "politely"]])),
 ("say", "r103", H, "The water flows over the gills. They are red and feathery.", o(pre=.5, post=.3, kw=[["rflows", "flows"], ["rgills", "gills"], ["rred", "red"], ["rfeath", "feathery"]])),
 ("say", "r104", H, "The gills take in dissolved oxygen from the water.", o(pre=.5, post=2.4, term=["dissolved"], kw=[["kwdo", "dissolved"], ["rwater", "water"]])),
 ("say", "r104b", H, "Carbon dioxide passes out into the water.", o(pre=.5, post=.3, kw=[["rco2", "carbon"], ["rpass", "passes"], ["rinto", "into"]])),
 ("say", "r105", P, "Um... the oxygen was hiding in the water!", o(pre=.45, post=.3, kw=[["rhide", "hiding"]])),
 ("say", "r106", H, "Then out we go, under the gill cover!", o(pre=.45, post=.3, kw=[["rgo", "go"], ["rcover", "cover"]])),
 ("say", "r107", M, "Bubbly! Time to go!", o(pre=.45, post=.4, kw=[["rbub", "bubbly"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a plant, a fish and you: the three columns PLANT · FISH · HUMAN; the PART row (TINY OPENINGS · GILLS · LUNGS: LUNGS
 #      pops); TAKES IN: OXYGEN, GIVES OUT: CARBON DIOXIDE; card 1 (Pip); Basil: same job; WATER vs AIR; card 2 (Basil)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a plant, a fish and you.", o(pre=.2, post=.3, kw=[["sside", "side"], ["splant", "plant"], ["sfish", "fish"], ["syou", "you"]])),
 ("say", "s102", H, "A plant uses tiny openings on its leaves. A fish uses gills. You use your lungs.", o(pre=.5, post=2.4, term=["lungs"], kw=[["sto", "tiny"], ["sgills", "gills"], ["kwlungs", "lungs"]])),
 ("say", "s103", H, "All three take in oxygen and give out carbon dioxide.", o(pre=.5, post=.4, kw=[["sall", "all"], ["soxy", "oxygen"], ["sco2", "carbon"]])),
 *card(1, "m101", "Plants, fish and humans take in oxygen and give out carbon dioxide differently.", P),
  ("say", "s104", B, "Different parts. Same job. Noted.", o(pre=.3, post=.3, kw=[["sjob", "job"]])),
 ("say", "s105", H, "A fish takes in dissolved oxygen from water. We take in oxygen from the air.", o(pre=.5, post=.4, kw=[["swater", "water"], ["swe", "we"], ["sair", "air"]])),
 *card(2, "m102", "Plants use tiny openings on their leaves, fish use gills, and humans use lungs.", B),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "Plants take in only carbon dioxide."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: a fish takes in oxygen through its gills.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: plants take in only carbon dioxide.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: we take in oxygen from the air through our lungs.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Plants take in oxygen and give out carbon dioxide too, through their tiny openings!", o(pre=.2, kw=[["strike", "plants"], ["fixw", "oxygen"], ["ntoo", "too"]])),
 ("say", "n105", B, "Hmm. Plants too. Noted.", o(pre=.5)),
 ("say", "n106", P, "Plants, fish and humans take in oxygen and give out carbon dioxide differently.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the falling line graph and the tank of 8 goldfish; YOU +1, Basil +1; Momo: sharing its oxygen
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the oxygen in the water? Number three: it decreases!", o(pre=.2, kw=[["anumber", "number"], ["a3", "decreases"]])),
 ("say", "a102", H, "Every goldfish takes in oxygen from the water through its gills.", o(pre=.6, kw=[["aevery", "every"], ["agills", "gills"]])),
 ("say", "a102b", H, "More fish take in more.", o(pre=.4, kw=[["amore", "more"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a104", M, "Ooh. The water was sharing its oxygen.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: a short WIDE in the kitchen: most of Momo's goldfish now in a big tank with a bubbler (BLUB-BLUB!), two left in the
 #      bowl; then the MEDIUM: Momo happy
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.4),
 ("say", "y101", M, "So THAT's how! A bigger tank, a bubbler and fewer fish each. Happy gills!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ytank", "tank"], ["ybub", "bubbler"], ["yfewer", "fewer"], ["yhappy", "happy"]])),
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
