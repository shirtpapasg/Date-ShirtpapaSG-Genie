"""script.py: TheOneApp, ADVENTURE, Season 1 (P3) EP5 "The Fuzz That Ate the Island": THE FULL EPISODE IN 2D (17 Dec 2026).
Built line for line from the approved script (vault Plans/videos/Adventure/s1_ep05_fuzz_script.md, v2 approved 17 Dec 2026; written
for 3D, built here in 2D on the teacher's word "Make them in 2D"). The build sets the real times (the script's times are the model's);
no spoken word is changed. The 3D format: no viewer picks, no P3 LOG cards, no quiz ending; every line under 8 s, every shot under 10 s,
no cut inside a line. The counter-example rule: opts "wrong" = the id of the line that answers a wrong idea (counter_check.py).
SEQ items: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name).
Speakers: heart, pip, basil, momo, glitch (little GLITCH v0.3), lim (Uncle Lim), ahma (Ah Ma), adi (her grandson), sup (the Relief
Supplier = Dr Shortcut undercover), nurse, ranger."""
import re
H, P, B, M, G, L = "heart", "pip", "basil", "momo", "glitch", "lim"
AM, AD, SU, NU, RA = "ahma", "adi", "sup", "nurse", "ranger"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used; make_voice imports them
PRON = {"Pulau Ubin": "Poolau Oobin", "Adi": "Ahdi"}   # said "POO-lao OO-bin", "AH-dee" (the captions keep the script's spelling)
D = {"pre": .6, "post": .35}
def o(**k): return {**D, **k}
KEYWORDS = []

SEQ1 = [
 # ================= COLD OPEN =================
 ("scene", "cold"), ("mark", "creak"), ("wait", 3.4),
 ("say", "c01", H, "Three days after the storm, no boats can reach Pulau Ubin.", o(pre=.3)),
 ("say", "c02", AM, "The emergency food! Yesterday it was fine!", o()),
 ("mark", "whirr"), ("wait", 2.6),
 ("say", "c03", L, "Forty families. Dinner at seven. And nothing to eat.", o(kw=[["clock0", "dinner"]])),
 ("say", "c04", AD, "Ah Ma... my leg hurts. It's hot.", o()),
 ("say", "c05", M, "That cut is red and swollen. He needs a nurse.", o()),
 ("say", "c06", SU, "Anti-Fuzz Spray! Twenty dollars! Clean water! Two dollars!", o(kw=[["spray0", "twenty"], ["water0", "clean"]])),
 ("mark", "whisper"), ("wait", 3.2),
 ("say", "c07", P, "We save the food, we get Adi to a nurse. Before seven.", o()),
 ("say", "c08", B, "And maybe a snack on the way?", o(kw=[["pull", "way"]], post=.5)),
 # ================= TITLE =================
 ("scene", "title"), ("mark", "title"), ("wait", 3.6),
 # ================= ACT 1 · THE FUZZ IS ALIVE · 9:00 A.M. =================
 ("scene", "a1"), ("mark", "clk1"), ("wait", 2.2),
 ("say", "a101", G, "Fuzz is just dirt! Wipe it off, and the bread is fine!", o(kw=[["r1", "fuzz"], ["wipe", "wipe"]], wrong="a102")),
 ("say", "a102", P, "When Uncle Lim pulls a weed, it grows back. Its roots stay hidden.", o(pre=.2, kw=[["weed", "weed"], ["roots", "roots"]])),
 ("say", "a103", M, "Maybe the fuzz has hidden parts too. Let's look inside the bread.", o()),
 ("say", "a104", H, "Hold on tight!", o(kw=[["twink1", "hold"]], post=.2)),
 ("mark", "shrinkmove1"), ("wait", 1.6),
 ("scene", "ride1"),
 ("say", "a105", B, "We're in the bread! It's like a sponge cave!", o(pre=.3)),
 ("say", "a106", P, "Threads everywhere. Deep inside, where wiping can't reach.", o()),
 ("say", "a107", H, "Bread mould is a fungus that grows on bread.", o(kw=[["kwF", "fungus"]])),
 ("say", "a108", H, "It breaks down the bread into simpler substances, and absorbs them as food.", o(kw=[["absorb", "absorbs"]])),
 ("say", "a109", M, "So the fuzz is alive. And it's eating the island's food!", o()),
 ("mark", "pop1"), ("wait", 2.8),
 ("say", "a110", P, "Spores! Fungi can reproduce very quickly through spores.", o(pre=.2, kw=[["burst", "fungi"]])),
 ("mark", "wind"), ("wait", 2.8),
 ("say", "a111", B, "The fan! It's blowing the spores onto everything!", o(pre=.2)),
 ("say", "a112", H, "When the wind blows, the spores are dispersed.", o(kw=[["kwW", "spores"]], post=.3)),
 ("mark", "popmove1"), ("wait", 1.5),
 ("scene", "a1b"),
 ("say", "a113", P, "Fan off! Doors open! Fuzzy food out!", o(pre=.3, kw=[["click", "off"], ["doors", "doors"]])),
 ("say", "a114", B, "Just one bite of the clean end?", o()),
 ("say", "a115", M, "No! Eating mouldy bread can make you sick. The threads go right through.", o(pre=.2, kw=[["take", "eating"]])),
 ("mark", "mont1"), ("wait", 6.2),
 ("say", "a116", L, "Tins and dry rice: saved. Bread and fruit: gone. Not enough for forty families.", o(pre=.2, kw=[["saved", "saved"], ["gone", "gone"]], gap=.22)),
 ("say", "a117", M, "Why did it spread so fast? It was fine yesterday.", o()),
 ("mark", "squeak"), ("wait", 3.0),
 ("say", "a118", G, "But warm and sealed keeps food safe! The Supplier said so!", o(pre=.2, kw=[["r2", "warm"]], wrong="a119")),
 ("say", "a119", M, "My lunch sat in a warm bag for two days. It grew fuzz!", o(pre=.2, kw=[["lunch", "lunch"]])),
 ("say", "a120", P, "Fungi grow on another object. Warm and damp helps them grow. Keep food dry and cool!", o(kw=[["dry", "dry"], ["cool", "cool"], ["keep", "keep"], ["pl1", "warm"], ["pl2", "damp"], ["pl3", "helps"]], gap=.22)),   # pl1-3: the plan board fills in while he explains (QA round 1: readable for 2 s and more)
 ("say", "a121", SU, "Nonsense! My tubs are perfect. Buy the spray!", o()),
 ("mark", "pssht"), ("wait", 2.6),
 ("say", "a122", B, "It smells like flowers. It does nothing.", o(pre=.2)),
 ("say", "a123", SU, "The grey one plans. The cat sniffs things out. And the robot listens to me.", o(kw=[["under", "robot"]], gap=.25, post=.5)),
 # ================= ACT 2 · WHAT IS MAKING ADI SICK? · 12:00 NOON =================
 ("scene", "a2"), ("mark", "clk2"), ("wait", 2.2),
 ("say", "b01", AM, "Adi is hot all over now. And three more children have tummy aches.", o()),
 ("say", "b02", M, "What did they all eat or drink?", o()),
 ("mark", "clink"), ("wait", 2.6),
 ("say", "b03", G, "That's clear water. Clear water is clean water!", o(pre=.2, kw=[["r3", "clear", 1]], wrong="b04")),
 ("say", "b04", P, "Your screen looks clean too. But my paw prints are on it!", o(pre=.2, kw=[["paw", "paw"]])),
 ("say", "b05", M, "Some living things are too tiny to see. We need a microscope.", o(kw=[["scope", "microscope"]])),
 ("say", "b06", L, "My school microscope. Forty years old. Still works!", o(kw=[["blow", "forty"]])),
 ("say", "b07", H, "A microscope allows us to see very small things. Hold on tight!", o(kw=[["twink2", "hold"]], post=.2)),
 ("mark", "shrinkmove2"), ("wait", 1.7),
 ("scene", "ride2"),
 ("say", "b08", P, "It's crowded in here!", o(pre=.3)),
 ("say", "b09", H, "Bacteria are tiny living things. They come in different shapes and sizes.", o(kw=[["shapes", "shapes"]])),
 ("say", "b10", B, "Rods, balls, spirals. Hundreds of them in one drop!", o(kw=[["rods", "rods"], ["balls", "balls"], ["spirals", "spirals"], ["whoa", "hundreds"]])),
 ("say", "b11", H, "Bacteria can be harmful when they cause you to fall sick.", o(kw=[["kwB", "harmful"]], post=.3)),
 ("mark", "popmove2"), ("wait", 1.5),
 ("scene", "a2b"),
 ("say", "b12", M, "This mud on the label. It's from the flooded stream!", o(pre=.3, kw=[["match", "flooded"]])),
 ("say", "b13", P, "He filled the bottles from the flood. That's what's making them sick!", o()),
 ("mark", "mont2"), ("wait", 6.2),
 ("say", "b14", L, "Boiled water only. And soap before you eat. Everybody!", o(pre=.2)),
 ("mark", "phew"), ("wait", 2.8),
 ("say", "b15", AM, "But Adi is worse. His cut is red and hot.", o(pre=.2)),
 ("say", "b16", L, "The clinic boat is at the far jetty. But the path is flooded.", o()),
 ("say", "b17", B, "I'm warm now. I'm strong when I'm warm. I'll carry the stretcher!", o(kw=[["flex", "strong"]], gap=.25)),
 ("mark", "chase1"), ("wait", 10.0),
 ("say", "b18", NU, "You came just in time. This cut has harmful bacteria growing in it.", o(pre=.2)),
 ("say", "b19", NU, "This medicine stops harmful bacteria from growing. It's called penicillin.", o(kw=[["pen", "penicillin"]])),
 ("say", "b20", M, "Penicillin. Wasn't that first found in... a mould?", o()),
 ("say", "b21", NU, "That's right. A fuzzy mould on a dish, nearly one hundred years ago.", o(kw=[["dish", "fuzzy"]])),
 ("say", "b22", P, "So a fuzz made the food bad. And a fuzz helps make Adi better.", o()),
 ("say", "b23", G, "Then which fuzz is good? Error. Error.", o(kw=[["err", "error"], ["bolt1", "error", 1]])),
 ("say", "b24", H, "There are some fungi that are useful, while others are harmful to us.", o(kw=[["kwH", "useful"]])),
 ("mark", "ding1"), ("wait", 3.0),
 # ================= ACT 3 · GLITCH'S UPGRADE AND THE CHEESE TWIST · 3:30 P.M. =================
 ("scene", "a3"), ("mark", "clk3"), ("wait", 2.2),
 ("say", "d01", L, "Adi is safe. But dinner is in three and a half hours. Forty families!", o(gap=.25)),
 ("say", "d02", AM, "I have a bag of soya beans, one sack of flour, and milk from the goats.", o(kw=[["soya", "soya"], ["flour", "flour"], ["milk", "milk"]])),
 ("say", "d03", B, "That's not enough for forty families. That's a snack for me.", o()),
 ("say", "d04", SU, "Little robot. I have an upgrade for you. Germ-Zapper! It kills ALL germs!", o(kw=[["zapper", "germ-zapper"]], gap=.2)),
 ("say", "d05", G, "Upgrade accepted! All germs are bad. Zap them all!", o(pre=.3, kw=[["r4", "all"]], wrong="d06", post=.1, gap=.25)),
 ("mark", "spray"), ("wait", 1.5),
 ("say", "d06", AM, "Stop! That's my yoghurt! And my tempeh!", o(pre=.2, gap=.2)),
 ("say", "d07", M, "GLITCH, wait! Ah Ma's yoghurt is made by bacteria. Good ones!", o(pre=.2, kw=[["yog", "yoghurt"]])),
 ("say", "d08", H, "Not all bacteria are harmful. Some bacteria are useful to us.", o(kw=[["kwU", "some"]])),
 ("say", "d09", P, "Useful bacteria in our body even help us break down food.", o()),
 ("say", "d10", G, "Upgrade... uninstalled. Sorry, Ah Ma.", o(kw=[["clunk", "uninstalled"]])),
 ("mark", "phew2"), ("wait", 2.6),
 ("say", "d11", B, "That fuzzy brick is FOOD?", o(pre=.2)),
 ("say", "d12", AM, "Tempeh. Soya beans held together by a useful fungus. I started it before the storm.", o(gap=.25)),
 ("say", "d13", H, "Tempeh is made with a useful fungus.", o(kw=[["kwT", "tempeh"]])),
 ("say", "d14", P, "The plan! Tempeh, yoghurt, and bread. But we need the flour to grow!", o(kw=[["p1", "tempeh"], ["p2", "yoghurt"], ["p3", "bread"]])),
 ("say", "d15", AM, "Yeast. A tiny fungus. It makes the dough rise.", o(kw=[["foam", "it"]])),
 ("say", "d16", H, "Yeast is a useful fungus. It is used in baking bread to make the dough rise.", o(kw=[["kwY", "yeast"]])),
 ("say", "d17", L, "Bread, tempeh, yoghurt. Still not enough for forty families.", o()),
 ("mark", "thud"), ("wait", 2.8),
 ("say", "d18", L, "His relief cheese. He dumped it. All mouldy.", o(pre=.2)),
 ("say", "d19", B, "Mouldy means bin! Like the bread! Throw it all away!", o(wrong="d20", gap=.2)),
 ("say", "d20", AM, "Wait. Bread is soft and full of holes. This cheese is hard.", o(pre=.2, kw=[["hard", "hard"]])),
 ("say", "d21", P, "In the bread, the threads went deep through all the holes.", o(kw=[["deep", "deep"]])),
 ("say", "d22", M, "In hard cheese, the threads can't spread far. So an adult can cut the mould away!", o(kw=[["adult", "adult"]])),
 ("say", "d23", L, "Cut a thick piece off, all round the spot. Keep the knife out of the mould.", o(kw=[["cut", "thick"]])),
 ("say", "d24", M, "And this one is full of blue mould inside!", o()),
 ("say", "d25", AM, "Blue cheese. The mould is put in on purpose. A useful fungus!", o(kw=[["blue", "purpose"]], gap=.25)),
 ("say", "d26", SU, "I threw away fifty blocks of cheese... that were perfectly good?!", o()),
 ("mark", "mont3"), ("wait", 12.0),
 ("mark", "crash"), ("wait", 3.0),
 ("say", "d27", SU, "My bread! My lovely fast bread!", o(pre=.2)),
 ("say", "d28", M, "You packed damp food in hot tubs, and blew the spores everywhere.", o()),
 ("say", "d29", RA, "Water from a flood, sold as spring water? Your boat stays here today, sir.", o()),
 ("say", "d30", SU, "Fungi! Bacteria! Tiny things ruin everything!", o(post=.5, gap=.2)),
 # ================= CLIMAX · THE RACE TO SEVEN · 6:15 P.M. =================
 ("scene", "clim"), ("mark", "clk4"), ("wait", 2.2),
 ("mark", "crack"), ("wait", 2.8),
 ("say", "x01", L, "No power! The bread can't bake!", o(pre=.2)),
 ("say", "x02", P, "The old charcoal oven at the community hall! Basil, the trays!", o()),
 ("mark", "chase2"), ("wait", 10.0),
 ("mark", "ding2"), ("wait", 2.8),
 ("say", "x03", B, "They're puffy! The yeast did it!", o(pre=.2, post=.4)),
 ("mark", "clk5"), ("wait", 2.2),
 ("mark", "feast"), ("wait", 8.0),
 ("say", "x04", AM, "Bread from yeast. Tempeh and blue cheese from fungi. Yoghurt from bacteria.", o(pre=.2, kw=[["f1", "bread"], ["f2", "tempeh"], ["f3", "yoghurt"]], gap=.25)),
 ("say", "x05", L, "The tiny things that ruined our food...", o()),
 ("say", "x06", M, "...made our dinner too!", o(pre=.2, kw=[["nom", "too"]])),
 ("say", "x07", H, "Fungi and bacteria are also living things. Some harm us. Some help us.", o(kw=[["kwL", "living"]])),
 ("mark", "crunch"), ("wait", 2.8),
 ("say", "x08", P, "And here, they break down the scraps into food for the garden.", o(pre=.2, kw=[["worm", "garden"]])),
 ("say", "x09", AD, "Thank you, Pip. Thank you, Momo. Thank you, Basil.", o(gap=.22)),
 ("say", "x10", G, "And thank you, GLITCH?", o()),
 ("say", "x11", B, "...Next time, don't zap my dinner.", o(kw=[["pat", "zap"]], post=.5)),
 # ================= CLOSE =================
 ("scene", "close"), ("wait", .3),
 ("say", "z01", H, "Two days later, the boats came back. Nobody went hungry.", o(pre=.5)),
 ("say", "z02", G, "Rule deleted: all germs are bad. New rule: find out what a tiny thing does.", o(kw=[["del", "deleted"], ["newr", "new"]], gap=.25)),
 ("say", "z03", G, "Bad fuzz: one. Good fuzz: three.", o(kw=[["hop", "good"]], gap=.25)),
 ("say", "z04", H, "Keep food dry and cool. Wash your hands. And know your tiny helpers.", o()),
 ("say", "z05", M, "That Supplier. Did you see his badge under the sticker?", o(kw=[["peel", "badge"]])),
 ("mark", "splash"), ("wait", 3.0),
 ("say", "z06", SU, "The robot nearly took my upgrade. Nearly. Next time, he will.", o(pre=.2, kw=[["tick", "next"]], gap=.3)),
 ("mark", "bzzt"), ("wait", 3.2),
 # the like-and-subscribe beat for grown-ups (QA round 1: the decided Adventure ending's line; EP5 is a kids' episode)
 ("scene", "sub"), ("wait", .2),
 ("say", "m05", H, "Grown-ups, if this helped, like and subscribe for the next adventure!", {"pre": .5, "post": .3, "kw": [["klike", "like"], ["ksub", "subscribe"]]}), ("wait", 2.4),
 ("scene", "end"), ("mark", "endcard"), ("wait", 6.0), ("mark", "black"), ("wait", .9),
]
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] != H and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
for _it in SEQ1:
    if _it[0] == "say" and "kw" in _it[4]: _it[4]["kw"] = [[k[0], k[1].strip(".,!?:;")] + list(k[2:]) for k in _it[4]["kw"]]
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; {sum(1 for it in s if it[0] == 'say')} lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G, L, AM, AD, SU, NU, RA)})
