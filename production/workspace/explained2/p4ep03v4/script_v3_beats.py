"""P4 EP3 script v3 beats as data: the series timing model, the beat table rows and the shot plan come from here.
Each scene: (name, title, [items]); item = ("L", id, who, text, shot, react/on-screen) a spoken line, or ("H", secs, shot, what) a hold.
shot = (KIND, subject) where KIND in WIDE, MED, TWO, CU, INS (insert), REACT, CARD; "=" keeps the shot before (same shot)."""
import re, sys
RATE = {"heart": 2.9, "pip": 2.7, "momo": 2.7, "basil": 2.7, "glitch": 2.6, "lim": 2.4, "all": 2.2}
KW = {"z702", "z703", "r809", "q902"}   # +2.0 s each (the key word pop)
SLOW = {"ride"}                          # Heart 2.6 w/s in the ride
S = []
def sc(name, title, items): S.append((name, title, items))

sc("cold", "THE PROBLEM: a leaf with no owner, a robot with sticky tape, and a deadline", [
 ("L", "c101", "basil", "A leaf with no owner. Finally, a case for Detective Basil!", ("WIDE", "the void deck, the Help Desk, the trio, the leaf on the desk; GLITCH not yet in"), "Basil plops on the deerstalker (FLUMP!)"),
 ("H", 1.0, ("TWO", "Pip turns as GLITCH rolls in from the right with his tape roll: SKRRRITCH! (cut on the action; 60+ px apart)"), "the trio turn"),
 ("L", "c103", "glitch", "Fallen leaf detected. Colour: green. Size: big. Owner: the mango tree.", ("CU", "GLITCH, his scanner screen: green swatch, ruler, OWNER: MANGO TREE"), "his screen fills in as he speaks (green swatch, ruler, OWNER)"),
 ("L", "c104", "momo", "Wait. Did you tape a mango leaf onto my pandan?", ("CU", "Momo, horrified; the reverse shot: she looks right, towards GLITCH"), ""),
 ("H", 1.0, ("INS", "the pandan pot: a wide mango leaf sticky-taped among the long straps (the tape shines)"), "noir sting"),
 ("L", "c105", "glitch", "Correct. Thirty-one leaves returned.", ("MED", "GLITCH by the hedge (a mango leaf taped on it too), tearing a strip in the pause after Correct.: SKRITCH!"), "SKRITCH!"),
 ("L", "c106", "pip", "Um... you taped them onto the wrong plants!", ("CU", "Pip, worried"), ""),
 ("L", "c107", "glitch", "Impossible. At twelve noon, I return every leaf in the void deck.", ("CU", "GLITCH, screen: FULL SWEEP 12:00 · NOW 11:52"), "clock tick"),
 ("L", "c108", "basil", "Hold it! Nobody tapes anything until Detective Basil cracks this case!", ("MED", "the trio, Basil centre, paw up; Pip and Momo step in beside him"), "ACTION stab"),
 ("L", "c109", "glitch", "Prove it. You have eight minutes.", ("CU", "GLITCH, the clock 11:52"), ""),
 ("L", "c110", "heart", "One leaf. Three suspects. Eight minutes.", ("INS", "MOCK-EPIC (the episode's one): letterbox bars, three solemn inserts: the leaf / the three plants / the clock"), "trailer voice, boom"),
])
sc("title", "Title slam", [("L", "c111", "heart", "The Case of the Mystery Leaf!", ("CARD", "THE CASE OF THE / MYSTERY LEAF! on the case-file folder"), "dun-dun")])
sc("witness", "THE WITNESS (the hidden animal)", [
 ("L", "w201", "heart", "Every case needs a witness. The snail saw everything. Can you spot it?", ("INS", "the snail in its ring on the pandan pot's rim, the crown on its shell"), ""),
])
sc("fixcards", "THE FIX CARDS: three ways to crack the case", [
 ("L", "f301", "momo", "Clue one: the colour. Let's match its exact green.", ("TWO", "Momo + card 1 popping beside her"), ""),
 ("L", "f302", "pip", "Clue two: the size. Careful scientists measure!", ("TWO", "Pip + card 2; ruler, tape measure, clipboard pile up"), "tok tok tok"),
 ("L", "f303", "basil", "Clue three: read every part of the leaf. Leaf it to me!", ("TWO", "Basil + card 3, tapping his hat"), ""),
 ("H", 1.2, ("WIDE", "the huddle under the three cards: nobody laughs"), "SAD TROMBONE 1"),
 ("L", "f304", "glitch", "Joke detected. Laughter: zero.", ("CU", "GLITCH, laugh meter at 0"), ""),
 ("L", "f305", "heart", "Which clue cracks the case? Show me one, two or three fingers!", ("WIDE", "all three turn to the viewer under the cards"), ""),
])
sc("lock", "THE LOCK-IN", [("H", 6.5, ("CARD", "the blue stage, the ring, the leaf, the three cards glow in turn"), "ticks, bell, LOCKED IN!")])
sc("picks", "The picks + high-five miss", [
 ("H", 1.2, ("WIDE", "each buddy under their card: Momo 1, Pip 2, Basil 3"), "three pops"),
 ("L", "p401", "momo", "Team high-five!", ("TWO", "Momo and Basil, paws up"), ""),
 ("H", 1.2, ("MED", "MISS: Pip's paws are full of tools (whiff.)"), "whiff"),
 ("L", "p402", "heart", "Let's test them! Clue one.", ("CU", "GLITCH's screen clock 11:54"), ""),
])
sc("colour", "CLUE 1 TESTED: the colour (fast)", [
 ("H", 2.0, ("INS", "three snap inserts, cut on each boop: the swatch against the pandan, the mango, the hibiscus: the same green"), "boop boop boop"),
 ("L", "o501", "momo", "Green. Green. Green. They're ALL green!", ("CU", "Momo"), ""),
 ("H", 1.0, ("REACT", "Momo's oops; Pip's kind wince"), "SAD TROMBONE 2"),
 ("L", "o502", "glitch", "Recalculating. The leaf belongs to all three plants.", ("MED", "GLITCH tearing three strips"), "SKRITCH! x3"),
 ("L", "o503", "pip", "Um... a leaf can only come from one plant.", ("CU", "Pip"), ""),
 ("L", "o504", "heart", "Most leaves are green, so colour alone can't tell these three apart.", ("INS", "card 1 NOT ENOUGH; inset: the mango's young red leaves, a purple-leaved plant"), ""),
 ("L", "o505", "basil", "Every suspect has the same alibi.", ("CU", "Basil, deadpan"), "rimshot 2"),
])
sc("size", "CLUE 2 TESTED: the size (and the pandan flop)", [
 ("L", "s601", "pip", "The mango tree is the biggest plant, so it must have the biggest leaves.", ("MED", "Pip under the mango tree, ruler out"), ""),
 ("L", "s602", "glitch", "Agreed. Big tree, big leaf.", ("CU", "GLITCH, thumbs-up icon"), "smug ding"),
 ("L", "s603", "pip", "...Oh no. GLITCH agrees with me.", ("CU", "Pip"), ""),
 ("H", 2.0, ("INS", "two side-by-side cards: mystery vs an old mango leaf (smaller), mystery vs a young one (bigger)"), "clack clack"),
 ("L", "s604", "pip", "One is bigger. One is smaller. That doesn't help!", ("MED", "Pip, puzzled, stepping back"), ""),
 ("H", 2.0, ("WIDE", "held wide for the gag: Pip backs into the pandan; a long leaf flops over his head and down his back: FLOP!"), "SAD TROMBONE 3"),
 ("L", "s605", "momo", "Pip! The little pandan has the longest leaves of all!", ("CU", "Momo laughing"), ""),
 ("L", "s607", "heart", "Leaves on one plant come in many sizes. So size is a weak clue.", ("INS", "card 2 WEAK CLUE"), ""),
 ("H", .8, ("INS", "GLITCH's screen, full frame: 11:56 (wordless)"), "clock tick"),
])
sc("zoom", "ZOOM IN! (Dr Binocs style: the leaf big on a plain backdrop, one part at a time)", [
 ("L", "z701", "basil", "Then we read the leaf, part by part. ZOOM IN!", ("WIDE", "the zoom scene opens on its wide: the trio round the leaf on the desk, Momo's magnifier over it"), ""),
 ("H", .7, ("MOVE", "CAMERA MOVE 1 of 2: a fast zoom into the leaf, an iris opens on the leaf big on a plain backdrop; ZOOM! in the air"), "whoosh, ZOOM!"),
 ("L", "z702", "basil", "This flat, wide part is the leaf blade. It's usually the biggest part.", ("INS", "the leaf big, plain cream backdrop; the BLADE fills with light green; LEAF BLADE + 'the flat, wide part'; Basil small at the right (the host)"), "chime"),
 ("L", "z703", "pip", "This short stalk is the leaf stalk. It attaches the leaf to the stem.", ("INS", "closer on the stalk and the twig; RED TRACE along the stalk; LEAF STALK + 'attaches the leaf to the stem'; Pip at the right"), "chime"),
 ("L", "z704", "heart", "The stem belongs to the plant. The leaf stalk belongs to the leaf.", ("INS", "the twig (STEM, brown chip) and the stalk (LEAF STALK, red chip) side by side; '✗ leaf stem' chip"), ""),
 ("L", "z706", "momo", "This line down the middle is the main vein. It starts at the leaf stalk.", ("INS", "the whole leaf; RED TRACE from the stalk to the tip; MAIN VEIN + 'runs down the middle'; Momo at the left (the host)"), ""),
 ("L", "z707", "heart", "The main vein branches into smaller veins, all over the blade.", ("INS", "the smaller veins light up yellow, branch by branch; SMALLER VEINS"), ""),
 ("L", "z708", "basil", "And all the way round the leaf blade is its edge.", ("INS", "RED TRACE runs round the outline; EDGE + 'the outline of the leaf blade'; Basil at the right"), ""),
 ("L", "z709", "momo", "Ours is bumpy, like tiny teeth!", ("CU", "Momo, her fingertip on the edge, magnifier on the teeth"), ""),
 ("L", "z710", "momo", "But WHERE do all the little veins go?", "=", ""),
])
sc("ride", "THE RIDE (Magic School Bus style): shrink, ride a drop of water through the leaf", [
 ("L", "r801", "heart", "Let's find out. Hop into a drop of water, and shrink!", ("MED", "the trio at the desk"), "SHRINK! (bloop)"),
 ("H", 1.0, ("WIDE", "the trio pop into a clear water drop on the leaf stalk's cut end"), ""),
 ("L", "r802", "pip", "Um... are we sure we can un-shrink?", ("CU", "Pip inside the drop"), ""),
 ("L", "r803", "heart", "First stop: the leaf stalk, a narrow tunnel.", ("WIDE", "the drop slides into the stalk tunnel; a station sign LEAF STALK"), "trickle"),
 ("L", "r804", "basil", "The main vein! The widest path, right down the middle!", ("TWO", "Basil and Momo at the front of the drop; sign MAIN VEIN"), ""),
 ("L", "r805", "heart", "Paths branch off. Smaller veins, then smaller still.", ("WIDE", "branching channels, narrower each time; sign SMALLER VEINS"), ""),
 ("L", "r806", "momo", "We're splitting up! Pip, go left!", ("TWO", "the drop splits in two at a fork: Momo + Basil right, Pip left"), "bloop"),
 ("H", .8, ("WIDE", "the paths join; the two drops merge again (bloop)"), "bloop"),
 ("L", "r808", "heart", "They split and join all over the leaf, like a net.", ("WIDE", "the view rises: the whole web of veins glows like a net"), "bell chord"),
 ("H", 1.0, ("INS", "POP! back to full size at the desk"), "pop"),
 ("L", "r809", "basil", "Veins that split and join like a net are called net veins!", ("MED", "Basil with the leaf; NET VEINS pops"), "chime"),
])
sc("suspects", "THE SUSPECTS, cleared one by one (two twists)", [
 ("L", "q901", "basil", "Suspect one: the pandan. Its veins run side by side, end to end.", ("WIDE", "the case board and the three suspects"), ""),
 ("L", "q902", "momo", "Like the lanes on a running track! Those are parallel veins.", ("INS", "pandan leaf beside the mystery leaf; the running-track inset; Momo at the left"), "chime"),
 ("L", "q903", "heart", "Our leaf has net veins, so the pandan is cleared.", ("INS", "the pandan mugshot stamped CLEARED"), "stamp"),
 ("L", "q905", "pip", "Suspect two: the mango tree. Its leaves have net veins too!", ("MED", "Pip at the mango tree, two leaves side by side"), ""),
 ("L", "q906", "basil", "Net veins! The mango tree did it! CASE CLOSED!", ("CU", "Basil, the stamp high (low angle)"), "ACTION stab, cut short"),
 ("L", "q907", "glitch", "Mango. As I calculated.", ("CU", "GLITCH, smug"), "smug ding"),
 ("L", "q908", "pip", "Um, Basil? Two suspects have net veins.", ("TWO", "Pip and Basil"), ""),
 ("H", 1.2, ("REACT", "FREEZE: Basil, stamp in mid-air, looks at GLITCH's big screen smile"), "record scratch"),
 ("L", "q909", "heart", "Basil is not an expert at waiting.", "=", ""),
 ("L", "q910", "basil", "Case... not closed. Good catch, Pip.", ("CU", "Basil lowers the stamp"), ""),
 ("L", "q911", "momo", "But WHY does the mango leaf feel smooth, and ours bumpy?", ("CU", "Momo, fingertip along both edges"), ""),
 ("H", 3.0, ("INS", "THINK card: 'Spot the difference: look at the edges.' the two leaves side by side"), "three soft ticks"),
 ("L", "q912", "heart", "Zoom in on the edges. The mango leaf has a straight edge.", ("INS", "RED TRACE round the mango leaf; STRAIGHT EDGE 'smooth all the way round'"), ""),
 ("L", "q913", "heart", "Our mystery leaf has a jagged edge, with tiny teeth.", ("INS", "RED TRACE round the mystery leaf; JAGGED EDGE 'tiny teeth, like a saw'"), ""),
 ("H", 1.0, ("INS", "both side by side, both traced; the mango mugshot stamped CLEARED (wordless)"), "stamp"),
 ("L", "q915", "basil", "Suspect three: the hibiscus. Let's compare.", ("MED", "Basil at the hedge, the mystery leaf beside a leaf on the hedge"), ""),
 ("H", 1.2, ("INS", "side by side: the hedge leaf has a STRAIGHT edge (red traces); a ✗ chip"), "uh-oh"),
 ("L", "q916", "basil", "A straight edge? It doesn't match!", ("CU", "Basil, shocked"), ""),
 ("H", .8, ("INS", "GLITCH's screen, full frame: 11:59 (wordless)"), "tick tick"),
 ("L", "q918", "pip", "Wait. That leaf isn't joined to the stem by a leaf stalk.", ("CU", "Pip, peering"), ""),
 ("L", "q919", "momo", "It's TAPED on! It's a mango leaf!", ("INS", "close on the hedge leaf: a red trace round the TAPE; no stalk joining the stem"), "SKRITCH (peel)"),
 ("L", "q920", "glitch", "...Returned this morning. Efficiently.", ("CU", "GLITCH, eyes sideways"), ""),
 ("L", "q921", "heart", "A real leaf is attached to the stem by its leaf stalk. Like this one.", ("INS", "a real hibiscus leaf, its stalk joined to the twig (red trace), beside the mystery leaf"), ""),
 ("L", "q922", "basil", "Net veins. Jagged edge. Oval, with a pointed tip. Every clue matches!", ("INS", "three ticks pop, each joined by a plain line: veins, edge, shape; Basil at the right"), "tick x3"),
 ("L", "q924", "basil", "NOW it's case closed!", ("CU", "Basil looks to Pip; Pip nods"), "BIG STAMP"),
 ("H", 1.4, ("WIDE", "the high-five LANDS (Pip puts his tools down first): CLAP!; GLITCH's clock 11:59:58"), "CLAP!"),
])
sc("glitch", "THE VILLAIN: noon, 'Show me the data', and the peace", [
 ("L", "g1001", "glitch", "Twelve noon. My scan said mango. Show me the data.", ("CU", "GLITCH, clock 12:00, arms crossed"), "noon chime"),
 ("L", "g1002", "basil", "Here's the data.", ("TWO", "Basil holds the case file up to GLITCH (60 px clear)"), ""),
 ("H", 1.2, ("INS", "the evidence on his chest panel, one picture at a time: parallel vs net, straight vs jagged, the hibiscus match"), "scanner"),
 ("L", "g1003", "pip", "Pandan: parallel veins. Mango: a straight edge. Hibiscus: every clue matches.", ("TWO", "Pip reading the clipboard to GLITCH"), ""),
 ("H", 1.2, ("CU", "GLITCH freezes: swirly eyes, BZZT!"), "BZZT!"),
 ("L", "g1004", "glitch", "Error. Colour: the same. Size: different. Owner... hibiscus.", "=", ""),
 ("L", "g1005", "basil", "You rushed. I rushed too. Now we both check every clue.", ("TWO", "Basil and GLITCH; Basil leans in kindly"), ""),
 ("L", "g1006", "glitch", "Updating! Lesson stored: read a leaf by its parts. Colour and size: weak clues.", ("CU", "GLITCH, UPDATING bar, then arms up"), "upgrade chime"),
 ("H", 1.5, ("INS", "KNOWLEDGE LOG · ENTRY 2 · LESSON · BEATEN BY: OBSERVE AND COMPARE (the 8-frame chill)"), "file click, low hum"),
 ("H", 1.0, ("MED", "GLITCH rolls to the hedge with the mystery leaf and a fresh strip of tape (wordless)"), "SKRITCH"),
 ("L", "g1008", "lim", "Aiyoh. Leaf drop already, cannot stick back one lah.", ("CU", "Uncle Lim (only for his line), by the hedge"), ""),
 ("L", "g1009", "lim", "The plant grows new leaves. Slowly, slowly.", "=", "inset: new leaves unfolding at a twig tip"),
 ("L", "g1010", "glitch", "...Removing tape.", ("CU", "GLITCH, sheepish"), ""),
 ("H", 1.8, ("INS", "three snap inserts: each taped leaf peeled off (SKRITCH! x3) into Pip's basket"), "SKRITCH! x3"),
 ("L", "g1011", "momo", "My pandan smells like pandan cake again!", ("CU", "Momo hugging the pandan pot"), ""),
])
sc("reveal", "THE WITNESS REVEAL", [
 ("L", "r1101", "heart", "Did you spot the snail? It was under a hibiscus leaf, nibbling!", ("INS", "the snail in its ring under a hibiscus leaf"), ""),
 ("L", "r1102", "momo", "Snails eat leaves. A snail's tongue has thousands of tiny teeth!", ("CU", "Momo, excited; inset: the tongue's rows of teeth"), ""),
 ("L", "r1104", "heart", "Tell someone at home!", ("WIDE", "the trio"), ""),
])
sc("words", "THE WORDS THAT EARN MARKS (Pip reads)", [
 ("L", "m1201", "heart", "Now, here are the words that earn marks.", ("CARD", "the cream card, Pip big at the left"), ""),
 ("L", "m1202", "pip", "Say it with me!", "=", ""),
 ("H", .8, "=", ""),
 ("L", "m1203", "pip", "The main parts of a leaf are the leaf blade, the leaf stalk, the main vein and the smaller veins.", ("CARD", "the card close, the words lighting up, Pip's face chip"), ""),
 ("L", "m1204", "pip", "The leaf stalk attaches the leaf to the stem.", ("CARD", "the card + all three mouthing along"), ""),
 ("L", "m1205", "pip", "The veins can be arranged in a parallel pattern or a net pattern.", ("CARD", "the card close on line 3, Pip at the left"), ""),
 ("H", 1.2, "=", ""),
])
sc("finish", "THE COSY END", [
 ("L", "k1303", "glitch", "Fallen leaf. Net veins. Jagged edge. Hibiscus. It stays on the ground.", ("MED", "GLITCH scans a leaf on the ground (blade · stalk · veins ticks), puts his tape away"), ""),
 ("L", "k1304", "pip", "Basil, am I shorter than a pandan leaf?", ("TWO", "Pip under the pandan's arching leaf, Basil"), ""),
 ("L", "k1305", "basil", "Case closed.", "=", "rimshot 3"),
 ("L", "k1306", "heart", "Picked clue three? You win a point, and so does Basil!", ("WIDE", "the trio; the four-face score bar YOU 1, BASIL 1"), "coin"),
])
sc("next", "THE LINK TO EP4 (wordless)", [
 ("H", 1.6, ("WIDE", "DING! a potted cactus hops onto the desk, three plastic leaves taped on"), "DING!"),
 ("H", 1.4, ("TWO", "all three turn, slowly, to GLITCH"), ""),
 ("L", "n1401", "glitch", "...Not me.", ("CU", "GLITCH, eyes darting sideways"), "small beep"),
 ("L", "n1402", "heart", "Next time, a prickly customer at the Help Desk!", ("WIDE", "the trio, surprised"), ""),
])
TAIL = [("kwrecap", 14.7), ("nyk", 11.1), ("outro", 4.0), ("blooper", 6.0), ("glitchend", 5.0)]

def words(t): return len(re.findall(r"[A-Za-z0-9']+", t))
def sents(t): return max(1, len(re.findall(r"[.!?](\s|$)", t.replace("...", "…"))))
def model():
    t = 0.0; rows = []; nwords = 0; longest = (0, "")
    for name, title, items in S:
        t0 = t
        for it in items:
            if it[0] == "H": rows.append((t, name, it)); t += it[1]; continue
            _, id_, who, text, shot, note = it; r = RATE[who] if not (name in SLOW and who == "heart") else 2.6
            d = words(text) / r + .35 * (sents(text) - 1); nwords += words(text)
            if d > longest[0]: longest = (d, id_)
            rows.append((t, name, it, d)); t += d + .55 + (2.0 if id_ in KW else 0)
        t += 1.0
    story = t
    for nm, d in TAIL: t += d
    return rows, story, t, nwords, longest
if __name__ == "__main__":
    rows, story, end, nw, lg = model()
    for r in rows:
        if r[2][0] == "L": print(f"{int(r[0]//60)}:{r[0]%60:04.1f} {r[1]:9} {r[2][1]:6} {r[2][2]:6} {r[3]:4.1f}s  {r[2][3]}")
    print(f"story {story:.1f}  end {end:.1f} = {int(end//60)}:{end%60:04.1f}; built x0.97 = {end*.97/60:.2f} min; words {nw + 40}; longest line {lg[0]:.1f}s {lg[1]}")
