"""EP8 v3 "Shipwreck!" shot plan: which picture, clip or card goes under each spoken line.
Talk shot: ("talk", bg, [(sprite, x, foot, height, flip), ...], opts). The speaker's sprite (matched by name) moves its mouth.
  Every line is its own shot. build3.plan() stages it: the first line on a new set is the scene's WIDE; after that each line is a staged
  close-up of its speaker (cam="w" keeps the wide where the action must be seen; frame=(x0, y0, zoom) gives a hand-set fixed framing;
  on="pip" puts a narrator's line on a close-up of a listener). gl=True: a GLITCH line here cuts to GLITCH in his room (the GLITCH LINK).
Clip shot: ("clip", "K3", opts)  opts: lead = seconds of clip before the voice starts, trim = seconds cut from the clip's start.
term = a key word box at the top. bottles = the glass bottles on the deck: "whole", "break" (a08), "broken". Card shot: ("card", kind, opts).
FACES (teacher, 2 Jan 2027: "why are the human so happy during crisis"): every human picture that smiles is swapped for its worried copy
(gst8/<pose>_w.png, made by make_worried8.py) through the whole story: nobody is safe until the rescue, which is not in this episode.
Buddies use only the painted worried and gasp pictures (eyes open) until the ending recap: their other pictures all smile.
No thumbs-up, smile or wave before the ending recap. pip_present is never used.
MOMO (teacher, 2 Jan 2027: "Momo should not be speaking (shouting pose) in this pose all the time ... I really dislike this momo's speaking pose"):
the paws-at-face gasp (momo_gasp) is not used any more. Her speaking pictures in the wreck are worried (paws together), tell (one paw held out,
explaining), halt (one paw up: "wait!") and calm (arms down): the last three are her painted wave / wave2 / stand pictures with the smile
repainted as her worried mouth (make_momo8.py).
The WATER CRATE (teacher: "show the water drop and sank to the bottom of the ocean"): the crate of drinking-water bottles stands on the deck
(dress "crate") in every deck shot until m07; two shots with no line (_sink1, _sink2) show it go over the side on the metal cover and sink."""
WORRIED = {"kuya_jun_push", "kuya_jun_front", "kuya_jun_side", "lakshmi_front", "okafor_front", "paolo_front", "leo_front", "arun_side", "arun_kneel_work", "lola_nena_kneel_reach"}
def hw(n): b, _, p = n.partition("+"); return (b + "_w" if b in WORRIED else b) + ("+" + p if p else "")      # "+thing" = the copy of the picture that holds it (make_props8.py)
# character groups (x, foot, height)
def P(p="worried", x=560, f=1010, h=330, fl=False): return ("pip_" + p, x, f, h, fl)
def M(p="worried", x=900, f=1010, h=320, fl=False): return ("momo_" + p, x, f, h, fl)
def B(p="worried", x=1240, f=1005, h=330, fl=True): return ("basil_" + {"worried": "worry", "smile": "smile2"}.get(p, p), x, f, h, fl)   # worry = the worried painting with small talking mouths
def JN(p="front", x=1560, f=1045, h=580, fl=False): return (hw("kuya_jun_" + p), x, f, h, fl)
def AR(p="side", x=380, f=1045, h=520, fl=False): return (hw("arun_" + p), x, f, h, fl)
def LK(p="front", x=1640, f=1050, h=540, fl=False): return (hw("lakshmi_" + p), x, f, h, fl)
def OK(p="front", x=1500, f=1050, h=560, fl=False): return (hw("okafor_" + p), x, f, h, fl)
def BE(p="front", x=1300, f=1050, h=380, fl=False): return (hw("bea_" + p), x, f, h, fl)
def LE(p="front", x=1560, f=1050, h=400, fl=False): return (hw("leo_" + p), x, f, h, fl)
def PA(p="front", x=1440, f=1050, h=360, fl=False): return (hw("paolo_" + p), x, f, h, fl)
def LN(p="front", x=1700, f=1050, h=520, fl=False): return (hw("lola_nena_" + p), x, f, h, fl)
def ST(p="front", x=1450, f=1040, h=640, fl=False): return ("stranger_" + p, x, f, h, fl)
def GL(p="idle", x=700, f=1000, h=520, fl=False): return ("glitch_v3" + p, x, f, h, fl)
BUD = lambda p="worried", q="worried", r="worried": [P(p, 640), M(q, 960), B(r, 1280)]
def T(bg, chars, **o): return ("talk", bg, chars, o)
def C(k, **o): return ("clip", k, o)
def I(ins, bg, frame, **o): return ("talk", bg, [], dict(o, ins=ins, frame=frame))      # an object / effect shot (inserts.py) on a fixed closer view of the set
DECKF, SEAF = (560, 640, 2.6), (500, 430, 2.2); ROPEF = (150, 742, 5.6); WIREF = (380, 383, 1.55)      # ROPEF: the row of bottles on the deck, seen very close
D, CAB, SEA, RAFT, RAIN, SAND, NIGHT, ROOM = "B1_boat_deck", "B2_cabin", "B3_open_sea", "B4_raft_crossing", "B5_beach_rain", "B6_open_sand", "B7_beach_night", "B8_glitch_room"
deck = lambda p="worried", q="worried", r="worried", extra=(), bf=True, **o: T(D, [P(p, 640), M(q, 900), B(r, 1160, fl=bf)] + list(extra), **o)     # bf=False: Basil looks right (at Kuya Jun)
KIT = (("kit", 330, 1048),); KITO = (("kit_open", 330, 1048),)          # the first-aid kit stands on the deck from the first deck shot
CRATE = (("crate", 1090, 624),)      # the crate of drinking water, on the deck behind the hatch until it goes over the side (m08)
W_, K_ = dict(bottles="whole", dress=KIT + CRATE), dict(bottles="broken", dress=KIT); KC_ = dict(bottles="broken", dress=KIT + CRATE); KO_ = dict(bottles="broken", dress=KITO); CASE = dict(dress=(("case_open", 1090, 257),))
ARW = [AR("side", 590), P("worried", 1000), M("worried", 1300), B("worried", 1600)]          # Arun and the buddies by the bottles
def arw(pp="worried", mm="worried", bb="worried"): return [AR("side", 590), P(pp, 1000, fl=True), M(mm, 1300, fl=True), B(bb, 1600)]      # the buddies face Arun (the paintings look right; flipped they look left)
SHOT = {
 # HOOK
 "c01": C("K1", pre=.15, trim=.82, cut=.80),      # the film OPENS here: K1 from 0.82 s (he starts to shout; before that he smiles) to 1.62 s (extra hand after), in slow motion;          # K1 only up to 1.62 s: after that Kling grows Kuya Jun an extra hand on the rail (teacher, 2 Jan 2027)
 "c02": T(D, [P("gasp", 1020), JN("push", 1560, 900, 500)], frame=(620, 330, 1.5), **W_),       # Kuya Jun grips the rail, Pip calls for life jackets
 "c03": T(SEA, [], lead=0.2),
 "c04": T(ROOM, [GL("droop", 960)]),
 # THE WRECK
 "w01": deck(extra=[JN("front")], gl=True, **W_, bf=False),
 "w02": deck(extra=[JN("front")], **W_, bf=False),
 "w03": T(D, [P("worried", 540), M("worried", 820), LK("front", 1150), JN("front", 1560)], **W_),
 "w04": T(D, [P("worried", 540), M("worried", 820), LK("front", 1150), JN("front", 1560)], **W_),
 "w05": deck("worried", "worried", "worried", [JN("front")], **W_, bf=False),
 "w06": I("island", RAFT, (363, 10, 1.65)),      # "That island, over there": the island across the stormy sea (the raft of B4 is outside this view; teacher, 2 Jan 2027); w07 is the reaction
 "w07": deck("worried", "worried", "worried", [JN("front")], **W_, bf=False),
 "w08": T(D, BUD(), cam="w", **W_),
 # ACT 1
 "a02": T(D, arw("worried"), cam="c", **W_),
 "a03": T(D, arw(), **W_),
 "a04": T(D, arw(), gl=True, **W_),
 "a05": T(D, arw(mm="halt"), **W_),
 "a06": T(D, arw(bb="worried"), **W_),
 "a07": I("knot_bottles", D, ROPEF),                       # much closer (teacher: "zoom in more to this scene of tying the rope, showing the rope"): the rope and the bottles fill the screen
 "a08": I("knot_bottles", D, ROPEF, cont=True, lead=.55),
 "a09": T(D, [AR("kneel_work", 575, 1045, 420, True), P("worried", 940, fl=True)], frame=(90, 400, 1.6), **KC_),       # Pip faces Arun; Momo is not in this shot (teacher)
 "a10": T(D, [AR("palm+cut", 620), P("worried", 1000, fl=True), M("worried", 1300)], term="FRAGILE", **KC_),
 "a11": I("pull", D, DECKF, term="STRENGTH"),
 "a12": T(D, [AR("side", 620), P("worried", 1000, fl=True), M("worried", 1300)], **KC_),
 "a13": I("knot", D, DECKF, term="FLEXIBLE"),
 # ACT 1b
 "m03": T(D, [M("worried", 640), P("worried", 930), JN("front", 1450)], **KC_),
 "m04": T(D, [M("worried", 640), P("worried", 930), JN("front", 1450)], gl=True, **KC_),
 "m05": T(D, [M("worried", 640), P("worried", 930), B("worried", 1200), JN("front", 1570)], **KC_),
 "m06": I("woodmetal", SEA, SEAF, term="WHAT IT'S MADE OF"),
 "m07": T(D, [M("tell", 760), JN("front", 1350)], **KC_),
 "_sink1": I("sink_top", SEA, SEAF),                           # no line: the cover with the water crate on it drops into the sea and goes under
 "_sink2": I("sink_deep", SEA, (0, 0, 1.0), norain=True),      # no line: under water, it sinks to the sea floor and settles
 "m08": T(D, [M("worried", 760), JN("hands_head", 1350)], lead=.5, **K_),
 "m09": T(D, [M("calm", 760), JN("hands_head", 1350)], **K_),
 "m10": ("card", "predict", {}),
 "m11": I("four", SEA, SEAF, term="FLOAT OR SINK?"),
 # RIDE 1
 "r01": T(D, [M("tell", 960, h=360)], term="TRAPPED AIR", **K_),
 "r02": T(D, [M("calm", 960, h=360)], term="TRAPPED AIR", **K_),
 "r03": I("crack", SEA, SEAF),
 "r04": T(D, [M("tell", 760), P("worried", 1060), B("worried", 1360)], **K_),
 # ACT 2
 "p01": T(CAB, [B("worried", 700, fl=False), OK("front+phonetorch", 1300)], lead=0.8, **CASE),
 "p02": T(CAB, [B("worried", 700, fl=False), OK("front+phonetorch", 1300)], **CASE),
 "b03": T(CAB, [B("worried", 700, fl=False), OK("front+phonetorch", 1300)], gl=True, **CASE),
 "b04": I("soak", D, DECKF, term="THICK IS NOT WATERPROOF"),
 "b05": T(D, [M("tell", 760), AR("palm+cut", 1300, fl=True)], term="PLASTIC", cam="c", **K_),
 "b06": T(D, [M("worried", 760), AR("palm+cut", 1300, fl=True)], **K_),
 "b07": T(D, [P("worried", 760), AR("palm+cut", 1300, fl=True)], **K_),
 # RIDE 2
 "s01": I("absorb", D, DECKF, term="ABSORBS WATER"),
 "s02": T(D, [P("worried", 960, h=360)], **K_),
 "s03": I("bacteria", D, (700, 600, 2.6), term="BACTERIA"),
 "s04": T(D, [P("worried", 960, h=360)], term="INFECTION", **K_),
 "s05": I("compare_wp", D, DECKF, term="WATERPROOF"),
 "s06": T(D, [AR("palm+cut", 560), P("worried", 930, fl=True)], frame=(60, 330, 1.45), **KO_),
 "s07": T(D, [AR("palm+plaster", 560), P("worried", 930, fl=True)], frame=(300, 400, 2.1), **KO_),
 "s08": T(D, [AR("side+plaster", 560), P("worried", 930, fl=True)], **KO_),
 "s09": T(D, [AR("side+plaster", 560), P("worried", 930, fl=True)], **KO_),
 # ACT 3
 "x02": deck("worried", "worried", "worried", gl=True, **K_),
 "x03": deck("worried", "worried", "worried", term="STRONG + FLEXIBLE", **K_),
 "x04": I("floaters", SEA, SEAF, lead=0.4),
 "x05": T(D, [B("worried", 760, fl=False), OK("front+bagtorch", 1250)], frame=(380, 380, 1.6), **K_),
 "k01": T(D, [P("worried", 640), LK("front", 1000), BE("front", 1320), PA("front", 1480), LE("front", 1640)], cam="w", **K_),
 "k02": T(D, [P("worried", 640), LK("front", 1000), BE("front", 1320), PA("front", 1480), LE("front", 1640)], **K_),
 "k03": T(D, [JN("front", 1300)], cam="c", lead=0.6, **K_),          # Jun shouts from the deck; the raft is seen in the clip that follows
 "k04": C("K8", lead=0.2),
 "k05": T(RAFT, [LN("kneel_reach", 700, h=480), B("worried", 1200, fl=True)], frame=(0, 230, 1.3), look=True),   # the raft set opens here, wide
 "k06": T(RAFT, [LN("kneel_reach", 700, h=480), B("worried", 1200, fl=True)], term="STRONG + FLEXIBLE"),
 "k07": C("K9", lead=0.6),
 "k08": T(RAIN, [("leo_crawl", 760, 1010, 250, False), LN("kneel_reach", 1330, 1020, 470, True)], lead=0.5, look=True),
 # ACT 4
 "n01": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380), M("worried", 1480, fl=True)]),
 "n02": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380), M("worried", 1480, fl=True)]),
 "n03": T(RAIN, [LN("sit", 520, h=400), BE("kneel_cup", 1050, h=380), M("halt", 1480, fl=True)]),
 "n04": I("pool", RAIN, (940, 530, 2.0), term="BACTERIA"),
 "n04b": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480, fl=True), B("worried", 560, fl=False)], term="SALT WATER"),
 "n05": T(RAIN, [BE("kneel_cup", 1050, h=380), M("tell", 1480, fl=True)]),
 "n06": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480, fl=True)]),
 "n07": T(RAIN, [BE("kneel_cup", 1050, h=380), M("worried", 1480, fl=True)]),
 "n08": T(RAIN, [BE("sit", 700, h=340), JN("front", 1300)]),
 "n09": I("tarp", RAIN, (430, 270, 1.7), geo=((459, 255), (969, 561), (952, 790)), term="WATERPROOF SHEET"),
 # ACT 5
 "o01": T(RAIN, [B("worried", 700, fl=False), OK("front+phonetorch", 1300)]),
 "o02": T(RAIN, [OK("front+phonetorch", 620), JN("front", 1300)], term="CLEAR VIEW OF THE SKY"),
 "_later": ("card", "later", {}),                                  # "One hour later..." on a plain dark screen (teacher, 2 Jan 2027)
 "_clear": T(SAND, [P("worried", 430), B("worried", 760, fl=False), OK("front+torch", 1110), JN("side+phone", 1480, fl=True)], cam="w", clearing=True, look=True),   # the rain thins and stops, the light lifts
 "o02b": T(SAND, [P("smile", 430), B("smile", 760, fl=False), OK("front+torch", 1110), JN("side+phone", 1480, fl=True)]),                       # relief: "Finally, clear sky!"
 "o03": T(SAND, [P("worried", 430), B("worried", 760, fl=False), OK("front+torch", 1110), JN("side+phone", 1480, fl=True)]),
 "o04": T(SAND, [P("worried", 430), B("worried", 760, fl=False), OK("front+torch", 1110), JN("side+phone", 1480, fl=True)]),
 # (teacher, 2 Jan 2027: "we have this scene with satelite phone. Why dont use it?") the SOS call is the painted picture NB_phone_sand, brought to
 # life in code (paint8.py: Kuya Jun's mouth and blink, the buddies' eyes, sea shimmer, leaf sway). o05 = the whole picture; o06 = one fixed closer
 # view of the same picture (so no picture is held over 10 s). The camera never moves inside either shot.
 "o05": C("NBphone", paint="NB_phone_sand", lead=0.5),
 "o06": C("NBphone2", paint="NB_phone_sand", frame=(195, 400, 1.6)),
 "o07": T(SAND, [P("worried", 430), B("worried", 760, fl=False), OK("front+torch", 1110), JN("side+phone", 1480, fl=True)]),
 "o08": T(SAND, [M("worried", 600), B("worried", 950, fl=False), LK("front", 1450)]),
 "o09": T(SAND, [M("calm", 600), B("worried", 950, fl=False), LK("front", 1450)]),
 # ACT 6
 "x06": T(NIGHT, [OK("front+torch", 1300), B("worried", 700, fl=False)], gl=True),
 "x07": T(NIGHT, [OK("front+torch", 1300), B("worried", 700, fl=False)], term="OPAQUE"),
 "x08": I("light", NIGHT, (500, 560, 2.1), term="TRANSPARENT", dim=70),
 "k10": T(NIGHT, [B("worried", 700, fl=False), LE("front+lantern", 1200), LK("front", 1500)], lead=0.6),
 "x09": T(NIGHT, [LE("front+lantern", 1200), LK("front", 1500)], frame=(780, 440, 1.7)),
 # CLOSE
 "z00": C("K14", lead=0.4),
 "z01": T(NIGHT, [AR("side+plaster", 500), LK("front", 800), BE("front", 1050), PA("front", 1200), LE("front+lantern", 1370)], frame=(330, 400, 1.6)),
 "z02": T(NIGHT, BUD(), on="pip"),
 "z03": T(ROOM, [GL("droop", 960)]),
 "z04": T(ROOM, [GL("droop", 960)]),
 "z05": T(ROOM, [GL("droop", 960)]),
 # the WIRE (teacher, 2 Jan 2027): the Stranger stands on GLITCH's right and FACES him (his pictures look right, so they are flipped). A data cable
 # hangs from the console in every room shot; in z07 he pushes its plug into the port in GLITCH's ear piece; in _wire (no line) a pulse runs down
 # the wire, and only then GLITCH's eyes turn red; the wire stays in to the end (z09, e05, e06).
 "z06": T(ROOM, [GL("droop", 620, 965), ST("shoulder_hand", 1010, 1085, fl=True)], gbob=.3),
 "z07": T(ROOM, [GL("droop", 620, 965), ST("arm_forward", 996, 1085, fl=True)], frame=WIREF, wire="hand", plug_at=.75, gbob=.3),
 "z08": T(ROOM, [GL("up", 620, 965), ST("front", 1150, 1085)], wire="in"),
 "_wire": T(ROOM, [GL("up", 620, 965), ST("side", 1150, 1085, fl=True)], frame=WIREF, wire="pulse", red=True, pulse_at=.35, red_at=1.6),
 "z09": T(ROOM, [GL("hold", 620, 965), ST("side", 1150, 1085, fl=True)], red=True, wire="live"),
 "z10": T(NIGHT, [P("worried", 960, h=380)], cam="w"),
 # ENDING (the recap, outside the story: the buddies may smile again)
 "e01": I("recap", RAIN, (0, 0, 1.0)),
 "e02": T(RAIN, BUD("thumbsup", "stand", "smile")),
 "e03": T(RAIN, BUD("thumbsup", "stand", "smile")),
 "e05": T(ROOM, [GL("proud", 960)], red=True, cam="w", wire="live"),
 "e06": T(ROOM, [GL("proud", 620), ST("notebook", 1350)], red=True, wire="live"),
 "e06b": ("card", "storm", {}), "e06d": ("card", "storm", {"cont": True}),
 "e07": T(RAIN, BUD("thumbsup", "stand", "smile"), cam="w", sub=True),
}
WHO_SPRITE = {"pip": "pip_", "momo": "momo_", "basil": "basil_", "jun": "kuya_jun_", "arun": "arun_", "lakshmi": "lakshmi_", "okafor": "okafor_",
              "bea": "bea_", "leo": "leo_", "lola": "lola_nena_", "stranger": "stranger_", "glitch": "glitch_"}
# lines said by someone who is in the clip, or the inset: GLITCH lines always show the inset unless he is on screen
