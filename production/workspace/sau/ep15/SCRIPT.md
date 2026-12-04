# TheOneApp, Explored · EP15 · "Virus vs Bacteria! Why Won't The Doctor Give Antibiotics For A Cold?"

**DRAFT 1, 4 Dec 2026, for the teacher's "go". SCRIPT ONLY: nothing voiced, built, rendered, uploaded or put on the board.**
All video work is paused until Mon 7 Dec 2026; Explored never renders before the teacher's "go".
The teacher (4 Dec 2026): "this is a really cool video related to TheOneApp Explored. https://www.youtube.com/watch?v=gswXqhTiMiU
https://www.youtube.com/watch?v=CKpbLrgWMQU&t=1263s It talks about various diseases related to singapore and the neighboring countries. You may
apply classification and group 2 or more related diseases together to talk about it. For example, virus VS bacteria. I want the microscopic journey."
The two videos are CNA Insider's two-part documentary "Outbreak" (Part 1 CKpbLrgWMQU "The Worst Outbreaks That Tested Singapore - HIV, Nipah, SARS";
Part 2 gswXqhTiMiU "How Singapore's Hunting Down The Next Pandemic Virus"). YouTube blocks downloads from the cloud, so neither was watched: this script
uses only their chapter lists and Part 2's description ("keep familiar threats such as tuberculosis and measles in check"), and takes every fact from
agency pages (rule 5). No news footage (rule 6).

Narrator Heart; buddies Pip (he, grey chinchilla), Momo (she, orange kitten), Basil (he, teal bearded dragon), plain paintings, no items, no discs.
Textbook links said aloud (rule 2): **P3 Diversity of living things** (four main groups: plants, animals, fungi and bacteria; living things grow and
reproduce; harmful and useful bacteria) and **P5 The human respiratory system** (air passes through the nose and windpipe into the lungs).
Classification as the teacher asked: two germs from the documentary, grouped by what they ARE: **measles (a virus) vs tuberculosis, TB (a bacterium)**.
Both spread through the air when an infected person coughs, and both have a vaccine on Singapore's National Childhood Immunisation Schedule.

**The one question:** *What is the difference between a virus and a bacterium, and why does it matter when you are sick?* In one sentence afterwards:
"A bacterium is a living thing that grows and splits in two by itself; a virus is far smaller and can only make copies inside a body cell, so
antibiotics work on bacteria but not on viruses, and vaccines train our defenders before either arrives."

**Episode number: EP15.** EP14 (water bears) is the last Explored script (draft, 3 Dec 2026, `ep14/SCRIPT.md`); no `ep15/` existed.

**What changed from the plan, and why (all small; the plan is kept):**
1. **The white blood cell does not swallow or beat either germ on screen.** The sources show that TB bacteria are taken in by the lungs' own white blood
   cells (alveolar macrophages) and some survive inside them, and that measles viruses' first targets in the airways are also white blood cells
   (alveolar macrophages and dendritic cells). A "defender gobbles the germ" shot would teach a wrong idea (rule 9). So the defender only MEETS the two
   germs, sees how each one makes more of itself, and the journey ends on what vaccines do: train the body's defenders to know the germs quickly.
2. **The measles size is 0.12 to 0.25 µm** (CDC Pink Book: "120 to 250 nm in diameter"), not 0.1 to 0.3 µm. Drawn at that size.
3. **"Imagine someone nearby has TB"**: the coughing person is never shown (no blame, no fear), only a droplet arriving, under a card "IMAGINE…".
4. **The news is the documentary plus one CDA fact** (measles vaccination for children mandated in 1985; cases fell a lot). No SARS or Nipah line at all:
   the episode is about TB and measles, and dropping them keeps it gentle and under 5:05.

## Files and build (after the "go")

`make_segments.py` -> `ep15_segments.json`, `short1_segments.json`, `short2_segments.json` (copy `ep14/make_segments.py`: it checks rule 1, the
music-free journey, and that every key word, goal and close row is said, and prints an estimated time per part). `thumb_frame.json`: the thumbnail.

```
cd production/workspace/sau; PY=/home/user/heart-tts/venv/bin/python
python3 ep15/make_segments.py
# copy ep13/voice13.py, build_tl13.py, mouth13.js, spr13.py -> ep15/*15.* (buddy voices + lip-sync), as EP14's plan does.
# Alignment dictionary: no unusual spoken words expected; if build_tl15.py warns, add them to its word list.
#   "TB" and "BCG" are written "T B" and "B C G" so Kokoro spells them out.
$PY ep15/voice15.py ep15/ep15_segments.json ep15/aud && $PY ep15/build_tl15.py ep15/ep15_segments.json ep15/aud ep15/ep15
(render only after the go: flock /tmp/explained_render.lock ./render_all.sh ep15)
```
**60 fps (house rule, 3 Dec 2026):** `render_all.sh` still says `FPS=30` (line 3, and its header comment). Change it to `FPS=60` before this render;
confirm `60/1` with ffprobe. A 30 fps file is never uploaded.
"Tuberculosis", "Mycobacterium" and "µm" are shown on screen only, never spoken. Check Kokoro says "measles" as MEE-zuhlz and "bacterium" clearly.

## 1. The breakdown (times are ESTIMATES with EP14's speaking rates: about 5:03 with the end card; about 5:21 with the two lines added on 4 Dec from the Part 2 transcript. To get back to about 5:00: drop the P5 lungs line (-8 s), Pip's "They're so small!" (-2 s) and trim the silent shots by about 1 s each (-8 s))

Voices: HEART (normal), HEART soft (the BE THE THING journey voice), PIP / MOMO / BASIL. Journey = from the countdown to the news:
**natural sound only, no music** (teacher, 26 Nov 2026; `make_segments.py` refuses any `pad_*` there). Camera: CUTS between shots; only two
deliberate moves in the whole episode (1: the dive into the lungs at 0:53; 2: none planned, kept spare). Comic sound-words in the air (thick dark
outline, never on a face or key word): SPLIT! (1:31), SCRUB SCRUB! (4:08), BOING! (4:10). No still shot over 10 s: long narrated segments cut on the
words named in the On-screen column (voice-over only; never inside a buddy's line).

**Drawn true to scale (rule 9)**, one scale for the whole journey: white blood cell (the viewer) about 21 µm across; TB bacterium a rod 2 to 4 µm long
and 0.2 to 0.5 µm wide (drawn 3 µm: about one-seventh of our width); measles virus a ball 0.12 to 0.25 µm (drawn 0.2 µm: about one-fifteenth of the
rod's length, one-hundredth of our width); the air sac 0.2 to 0.5 mm across (drawn 0.25 mm, so the wall curves away about 12 of us wide); droplet
nuclei 1 to 5 µm. Germs have **no faces, eyes or monster features**. TB: smooth, slightly curved pale rods (the SEM look). Measles: round to slightly
irregular balls with a fine fringe of short spikes on the surface (enveloped virus), never spiky "monster" balls.

| At | Part | Scene | Voice | Exact words | On screen | Why it is written this way |
|---|---|---|---|---|---|---|
| 0:00 | Cold open | schoolField | (silent 3.6 s) | | A school field after PE, morning sun. The series pupil (blue school shirt, navy shorts, dark hair) rolls up a short sleeve to wipe sweat and we see, close, a small round flat mark on the LEFT upper arm (skin-coloured, slightly paler, about the size of a pencil eraser; nothing sore). Card "📍 A SCHOOL FIELD, SINGAPORE". Sound: whistle far away, birds, sneakers on grass | Handbook: a silent everyday moment first. Many pupils have this mark and have never asked about it |
| 0:03 | Hook | schoolField | HEART | Many of you have a small mark like this on your arm. It's from a vaccine against T B, a disease caused by a bacterium. Another vaccine protects you from measles, caused by a virus. So what's the difference? And why does it matter when you're sick? | Cut on "vaccine": a clean drawn syringe icon over a baby-sized arm (no needle close-up). Cut on "bacterium": a white panel splits in two: left a smooth TB rod "bacterium", right a tiny measles ball "virus" (true relative size: the ball is a dot beside the rod). Big "?" between them on "difference" | Front-loads the two best things: the mark on your own arm, and the two germs side by side. The one question is said in full |
| 0:20 | | schoolField | BASIL | Aren't they both just germs? | Basil leans in at the panel, squinting | The misconception the episode answers: "a germ is a germ" |
| 0:22 | Last time's answer | answer | HEART | First, last time's question. Why can't a water bear stay a tun forever? As a tun, it can only wait. It can't eat, grow, or have young. So when the rain comes, it wakes up to feed, grow, and have babies. | EP14's dry tun on a moss leaf with "?"; then the water bear awake, eating (a moss cell), a bigger water bear, and two tiny young. Chip row: "feed" / "grow" / "have young". Card "LAST TIME" | EP14 section 3's spoken answer, word for word. It sets up today: living things grow and reproduce |
| 0:36 | Today you'll learn | welcome | HEART | Welcome to TheOneApp, Explored! Today, you'll learn three things. First, what a bacterium is, and what a virus is. Second, how big they are. And third, why it matters when you're sick. Let's go! | The series board, rows light up on "first", "second", "third": 🔬 Bacterium or virus? · 📏 How big are they? · 💊 Why it matters when you're sick | Running order (19 Nov) |
| 0:48 | Countdown | countdown | HEART (excited) | Are you ready? Three! Two! One! Go! | Series countdown | Running order |
| 0:53 | BE THE THING | povShrink | (silent 3.4 s) | | Camera move 1 of 2: the one outside shot that dives into the character. The pupil breathes in at the field; we dive in through the nose, down the windpipe (C-shaped rings), branch after branch, into a bunch of tiny air sacs like grapes wrapped in red and blue blood vessels (the P5 style guide's air-sac look), and become a round, soft, slightly wobbly white blood cell inside one. The buddies shrink with us (back view). Tag "You: a white blood cell 🛡️". Sound: soft breath in, space_warp, sparkle | Handbook: open the journey with one outside shot that dives into the character. Same path as EP07's oxygen, so pupils know where they are |
| 0:57 | | povSac | HEART soft | You are a white blood cell, one of your body's defenders. You're on patrol in a tiny air sac, deep in the lungs. | First person: we glide along the wet, curved wall of the air sac; the far wall is a pale pink dome about 12 of us wide; outside it, red blood cells (7 to 8 µm discs, a third of our size) slide past in a blood vessel. Card "INSIDE AN AIR SAC". Key word AIR SAC | Friendly, non-scary point of view, as the teacher chose. "Air sac" is the P5 diagram label used in EP07 and P5 EP16 (never "alveoli", SYL p. 53) |
| 1:06 | | povBreath | (silent 3.0 s) | | Picture only: the air sac gently swells as the pupil breathes in, and shrinks as they breathe out; we ride the wall. Sound: one slow breath in and out, a far-off heartbeat thump | Breathe: shows we are in a working lung |
| 1:09 | | povDrop | HEART soft | Imagine someone nearby has T B. They cough, and a tiny droplet drifts all the way down here. | Card "IMAGINE…". From above, a single tiny droplet (about 3 µm, only a little bigger than a TB rod) drifts down through the air in the sac and settles on the wet wall. No person is shown | "Imagine": no one is blamed. CDC: droplet nuclei of 1 to 5 µm reach the air sacs |
| 1:15 | | povDrop | (silent 3.0 s) | | We move closer: the droplet flattens on the wall; inside it, one pale rod. Sound: a soft "plip", a hum of the wall | Picture first, words second |
| 1:18 | | povRod | HEART soft | Inside it is a tiny rod. This is a T B bacterium, a living thing made of just one cell. | The TB rod at true scale beside us: smooth, pale, slightly curved, about one-seventh of our width. Label row: "TB bacterium" above, "bacterium" below. Key word BACTERIUM | P3 book: bacteria are tiny living things (2.30). NHGRI: "Bacteria are small single-celled organisms." |
| 1:26 | | povSplit | HEART soft | Watch. Slowly, it grows longer. Then it splits into two. A bacterium can grow and reproduce, all by itself. | Clock card "ABOUT A DAY LATER" (time sped up): the rod stretches to about twice its length, pinches in the middle, and becomes two rods; comic word SPLIT! (gentle). Key word REPRODUCE | The core difference, shown. TB doubles about once a day (Tufts, 2024), so the card is honest about the time. "Grow" and "reproduce" are the P3 words (1.25) |
| 1:34 | | povSplit | BASIL | It made a copy of itself! | Basil points, amazed (back view, then a quick cut to his face) | Buddy reaction says the idea in kid words |
| 1:36 | | povAsleep | HEART soft | But your body's defenders gather round it and hold it still. In most people who breathe in T B bacteria, the bacteria just stay asleep, and the person doesn't get sick. | Three white blood cells glide in and form a calm ring round the two rods (they touch and hold, never swallow); the rods dim to grey and stop moving. Card "ASLEEP 💤 (latent TB)". Sound: soft hum, one low settle | NEW 4 Dec, from the documentary (Part 2, 22:10, a TB doctor at CDA): "A majority of people who are exposed to the bacteria will actually just have what we call latent TB infection where the bacteria is actually sleeping because the immune system is able to control the bacteria." Gentle and true, and it shows the defenders working without showing them eat the germ (rule 9). WHO: most people infected with TB bacteria do not develop TB disease (to confirm the exact WHO sentence). Times after this row move about +9 s |
| 1:36 | | povDrop2 | (silent 3.0 s) | | A second, smaller droplet lands further along the wall. We roll up to it. At first we see only a faint speckle. Card "LOOK CLOSER 🔍". Sound: tiny "plip" | Builds the size surprise |
| 1:39 | | povVirus | HEART soft | Now, a different droplet. These tiny balls are measles viruses. More than ten of them could line up along one T B bacterium. | Cut to an inset circle "×10 CLOSER" with a scale bar "1 µm": a few measles balls (0.2 µm) beside one TB rod (3 µm); on "line up", 15 balls line up along the rod. Card "TRUE TO SCALE ✓". Key word VIRUS | Rule 9: true sizes (CDC PHIL 2 to 4 µm; CDC Pink Book 120 to 250 nm). 3 µm / 0.2 µm = 15 (see to-confirm 4) |
| 1:48 | | povVirus | PIP | They're so small! | Pip, nose almost touching the inset | |
| 1:50 | | povVirus | HEART soft | A virus can't grow. It can't make copies by itself. It drifts, until it gets inside a body cell. | The balls stay exactly the same size (no growing, no splitting); one drifts in the wet layer to a neighbouring round body cell (plain, labelled "body cell") and slips inside | NHGRI: "A virus cannot replicate alone; instead, it must infect cells and use components of the host cell to make copies of itself." |
| 1:57 | | povCopy | HEART soft | Inside, the virus uses the cell's own parts to make many new viruses. Then they come out, ready to spread. | Cut-out shot (the one outside view of the journey): the body cell with a window in it; inside, little parts of the cell build many new balls; the new balls bud out from the cell's surface one by one (no bursting, nothing gory) | The same NHGRI sentence, in P3 words. Budding is how measles viruses leave a cell; showing the cell burst would be wrong as well as scary |
| 2:05 | | povCopy | MOMO | So a virus needs a cell to make more of itself! | Momo, ears up, counting the new balls | Buddy sums it up |
| 2:08 | | povTrain | HEART soft | But if a vaccine has trained your body's defenders, they know these germs quickly, and can stop them before they make you very sick. | The same air sac: other white blood cells arrive and gather round the germs; each defender shows a small glowing "✓ known" badge (a vaccine "picture card" of the rod and the ball in their memory). Card "VACCINE: TRAINING FOR DEFENDERS" | Ends the journey on what people do (rule 3). "Before they make you very sick": BCG is "highly effective in preventing serious forms of childhood TB" (HealthHub), so the line does not promise "never sick" |
| 2:18 | | povGrow | (silent 2.8 s) | | POP! cut back out to normal size on the school field; the buddies grow back; the pupil pulls down the sleeve over the mark | Close the journey where it began (the POP! is a cut, not a move) |
| 2:21 | The news | news | HEART | Now, the news. In December twenty twenty-six, a Singapore documentary called Outbreak showed how doctors and scientists here keep familiar germs, like T B and measles, in check. Nurses from Singapore's Communicable Diseases Agency even went to a hawker centre, to check hundreds of people for T B, so anyone with sleeping bacteria could get medicine early. And Singapore's Communicable Diseases Agency says measles cases dropped a lot after measles vaccines became compulsory for children, in nineteen eighty-five. | Our own drawn source card (no logos, no stills from the film, rule 6): a TV set showing only the words "OUTBREAK · a two-part documentary · Singapore · December 2026". Cut on "doctors": drawn people in a lab (microscope, test tubes), a nurse at a polyclinic counter. Cut on "Communicable": a source card "Communicable Diseases Agency (CDA), Singapore"; a simple falling line, "1985: measles vaccine required for children" (no numbers on the axis; see to-confirm 6) | Rule 7: dated. Rule 5: the agency carries the fact; the screening line is from the documentary (Part 2, 20:51-24:34 and 40:50-41:57: about 700 workers and tenants screened, CDA nurses at a hawker centre, "take up the preventive treatment if they have latent TB"); the place is NOT named, so no pupil fears one neighbourhood (the film says people tend to avoid such areas). About +9 s. No deaths, no SARS, no HIV, no Nipah (rule 3) |
| 2:38 | The science (P3) | textbook | HEART | Now for the textbook link! In Primary Three, you learn that bacteria are one of the four main groups of living things. Like other living things, they grow and reproduce. Some bacteria are harmful, but others are useful, like the ones in your body that help to break down food. | Chip "PRIMARY 3 · Diversity of living things"; a four-box classification chart: plants / animals / fungi / bacteria (bacteria box lights; rod, round and spiral shapes inside, as the P3 book p. 37). Cut on "harmful": two rows: "TB bacterium" / "harmful"; "bacteria in your gut" / "useful" (a yoghurt cup beside it, the book's own example) | P3 book 2.3 ("four main groups — plants, animals, fungi and bacteria"), 1.25 (grow, reproduce), 2.31 and 2.31a (harmful and useful). The useful line answers the misconception the MOE monograph names: children link microbes only with disease (C1, p. 21) |
| 2:56 | | textbook | BASIL | So where do viruses go? | Basil holds up the tiny measles ball, looking for a box | The classification question a pupil would ask |
| 2:58 | | textbook | HEART | Not in the four groups! A virus can't grow or reproduce on its own, so scientists don't count it as a living thing in the same way. | The measles ball sits OUTSIDE the four boxes, in its own dotted box "virus"; a check row: "grows by itself?" bacterium ✓ / virus ✗; "reproduces by itself?" bacterium ✓ / virus ✗ (✗ at the start, never a strikeout) | Viruses are not a primary syllabus group: careful wording, no new exam term (see to-confirm 2) |
| 3:08 | The science (P5) | lungsPath | HEART | And in Primary Five, you learn that air passes through the nose and windpipe into the lungs. That's the path these germs take when we breathe them in. | Chip "PRIMARY 5 · The human respiratory system"; the P5-style upper-body plate: nose → windpipe → lungs, each part lighting as named (labels: plain lines, no arrowheads). Tiny dots ride the air in | P5 AB-C 4.2A: "Air enters the body through the nose. The air then passes through the windpipe and into the lungs." |
| 3:16 | Why it matters | clinic | PIP | So when I have a cold, I need antibiotics, right? | Pip at home in a blanket with a tissue box, pointing at a medicine box | The real misconception the teacher named, said by a buddy and answered at once |
| 3:19 | | clinic | HEART | Not quite, Pip! Antibiotics work on bacteria, not on viruses. Colds and flu are caused by viruses, so antibiotics won't help you get better faster. | A Pip-style note "✗ A cold needs antibiotics" with the ✗ at the start; then two rows: "antibiotic + bacterium" / "works ✓"; "antibiotic + virus" / "does not work". Cut on "colds": a doctor (drawn) at a clinic table giving rest, water and a tissue instead. Key word ANTIBIOTICS | HealthHub (by CDA): "Antibiotics only work on bacterial infections." "Antibiotics will not help you recover faster from viral infections such as flu or the common cold." |
| 3:28 | | clinic | HEART | T B is caused by a bacterium, so it's treated with antibiotics, taken for many months. For measles, there's no medicine that stops the virus. That's why the vaccine is the best protection. | A calendar with many months of daily ticks and a pill pack (no faces of patients). Cut on "measles": a child resting at home, a parent with water; then the vaccine card | CDA: TB treated with TB medicines "for at least six to nine months"; "There is no specific antiviral therapy for measles"; "Vaccination is the most effective preventive measure for measles." |
| 3:40 | Real life in Singapore | sgVaccine | HEART | That little mark is from the B C G vaccine. In Singapore, babies get it soon after birth, to help protect them from T B. Measles vaccines come at one year old, and a few months later. Ask a grown-up to show you your Child Health Booklet. | The arm mark again, then a hospital cot with a newborn (sleeping, calm) and a soft "BCG ✓ birth" stamp. Cut on "measles": a toddler's birthday cake with one candle, then "MMR ✓ 12 months", "MMR ✓ 15 months". Cut on "booklet": a drawn Child Health Booklet open on its vaccination page (generic drawn rows, no real record or brand). Key word VACCINE | HealthHub: BCG "routinely given in Singapore to newborns soon after birth"; SGH: "usually on the left upper arm". NCIS (1 Apr 2026): MMR dose 1 at 12 months, dose 2 at 15 months. HealthHub: immunisation records are kept in the Child Health Booklet |
| 3:57 | | sgCanteen | HEART | And here's what you can do. Cover your cough with a tissue. Wash your hands with soap before you eat. And if you feel unwell, wear a mask and see a doctor. | Three quick cuts, one per sentence: the pupil coughing into a tissue in class, then binning it; hands lathering at the school canteen sink (comic word SCRUB SCRUB!); a mask on the MRT and a polyclinic queue-number screen | Rule 3: ends with what a child can do. Every action is from CDA's TB and measles pages (cover your cough with a tissue; wash hands with soap, especially before eating; wear a mask and see a doctor when unwell) |
| 4:08 | | sgCanteen | MOMO | Soap before recess! | Momo scrubbing her paws at the sink | |
| 4:10 | Try this | try | HEART | Try this at home! If a measles virus were as big as a peppercorn, a T B bacterium would be as long as a stick of chalk. And a white blood cell? As big as a beach ball! Line them up, and see the difference. | Kitchen table: one peppercorn, a stick of chalk, a beach ball (comic word BOING! as it lands); label row: "peppercorn" / "measles virus", "chalk" / "TB bacterium", "beach ball" / "white blood cell" (thing above, what it stands for below, rule 10). Chip "Everything 20,000 times bigger" | Safe, cheap, at home, and it makes the true scale stick. The sizes work at one scale (see to-confirm 9) |
| 4:26 | Think about it | think | HEART | Think about it! T B medicine is taken for many months. So why must a person keep taking it, even after they feel better? I'll tell you the answer next time. | Series think scene: a calendar with ticks and a "?"; chip "Answer next time!" | Answer below (section 3), for EP16's opening. It teaches a healthy habit |
| 4:37 | Close | close | HEART | So remember. A bacterium is a living thing: it grows and splits in two by itself. A virus is much smaller, and can only make copies inside a body cell. Antibiotics work on bacteria, not viruses. From one little mark on your arm, to the tiniest germs inside you! Next time: more science from your world! | `CFG.close` rows over the school field: 🦠 A bacterium grows and splits in two · 🔬 A virus copies only inside a cell · 💊 Antibiotics work on bacteria, not viruses; on "little mark" a cut to the arm mark, on "tiniest germs" a cut to the rod and the balls at true scale | Returns to the opening image, then one strong last line |
| 4:57 | Now you know! | nyk | HEART (excited) | Now you know! | | Rule 1 |

Key words (shelf): AIR SAC, BACTERIUM, REPRODUCE, VIRUS, ANTIBIOTICS, VACCINE (pop when first said in the segment named above; VACCINE pops at sg1).
Spoken forms: "T B", "B C G", "twenty twenty-six", "nineteen eighty-five" (captions show TB, BCG, 2026, 1985).
Length: about 5:03 estimated (4:59 of picture + the 4.2 s end card). If the teacher wants it shorter: drop the P5 lungs line (about -8 s; the dive
already shows the path), or Basil's "So where do viruses go?" and start Heart's reply at "A virus can't grow…" (about -3 s).

## 2. Sources (opened from this cloud session on 4 Dec 2026 unless marked)

1. **Communicable Diseases Agency (CDA), "Measles"**, last updated 31 Mar 2026: https://www.cda.gov.sg/public/diseases/measles/ (opened)
   - "Measles is a highly communicable viral disease caused by the measles virus."
   - "In Singapore, while cases have decreased significantly since measles vaccination for children was mandated in 1985, it is not uncommon to experience sporadic cases and small clusters particularly when there is an increase in cases regionally or globally".
   - "Measles is primarily transmitted through inhalation of infectious respiratory particles when an infected person coughs or sneezes."
   - "There is no specific antiviral therapy for measles. Treatment focuses on managing and relieving the symptoms of the disease."
   - "Vaccination is the most effective preventive measure for measles. The measles vaccination is compulsory for children in Singapore under the Infectious Diseases Act (IDA)."
   - "Wash your hands regularly with soap, especially before handling food or eating"; "Wear a mask and seeking medical attention promptly when unwell".
   - NCIS timing: "2 additional doses at 12 months (first dose …) and 15 months (second dose)".
2. **CDA, "Tuberculosis"**, last updated 12 May 2026: https://www.cda.gov.sg/public/diseases/tuberculosis/ (opened)
   - "TB is an infectious disease caused by a bacterium called Mycobacterium tuberculosis."; "TB is an airborne disease."; "TB disease spreads through the air when an infected person coughs or sneezes."
   - "Active TB disease is treated with a combination of TB medications, administered for at least six to nine months."
   - "It is important for people with active TB disease to complete the course of the treatment, even if they feel better after the infectious period (first two weeks), as TB disease may recur or become resistant to medication, which becomes extremely difficult to treat."
   - "Practice good cough etiquette (cover your cough or sneeze with a tissue)"; "Wash your hands frequently with soap and water".
   - "Some develop LTBI, where the body is able to stop the bacteria from growing, rendering them inactive."
3. **CDA, "Vaccinations"**, last updated 12 Oct 2026: https://www.cda.gov.sg/public/vaccinations/ (opened): "The NCIS covers vaccinations against 15 diseases - tuberculosis, hepatitis B, diphtheria, tetanus, pertussis, poliovirus, Haemophilus influenzae type b, measles, mumps, rubella, …"; "vaccinations against measles and diphtheria are compulsory for children under the Infectious Diseases Act."
4. **MOH/CDA, National Childhood Immunisation Schedule (NCIS), "Updated 1 April 2026"** (PDF): https://isomer-user-content.by.gov.sg/18/9459eb0d-6797-466d-8d85-274916ebd27e/NCIS_1%20Apr%202026.pdf (opened): BCG "D1" at Birth; MMR "D1" at 12 months, "D2" at 15 months ("MMR: Only the dose 2 is recommended to be given as part of the MMRV vaccine"); "10-11 years: Primary 5 … (Tdap, IPV, HPV (for females) and MMR (as catch-up) vaccines are provided as part of Health Promotion Board's school-based vaccination programme)".
5. **HealthHub, "Bacillus Calmette-Guerin (BCG) Vaccine"**, last reviewed 22 May 2026: https://www.healthhub.sg/a-z/medications/bacillus-calmette-guerin-bcg-vaccine (opened)
   - "Bacillus Calmette-Guerin (BCG) vaccines help to prevent tuberculosis (TB), especially in areas where the disease is endemic (widespread)."
   - "The BCG vaccine is routinely given in Singapore to newborns soon after birth, as recommended under the National Childhood Immunisation Schedule (NCIS)."
   - "The BCG vaccine is highly effective in preventing serious forms of childhood TB, such as TB meningitis …"
   - "A small lump appears at the injection site followed by an ulcer, which may ooze with pus, before healing on its own (usually by 3 months) to a superficial scar".
6. **SGH, "Baby injections"**: https://www.sgh.com.sg/our-specialties/neonatal-and-developmental-medicine/baby-injections (opened through the fetch tool, which returns short quotes): BCG is given "usually on the left upper arm"; "A small bump or scar will appear later".
7. **HealthHub, "Consume Antibiotics Responsibly"** (contributed by CDA): https://www.healthhub.sg/antibiotics (opened)
   - "Antibiotics do not work on viruses Antibiotics will not help you recover faster from viral infections such as flu or the common cold."
   - "Antibiotics only work on bacterial infections."; "Common viral infections include: Flu (Influenza) Common cold COVID-19 HFMD".
   - "Even if you think that you have recovered, some of the bacteria that made you ill may still be in your body."
8. **HealthHub Parent Hub, "Child Health Booklet"**: https://www.healthhub.sg/programmes/parent-hub/child-health-booklet (opened): "This booklet is provided to every baby at time of delivery in hospitals in Singapore."; "At each well-baby visit, your child's height and weight, development milestones and immunisation records will be recorded within the baby book."
9. **WHO fact sheet "Tuberculosis"**, 12 Nov 2026: https://www.who.int/news-room/fact-sheets/detail/tuberculosis (opened): "Tuberculosis (TB) is an infectious disease caused by bacteria that most often affects the lungs."; "It spreads through the air when people with TB cough, sneeze or spit."; "TB is preventable and curable."; "To be effective, medications need to be taken daily for 4–6 months."; "It is dangerous to stop the medications early or without medical advice as it can prompt TB bacteria in the body to become resistant to the antibiotics."; "the Bacille Calmette-Guérin (BCG) vaccine is given to babies or small children to prevent TB."
10. **WHO fact sheet "Measles"**, 27 Nov 2026: https://www.who.int/news-room/fact-sheets/detail/measles (opened): "Measles is a highly contagious disease caused by a virus."; "It spreads easily when an infected person breathes, coughs or sneezes."; "There is no specific treatment for measles."; "Children should receive two doses of the vaccine to ensure they are immune."
11. **NHS, "Antibiotics"**: https://www.nhs.uk/medicines/antibiotics/ (opened): "Antibiotics do not work for viral infections such as colds and flu, and most coughs."; "They work by killing bacteria or preventing them from spreading." **NHS, "Tuberculosis (TB)"**: https://www.nhs.uk/conditions/tuberculosis-tb/ (opened): "When someone with active TB coughs, they release small droplets containing the bacteria."; "The main treatment for tuberculosis (TB) is to take antibiotics, usually for at least 6 months."
12. **CDC (US), Public Health Image Library ID 8438**, M. tuberculosis SEM: https://wwwn.cdc.gov/phil/Details.aspx?pid=8438 (opened via the fetch tool): "This bacterium ranges in length between 2.0 – 4.0 µm, and a width between 0.2 - 0.5 µm."
13. **CDC Pink Book, Chapter 13 "Measles"** (reviewed 24 Apr 2024): https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-13-measles.html (opened via the fetch tool): measles virus "is 120 to 250 nm in diameter"; airborne droplet nuclei can stay in a closed room "for up to 2 hours"; after 2 doses, "more than 99%" develop measles antibodies.
14. **CDC, "Antibiotic Prescribing and Use"**: https://www.cdc.gov/antibiotic-use/about/index.html (opened via the fetch tool; plain download refused 403): "Antibiotics DO NOT work on viruses."
15. **NHGRI (US National Human Genome Research Institute), Talking Glossary**, updated 3 Dec 2026: "Virus" https://www.genome.gov/genetics-glossary/Virus (opened): "A virus cannot replicate alone; instead, it must infect cells and use components of the host cell to make copies of itself." "Bacteria" https://www.genome.gov/genetics-glossary/Bacteria (opened): "Bacteria are small single-celled organisms."; "Most bacteria in the body are harmless, and some are even helpful."
16. **Tufts University School of Medicine news, 15 Nov 2024**, "Study challenges assumptions about how tuberculosis bacteria grow": https://medicine.tufts.edu/news-events/news/study-challenges-assumptions-about-how-tuberculosis-bacteria-grow (opened via the fetch tool): "Because TB bacteria double every ~24 hours" (vs about 20 minutes for several model bacteria).
17. **Kenhub, "Alveoli"**: https://www.kenhub.com/en/library/anatomy/alveoli (opened via the fetch tool; an anatomy-teaching site, not an agency): "The pulmonary alveolus is a sac roughly 0.2 to 0.5 mm in diameter."; "The most numerous of all cells in the lung are the alveolar macrophages (dust cells)".
18. **Not opened** (search snippets only, see to-confirm 3, 4 and 5): the human alveolar macrophage diameter, 21.2 µm (bionumbers.hms.harvard.edu ID 103566, timed out; PMC6370618 behind a browser check); CDC TB self-study modules (droplet nuclei of 1 to 5 µm reach the air sacs; bacilli are taken in by alveolar macrophages); measles' first airway targets (alveolar macrophages and dendritic cells: PMC2826031, PMC7980467, Nature 10.1038/nature10639). The Microbiology Society bacteria page (binary fission) answered 404.
19. **Textbook wording** (vault): `Plans/videos/P3-definitions.md` 1.25 "Living things grow, respond to changes and reproduce."; 2.3 "Living things can be classified into four main groups — plants, animals, fungi and bacteria."; 2.30 "Bacteria (singular: bacterium) are tiny living things and they come in different shapes and sizes."; 2.31 "Some bacteria are harmful, while others are useful to us."; 2.31a "Useful bacteria in our body help us to break down food."; 2.31b penicillin, "the world's first antibiotic" (not used, for length); 2.32 "Fungi and bacteria are also living things."; monograph C1 (p. 21) on microbe misconceptions. `Plans/videos/P5/definitions.md` 4.3 (AB-C 4.2A) "Air enters the body through the nose. The air then passes through the windpipe and into the lungs."; "alveoli" never used (SYL p. 53). "Air sac" as in Explored EP07 and P5 EP16 v2.
20. **The documentary**: CNA Insider "Outbreak", Part 1 https://www.youtube.com/watch?v=CKpbLrgWMQU and Part 2 https://www.youtube.com/watch?v=gswXqhTiMiU (the video was not watched: YouTube blocks the cloud. The teacher pasted Part 2's full YouTube transcript on 4 Dec 2026, so Part 2's words were read. Quoted: 21:26 "CDA is Singapore's public health agency for communicable diseases"; 21:57 "TB is actually caused by a bacteria called Mycobacterium tuberculosis"; 22:10 latent TB "the bacteria is actually sleeping because the immune system is able to control the bacteria"; 20:28 "There's a misconception that TB really isn't around anymore"; 26:43 NCID's special precaution area for "a disease that can spread easily from person to person, for example, measles", negative-pressure rooms; 34:44 measles cases rising because COVID-19 slowed immunisation and because of vaccine hesitancy and misinformation. The teacher then pasted Part 1's transcript too (4 Dec). Quoted from Part 1: 16:19-16:33 "In the old days we have cholera, typhoid. The diseases were related to dirty water, dirty food"; 16:40 "Tuberculosis even now is an issue in Singapore and of course the diseases of childhood like polio, measles and others"; 16:49 "Any disease that's transmitted by coughing is highly infectious"; 17:41-17:50 sanitation improved and "The child immunization program of course was very important ... immunization teams that go to the schools to vaccinate the children"; 17:50-18:06 vaccines and antibiotics led some to say infectious disease would be a thing of the past: "It wasn't right". Part 1's HIV, SARS and Nipah stories are NOT used in EP15 (rule 3); Nipah feeds the EP16 idea).

## 3. "Think about it" answer (say it at the start of EP16)

*Why must a person keep taking TB medicine for months, even after they feel better?* **Answer:** Feeling better does not mean all the TB bacteria
are gone. Some are still alive in the body. If the medicine stops too early, they can grow and reproduce again, and they may stop responding to the
medicine, which makes TB much harder to treat. So people finish the whole course, as the doctor says (CDA; WHO; HealthHub).
(Draft spoken form, about 13 s: "Last time, I asked why T B medicine must be taken for months, even after you feel better. Some T B bacteria are still
alive. Stop too early, and they can grow back, and the medicine may stop working. So people finish the whole course.")

## 4. To confirm before approving

1. **The documentary itself** (both transcripts read 4 Dec; the videos themselves not watched). Also check the NEW latent-TB journey line and the hawker-centre screening line in the news (both from the Part 2 transcript; the place is deliberately not named). Then: "a Singapore documentary called Outbreak", "In December 2026" (published 2 Dec 2026,
   per the request) and "keep familiar germs, like TB and measles, in check" (Part 2's description) come from the teacher's request only. Please check
   the title and that it is fair to call it "a Singapore documentary" (CNA is Singapore's Mediacorp channel).
2. **The virus wording** (viruses are not a primary syllabus group): "A virus can't grow or reproduce on its own, so scientists don't count it as a
   living thing in the same way." Based on NHGRI ("cannot replicate alone"). OK for P3 to P6 pupils, or would the teacher rather say only "Viruses are
   not one of the four groups"?
3. **The journey's science, kept simple on purpose:** (a) in real lungs, TB bacteria are taken in by the lungs' own white blood cells and some survive
   inside them; (b) measles viruses first get into white blood cells in the airways, and later into the lining cells. So the script never shows our
   defender swallowing or beating a germ, and the virus enters a plain "body cell". Is the plain "body cell" OK, or should it be drawn as another white
   blood cell (truer, but our "friend" gets infected)?
4. **"More than ten of them could line up along one TB bacterium"**: true for the typical sizes (3 µm / 0.2 µm = 15), and for most of the ranges, but
   at the extremes (a 2 µm rod, 0.25 µm viruses) it is 8. Safer alternative: "Many of them could line up along one TB bacterium."
5. **Sizes not from an agency page:** the white blood cell (alveolar macrophage) about 21 µm (one study, via bionumbers; not opened) and the air sac
   0.2 to 0.5 mm (Kenhub, opened). They set the picture scale only; no number is spoken.
6. **The news graph** shows only "cases fell a lot after 1985" with no numbers (CDA gives no figures on that page). If the teacher wants real numbers,
   they need CDA's annual reports (not opened).
7. **"Many of you have a small mark like this on your arm"**: BCG is given to newborns in Singapore (HealthHub) and leaves a scar (HealthHub, SGH), but
   some scars are faint or hard to see, and pupils born elsewhere may not have one. "Many of you" covers this; the left upper arm is SGH's "usually".
8. **"Measles vaccines come at one year old, and a few months later"**: NCIS 12 and 15 months (the second as MMRV). Spoken simply; OK?
9. **The Try-this scale** (everything × 20,000): measles 0.2 to 0.25 µm -> 4 to 5 mm (a peppercorn); TB 4 µm long, 0.5 µm wide -> 8 cm by 1 cm (a
   stick of chalk; true at the top of the range, a short crayon is a close fit too); white blood cell about 21 µm -> 42 cm (a beach ball); air sac
   0.25 mm -> 5 m (not said). Household sizes are typical ones, not measured. Alternative Try-this if preferred: the glitter-and-soap hand-wash test.
10. **"Cover your cough with a tissue"**: CDA's words. "Or your elbow/sleeve" is common advice but was not found on an opened Singapore page today, so
    it is not said.
11. **"ABOUT A DAY LATER"** on the split: TB doubles about every 24 hours (Tufts, 2024; an NIH review says about 20 hours, snippet only).
12. **"before they make you very sick"** (vaccines): worded so it does not promise that vaccinated people never get sick. MMR: "more than 99%" make
    measles antibodies after 2 doses (CDC Pink Book); BCG is "highly effective in preventing serious forms of childhood TB" (HealthHub).
13. **Rule 2 levels**: P3 and P5 said aloud. "Antibiotics", "vaccine" and "virus" are not P3/P5 exam words: they are shown as key words for spelling
    only. OK?
14. **Not used, on purpose**: HIV (not suitable, stigma); SARS and Nipah (not needed for the TB-vs-measles question; Nipah goes to the EP16 idea);
    death figures from WHO; Disease X; penicillin (P3 book 2.31b, cut for length: could be a chip in the antibiotics shot); the P5 school vaccines
    (NCIS footnote, cut for length; in the description).
15. **render_all.sh is still at 30 fps** (see Files and build): must be 60 before the render.

## 5. Title, description, thumbnail

- **Title (house style, as EP14 "Water Bears! Could This Tiny Animal Survive On Mars?"):** "Virus vs Bacteria! Why Won't The Doctor Give Antibiotics For A Cold? | TheOneApp, Explored EP15" (95 characters)
  Options: "Is A Germ Alive? Virus vs Bacteria Inside Your Lungs!" · "What's That Mark On Your Arm? Virus vs Bacteria!"
- **Description draft:** "In December 2026, a Singapore documentary looked at how doctors and scientists keep familiar germs like tuberculosis (TB) and measles in
  check. Shrink down with Pip, Momo and Basil and BE a white blood cell on patrol in an air sac in your lungs: watch a TB bacterium grow and split in
  two, then meet measles viruses, so small that more than ten could line up along it, which can only make copies inside a body cell. Find out why
  antibiotics work on bacteria but not on viruses (so the doctor won't give them for a cold), what the small BCG mark on your arm is, and what you can
  do to stop germs spreading. Linked to Primary 3 (Diversity of living things: bacteria) and Primary 5 (the respiratory system). Try this: the germ
  size model." + chapters from the timeline + Sources: Communicable Diseases Agency (Measles; Tuberculosis; Vaccinations); MOH/CDA National Childhood
  Immunisation Schedule (1 Apr 2026); HealthHub (BCG vaccine; Consume Antibiotics Responsibly; Child Health Booklet); WHO fact sheets (Tuberculosis,
  Measles); NHS; CDC; NHGRI. + "In Primary 5, the Health Promotion Board's school team gives some booster vaccines at school."
- **Thumbnail (unique, `thumb_frame.json`, built with `thumb_frame.py ep15` after the render):** the povSplit frame at about 70 %: the TB rod
  pinching into two on the pink air-sac wall, a few tiny measles balls beside it at true scale, no in-scene card. Title "VIRUS" (white) "vs BACTERIA"
  (yellow); banner "Which one is alive? 🔬". No faces on germs (rule 9).
  Option B: the pupil's arm with the small BCG mark, a magnifier circle over it showing the rod and the balls, "WHAT'S THIS MARK?".

## 6. The two Shorts (1080x1920, under 60 s, each one surprising fact, ending "Now you know!")

**Short 1 (Fri) "Is every germ alive?"** about 55 s. Fact: a bacterium grows and splits in two by itself; a virus is far smaller and can only make
copies inside a body cell. YouTube title idea: "Is Every Germ Alive? Virus vs Bacteria #Shorts"

| Seg | Scene | Words |
|---|---|---|
| q1 | qcard | **NEW:** "Is every germ alive?" |
| j0 | povShrink | (silent 2.6 s) |
| j5, j6, basil2 | povRod, povSplit | the episode's lines, word for word |
| j8 | povVirus | CUT of the episode's line: "These tiny balls are measles viruses. More than ten of them could line up along one T B bacterium." |
| j9, j10, momo1 | povVirus, povCopy | the episode's lines, word for word |
| watch | povGrow | "Watch the full episode on TheOneApp, Explored." (series line) |
| nyk | nyk | "Now you know!" |

**Short 2 (Mon) "Why won't the doctor give antibiotics for a cold?"** about 48 s. Fact: antibiotics work on bacteria, not on viruses, and colds and
flu are caused by viruses. YouTube title idea: "Why No Antibiotics For A Cold? #Shorts"

| Seg | Scene | Words |
|---|---|---|
| q2 | qcard | **NEW:** "Why won't the doctor give you antibiotics for a cold?" |
| pip2, why1, why2 | clinic | the episode's lines, word for word |
| sg2, momo2 | sgCanteen | the episode's lines, word for word |
| watch, nyk | povGrow, nyk | as Short 1 |

The two do not repeat each other (Short 1: the journey; Short 2: medicines and what you can do). Short 1 is close to 60 s: after voicing, if it runs
over, shorten the silent shot first, then drop basil2.

## 7. Schedule (proposal)

Nothing before Mon 7 Dec 2026 (all video work paused) and nothing before the teacher's "go". Upload after the teacher has watched the render: the
episode on the Thursday after EP14's slot (EP14 proposed Thu 10 Dec, so EP15 Thu 17 Dec 2026, 5 pm SGT), Short 1 the Friday, Short 2 the Monday.
Episode in "TheOneApp, Explored"; Shorts ONLY in "TheOneApp Shorts" (rule 8). 1920x1080 at 60 fps (Shorts 1080x1920 at 60 fps).

## 8. Idea for EP16 (idea only, not a script): "From animals to people"

Some germs jump from animals to people, so Singapore keeps watch on animals as well as people. Two stories, grouped the way EP15 grouped virus vs
bacterium: a virus that came through an animal (Nipah, 1999: WHO says fruit bats are its natural host, and "In 1999, an outbreak was reported in Singapore
following the importation of sick pigs from Malaysia"; one line only, ending with what people did: the abattoirs were closed and pig imports checked, to
be sourced from MOH/NCID) and a virus carried by an animal (dengue, spread by Aedes mosquitoes, linking back to EP09's Wolbachia mosquitoes and the P3
book's "Dengue fever is a disease spread by infected mosquitoes such as Aedes aegypti", 5.10a). Possible BE THE THING: a dengue virus riding inside a
mosquito, from a flowerpot saucer at an HDB corridor to... (stopping before anyone gets sick), then the NEA's Wolbachia mosquitoes and the
"remove stagnant water" habit. Textbook: P3 life cycles (mosquito) and P6 people and the environment. Gentle: no deaths, ends with what people and a
child can do. Opens with EP15's "Think about it" answer (section 3).

**The Nipah story, from Part 1's transcript (4 Dec), for EP16's spine (gentle: no deaths, no patient's symptoms):** March 1999, workers at Singapore's pig abattoirs fell ill (25:09); doctors first suspected Japanese encephalitis, a virus spread by mosquitoes that bite pigs and people (25:33-26:11), so there was fogging and vaccination; but the tests were negative (26:33): "This was something else"; a lab in Singapore sent samples to the CDC in the USA, which showed it was a NEW virus, named Nipah (29:19-29:34); "this virus is found in fruit bats" (30:48); pig farms in Malaysia spread into the forest where the bats lived, fruit the bats had been eating fell, and the pigs ate it (30:54-31:11); Singapore was importing those pigs (31:17); pig imports were banned, which "stopped the animal to human transmissions", and there was no person-to-person spread (31:43-31:51). The big idea, said by a doctor at 21:06-21:22: "most of the new emerging infectious diseases are due to infectious agents moving from animals to humans ... because we destroy their habitats": a perfect P6 'people and the environment' link. A disease-detective structure (first guess mosquito, the test says no, a new virus found) suits a 10-to-12-year-old. Possible BE THE THING: a fruit dropped by a fruit bat into a pig pen (the virus never shown entering a person).

More from the Part 2 transcript (4 Dec) for EP16 or later: bird flu ("the major point at which people get infected is when they're handling infected live poultry", 3:24); the Andes hantavirus cruise-ship case in May 2026 (two Singapore residents quarantined at NCID in negative-pressure rooms, 27:51-29:27; carried by rodents, to source); SFTSV, a tick-borne virus moving south through Asia (11:36); NCID's high-level isolation unit, which drills three times a year for diseases such as Ebola (13:28-14:06; gentle: show the drills and the protective suits, never the disease). A separate idea: **wastewater detectives** (16:39-18:51): one sample of sewage water can tell scientists which germs are in a whole town of people (Singapore's NEA also tests wastewater; to source). Another grouping the transcripts support (Part 1, 16:19-17:41): **how germs travel**: in dirty water and food (cholera, typhoid: beaten by clean water and toilets, linking to NEWater and EP06), through the air (TB, measles: EP15), and from animals (Nipah, dengue: EP16).
