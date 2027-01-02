# TheOneApp, Explored · EP17 · "Water Bears! Could This Tiny Animal Survive On Mars?"

**DRAFT 1, 3 Dec 2026 (renumbered EP14 -> EP17 on 4 Dec 2026), for the teacher's "go". SCRIPT ONLY: nothing voiced, built, rendered, uploaded or put on the board.**
The teacher (3 Dec 2026): "yes I want an episode on The water bear for TheOneApp Explored". The handbook asks for this breakdown
(each part, its words, what is on screen, why) before any render.

Narrator Heart; buddies Pip (he), Momo (she), Basil (he, a lizard) as in EP13 (coloured front and back paintings, no aura discs, no P4
items). Textbook links said aloud (rule 2): **P3 Diversity of living things** (living things need water, food and air; they respond to
changes in the environment) and **P6 Adaptations** (adaptations help living things survive; when the environment becomes unfavourable,
living things adapt and survive, move to other places, or die).

**The one question:** *Could a tiny animal that lives in moss survive on Mars?* In one sentence afterwards: "Water bears dry up into a tun
when their moss dries out, wake up when it rains, and in a lab test on Earth their tuns handled Mars-like air."

**Episode number: EP17 (was EP14).** This script was written on 3 Dec 2026 as EP14, the next number after EP13 (no Explored EP12 was ever made:
EP13's own notes say "no Explored EP12 exists in any branch", and no `ep12/` folder exists). On 4 Dec 2026 the teacher said: "go EP 15 & EP 16.
Skip water bear and make it EP 17, and go into this EP 15 and 16". So EP15 is "Virus vs Bacteria" (`ep15/`), EP16 is "From animals to people"
(`ep16/`), and this script moved from `ep14/` to `ep17/` (TheOneApp NEWS no. 17). **EP14 is left unused, like EP12.** Only the numbers, the
"Last time's answer" row (now EP16's Think-about-it) and the episode that answers this script's own Think-about-it (now EP18) changed; the rest
of the script is as written on 3 Dec and is not built yet.

## Files and build (after the "go")

`make_segments.py` -> `ep17_segments.json`, `short1_segments.json`, `short2_segments.json` (it also checks rule 1, the music-free journey,
and that every key word, goal and close row is said, and prints an estimated time per part). `thumb_frame.json`: the thumbnail proposal.

```
cd production/workspace/sau; PY=/home/user/heart-tts/venv/bin/python
python3 ep17/make_segments.py
# copy ep13/voice13.py, build_tl13.py, mouth13.js, spr13.py -> ep17/*17.* (buddy voices + lip-sync), and add to build_tl17.py's word list:
#   "tun": "T AH N", "tuns": "T AH N Z", "raintree": "R EY N T R IY", "uncurl": "AH N K ER L",
#   "unfavourable": "AH N F EY V ER AH B AH L", "mars-like": "M AA R Z L AY K"   (the only words not in the alignment dictionary)
$PY ep17/voice17.py ep17/ep17_segments.json ep17/aud && $PY ep17/build_tl17.py ep17/ep17_segments.json ep17/aud ep17/ep17
(render only after the go: flock /tmp/explained_render.lock ./render_all.sh ep17)
```
"Tardigrade" is shown on screen only (never spoken), so Kokoro and the aligner never meet it. Check Kokoro says "tun" to rhyme with "sun".

## 1. The breakdown (times are ESTIMATES from EP13's speaking rates: about 5:03 with the end card; about 5:07 with the new "Last time's answer" (4 Dec), so times after that row move about +4 s)

Voices: HEART (normal), HEART soft (the BE THE THING journey voice), PIP / MOMO / BASIL. Journey = from the countdown to the news:
**natural sound only, no music** (teacher, 26 Nov 2026; `make_segments.py` refuses any `pad_*` there).

| At | Part | Scene | Voice | Exact words | On screen | Why it is written this way |
|---|---|---|---|---|---|---|
| 0:00 | Cold open | voidDeck | (silent 3.6 s) | | A void deck just after rain: wet floor shining, drips from the ledge. The series pupil (blue school shirt, navy shorts, red bag, dark hair) crouches by a green cushion of moss at the foot of a pillar and lifts a hand lens. Card "📍 A VOID DECK, SINGAPORE". Sound: last rain, drip, birds, footsteps | Handbook: a silent everyday moment before any words. Every pupil has walked past this moss |
| 0:04 | Hook | voidDeck | HEART | After the rain, this moss on a void deck wall looks empty. But tiny animals may be living inside it. They are called water bears, some of the toughest animals on Earth. Could they even survive on Mars? | Camera eases in through the hand lens on "moss", closer on "bears": in a magnifier circle a cartoon water bear, true to shape (plump, segmented, four pairs of stubby legs with claws). Label row: "water bear" above, "tardigrade" below. A small real Mars (drawn) appears top right with "?" | Front-load the two best surprises (an animal in moss, Mars). "may be living": no Singapore record was found (see to-confirm 8). The question is the whole episode |
| 0:18 | | voidDeck | PIP | Bears? At our void deck? | Pip peers at the moss | Buddy reaction: the pupil's own thought |
| 0:19 | | voidDeck | BASIL | Maybe they're very, very small. | Basil squints, hand over eyes | Sets up "no bigger than a full stop" |
| 0:21 | Last time's answer | answer | HEART | First, last time's question. Why can't a mosquito pass on the dengue virus straight away? The virus first has to make copies inside the mosquito's cells, and travel to its spit. That takes about a week. Only then can it pass the virus on. Today: an animal that survives when water dries up. | EP16's Aedes mosquito (true to life, white markings) with a calendar "about 7 days"; a cut-out view inside it: dengue virus copies made inside its cells (true shape, no faces), then a dotted path to its salivary glands, labelled "spit"; on "pass the virus on" a dotted arrow to a person (silhouette). Chip row: "Day 1" / "picks up the virus"; "about Day 7" / "can pass it on". Card "LAST TIME" | EP16's Think-about-it (ep16/SCRIPT.md section 3, spoken form, after the house opener). NEA: "The mosquito becomes infective about seven days later … the virus multiplies inside the mosquito and reaches its salivary glands." Its last line still bridges to drying out. (Changed 4 Dec 2026: it answered EP13's cups question while this was EP14) |
| 0:37 | Today you'll learn | welcome | HEART | Welcome to TheOneApp, Explored! Today, you'll learn three things. First, what a water bear is. Second, how it survives when its home dries out. And third, what happened when scientists tested it in Mars-like conditions. Let's go! | The series board, rows light up on "first", "second", "third": 🔬 What a water bear is · 💧 How it survives drying out · 🔴 The Mars test | Running order (19 Nov) |
| 0:50 | Countdown | countdown | HEART (excited) | Are you ready? Three! Two! One! Go! | Series countdown | Running order |
| 0:55 | BE THE THING | povShrink | (silent 3.4 s) | | One outside shot that dives INTO the moss: the void deck grows huge, the buddies shrink with us (back view). Tag "You: a water bear 🐻". Sound: space_warp, sparkle, a drip | Handbook: open the journey with one outside shot that dives into the character |
| 0:58 | | povMoss | HEART soft | You are a water bear. You are no bigger than a full stop. This moss is your forest, and each drop of water is bigger than you. | First person at water-bear size: moss leaves tower like green trees, water drops hang like giant glass balls with the void-deck light inside them. Card "NO BIGGER THAN A FULL STOP •" | The camera IS the water bear. "No bigger than a full stop" is Penn State's own comparison and needs no number |
| 1:08 | | povWalk | HEART soft | You walk on eight stubby legs with tiny claws, through a thin layer of water between the leaves. | Looking down at our own front legs: claws gripping a moss leaf, a shiny film of water; the buddies follow in back view | True body (rule 9): four pairs of legs with claws; they live in the water film on moss (SERC) |
| 1:15 | | povSun | (silent 4.0 s) | | The Sun breaks through: light shafts, moss shadows shorten, drops shrink; water vapour shown only as faint dotted trails rising (never white puffs, as EP13). Card "THE SUN COMES OUT ☀️". Sound: sun_whoosh, wind, birds far away | Breathe: picture only. Links to EP13's evaporation |
| 1:19 | | povDry | HEART soft | Day after day, there is no rain. The water around you evaporates. The moss leaves curl up and turn dry. | Day 1 / Day 2 / Day 3 cards; the water film thins and is gone; moss leaves curl and fade from green to dull olive. Key word EVAPORATION | Shows change; a P4/P5 word pupils know |
| 1:27 | | povDry | MOMO | I'm thirsty just watching! | Momo fans herself (gentle) | A light beat in a quiet section |
| 1:28 | | povTun | HEART soft | So you do something amazing. You pull in your legs, curl up into a little ball, and dry out. Now you are a tun. | From inside: the view curls in at the edges as the legs pull in. Cut-out shot: the water bear shrinks into a wrinkled, barrel-shaped tun. Key word TUN | The turn of the journey. "Tun" is the real word (Penn State, NHM) |
| 1:38 | | povTun | HEART soft | Inside a tun, your body slows down almost to a stop. You can wait like this for years. | The tun still; a simple dial "body activity" sinks almost to zero (no heartbeat sound: water bears have no heart). Hold 0.8 s | NHM: "drastically slow down their metabolism"; "can stay this way for years" |
| 1:45 | | povTun | PIP | Wake us up when it rains! | Pip curls up too, cheekily | |
| 1:47 | | povWait | (silent 3.0 s) | | Time-lapse through the dry moss: Sun and Moon cross the sky, calendar pages flip. Card "DAYS… WEEKS…". Sound: wind, ticks | Picture-only breather; shows the long wait |
| 1:50 | | povRain | (silent 4.0 s) | | A giant raindrop falls straight at the camera, splash, water rushes between the leaves (gentle, shimmering, not scary). Sound: soft thunder, rain, splash, drip | The best picture of the journey, saved for here |
| 1:54 | | povWake | HEART soft | Then, rain! Water soaks into the moss, and into you. In a few hours, you swell up, uncurl, stretch your eight legs, and walk away. | The tun swells, the legs unfold pair by pair (four pairs), the moss turns green again. Card "AWAKE! 💧" | The change the episode promised. "A few hours": SERC (see to-confirm 6) |
| 2:04 | | povWake | BASIL | Best nap ever! | Basil stretches | Humour; a tun is not really sleep, so Heart never calls it that |
| 2:05 | | povGrow | (silent 2.8 s) | | Pull back out to normal size at the void deck; the buddies grow back; the pupil lowers the hand lens | Close the journey where it began |
| 2:08 | The news | news | HEART | Now, the news. In December twenty twenty-six, scientists at Penn State University in the USA and in Europe shared a new test. Could a water bear, dried into a tun, survive on Mars? | Our own drawn source card (no logos, rule 6): "Penn State University, USA · with scientists in Germany, Italy and the UK · December 2026". A real world map with pins at Penn State Altoona (Pennsylvania), the German Aerospace Center (Cologne), the University of Parma and Aston University (Birmingham) | Rule 7: dated, not "this week". Rule 5: the agency first (the university's own release) |
| 2:20 | | mars | HEART | Mars is cold and dry. Its air is very thin, and mostly carbon dioxide. And strong ultraviolet light from the Sun reaches the ground. | A drawn Mars, true colours; one row of condition chips only (rule 10): "cold", "dry", "thin air (mostly carbon dioxide)", "strong UV light". Key word ULTRAVIOLET LIGHT | The viewer needs the three dangers before the test makes sense. No scary pictures (rule 3) |
| 2:29 | | lab | HEART | In a lab on Earth, they packed nearly six thousand tuns into small boxes. For twenty-eight days, some got Mars-like air, some got strong ultraviolet light, and some got both. They also tested radiation. Then they added water, and waited a day to see who woke up. | A lab bench with an "EARTH 🌍" tag; small boxes labelled "MARS-LIKE AIR" / "UV LIGHT" / "BOTH"; counter "nearly 6,000 tuns"; calendar "28 days"; a dropper adds water; clock "1 day" | "In a lab on Earth" first, so no pupil thinks they went to Mars |
| 2:45 | | results | HEART | The Mars-like air did not harm them. Strong radiation did: the more they got, the fewer woke up. | Two result cards: "Mars-like air: no harm ✓"; a simple bar chart, dose up and "woke up" down. Tuns that did not wake simply stay grey tuns (gentle, rule 3) | Two clear results a 9-year-old can hold. The soil result was cut for length (it is in the description) |
| 2:52 | | results | MOMO | So can water bears live on Mars? | | The pupil's question, asked for them |
| 2:54 | | thousand | HEART | Not quite. From their results, the scientists worked out that a tun kept out of the ultraviolet light could last more than a thousand years on Mars. But that is an estimate, from a test on Earth. No water bear has been to Mars. And to wake up, a tun still needs water. | Inside a dotted "thought bubble" (a model, not a photo): a tun under a cover that blocks UV, "1,000+ years?"; stamp "ESTIMATE (a model)". Card "No water bear has been to Mars" | The careful wording asked for: "could", "estimate", lab test on Earth, nobody has sent them. Picture never shows a water bear living on Mars (rule 9) |
| 3:14 | The science (P3) | textbook | HEART | Now for the textbook link! In Primary Three, you learn that living things need water, food and air. Living things also respond to changes in the environment. When its moss dries out, a water bear responds: it curls into a tun. | Chip "PRIMARY 3 · Diversity of living things"; three icons water / food / air; then moss drying -> tun. Key word RESPOND TO CHANGES | Rule 2: level and topic said aloud. Uses the P3 book's own sentences (definitions 1.14 and 1.17) |
| 3:29 | The science (P6) | adapt | HEART | In Primary Six, you learn about adaptations. Adaptations help living things survive. When their environment becomes unfavourable, living things may adapt and survive, move to other places, or die. A water bear can't go far to find water, so it survives as a tun. | Chip "PRIMARY 6 · Adaptations"; a three-way sign from the syllabus: "adapt and survive" (the tun lights up) / "move to other places" / "or die" (a plain icon, nothing sad drawn). Key word ADAPTATIONS | The P6 syllabus line (SYL p. 66, as EP13 v2 used). "Adaptation" is said without "structural" or "behavioural" (see to-confirm 11) |
| 3:45 | | adapt | BASIL | Like me, hiding in the shade at noon! | Basil under the void deck's shade at noon, the playground in sun behind | Real-life link a pupil sees every day |
| 3:48 | | adapt | HEART | Yes, Basil! The shade helps you cope with the heat. A tun helps a water bear cope with the dry. | One row: "Basil" / "water bear"; one row below: "moves into the shade" / "dries into a tun" (rule 10: one kind of label per row) | "Cope with physical factors" is the P6 syllabus phrase |
| 3:55 | Real life in Singapore | sgMoss | HEART | Water bears live all over the world, even in moss in parks and gardens. So after it rains, look closely at the moss on a void deck wall or a raintree trunk. A hand lens shows you a tiny green forest. To spot a water bear, you need a microscope. | Moss on a void-deck pillar and on a raintree trunk after rain; a hand-lens circle shows the moss forest; then the school science-room microscope with a drawn slide view. Chip "Just look 👀 Leave the moss where it grows" | Real life, always. True: NHM says parks and gardens; a water bear is seen under a microscope (NHM). Never claims one was found on a Singapore wall |
| 4:13 | Try this | try | HEART | Try this at home! Draw a few raisins. Put them in a cup of water overnight, then draw them again. What changed? A raisin is a dried grape, and it can take in water again. But a raisin is not alive. A water bear is! | Two drawing cards "BEFORE" / "AFTER (next morning)": wrinkly raisins, then plump raisins in a cup; chip row "raisin: not alive" / "water bear: alive" | Safe, cheap, kitchen-only. The last line stops the wrong idea that a raisin "comes back to life" |
| 4:30 | Think about it | think | HEART | Think about it! A tun can wait for years. So why can't a water bear just stay a tun forever? I'll tell you the answer next time. | Series think scene, a tun with a "?"; chip "Answer next time!" | Answer below (section 3), for EP18's opening |
| 4:39 | Close | close | HEART | So remember. When a water bear's moss dries out, it curls into a tun and waits for the rain. And a tun kept out of ultraviolet light may last more than a thousand years on Mars. From your void deck wall, all the way to Mars! Next time: more science from your world! | `CFG.close` rows over the void-deck moss: 🐻 A water bear dries into a tun · 💧 Rain wakes it up again · 🔴 A shielded tun may last 1,000+ years on Mars; on "all the way to Mars" the camera rises from the moss up past the HDB block to a small red Mars in the evening sky | Returns to the opening image, then one strong last line |
| 4:58 | Now you know! | nyk | HEART (excited) | Now you know! | | Rule 1 |

Key words (shelf): WATER BEAR, EVAPORATION, TUN, ULTRAVIOLET LIGHT, RESPOND TO CHANGES, ADAPTATIONS.
Spoken forms: "twenty twenty-six", "nearly six thousand", "twenty-eight days" (captions show 2026, 6,000, 28).
Length: about 5:07 estimated (5:02 of picture + the 4.2 s end card; was 5:03 before the 4 Dec answer row). If the teacher wants it shorter: drop Basil's shade line and Heart's reply
(about -10 s), or the Mars conditions line (about -8 s).

## 2. Sources (opened from this cloud session on 3 Dec 2026 unless marked)

1. **Penn State News (primary), 2 Dec 2026**, Ashley WennersHerron, "Dehydrated 'water bears' may be able to survive a millennium on Mars":
   https://www.psu.edu/news/research/story/dehydrated-water-bears-may-be-able-survive-millennium-mars (opened)
   - "A stubby creature no bigger than the period at the end of this sentence"; tardigrades endure "extreme temperatures, starvation, the vacuum of space".
   - "the tardigrades were dormant in what is called a tun state"; Bakermans: "when the environment starts to dry up, they will curl into these little balls"; "Called a tun, this state is very, very hardy."
   - "The researchers packaged nearly 6,000 dehydrated tardigrades into boxes"; exposed for 28 days to "ultraviolet radiation, a simulated Martian atmosphere composed primarily of carbon dioxide", or both; "rehydrated for 24 hours and assessed for activity".
   - "exposure to the Martian atmospheric conditions had no significant impact on tardigrade survival" (so little oxygen that "it actually helps preserve the tardigrades in their tun state"); Bakermans: "We saw no decrease in survival over four weeks."
   - "the proportion of active tardigrades decreased with increasing doses of radiation, and only a few survived the maximum exposure limit of 6,000 Grays"; "it would take about 39,000 years for Mars to accumulate half this level".
   - Regolith "negatively affected tardigrade activity", "a simple water wash mitigated the harm"; regolith made them more sensitive to radiation.
   - "could potentially survive 1,000 years or more on Mars in their dormant state"; "when adequately shielded from UV, but would have difficulty surviving in regolith upon hydration"; fit "to a statistical model".
   - No mention of "glass" anywhere: the "cells turn glass-like" claim is NOT used.
2. **Phys.org reprint, 2 Dec 2026** ("Provided by Pennsylvania State University"): https://phys.org/news/2026-12-dehydrated-survive-millennium-mars.html (opened). Adds the paper:
   Corien Bakermans, Laura Palmer (Penn State Altoona), Kristina Beblo-Vranesevic and Petra Rettberg (German Aerospace Center), Matteo Vecchi
   (University of Parma), Gillian Pearce (Aston University), "Survival of Anhydrobiotic Tardigrade *Ramazzottius* cf. *varieornatus* after
   Exposure to Martian Environmental Conditions", *Astrobiology* (2026), DOI 10.1177/15311074261507683. Regolith = MGS-1, tested unwashed and washed.
3. **The paper**: https://doi.org/10.1177/15311074261507683 (journals.sagepub.com answered 403 from the cloud: NOT opened; see to-confirm 1).
4. **Natural History Museum, London**, "Life in Earth's most extreme environments": https://www.nhm.ac.uk/discover/life-in-earths-most-extreme-environments.html (opened):
   "These eight-legged, microscopic creatures, often nicknamed water bears or moss piglets"; "more than 1,000 species"; "They live in deep oceans,
   rainforests, deserts and the Antarctic but also right under our noses in parks and gardens"; "a death-like, dormant state called 'tun'. In this
   state they dry up, collapse into a ball and drastically slow down their metabolism. They can stay this way for years until water becomes
   available again"; "They've even sent them into space".
5. **Natural History Museum, London**, "Life in soil": https://www.nhm.ac.uk/discover/life-in-soil.html (opened): "Around one millimetre in length,
   they can be found in moss clumps or wet soil and can be seen under a microscope"; they survive "by tucking in their legs, shrinking into a little
   ball and drying out"; "up to 30 years in dry conditions".
6. **SERC, Carleton College (Microbial Life)**, "Tardigrades (Water Bears)": https://serc.carleton.edu/microbelife/topics/tardigrade/index.html (opened;
   the page says it has not been updated much since 2009): "four pairs of legs, each of which ends in four to eight claws"; "most easily be found living
   in a film of water on lichens and mosses"; "curling up into a little ball called a tun"; "Revival typically takes a few hours".
7. **NASA JPL**, 14 Sep 2000, "Experiment Shows Mars Needs to Take Antioxidants for Life": https://www.jpl.nasa.gov/news/experiment-shows-mars-needs-to-take-antioxidants-for-life/
   (opened): "Intense ultraviolet radiation that pierces Mars' thin atmosphere".
8. **Textbook wording** (vault): `Plans/videos/P3-definitions.md` 1.14 "Living things need water, food and air.", 1.17 "Living things respond to
   changes in the environment.", 1.21 and 1.25 (reproduce; grow); `Plans/videos/P6/definitions.md` 5.1 (adaptations enhance survival; "cope with
   physical factors", SYL p. 68) and 5.2 ("organisms adapt and survive; move to other places or die", SYL p. 66).

## 3. "Think about it" answer (say it at the start of EP18)

*Why can't a water bear just stay a tun forever?* **Answer:** As a tun, a water bear can only wait. It cannot eat, grow or reproduce.
In Primary Three you learn that living things grow and reproduce, and need water, food and air. So when water comes back, the water bear
wakes up to feed, grow and have young. Without that, there would be no new water bears.
(Draft spoken form, about 12 s: "Last time, I asked why a water bear can't just stay a tun forever. As a tun, it can only wait. It can't eat,
grow, or have young. So when the rain comes, it wakes up to feed, grow, and have babies.")

## 4. To confirm before approving

1. **The paper itself** (journals.sagepub.com 403 from the cloud): authors, title, journal and DOI come from Phys.org's reprint of the Penn State
   release; the numbers come from the release. Open the abstract once.
2. **"Mars is cold and dry. Its air is very thin, and mostly carbon dioxide."** The release confirms only the SIMULATED air ("composed primarily of
   carbon dioxide"); JPL confirms the thin air and strong UV. Cold, dry and the real air's make-up are standard NASA facts not opened today
   (e.g. science.nasa.gov/mars/facts).
3. **"No water bear has been to Mars."** True as far as known (not from today's sources): tardigrades flew on Russia's Phobos-Grunt (2011, bound
   for Mars's moon Phobos; it never left Earth orbit) and Israel's Beresheet (2019, crashed on the Moon). Keep, or say "Nobody has sent water bears to Mars."
4. **"each drop of water is bigger than you"**: a picture idea, not sourced (moss drops are usually well over half a millimetre).
5. **"A water bear can't go far to find water"**: reasoning, not a source sentence. Drop it if the teacher prefers (-2 s).
6. **"In a few hours"** (waking): SERC only (an older page). NHM says only "until water becomes available again". Alternative: "Soon, you swell up…".
7. **"swell up"**: the tun takes in water and plumps out; a picture word, not a source sentence.
8. **Water bears in Singapore**: no Singapore record was found online today. The script only says they live "all over the world, even in moss in parks
   and gardens" (NHM) and "may be living" in the void-deck moss. Nothing on screen says one was found here.
9. **Size**: the script uses Penn State's "no bigger than a full stop". No number is said or shown: the scout's "about 0.5 mm" is a common figure
   (e.g. Wikipedia), NHM says "around one millimetre", SERC "0.05 mm to 1.2 mm".
10. **Rule 2 vs EP13**: for EP13 the teacher said "no level". This script follows rule 2 and the request (Primary Three, Primary Six said aloud). OK?
11. **Structural or behavioural?** The script calls the tun "an adaptation" only. If the teacher wants a P6 exam word, "behavioural adaptation"
    (a way of acting that helps survival: Bench 5.1, book wording not seen) is the likely fit, but drying out is also a body change; confirm first.
12. **"some of the toughest animals on Earth"**: a paraphrase of NHM ("capable of surviving in some of the most extreme conditions").
13. **Date**: the release is dated 2 Dec 2026; the script says "In December 2026". The paper's own online date not seen.
14. **Raintree trunks with moss**: a common sight in Singapore (epiphytes on rain trees); teacher to check it reads right.
15. **Not used, on purpose**: "cells turn glass-like" (no primary source); the regolith/soil and washing result and "39,000 years" (true, from the
    release, cut for length; in the description); "100-year-old museum moss" revival (an old claim, disputed).

## 5. Title, description, thumbnail

- **Title (house style, as EP13 "Super El Niño! Why Is Singapore So Hot And Dry?"):** "Water Bears! Could This Tiny Animal Survive On Mars? | TheOneApp, Explored EP17"
  Options: "This Tiny Animal Dries Up… And Wakes Up! Could It Survive On Mars?" · "Could A Water Bear Survive On Mars? (It Lives In Moss!)"
- **Description draft:** "In December 2026, scientists tested whether a tiny animal that lives in moss could survive on Mars. Shrink down with Pip, Momo and Basil
  and BE a water bear: walk through the moss forest on a void deck wall, dry out into a tun when the Sun bakes the moss, and wake up when the rain
  comes. Then see what happened when scientists put nearly 6,000 dried water bears into Mars-like conditions in a lab on Earth, and link it to
  Primary 3 (living things respond to changes) and Primary 6 (adaptations). Try this: the raisin test." + chapters from the timeline + Sources:
  Penn State News 2 Dec 2026; Bakermans et al., Astrobiology 2026 (doi 10.1177/15311074261507683); Natural History Museum, London; NASA JPL.
- **Thumbnail (unique, `thumb_frame.json`, built with `thumb_frame.py ep17` after the render):** the povWake frame at 72 %: the water bear
  uncurling on a moss leaf beside a giant raindrop, eight legs and claws clear, no in-scene card. Title "WATER BEARS" (white) "ON MARS?" (yellow);
  banner "Dries up... and wakes up again! 💧". No water bear drawn ON Mars (rule 9: it has never been there).
  Option B: the tun inside the "thought bubble" over a small red Mars, with "1,000 YEARS?".

## 6. The two Shorts (1080x1920, under 60 s, each one surprising fact, ending "Now you know!")

**Short 1 (Fri) "Can an animal dry up and wake up?"** about 56 s. Fact: a water bear dries into a tun when its moss dries out and wakes up when it rains.
YouTube title idea: "This Animal Dries Up… Then Wakes Up! #Shorts"

| Seg | Scene | Words |
|---|---|---|
| q1 | qcard | **NEW:** "Can an animal dry up, and then wake up again?" |
| j0 | povShrink | (silent 2.6 s) |
| j1, j4, j5 | povMoss, povDry, povTun | the episode's journey lines, word for word |
| j6 | povTun | CUT of the episode's line: "You can wait like this for years." |
| j8 | povRain | (silent 3.0 s) |
| j9, basil2 | povWake | the episode's lines ("Then, rain! …", "Best nap ever!") |
| watch | sgMoss | "Watch the full episode on TheOneApp, Explored." (series line) |
| nyk | nyk | "Now you know!" |

**Short 2 (Mon) "Could a water bear survive on Mars?"** about 58 s. Fact: in a 28-day lab test on Earth, Mars-like air did not harm dried water bears;
a model estimates a tun kept from UV could last more than 1,000 years on Mars.
YouTube title idea: "Could A Water Bear Survive On Mars? #Shorts"

| Seg | Scene | Words |
|---|---|---|
| q2 | qcard | **NEW:** "Could a water bear survive on Mars?" |
| sci1 | povTun | CUT of the episode's line: "When its moss dries out, a water bear responds: it curls into a tun." |
| news3 | lab | CUT: "In a lab on Earth, **scientists** packed nearly six thousand tuns…" (episode says "they"; otherwise word for word) |
| news4, momo3, news5 | results, thousand | the episode's lines, word for word |
| watch, nyk | sgMoss, nyk | as Short 1 |

The two do not repeat each other (Short 1: the journey; Short 2: the news). Both estimates are close to 60 s: after voicing, if one runs over,
shorten the silent shots or holds first (keep "They also tested radiation.": Short 2's radiation result needs it).

## 7. Schedule (proposal)

Upload after the teacher has watched the render: the episode on the Thursday after EP16's upload (4 Dec 2026: EP14 was skipped, so this goes
after EP15 and EP16; it was first proposed for Thu 10 Dec 2026, 5 pm SGT), Short 1 the Friday, Short 2 the Monday. Episode in "TheOneApp, Explored"; Shorts ONLY in "TheOneApp Shorts" (rule 8).
