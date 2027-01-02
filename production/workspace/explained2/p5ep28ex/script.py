"""v2 SOCRATIC (19 Dec 2026): new episode written the Socratic way from the 30 Nov plan.
script.py: P5 EP28 "Electrical Safety: Electric Shock, Frayed Wires, Overloading | Can You Spot 4 Hazards? | P5 EP28", the LAST TheOneApp,
Explained episode of Primary 5. There is NO old P5 video on this topic (no old P5 no. 28): a NEW upload, and in the app a NEW entry no: 28 right
after no. 27 on the 'Series and Parallel Circuits' shelf ("Electricity Safely and Wisely: Can You Spot 4 Hazards?"). Written from the plan (vault
Plans/videos/P5-new/p5_ep28_explained_script.md, v3-v6), with every explanation turned into a 2-3 way exchange: a buddy guesses, Heart asks them
to look at or test something, a buddy notices, a buddy says the idea, and only then Heart names the textbook word (see SCRIPT_v2_socratic.md).
KEPT FROM THE PLAN: the cold open in the living room (Basil, sure that the wall switch is "too risky", turns the TV off with the remote and leaves
it on standby); the pick (1 drying your hands, 2 switching off at the wall, 3 the full power strip; Pip 3, Momo 1, Basil 2); the four hazards in
order (wet hands, frayed wires, too many plugs, a fish tank by a socket); the ride to the meter (12, 10, 5 units); each hazard and its safety
measure; the spot the mistake on PIP's notes; the answer; SAFE HANDS; the payoff (Basil dries his paws and switches off at the wall); the
read-along; the like and subscribe line; the Primary 5 goodbye. No GLITCH; no costumes; no guest (the electrician is a small code-art figure who
never speaks). The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "zap" (Spark Zap), no tint.
THREE Mark Sentence cards, each ALONE, never back to back, all read by BASIL as the plan (he guesses wrongly in each of those beats, then changes
his mind): card 1 "Touching wires with wet hands can cause an electric shock." after the four hazards; card 2 "We must do our part to conserve
electricity." after the ride; card 3 "Electricity must be handled safely." after the four safety measures. Never Heart.
SPOT THE MISTAKE: Pip's two lines from the plan, with the wrong one kept on LINE 2 ("A TV that is switched on but not being used uses no
electricity." -> "still uses electricity"), plus a third, correct line, as EP27 (teacher, 1 Dec: THREE statements): "get an electrician to
replace frayed wires". Momo reads the mark sentence strip (6.7, as the plan). YOU +1 only: the buddies score nothing on a buddy's mistake.
ELECTRICITY WORDS (binding, Ch 5-6): "electricity could flow" and "electricity flows" come first (w108, x106), then "current" (v110). The P6 word
is never said: the buddies say "use less electricity", and the key word is "conserve electricity".
HAZARDS ARE CALM: no injury, no sparks, no smoke, no flames; the wet hands never reach the plug; nobody touches the frayed wires; a small
warm-orange glow at most on the overloaded socket.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 28, all in the same order: ELECTRICAL HAZARD (w105), ELECTRIC SHOCK (w111), FRAYED WIRES
(x108), OVERLOADING (v111), CONSERVE ELECTRICITY (r119). ELECTRICAL HAZARD is heard in the pick's question (l102), but it pops only at w105, after
Momo has worked out what a hazard is. No key word is said in the cold open.
THE COUNTER 1/4 to 4/4 turns on the marks found1 to found4.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec).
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
# the series goodbye (the last episode of Primary 5), after the like-and-subscribe beat, as the plan
BYE = [("scene", "goodbye"), ("wait", .3),
 ("say", "h1307", H, "That's all of Primary 5! Thank you for learning with me. See you soon!", {"pre": .3, "post": .6, "kw": [["ball", "all"], ["bthank", "thank"], ["bsoon", "soon"]]}),
 ("wait", 2.0)]
KEYWORDS = ["Electrical hazard", "Electric shock", "Frayed wires", "Overloading", "Conserve electricity"]   # = the P5 spelling list 28 (the plan's spell-words.js block) = the shelf's pop order = the read-along order

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # EP28: Basil reads all three, as the plan
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]
def card2(n, a_id, a_text, b_id, b_text, who):   # a card read in TWO breaths (kept from EP27; not used here: all three EP28 cards are short)
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6),
            ("say", a_id, who, a_text, o(pre=.2, post=.2)), ("say", b_id, who, b_text, o(pre=.7, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the living room, its four hazards hiding in plain sight; Basil, the remote in his paw, stands well away from the wall
 #      switch; the TV on standby (its red light on); CAN YOU SPOT 4 HAZARDS? and HMPH! from the first frame; Pip and Momo have come in (a cut);
 #      Heart arrives. No key word here.
 ("scene", "livingroom"), ("wait", .9),
 ("say", "o001", B, "TV off with the remote. The wall switch? Too risky. I never touch it. Obviously.", {"pre": .2, "post": .6, "kw": [["oremote", "remote"], ["oswitch", "switch"], ["orisky", "risky"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Smart. And never dry your paws near the kettle. Kettles are hot!", o(pre=.45, kw=[["odry", "dry"], ["ohot", "hot"]])),
 ("say", "o004", P, "Um... are you sure?", o(pre=.45, post=.3)),
 ("scene", "livingwelcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... can you spot four hazards? Let's investigate!", o(pre=.3, post=1.0, kw=[["hfour", "four"], ["hinv", "investigate"]])),
 # ---- the one pick: which of these is an electrical hazard? (the key word pops later, at w105, once Momo has worked out what a hazard is)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Which of these is an electrical hazard?", o(pre=.5, post=.4, kw=[["lwhich", "which"]])),
 ("say", "l103", H, "Drying your hands before you unplug a kettle? Switching off the TV at the wall?", o(pre=.5, post=.3, kw=[["c1", "drying"], ["c2", "switching"]])),
 ("say", "l104", H, "Or a power strip with five plugs and two adaptors stacked on it?", o(pre=.5, post=.5, kw=[["c3", "strip"], ["lfive", "five"], ["ltwo", "two"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Momo 1, Basil 2: the plan's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. Um... the power strip? It looks too full.", o(pre=.2)),
 ("say", "p102", M, "One! Kettles are hot, so that's a hazard!", o(pre=.45)),
 ("say", "p103", B, "Two. Switching off at the wall is risky. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): CONCEPT what a hazard is: Momo's guess (it has to be hot) goes into the room to be tested
 ("scene", "livingzoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. What makes something a hazard?", o(pre=.2, post=.3, kw=[["zwhat", "what"]])),
 ("say", "z102", M, "It has to be hot! Like a kettle!", o(pre=.45, post=.3, kw=[["zhot", "hot"]])),
 ("say", "z103", H, "Shall we test that? Look closely at this plug. ZOOM IN!", o(pre=.5, post=.1, kw=[["zlook", "look"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the living room, onto the first hazard
 # ---- HAZARD 1, WET HANDS: nothing is hot (Momo), yet somebody could get hurt (Pip) -> Momo: something that could cause harm -> Heart names
 #      ELECTRICAL HAZARD. Then why: Basil's guess (slippery) -> the dotted line (Pip) -> Basil (through a body) -> Heart names ELECTRIC SHOCK
 ("scene", "wethands"), ("wait", .25),
 ("say", "w101", H, "Look at these wet hands, and the plug. Is anything hot?", o(pre=.2, post=.4, kw=[["wwet", "wet"], ["wplug", "plug"]])),
 ("say", "w102", M, "Ooh. No. Nothing is hot at all.", o(pre=.45, post=.3)),
 ("say", "w103", P, "Um... but somebody could still get hurt here.", o(pre=.45, post=.3, kw=[["whurt", "hurt"]])),
 ("say", "w104", M, "So hot or not, a hazard is something that could cause harm!", o(pre=.45, post=.3, kw=[["wharm", "harm"]])),
 ("say", "w105", H, "Yes! With electricity, we call that an electrical hazard.", o(pre=.5, post=2.4, term=["electrical", "hazard"], kw=[["kwhaz", "electrical"]])),
 ("say", "w106", H, "Now, why could wet hands cause harm here?", o(pre=.5, post=.3, kw=[["wwhy", "why"]])),
 ("say", "w107", B, "The plug gets slippery. Obviously.", o(pre=.45, post=.3, kw=[["wslip", "slippery"]])),
 ("say", "w108", H, "Follow the dotted line from the socket. Where could electricity flow?", o(pre=.5, post=.4, kw=[["wdots", "dotted"], ["wflow", "flow"]])),
 ("say", "w109", P, "Um... from the plug, through the water, to the hand!", o(pre=.45, post=.3, kw=[["wwater", "water"], ["whand", "hand"]])),
 ("say", "w110", B, "Hmm. So it's not about slipping. Electricity could flow through a person's body!", o(pre=.45, post=.3, kw=[["wbody", "body"]])),
 ("say", "w111", H, "Well worked out! Your textbook calls that an electric shock.", o(pre=.5, post=2.4, term=["electric", "shock"], kw=[["kwshock", "electric"]])),
 ("mark", "found1"), ("wait", .7),
 # ---- HAZARD 2, FRAYED WIRES: Momo's guess (old, but fine) -> the red line (Pip: torn coating, bare metal) -> Basil (what metal and plastic do)
 #      -> Momo (touching it can cause an electric shock) -> Heart names FRAYED WIRES
 ("scene", "frayed"), ("wait", .25),
 ("say", "x101", H, "Next, a lamp cord. What do you think of it?", o(pre=.2, post=.3, kw=[["xcord", "cord"]])),
 ("say", "x102", M, "It's just old and fuzzy! The lamp still works, so it's fine!", o(pre=.45, post=.3, kw=[["xfuzzy", "fuzzy"], ["xworks", "works"]])),
 ("say", "x103", H, "Follow the red line. What has happened to the cord?", o(pre=.5, post=.4, kw=[["xred", "red"]])),
 ("say", "x104", P, "Um... the plastic coating is torn. I can see bare metal!", o(pre=.45, post=.3, kw=[["xtorn", "torn"], ["xbare", "bare"]])),
 ("say", "x105", H, "What is the metal for? And what is the plastic for?", o(pre=.5, post=.3, kw=[["xmetal", "metal"], ["xplastic", "plastic"]])),
 ("say", "x106", B, "Electricity flows through the metal. The plastic keeps it away from our hands.", o(pre=.45, post=.3, kw=[["xflows", "flows"], ["xaway", "away"]])),
 ("say", "x107", M, "Ooh! So if the plastic is torn, touching the metal can cause an electric shock!", o(pre=.45, post=.3, kw=[["xtouch", "touching"], ["xshock", "shock"]])),
 ("say", "x108", H, "You've got it! Your textbook calls these frayed wires.", o(pre=.5, post=2.4, term=["frayed", "wires"], kw=[["kwfray", "frayed"]])),
 ("mark", "found2"), ("wait", .7),
 # ---- HAZARD 3, TOO MANY PLUGS: Basil's guess (every plug fits) -> the test: one plug, then five (Momo counts the rows of dashes; Pip sees the
 #      orange glow) -> Basil (too much electricity flows) -> Pip (a large flow of current) -> Heart names OVERLOADING -> Momo says 6.8 whole
 ("scene", "overload"), ("wait", .25),
 ("say", "v101", H, "One socket. Two adaptors. Five plugs. Is this all right?", o(pre=.2, post=.3, kw=[["vone", "one"], ["vtwo", "two"], ["vfive", "five"]])),
 ("say", "v102", B, "Every plug fits. So it's fine. Obviously.", o(pre=.45, post=.3, kw=[["vfits", "fits"]])),
 ("say", "v103", H, "Let's test it. Start with one plug. Watch the dashes.", o(pre=.5, post=.4, kw=[["vstart", "start"], ["vdash", "dashes"]])),
 ("say", "v104", M, "One plug, one row of dashes!", o(pre=.45, post=.3, kw=[["vrow", "row"]])),
 ("say", "v105", H, "Now all five, switched on. What changes?", o(pre=.5, post=.5, kw=[["vall", "all"], ["von", "on"]])),
 ("say", "v106", M, "Five rows! All squeezing through one socket!", o(pre=.45, post=.3, kw=[["vrows", "rows"], ["vsqueeze", "squeezing"]])),
 ("say", "v107", P, "Um... look. It's glowing orange. The socket is getting hot.", o(pre=.45, post=.3, kw=[["vglow", "glowing"], ["vhot", "hot"]])),
 ("say", "v108", B, "Hmm. Fitting isn't enough. Too much electricity flows through it. That could start a fire!", o(pre=.45, post=.3, kw=[["vmuch", "much"], ["vfire", "fire"]])),
 ("say", "v109", H, "Remember our circuits? What do we call a flow of electricity?", o(pre=.5, post=.3, kw=[["vcirc", "circuits"]])),
 ("say", "v110", P, "Um... electric current! So this is a large flow of current!", o(pre=.45, post=.3, kw=[["vcur", "current"], ["vlarge", "large"]])),
 ("say", "v111", H, "Yes! And your textbook has a word for too many plugs: overloading.", o(pre=.5, post=2.4, term=["overloading"], kw=[["kwover", "overloading"]])),
 ("say", "v112", M, "Overloading sockets with multiple plugs can lead to a large flow of current and result in a fire.", o(pre=.45, post=.5, kw=[["vsock", "sockets"], ["vlead", "lead"]])),
 ("mark", "found3"), ("wait", .7),
 # ---- HAZARD 4, A FISH TANK BY A SOCKET: Momo's guess (the glass keeps the water in) -> the drops (Pip) -> Momo changes her mind (water and
 #      electricity don't mix) -> Heart names it the fourth; Pip: four hazards, found!; card 1 (Basil)
 ("scene", "fishtank"), ("wait", .25),
 ("say", "t101", H, "What about this fish tank, right beside a socket?", o(pre=.2, post=.3, kw=[["ttank", "tank"], ["tsock", "socket"]])),
 ("say", "t102", M, "The water stays behind the glass. So it's fine!", o(pre=.45, post=.3, kw=[["tglass", "glass"]])),
 ("say", "t103", H, "Watch the fish flick its tail. Where do the drops go?", o(pre=.5, post=.6, kw=[["tflick", "flick"], ["tdrops", "drops"]])),
 ("say", "t104", P, "Um... over the top! One landed right next to the socket!", o(pre=.45, post=.3, kw=[["tover", "over"], ["tland", "landed"]])),
 ("say", "t105", M, "Ooh! That could give somebody an electric shock! Water and electricity don't mix!", o(pre=.45, post=.3, kw=[["tshock", "shock"], ["tmix", "mix"]])),
 ("mark", "found4"), ("wait", .5),
 ("say", "t106", H, "Yes! Another electrical hazard. How many have we spotted now?", o(pre=.4, post=.3, kw=[["tmany", "many"]])),
 ("say", "t107", P, "Um... four hazards, found!", o(pre=.45, post=.5, kw=[["tfour", "four"]])),
 *card(1, "m101", "Touching wires with wet hands can cause an electric shock.", B),
 # ---- THE RIDE TO THE METER (camera move 2). CONCEPT the meter: Basil's guess (a clock) -> its number climbs (Pip) -> Momo (it counts the
 #      electricity used) -> Heart names the METER. CONCEPT using electricity wisely: Basil's guess (only the lights matter) -> the test: 12, 10,
 #      then 5 -> Basil says it -> Heart names CONSERVE ELECTRICITY; the POP! back; card 2 (Basil)
 ("scene", "meterride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the electricity into an HDB flat!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"], ["rflat", "flat"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                            # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! We're heading home!", o(pre=.4, kw=[["rhome", "home"]])),
 ("say", "r103", H, "Look at that big dial. What is it for?", o(pre=.5, post=.3, kw=[["rdial", "dial"]])),
 ("say", "r104", B, "It's a clock. Obviously.", o(pre=.45, post=.3, kw=[["rclock", "clock"]])),
 ("say", "r105", H, "Watch its number as electricity flows past. What do you notice?", o(pre=.5, post=.6, kw=[["rnum", "number"], ["rpast", "past"]])),
 ("say", "r106", P, "Um... the more electricity flows in, the higher the number goes!", o(pre=.45, post=.3, kw=[["rmore", "more"], ["rhigh", "higher"]])),
 ("say", "r107", M, "So it counts how much electricity the flat uses!", o(pre=.45, post=.3, kw=[["rcounts", "counts"]])),
 ("say", "r108", H, "Yes! It's called a meter. What does it show now?", o(pre=.5, post=.3, kw=[["rmeter", "meter"], ["rshow", "show"]])),
 ("say", "r109", B, "Twelve units. Every light is on. The TV and three chargers too.", o(pre=.45, post=.3, kw=[["r12", "twelve"], ["rlight", "light"], ["rtv", "tv"], ["rcharge", "chargers"]])),
 ("say", "r110", H, "How could we bring that number down?", o(pre=.5, post=.3, kw=[["rdown", "down"]])),
 ("say", "r111", B, "Switch off the lights. Nothing else matters. Obviously.", o(pre=.45, post=.3, kw=[["rlights", "lights"]])),
 ("say", "r112", H, "Let's test it. Lights off in the empty rooms!", o(pre=.5, post=.6, kw=[["roff", "off"]])),
 ("say", "r113", P, "Um... ten units. Only two fewer.", o(pre=.45, post=.3, kw=[["r10", "ten"], ["rfewer", "fewer"]])),
 ("say", "r114", H, "What else is on, with nobody using it?", o(pre=.5, post=.3, kw=[["relse", "else"]])),
 ("say", "r115", M, "The TV! And all three chargers!", o(pre=.45, post=.3, kw=[["rtv2", "tv"], ["rcharge2", "chargers"]])),
 ("say", "r116", H, "Switch those off too. Watch the meter.", o(pre=.5, post=.7, kw=[["roff2", "off"], ["rwatch", "watch"]])),
 ("say", "r117", P, "Five! It went from twelve all the way to five!", o(pre=.45, post=.3, kw=[["r5", "five"]])),
 ("say", "r118", B, "Hmm. So everything counts. Switch off what nobody is using, and we use less electricity.", o(pre=.45, post=.3, kw=[["revery", "everything"], ["rless", "less"]])),
 ("say", "r119", H, "Well said! Your textbook calls that conserve electricity.", o(pre=.5, post=2.4, term=["conserve", "electricity"], kw=[["kwcons", "conserve"]])),
 ("say", "r120", M, "Ooh! And everyone at home can do their part!", o(pre=.45, post=.3, kw=[["rpart", "part"]])),
 ("say", "r121", B, "Fewer units. Less used. Noted.", o(pre=.45, post=.3, kw=[["rnoted", "noted"]])),
 ("say", "r122", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(2, "m102", "We must do our part to conserve electricity.", B),
 # ---- SIDE BY SIDE: each hazard and its safety measure, a guess tested each time. Wet hands: Momo (shake them) -> Pip (still wet) -> Basil (dry
 #      them) -> Heart names SAFETY MEASURE. Frayed wires: Basil (tape) -> Pip (bare metal) -> Momo (an electrician). Too many plugs: Momo (another
 #      adaptor) -> Basil (still one socket) -> Pip (fewer appliances in each). The tank: Pip (a lid) -> Momo (drips) -> Basil (keep water away);
 #      card 3 (Basil)
 ("scene", "fixes"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Four hazards, four empty boxes. How do we make each one safe?", o(pre=.2, post=.4, kw=[["sside", "side"], ["sfour", "four"], ["sempty", "empty"]])),
 ("say", "s102", H, "First, wet hands. What should we do?", o(pre=.5, post=.3, kw=[["swet", "wet"]])),
 ("say", "s103", M, "Shake them! Shake, shake, done!", o(pre=.45, post=.4, kw=[["sshake", "shake"]])),
 ("say", "s104", H, "Look at the fingers now. What do you see?", o(pre=.5, post=.3, kw=[["sfing", "fingers"]])),
 ("say", "s105", P, "Um... drops. They're still wet.", o(pre=.45, post=.3, kw=[["sdrops", "drops"]])),
 ("say", "s106", B, "Then use a towel. Dry them before you touch a plug.", o(pre=.45, post=.4, kw=[["stowel", "towel"], ["sdry", "dry"], ["splug", "plug"]])),
 ("say", "s107", H, "Yes! Your textbook calls that a safety measure. Now, what about frayed wires?", o(pre=.5, post=.3, kw=[["smeasure", "measure"], ["sfray", "frayed"]])),
 ("say", "s108", B, "Wrap them in tape. I'll do it. Obviously.", o(pre=.45, post=.3, kw=[["stape", "tape"]])),
 ("say", "s109", H, "Look closely. What would your paws touch first?", o(pre=.5, post=.4, kw=[["spaws", "paws"]])),
 ("say", "s110", P, "Um... the bare metal! That can cause an electric shock!", o(pre=.45, post=.3, kw=[["sbare", "bare"], ["sshock", "shock"]])),
 ("say", "s111", M, "So never touch them! Get an electrician to replace them!", o(pre=.45, post=.5, kw=[["snever", "never"], ["selec", "electrician"], ["srep", "replace"]])),
 ("say", "s112", B, "An electrician. Not me. Noted.", o(pre=.45, post=.3)),
 ("say", "s113", H, "That's safety measure two. What about too many plugs?", o(pre=.5, post=.3, kw=[["s2", "two"], ["splugs", "plugs"]])),
 ("say", "s114", M, "Add another adaptor! More room!", o(pre=.45, post=.3, kw=[["sadd", "adaptor"]])),
 ("say", "s115", H, "Let's picture it. How many wall sockets are they sharing?", o(pre=.5, post=.4, kw=[["spict", "picture"], ["ssock", "sockets"]])),
 ("say", "s116", B, "Still one. And the orange glow is bigger.", o(pre=.45, post=.3, kw=[["sone", "one"], ["sglow", "glow"]])),
 ("say", "s117", P, "Um... then plug fewer appliances into each socket!", o(pre=.45, post=.3, kw=[["sfewer", "fewer"], ["seach", "each"]])),
 ("say", "s118", H, "Watch the plugs spread out. What happens to the glow?", o(pre=.5, post=.6, kw=[["sspread", "spread"], ["sglow2", "glow"]])),
 ("say", "s119", M, "It's gone! One plug in each socket!", o(pre=.45, post=.4, kw=[["sgone", "gone"]])),
 ("say", "s120", H, "That's safety measure three. And the fish tank?", o(pre=.5, post=.3, kw=[["s3", "three"], ["stank", "tank"]])),
 ("say", "s121", P, "Um... put a lid on it?", o(pre=.45, post=.3, kw=[["slid", "lid"]])),
 ("say", "s122", H, "The lid is on. Now someone adds fresh water. What do you see?", o(pre=.5, post=.5, kw=[["sfresh", "fresh"]])),
 ("say", "s123", M, "Drips! Right beside the socket!", o(pre=.45, post=.3, kw=[["sdrips", "drips"]])),
 ("say", "s124", B, "So a lid isn't enough. Move the tank. Keep water away from sockets.", o(pre=.45, post=.5, kw=[["smove", "move"], ["saway", "away"]])),
 ("say", "s125", H, "That's safety measure four! What have you found, everyone?", o(pre=.5, post=.3, kw=[["s4", "four"]])),
 ("say", "s126", M, "Four hazards, four fixes!", o(pre=.45, post=.3, kw=[["sfixes", "fixes"]])),
 ("say", "s127", P, "Um... so we can use electricity, if we handle it with care.", o(pre=.45, post=.5, kw=[["scare", "care"]])),
 *card(3, "m103", "Electricity must be handled safely.", B),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), one wrong, LINE 2 (as the plan). v2: Basil sees the red light,
 #      Momo reads the meter and says the fix (Heart no longer tells it). Pip stays shy through the whole fix.
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes. One: switch off the lights when you leave a room.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: a TV that is switched on but not being used uses no electricity.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: get an electrician to replace frayed wires.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", B, "Line two. Nobody is using the TV, but its red light is on.", o(pre=.2, post=.3, kw=[["nline", "two"], ["nred", "red"]])),
 ("say", "n104b", H, "Look at the meter beside it. What do you notice?", o(pre=.5, post=.5, kw=[["nmeter", "meter"]])),
 ("say", "n104c", M, "It's still counting! The TV still uses electricity!", o(pre=.45, post=.5, kw=[["strike", "counting"], ["fixw", "uses"]])),
 ("say", "n104d", H, "So how could we stop that?", o(pre=.5, post=.3, kw=[["nstop", "stop"]])),
 ("say", "n104e", M, "Switch it off at the wall when you are done!", o(pre=.45, post=.3, kw=[["nswitch", "switch"], ["nwall", "wall"]])),
 ("say", "n104f", B, "Hmm. My remote only left it on standby.", o(pre=.45, post=.3, kw=[["nstandby", "standby"]])),
 ("say", "n105", P, "Um... standby still counts. Noted.", o(pre=.5)),
 ("say", "n106", M, "We must do our part to conserve electricity.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: Pip spots the overloading; card 3 lights; Momo turns her own pick round (wet hands are the hazard, drying is the fix); Pip
 #      checks card 2; YOU +1, Pip +1; Basil: got it
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which one is a hazard? Look at the three cards again.", o(pre=.2, post=.4, kw=[["acards", "cards"]])),
 ("say", "a102", P, "Um... five plugs and two adaptors. That's overloading!", o(pre=.45, post=.3, kw=[["afive", "five"], ["aover", "overloading"]])),
 ("say", "a103", H, "Number three: the overloaded power strip!", o(pre=.4, post=.3, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a104", M, "Too many plugs on one socket can lead to a fire, so unplug some!", o(pre=.45, post=.4, kw=[["afire", "fire"], ["aunplug", "unplug"]])),
 ("say", "a105", H, "Now look at card one. Is drying your hands a hazard?", o(pre=.5, post=.3, kw=[["a1", "one"], ["adry", "drying"]])),
 ("say", "a106", M, "No! Wet hands are the hazard. Drying them is the fix! I had it backwards!", o(pre=.45, post=.3, kw=[["awet", "wet"], ["afix", "fix"]])),
 ("say", "a107", H, "And card two? Look at the hand, and look at the switch.", o(pre=.5, post=.3, kw=[["a2", "two"], ["ahand", "hand"], ["aswitch", "switch"]])),
 ("say", "a108", P, "Um... a dry hand. No water, no bare metal. And the TV goes right off.", o(pre=.45, post=.3, kw=[["adryh", "dry"], ["aoff", "off"]])),
 ("say", "a109", M, "So cards one and two are safe, smart habits!", o(pre=.45, post=.3, kw=[["asafe", "safe"], ["ahabits", "habits"]])),
 ("say", "a110", H, "Picked three? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a111", B, "Hmm. Switching off at the wall is smart. Got it.", o(pre=.5, post=.4)),
 # ---- SAFE HANDS: the yellow badge; Heart asks, the buddies read the rules off it
 ("scene", "safe"), ("wait", .25),
 ("say", "f101", H, "Safe hands! Look at the badge. What must we never do?", o(pre=.2, post=.3, kw=[["fsafe", "safe"], ["fbadge", "badge"]])),
 ("say", "f102", P, "Um... never poke anything into a socket.", o(pre=.45, post=.3, kw=[["fpoke", "poke"], ["fsock", "socket"]])),
 ("say", "f103", B, "And never open an appliance. Not even for a quick look.", o(pre=.45, post=.3, kw=[["fopen", "open"], ["fapp", "appliance"]])),
 ("say", "f104", H, "And if you spot a hazard at home?", o(pre=.5, post=.3, kw=[["fspot", "spot"]])),
 ("say", "f105", P, "Don't touch it. Ask an adult!", o(pre=.45, post=.3, kw=[["fadult", "adult"]])),
 ("say", "f106", M, "And water and electricity don't mix!", o(pre=.45, post=.4, kw=[["fwater", "water"], ["fmix", "mix"]])),
 # ---- THE PAYOFF: the living room again (a cut): Basil, his paws just dried on a towel, switches the TV off at the wall; the red light goes out
 ("scene", "livingpayoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.8),
 ("say", "y101", B, "So THAT's how! Dry paws, then switch off at the wall. Safe and smart!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ydry", "dry"], ["yswitch", "switch"], ["ysmart", "smart"]])),
 # ---- THE CLOSE (the P3 ritual), then the like-and-subscribe beat, then the Primary 5 goodbye
 ("scene", "home"), ("wait", .2),
 ("say", "c901", H, "Tell someone at home!", o(pre=.2, post=.5)),
 *kwrecap(KEYWORDS),
 *NYK,
 *BYE,
]
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G)})
