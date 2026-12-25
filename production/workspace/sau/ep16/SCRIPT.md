# TheOneApp, Explored · EP16 · "The Fruit Bat Mystery! How Did A Virus Get From Bats To People?"

**DRAFT 1, 4 Dec 2026, for the teacher's "go". SCRIPT ONLY: nothing voiced, built, rendered, uploaded or put on the board.**
All video work is paused until Mon 7 Dec 2026; Explored never renders before the teacher's "go".
The teacher (4 Dec 2026): "go EP 15 & EP 16. Skip water bear and make it EP 17, and go into this EP 15 and 16". EP16 grows from the idea in
`ep15/SCRIPT.md` section 8 ("From animals to people") and its Nipah 1999 spine from the CNA Insider documentary "Outbreak", Part 1
(CKpbLrgWMQU; the teacher pasted its transcript on 4 Dec, timestamps quoted below). Every fact is from an agency page first (rule 5: WHO, CDC,
MOH, NEA, NParks); the transcript is the backup and the story's order. No news footage (rule 6).

Narrator Heart; buddies Pip (he, grey chinchilla), Momo (she, orange kitten), Basil (he, teal bearded dragon), plain paintings, no items, no discs.
Textbook links said aloud (rule 2): **P3 Life cycles of animals** (the mosquito: egg, larva, pupa, adult; eggs laid in stagnant water; "Dengue
fever is a disease spread by infected mosquitoes such as Aedes aegypti") and **P6 people and the environment** (Man's impact: deforestation;
habitats). Classification as in EP15: two viruses grouped by HOW they reach people: **Nipah came FROM an animal** (fruit bats, through pigs)
and **dengue is CARRIED BY an animal** (the Aedes mosquito). Told as a disease-detective story.

**The one question:** *How can a germ get from an animal to a person, and how do people stop it?* In one sentence afterwards: "In 1999 a new
virus, Nipah, went from fruit bats to pigs on a dropped fruit and then to people who handled the pigs, and Singapore stopped it by stopping the
pigs; dengue is carried by Aedes mosquitoes, and we stop it by stopping the stagnant water they breed in."

**Episode number: EP16.** The teacher (4 Dec 2026): "go EP 15 & EP 16. Skip water bear and make it EP 17". So EP15 is "Virus vs Bacteria"
(`ep15/`), this is EP16, and the water bear script moved from `ep14/` to `ep17/` (TheOneApp NEWS no. 17). EP14 is left unused, as EP12 is.

**Gentle (rule 3), on purpose:** no deaths, no figures of the sick, no patients' symptoms, no hospital beds, no hallucination anecdote; no Ebola,
HIV or SARS. The journey stops at the pigs (no person is shown ill); the people part is Heart's "case file" cards. Bats are shown as the good
neighbours they are (NParks), and the episode ends with what people did and what a child can do.

## Files and build (after the "go")

`make_segments.py` -> `ep16_segments.json`, `short1_segments.json`, `short2_segments.json` (it checks rule 1, no music anywhere, that every key
word, goal and close row is said, rule 3 words, and the spelled "T B" / "H D B", and prints an estimated time per part). `thumb_frame.json`:
the thumbnail proposal.

```
cd production/workspace/sau; PY=/home/user/heart-tts/venv/bin/python
python3 ep16/make_segments.py
# copy ep15/voice15.py, build_tl15.py, mouth15.js, spr15.py -> ep16/*16.* (buddy voices + lip-sync), as EP15 did, and add to
# build_tl16.py's word list if it warns (likely): "nipah": "N IY P AH", "aedes": "EY IY D IY Z", "aegypti": "IY JH IH P T IY",
#   "wolbachia": "W UH L B AA K IY AH" (EP09 said it), "flowerpot": "F L AW ER P AA T"; check "encephalitis" is in the dictionary.
$PY ep16/voice16.py ep16/ep16_segments.json ep16/aud && $PY ep16/build_tl16.py ep16/ep16_segments.json ep16/aud ep16/ep16
(render only after the go: flock /tmp/explained_render.lock ./render_all.sh ep16)
```
**60 fps** (house rule, 3 Dec 2026; `render_all.sh` is at 60 since commit c873894): confirm `60/1` with ffprobe before any upload.
"Pteropus", "Cynopterus" and "µm" are shown on screen only, never spoken. Check Kokoro says "Nipah" as NEE-pah, "Aedes" as ay-EE-deez,
"aegypti" as ee-JIP-tee, "encephalitis" as en-SEF-uh-LYE-tis.

## 1. The breakdown (times are ESTIMATES with EP14's speaking rates: about 5:13 with the end card)

Voices: HEART (normal), HEART soft (the BE THE THING journey voice), PIP / MOMO / BASIL. Journey = from the countdown to the news:
**natural sound only, no music** (teacher, 26 Nov 2026; `make_segments.py` refuses any `pad_*` in the whole episode). Camera: CUTS between
shots; only two deliberate moves (1: the dive into the mango at 1:02; 2: none planned, kept spare). Comic sound-words in the air (thick dark
outline, never on a face or key word): PLOP! (0:02), NOM! (1:22), THUD! (1:29), SNIFF SNIFF! (1:42), CASE CLOSED! is a rubber stamp, not a
sound-word (2:55). The SHRINK / POP! style: **Sparkle Warp** (life cycles, living things). No still shot over 10 s: long narrated segments cut
on the words named in the On-screen column (voice-over only; never inside a buddy's line).

**BE THE THING: why a mango, not the virus.** At true scale a Nipah virus (about 0.04 to 0.6 µm) could never "see" a bat or a pig: from its
size the bat would be a mountain range and nothing a child knows would be in frame. The bitten mango is the real vehicle (scientists think
the virus passed from bats to pigs on fruit pulp the bats had chewed and dropped), it is big enough to meet the bat, the fall and the pig face
to face, it is gentle and a little funny (we are a fruit, not a germ inside a body), and it lets the virus appear honestly in a true-to-scale
zoom inset, with no face (rule 9). The journey ends when the pigs leave the farm, before any person is involved.

**Drawn true to the world (rule 9).** The farm: low open-sided pig pens with concrete floors and metal rails, a big mango tree right beside the
pens (Pulliam et al.: "several large mango trees were planted directly adjacent to pig enclosures"), night, moonlight, real Malaysian lowland
look (oil palms far off, no named place). The flying fox (Pteropus): a large fruit bat with a fox-like face, big dark eyes, reddish-brown neck,
leathery black wings, hooked thumbs; it lands upside-down-hanging and bites the fruit; never red eyes or fangs bared (friendly-realistic, not
scary). The pigs: pink-grey farm pigs, realistic, asleep then curious; none drawn sick. The Singapore bat in the cold open is the small
Lesser Dog-faced Fruit Bat (Cynopterus brachyotis, NParks: the most commonly seen bat). The Nipah virus in the inset: roundish, slightly
irregular enveloped particles with a fine fringe of short surface spikes, drawn about 0.3 µm against a "1 µm" scale bar; no faces. The Aedes
aegypti mosquito: black with white markings on body and legs and the white lyre shape on its back (NEA); mosquito life cycle drawn round a loop
with arrows and NO stage numbers (P3 book 5.16).

| At | Part | Scene | Voice | Exact words | On screen | Why it is written this way |
|---|---|---|---|---|---|---|
| 0:00 | Cold open | dusk | (silent 3.6 s) | | Dusk at an HDB block: the pupil (blue school shirt, navy shorts, red bag, dark hair) walks home along the footpath past a fruiting tree in the estate garden. A small fruit bat flits into the leaves; PLOP! a half-eaten fruit lands by the pupil's shoe. Card "📍 AN HDB ESTATE, SINGAPORE". Sound: evening birds, a soft wing whoosh, plop, footsteps stop | Handbook: a silent everyday moment first. Pupils really find bitten fruit under trees at dusk |
| 0:04 | Hook | dusk | HEART | Plop! A fruit bat dropped this. Fruit bats spread seeds, and help new trees grow. But in nineteen ninety-nine, a new virus from fruit bats reached people in Singapore, through pigs! How can a germ get from an animal to a person? And how do we stop it? | Close on the bitten fruit (bite marks, a seed). Cut on "seeds": a seedling sprouting in a forest floor. Cut on "nineteen ninety-nine": a "1999" case-file folder slides in with three drawn icons in a row: fruit bat → pig → person (silhouette, no face, no illness). Big "?" on "stop it" | Front-loads the surprise (bat → pig → people) and the question. Bats are praised first, so no pupil fears the bat at their block |
| 0:21 | | dusk | BASIL | Wait. Should I be scared of that bat? | Basil peeks at the tree from behind the pupil's bag | The worry a child really has, said for them |
| 0:24 | | dusk | HEART | No, Basil! Singapore checks its bats, and hasn't found germs in them that spread to people. | The small fruit bat munching calmly; a drawn chip "✓ Checked by NParks since 2011" | Rule 3: calm the worry at once. NParks: biosurveillance "have not detected any transmittable zoonotic diseases" in our bats |
| 0:30 | Last time's answer | answer | HEART | First, last time's question. Why keep taking T B medicine for months, even after you feel better? Some T B bacteria are still alive. Stop too early, and they can grow back, and the medicine may stop working. So people finish the whole course. | EP15's calendar with daily ticks and a pill pack; a few pale TB rods (true shape, no faces) still in a lung air sac; on "grow back" one rod splits in two; on "finish the whole course" the last calendar box gets a big ✓. Chip row: "feel better" / "some bacteria still alive"; "finish the course" / "all gone". Card "LAST TIME" | EP15 section 3's spoken answer, word for word, after the house opener |
| 0:45 | Today you'll learn | welcome | HEART | Welcome to TheOneApp, Explored! Today, you'll learn three things. First, how a virus got from fruit bats to pigs. Second, how doctors solved the mystery. And third, how you can break the chain. Let's go! | The series board, rows light up on "first", "second", "third": 🦇 From fruit bats to pigs · 🔍 How doctors solved the mystery · ⛓️ How you can break the chain | Running order (19 Nov) |
| 0:58 | Countdown | countdown | HEART (excited) | Are you ready? Three! Two! One! Go! | Series countdown | Running order |
| 1:02 | BE THE THING | povShrink | (silent 3.4 s) | | Camera move 1 of 2: the one outside shot that dives into the character. We dive into the bitten fruit at the pupil's feet; Sparkle Warp; we come out as a whole ripe mango hanging on a tree at night. The buddies shrink with us (back view). Tag "You: a mango 🥭". Card "IMAGINE… MALAYSIA, 1998". Sound: space_warp, sparkle, night wind | Handbook: open the journey with one outside shot that dives into the character. "Imagine": the farm stands for the farms of 1998, no real farm named |
| 1:06 | | povTree | HEART soft | Imagine you are a ripe mango, on a tree at a pig farm in Malaysia, in nineteen ninety-eight. It's night. Below you, pigs sleep in their pens. | First person from the branch, looking down: moonlit leaves, the open-sided pig pens right below, pigs asleep in rows. Cut on "pens": a close shot of one pig's ear twitching in its sleep | The camera IS the mango. Mango trees beside pig pens is what scientists found at the first farm (Pulliam et al.) |
| 1:16 | | povBat | (silent 3.0 s) | | Out of the dark sky a flying fox swoops at the camera: wings fill the screen, it hooks onto our branch and hangs upside down beside us, big dark eyes in the moonlight. The branch dips. Sound: blade_whoosh, whoosh, leaves | Picture first. The best "rush at the camera" shot of the journey |
| 1:19 | | povBat | HEART soft | A fruit bat lands beside you. It's a big bat called a flying fox. It nibbles you, and lets you drop! | Close: the bat's fox-like face and the mango skin; NOM! as it bites (a neat bite mark, no mess). Cut on "drop": our stalk lets go. Label row: "flying fox" above, "fruit bat" below. Key word: none (FRUIT BAT is in the title) | CDC: Nipah "is carried by fruit bats (genus Pteropus), also known as flying foxes" |
| 1:27 | | povBat | MOMO | Hey! Don't waste food! | Momo, paws on hips, looking up at the bat | Humour in a quiet section |
| 1:28 | | povFall | (silent 2.4 s) | | Tumbling down past leaves, the pen rails rushing up; THUD! into the straw of a pen. Sound: whoosh, thud, leaves | Picture-only breather |
| 1:31 | | povLook | HEART soft | Look closer. Where the bat nibbled you, its spit has left tiny viruses. Nipah viruses. They are far too small to see. | Cut to an inset circle "×20,000 CLOSER" over the bite mark, with a scale bar "1 µm": a few roundish Nipah virus particles (about 0.3 µm, fine fringe of spikes, no faces) on the wet fruit surface. Card "TRUE TO SCALE ✓". Key word NIPAH VIRUS | Rule 9: germs true to shape and scale. Scientists think spread from bats to pigs was "via saliva on … discarded fruit pulp" (Pulliam et al.). "Spit" is the P3 word |
| 1:40 | | povLook | PIP | Tiny passengers! | Pip, nose to the inset | |
| 1:41 | | povPig | (silent 2.6 s) | | A pig wakes, gets up and trots over; its huge pink snout fills the view from above, nostrils flaring; SNIFF SNIFF! Sound: sniffs, hooves on concrete | Funny, not scary: a snout, never teeth |
| 1:44 | | povPig | HEART soft | A pig sniffs you, and gobbles you up! Now the virus is inside the pig. Pigs live close together, so it spreads from pig to pig. | Cut away at "gobbles" (the camera never goes inside the pig): the one outside cut-out shot of the journey, the pens from above at dawn; a faint dotted glow passes from pen to neighbouring pen (no pig drawn sick). Card "PIG TO PIG" | The journey shows the real route but stops at the animals. Rule 3: no sick animals drawn |
| 1:54 | | povPig | BASIL | So the bat never even met the pigs! | Basil, chin in hand like a detective | The key idea in kid words; sets up the case file |
| 1:56 | | povTruck | (silent 2.6 s) | | Outside shot (a real map): a lorry of pigs leaves the farm at dawn; then a real map of the Malay Peninsula (Natural Earth, `regionMap`) with a dotted line from "pig farms, Malaysia" to "Singapore" (both named, rule 10). Sound: engine rumble, pass_by | One outside shot that explains what the inside view cannot: the distance travelled |
| 1:59 | | povTruck | HEART soft | Some of these pigs were sold, and taken all the way to Singapore. | The map line reaches Singapore; card "SINGAPORE, 1999". | WHO: "importation of sick pigs from Malaysia" (here "pigs", not "sick pigs": nothing ill is drawn) |
| 2:04 | | povGrow | (silent 2.8 s) | | POP! cut back out to normal size at the HDB estate; the buddies grow back; the pupil looks at the bitten fruit, then up at the tree | Close the journey where it began (the POP! is a cut, not a move) |
| 2:07 | The news | news | HEART | Now, the news. In December twenty twenty-six, a Singapore documentary called Outbreak told how doctors here solved a mystery, in nineteen ninety-nine. | Our own drawn source card (no logos, no stills from the film, rule 6): a TV set showing only the words "OUTBREAK · a two-part documentary · Singapore · December 2026". Cut on "mystery": a detective case-file folder stamped "CASE FILE · SINGAPORE · MARCH 1999" | Rule 7: dated. The documentary is the hook; the facts below are the agencies' |
| 2:15 | | caseFile | HEART | In March nineteen ninety-nine, some workers who handled pigs from Malaysia fell ill. The doctors' first suspect was Japanese encephalitis, a virus spread by mosquitoes that bite pigs. But the tests said no. This was something new. | Case-file cards, one per sentence: "CLUE 1: workers who handled pigs" (drawn gloves and a pig crate, no faces of patients); "SUSPECT 1: a mosquito virus (Japanese encephalitis)" with a drawn Culex mosquito and a pig; on "the tests said no" a test tube and the card "✗ Not this virus" (✗ at the start, no strikeout); "SOMETHING NEW?" | Detective structure from Part 1 (25:09 to 26:33). MOH, 19 Mar 1999: "his death is not due to Japanese Encephalitis" (the fact, not the death, is used). WHO: JE is spread by mosquitoes in a cycle with pigs. Says "fell ill" only (rule 3) |
| 2:28 | | caseFile | PIP | A mystery! Who's the next suspect? | Pip with a magnifying glass over the folder | Keeps the detective game going |
| 2:30 | | newVirus | HEART | Samples were sent to a lab in the USA. It was a virus no one had seen before, and it was named Nipah. Scientists found that it lives in fruit bats, without making the bats sick. | A sample box flies on a dotted line over a real world map from Singapore to "CDC, Atlanta, USA"; card "NEW VIRUS: NIPAH"; then a healthy flying fox hanging in a tree with "✓ not sick" | MOH 30 Mar 1999: samples "sent to CDC (Atlanta)"; Part 1 29:19-29:34 (a new virus), 30:48 ("found in fruit bats"). WHO: fruit bats are "the natural host"; infection "does not appear to cause disease in these bats" |
| 2:43 | | caseClosed | HEART | So Singapore stopped bringing in live pigs, and closed and cleaned the places where pigs were prepared for meat. After that, there were no new cases. And the virus did not spread from person to person. Case closed! | Three action cards: a "NO LIVE PIG IMPORTS" barrier at the border crossing on the map; a building with mops and spray "CLOSED FOR CLEANING"; a calendar "after 19 March 1999: no new cases ✓". Big rubber stamp "CASE CLOSED!" | Rule 3: ends with what people did. MOH 19 Mar 1999: "stop the import of all live pigs into Singapore with immediate effect"; abattoirs "closed … to be completely disinfected"; "not transmitted from man to man". CDC MMWR: "No new cases … in Singapore since March 19, 1999". "Abattoir" is said in kid words |
| 2:57 | The science (P3) | dengue | HEART | Now for the textbook link! Nipah came from an animal. Dengue, another virus, is carried by an animal: the Aedes mosquito. In Primary Three, you learn that dengue fever is spread by infected mosquitoes, such as Aedes aegypti. | Chip "PRIMARY 3 · Life cycles of animals". Two-row classification card: "Nipah virus" / "came FROM an animal (fruit bat)"; "dengue virus" / "CARRIED BY an animal (mosquito)". Cut on "Aedes": a true-to-life Aedes aegypti (white markings, the lyre on its back). Key word DENGUE | Rule 2. The grouping by HOW a germ reaches people. P3 book 5.10a, nearly word for word: "Dengue fever is a disease spread by infected mosquitoes such as Aedes aegypti." |
| 3:10 | | lifeCycle | HEART | A mosquito's life cycle has four stages: egg, larva, pupa and adult. Its eggs are laid in stagnant water. A female Aedes mosquito that bites a person with dengue picks up the virus, and can later pass it on. | The mosquito life cycle round a loop with arrows and no stage numbers (P3 5.16), each stage lighting as named, in a flowerpot plate of water at an HDB corridor. Cut on "female": a female mosquito on an arm (no blood drawn), then a dotted arrow to "another person" (silhouette). Key word LIFE CYCLE | P3 book 5.10 (four stages; egg "laid in stagnant water"). NEA: a female that bites a person with dengue "picks up the virus" and later passes it on. The "about a week" is kept for the Think-about-it |
| 3:24 | | lifeCycle | PIP | So the mosquito is like a flying taxi for the virus! | Pip with a tiny drawn taxi sign over the mosquito (a joke card, not a science picture) | Kid words for "carried by" |
| 3:28 | | wolbachia | HEART | So Singapore releases male Wolbachia mosquitoes, as you saw in Episode Nine, to cut their numbers. By October twenty twenty-six, the releases covered more than half of all homes. | EP09's release at an HDB block (a release box, male mosquitoes flying out); chip "Explored EP09 ▶"; a simple Singapore map (Natural Earth) with release areas shaded and "53% of homes (Oct 2026)" | Links back to EP09 as asked. NEA: "more than 840,000 households, or 53 per cent of all households" as of October 2026 |
| 3:38 | The science (P6) | habitat | HEART | In Primary Six, you learn how people affect the environment. One example is deforestation, when forests are cut down. | Chip "PRIMARY 6 · Interactions: Man's impact on the environment"; a forest edge with felled trees and a cleared field. Key word DEFORESTATION | Rule 2. P6 syllabus 5.4: negative impact includes "deforestation" (SYL p. 69) |
| 3:45 | | habitat | HEART | In the documentary, a doctor said most new diseases come from animals, because we destroy their habitats. | A drawn quote card (no stills, no face of the real doctor): "Most new diseases come from animals … because we destroy their habitats." "— a doctor in Outbreak, Part 1". Key word HABITAT | Part 1, 21:06-21:22. WHO (1 Dec 2026): zoonoses are "an estimated 60–75% of emerging infectious diseases", and "land-use change, deforestation, agricultural expansion" change how animals and people meet |
| 3:52 | | habitat | HEART | With Nipah, pig farms had spread close to where fruit bats lived. Bats, pigs and people ended up close together, and the virus could jump. | Three rings drawn apart (forest with bats / farm with pigs / town with people) slide together until they overlap; the dotted virus path jumps across the overlaps on "jump" | Part 1 30:54-31:11; Pulliam et al.: "the expanded interface between wild animal reservoirs and human or domestic animal populations" |
| 4:01 | | habitat | BASIL | So the bats were just having dinner! | Basil, relieved, beside a contented flying fox | Rule 4: no blame, only how it works |
| 4:03 | Real life in Singapore | sgBats | HEART | Exactly, Basil! Fruit bats live all over Singapore, in parks and even near H D B blocks. They pollinate flowers and spread seeds. Enjoy watching them, but never touch one. | The Lesser Dog-faced Fruit Bat roosting under a palm leaf in a park, then under the eaves of an HDB block; pollen on its face at a flower; a seedling. Chip "Just watch 👀 Never touch a wild bat" | NParks: the most commonly seen bat; roosts "in buildings, trees and under leaves"; bats pollinate and disperse seeds; "avoid touching or picking up the bat yourself". The teacher's "don't touch wild bats" |
| 4:14 | | sgHabits | HEART | And here's how you can break the chain. Wash your hands with soap after touching any animal, even a pet. And every week, tip out stagnant water from flowerpot plates and pails, so mosquitoes can't breed. | Two quick cuts, one per sentence: hands lathering at a sink after patting a pet rabbit (bubbles, SCRUB!); a flowerpot plate tipped out at an HDB corridor, a pail turned over. Chip "Mozzie Wipeout: every week". Key word STAGNANT WATER | Rule 3: ends with what a child can do (the teacher's list). WHO: "handwashing after contact with animals"; NEA B-L-O-C-K: "Lift and empty flowerpot plates", "Overturn pails", "at least once a week" |
| 4:26 | | sgHabits | MOMO | Tip it out, every week! | Momo tipping a tiny flowerpot plate | |
| 4:28 | Try this | try | HEART | Try this at home! Draw two chains. Chain one: fruit bat, fruit, pig, person. Chain two: stagnant water, mosquito, person. Now, with a red pencil, cut each chain where people can break it! | A paper on the kitchen table: two chains of drawn links, each link labelled (thing names in one row, rule 10). A red pencil hovers; the cut is left for the viewer (the close shows Singapore's answer) | Safe, free, at home, and it makes the one idea stick: stop the germ by breaking a link |
| 4:40 | Think about it | think | HEART | Think about it! A mosquito that picks up the dengue virus can't pass it on for about a week. Why not? Here's a clue: a virus can only make copies inside a cell. I'll tell you the answer next time. | Series think scene: a mosquito with a calendar "7 days?" and "?"; the clue chip shows EP15's virus inside a cell; chip "Answer next time!" | Answer below (section 3), for EP17's opening. It ties EP15's virus idea to EP16's mosquito |
| 4:55 | Close | close | HEART | So remember. Nipah came from fruit bats, through pigs. Dengue is carried by Aedes mosquitoes. And people stop these germs by breaking the chain. From one dropped fruit, to a mystery solved! Next time: more science from your world! | `CFG.close` rows over the HDB estate at dusk: 🦇 Nipah came from fruit bats, through pigs · 🦟 Dengue is carried by Aedes mosquitoes · ⛓️ Break the chain: stop the pigs, stop the water; on "chain" both drawn chains get their red cut (at the pig, at the water); on "dropped fruit" a cut to the bitten fruit; on "mystery solved" the CASE CLOSED stamp | Returns to the opening image, then one strong last line |
| 5:09 | Now you know! | nyk | HEART (excited) | Now you know! | | Rule 1 |

Key words (shelf): NIPAH VIRUS, DENGUE, LIFE CYCLE, DEFORESTATION, HABITAT, STAGNANT WATER (pop when first said in the segment named above).
Spoken forms: "T B", "H D B", "nineteen ninety-eight", "nineteen ninety-nine", "twenty twenty-six" (captions show TB, HDB, 1998, 1999, 2026).
Length: about 5:13 estimated (5:09 of picture + the 4.2 s end card). To get to about 5:00: drop Pip's "flying taxi" line (-4 s), Momo's "Tip it
out" (-2 s), and "Here's a clue: a virus can only make copies inside a cell." (-4 s), and trim the silent shots by 0.4 s each (-3 s).

## 2. Sources (opened from this cloud session on 4 Dec 2026 unless marked)

1. **WHO fact sheet "Nipah virus"**, 29 Jan 2026: https://www.who.int/news-room/fact-sheets/detail/nipah-virus (opened)
   - "Nipah virus is a zoonotic virus, usually transmitted from animals to humans."
   - "Fruit bats from the Pteropodidae family are considered the natural host of Nipah virus." (infection "does not appear to cause disease" in them)
   - "In 1999, an outbreak was reported in Singapore following the importation of sick pigs from Malaysia."
   - "The virus can also cause severe disease in farming animals such as pigs."; past pig-farm outbreaks were controlled by measures including
     "restricting or banning the movement of animals from infected farms to other areas".
2. **MOH Singapore, joint press release, 19 Mar 1999**, "PPD To Suspend All Import Of Live Pigs Into Singapore":
   https://www.moh.gov.sg/newsroom/joint-press-release-ppd-to-suspend-all-import-of-live-pigs-into-singapore/ (opened)
   - "PPD will stop the import of all live pigs into Singapore with immediate effect."
   - "The abattoirs will be closed for the abattoirs to be completely disinfected and to remove possibilities of infection."
   - "the cases in Singapore have been confined to abattoir workers and those involved in the trading of live pigs"
   - "Test results … show that his death is not due to Japanese Encephalitis"; "JE virus may not be the only cause of illness" (used only
     for "the tests said no"; the death is not mentioned in the episode).
   - "It is not transmitted from man to man or from the consumption of pork."; "It is also safe to continue eating pork".
3. **MOH Singapore, joint press release, 30 Mar 1999**, "Hendra-Like Virus Infection Confirmed In Abattoir Workers":
   https://www.moh.gov.sg/newsroom/joint-press-release-hendra-like-virus-infection-confirmed-in-abattoir-workers/ (opened): 15 blood samples
   from abattoir workers were "sent to CDC (Atlanta) for testing"; "The US Centre of Disease Control and Prevention (CDC), Atlanta has
   confirmed"; the infection "does not pose any risk to the public".
4. **CDC (US) MMWR, "Update: Outbreak of Nipah Virus — Malaysia and Singapore, 1999"** (data as of 27 Apr 1999):
   https://www.cdc.gov/mmwr/preview/mmwrhtml/00057012.htm (opened): the virus is "now called Nipah virus" (formerly Hendra-like); "No new cases
   of febrile illness associated with Nipah virus infection have been identified in Singapore since March 19, 1999"; cases stopped "after pig
   importation from Malaysia ceased". The first MMWR (9 Apr 1999, 00056866) was seen only in search results.
5. **WHO Disease Outbreak News, 1999** (posted 7 Apr / 7 May 1999): https://www.who.int/emergencies/disease-outbreak-news/item/1999_04_07a-en
   (opened): "No additional cases have been reported in Singapore during the past two weeks and the outbreak there has now ended."
6. **CDC, "About Nipah Virus"**, 13 Feb 2026: https://www.cdc.gov/nipah-virus/about/index.html (opened): "Nipah virus is carried by fruit bats
   (genus Pteropus), also known as flying foxes."; "In 1999, Nipah was first discovered in Malaysia and Singapore."; the outbreak "started in
   pigs and then spread to people"; "Avoid contact with flying fox bats or sick pigs." **CDC clinical overview** (same date,
   https://www.cdc.gov/nipah-virus/hcp/clinical-overview/index.html, opened): flying foxes "can carry the virus and transmit it to people or
   animals, particularly pigs"; the bat "can be found throughout Southeast Asia".
7. **Pulliam et al., "Agricultural intensification, priming for persistence and the emergence of Nipah virus: a lethal bat-borne zoonosis"**,
   *J. R. Soc. Interface* 9(66): 89-101 (2011/2012), https://pmc.ncbi.nlm.nih.gov/articles/PMC3223631 (opened through the fetch tool, which
   returns short quotes): on the first farm "several large mango trees were planted directly adjacent to pig enclosures"; bat-to-pig spread
   "is thought to occur via saliva on fomites (discarded fruit pulp)" or contamination of pigsties; spillover "resulted from the expanded
   interface between wild animal reservoirs and human or domestic animal populations". A research paper, not an agency: it is used for the
   journey's picture (the mango tree, the dropped fruit), which the agencies do not describe.
8. **WHO fact sheet "Zoonoses"**, 1 Dec 2026: https://www.who.int/news-room/fact-sheets/detail/zoonoses (opened): "A zoonosis is any infectious
   disease that is naturally transmissible between vertebrate animals and humans."; "Zoonoses account for an estimated 60–75% of emerging
   infectious diseases worldwide"; "Human activities such as land-use change, deforestation, agricultural expansion and urbanization can alter
   interactions"; "Education campaigns to promote handwashing after contact with animals".
9. **WHO fact sheet "Japanese encephalitis"**, 6 Aug 2024: https://www.who.int/news-room/fact-sheets/detail/japanese-encephalitis (opened):
   "JEV is transmitted to humans through bites from infected mosquitoes of the Culex species"; "The virus exists in a transmission cycle between
   mosquitoes, pigs and/or water birds".
10. **NEA, "Prevent Aedes mosquito breeding"**: https://www.nea.gov.sg/dengue-zika/prevent-aedes-mosquito-breeding (opened)
    - "The Aedes mosquito spreads dengue fever, Zika, and chikungunya. It breeds in clean, stagnant water, in amounts as small as a 20-cent coin."
    - "When an uninfected female Aedes mosquito bites a person with dengue, it picks up the virus. The mosquito becomes infective about seven days
      later. During this extrinsic incubation period, the virus multiplies inside the mosquito and reaches its salivary glands. The mosquito then
      passes the virus to everyone it bites." (the Think-about-it answer)
    - "Only the female Aedes mosquito bites, because it needs the protein in blood for its eggs to develop."
    - "Do the Mozzie Wipeout at least once a week." B-L-O-C-K: "Lift and empty flowerpot plates and trays"; "Overturn pails, watering cans, and
      other containers that can collect rainwater."
11. **NEA, "Project Wolbachia: Aedes mosquito suppression strategy"**: https://www.nea.gov.sg/research/project-wolbachia-aedes-mosquito-suppression-strategy/
    (opened): "Singapore releases male Wolbachia-carrying Aedes aegypti (Wolbachia-Aedes) mosquitoes to suppress the Aedes aegypti mosquito
    population, the main vector of dengue"; "As of October 2026, Project Wolbachia – Singapore now covers more than 840,000 households, or 53 per
    cent of all households in Singapore"; an NEJM study (2026) "reported a reduction of more than 70 per cent in dengue risk in release areas".
    **NEA, "Mosquito species targeted by Project Wolbachia"** (opened): Aedes aegypti "Small mosquito with white markings on body and legs. Two
    white bands in the shape of a lyre on the back of the thorax"; breeds in "flower pots, roof gutters, and water storage containers";
    "Males feed only on plant juices"; "More than 180 species of mosquitoes have been identified in Singapore, but most do not spread disease."
12. **WHO fact sheet "Dengue and severe dengue"**, 21 Aug 2025: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue
    (opened): dengue is "transmitted to humans through the bite of infected mosquitoes"; "the bites of infected female mosquitoes, primarily the
    Aedes aegypti mosquito"; "remove artificial habitats that can hold water".
13. **gov.sg, "Stop Dengue Now with B-L-O-C-K"** (8 Jun 2022, updated 30 Nov 2026): https://www.gov.sg/explainers/stop-dengue-now/ (opened):
    "The Aedes aegypti is the most efficient vector of dengue."
14. **NParks (Animal and Veterinary Service), "Bats"**, last updated 8 Sep 2026: https://avs.nparks.gov.sg/wildlife/encountering-wildlife/bats/
    (opened): "The most commonly seen bats are the Lesser Dog-faced Fruit Bat"; bats help "to pollinate the flowers of some of our important food
    crops"; "our biosurveillance programmes have not detected any transmittable zoonotic diseases, including COVID-19, in our bats"; "Please avoid
    touching or picking up the bat yourself as this may cause further stress or injury to the animal." NParks biodiversity page (search snippet
    only): the bat "can be found across Singapore, roosting in small groups in buildings, trees and under leaves"; nectar and fruit bats pollinate
    flowers and disperse seeds.
15. **Nipah virus size** (search snippets only; see to-confirm 6): henipavirus particles are pleomorphic, "ranging in size from 40 to 600 nm in
    diameter"; Hendra, its close relative, about 280 to 310 nm on average. CDC PHIL 13219 (opened) shows the particle's EM look but no size.
16. **Textbook wording** (vault): `Plans/videos/P3-definitions.md` 5.10 "The mosquito has four stages in its life cycle. The stages are the egg,
    the larva, the pupa and the adult." (egg "is laid in stagnant water"); 5.10a "Most of the mosquitoes do not spread diseases, but some do. For
    example, Aedes albopictus and Aedes aegypti spread dengue." and "Dengue fever is a disease spread by infected mosquitoes such as Aedes
    aegypti." (p. 89: "We can reduce the number of mosquitoes breeding by removing their breeding spots in our schools and homes."); 5.16 no
    stage numbers. `Plans/videos/P6/definitions.md` 4.5 (habitats support communities, SYL p. 67), 5.4 Man's impact: "Negative impact
    [Depleting natural resources, deforestation, pollution (land/water/air), global warming]" (SYL p. 69), 5.6 "Pollution, deforestation, global
    warming and depletion of natural resources are challenges that the world faces today." (TB p. 100), 5.7 reforestation "to restore forests that
    have been destroyed".
17. **The documentary**: CNA Insider "Outbreak", Part 1 https://www.youtube.com/watch?v=CKpbLrgWMQU (not watched: YouTube blocks the cloud; the
    teacher pasted Part 1's transcript on 4 Dec 2026, quoted in `ep15/SCRIPT.md` section 8): March 1999, abattoir workers fell ill (25:09);
    Japanese encephalitis first suspected, a virus spread by mosquitoes that bite pigs and people; fogging and vaccination (25:33-26:11); tests
    negative, "This was something else" (26:33); samples to the CDC in the USA, a NEW virus, named Nipah (29:19-29:34); "this virus is found in
    fruit bats" (30:48); pig farms spread into the forest where the bats lived, fruit the bats had been eating fell, and the pigs ate it
    (30:54-31:11); Singapore was importing those pigs (31:17); the import ban "stopped the animal to human transmissions", no person-to-person
    spread (31:43-31:51); a doctor: "most of the new emerging infectious diseases are due to infectious agents moving from animals to humans ...
    because we destroy their habitats" (21:06-21:22).
18. **Not opened**: CDA's dengue and Nipah pages (cda.gov.sg answered 403 for /public/diseases/dengue-fever/ and /public/diseases/nipah-virus-infection/;
    /public/diseases/dengue/ answered 404); NEA's "How Wolbachia technology works" page came back empty; the Singapore abattoir papers (Paton et
    al., Lancet 1999; Chew et al.) seen only as search snippets ("Pig imports from farms in Negeri Sembilan were stopped on 3 March 1999").

## 3. "Think about it" answer (say it at the start of EP17)

*Why can't a mosquito that picks up the dengue virus pass it on straight away?* **Answer:** A virus can only make copies inside a cell. So the
dengue virus first has to make copies inside the mosquito's own cells, and travel to its saliva (its spit). That takes about a week. Only then
can the mosquito pass the virus on to the people it bites (NEA: "The mosquito becomes infective about seven days later. During this extrinsic
incubation period, the virus multiplies inside the mosquito and reaches its salivary glands."). That is also why tipping out stagnant water
every week matters: a new batch of mosquitoes can grow in about a week (NEA).
(Draft spoken form, about 13 s: "Last time, I asked why a mosquito can't pass on the dengue virus straight away. The virus first has to make
copies inside the mosquito's cells, and travel to its spit. That takes about a week. Only then can it pass the virus on.")

## 4. To confirm before approving

1. **The documentary itself** (Part 1's transcript read on 4 Dec; the video not watched): the Nipah order of events, the doctor's habitat quote
   (21:06-21:22, said in the episode only as "a doctor said", no name, no face) and "pig farms had spread close to where fruit bats lived"
   (30:54-31:11). "A Singapore documentary called Outbreak" and "In December 2026" come from the teacher's request (as in EP15).
2. **"Its spit has left tiny viruses" and "A pig … gobbles you up"**: scientists THINK the virus passed from bats to pigs on chewed, dropped fruit
   (Pulliam et al.: "is thought to occur via saliva on fomites (discarded fruit pulp)" or via bat urine and droppings in the pigsties); the
   transcript says the pigs ate the fallen fruit. The episode tells it as the likely route, framed by "Imagine". Safer wording if wanted: "Where
   the bat nibbled you, it may have left tiny viruses."
3. **"Pigs live close together, so it spreads from pig to pig"**: true of the Malaysian outbreak (pigs were the "amplifying" host), but no
   opened agency page says "pig to pig" in those words (WHO: severe disease in pigs; CDC: "started in pigs and then spread to people"). OK?
4. **"Some of these pigs were sold, and taken all the way to Singapore"**: the journey's farm stands for the farms in Malaysia (the first farm
   was in Perak; the pigs sent to Singapore came from other states, e.g. Negeri Sembilan, search snippet only). The map line starts at "pig farms,
   Malaysia", not at a named town.
5. **"The doctors' first suspect was Japanese encephalitis"**: from the transcript (25:33-26:11) and MOH 19 Mar 1999 (tests showed it was "not
   due to Japanese Encephalitis"). "Japanese encephalitis" is a hard word for P3: keep it (it is the real name, captioned), or say "a mosquito
   virus"? Pronunciation to check (en-SEF-uh-LYE-tis).
6. **Nipah virus size in the inset** (drawn about 0.3 µm): no agency page gives a size; henipaviruses are 40 to 600 nm (snippets), so 0.3 µm is a
   fair middle. No number is spoken; the inset says only "TRUE TO SCALE".
7. **"Singapore checks its bats, and hasn't found germs in them that spread to people"**: NParks says its biosurveillance "have not detected any
   transmittable zoonotic diseases … in our bats" (since 2011). This is a strong reassurance; check the teacher is happy to say it.
8. **"Dengue … is carried by an animal"**: WHO defines a zoonosis as a disease passed between vertebrate animals and humans, so dengue (carried
   person to person by a mosquito) is NOT called a zoonosis in the script; it is "carried by an animal", Nipah "came from an animal". OK for the
   grouping the teacher asked for ("two diseases that reach people from animals")?
9. **"Most new diseases come from animals"**: the doctor's words; WHO gives "an estimated 60–75% of emerging infectious diseases". Fine as "most".
10. **"By October twenty twenty-six, the releases covered more than half of all homes"**: NEA, "53 per cent of all households". Captions show "53%
    of homes".
11. **P6 wording**: "In Primary Six, you learn how people affect the environment" (the syllabus says "Man's impact on the environment"; the book
    wording for deforestation and habitat has not been seen: P6 definitions "Still to fill"). Prefer "Man's impact" said aloud?
12. **The cold-open fruit**: a half-eaten fruit under an estate tree at dusk (e.g. a ciku or a jambu). Teacher to check it reads right; the
    episode never says which fruit.
13. **"Wash your hands with soap after touching any animal, even a pet"**: WHO's "handwashing after contact with animals"; "even a pet" is our
    example. The teacher asked for this habit.
14. **No CDA page opened** (403/404 from the cloud): CDA's dengue and Nipah pages were not read; MOH (1999), WHO, CDC and NEA carry every fact.
15. **Not used, on purpose (rule 3)**: the number who fell ill or died in 1999, symptoms (encephalitis is named only as the suspect's NAME),
    hospital scenes, the hallucination anecdote, the culling of pigs in Malaysia, fogging, SARS, HIV, Ebola; Hendra virus; "pork is safe" (true,
    MOH 1999, but not needed); Aedes albopictus (in the book, cut for length).
16. **Length** about 5:13: see the cut list under the breakdown.

## 5. Title, description, thumbnail

- **Title (house style, as EP15 "Virus vs Bacteria! Why Won't The Doctor Give Antibiotics For A Cold?"):** "The Fruit Bat Mystery! How Did A
  Virus Get From Bats To People? | TheOneApp, Explored EP16" (90 characters)
  Options: "From Animals To People! How Do Germs Jump? (Nipah And Dengue)" · "A Bat, A Mango And A Pig: Singapore's 1999 Virus Mystery!"
- **Description draft:** "In December 2026, a Singapore documentary told how doctors here solved a virus mystery in 1999. Shrink down with Pip, Momo and
  Basil and BE a mango on a tree at a pig farm: meet a flying fox, take a tumble into a pig pen, and see how a virus can travel from a fruit bat
  to a pig without the bat ever meeting the pig. Then follow the case file: the first suspect, the new virus called Nipah, and how Singapore
  broke the chain. Find out how dengue is carried by Aedes mosquitoes, and what you can do. Linked to Primary 3 (Life cycles: the mosquito) and
  Primary 6 (Man's impact on the environment: deforestation and habitats). Try this: draw the chains and break them." + chapters from the
  timeline + Sources: WHO (Nipah virus; Zoonoses; Japanese encephalitis; Dengue); Ministry of Health Singapore press releases, 19 and 30 Mar 1999;
  US CDC (MMWR 1999; About Nipah Virus); NEA (Prevent Aedes mosquito breeding; Project Wolbachia); NParks (Bats); Pulliam et al., J. R. Soc.
  Interface (2011).
- **Thumbnail (unique, `thumb_frame.json`, built with `thumb_frame.py ep16` after the render):** the povBat frame at about 55 %: the flying fox
  hanging beside the big ripe mango in the moonlight, wings half open, the pig pens below, no in-scene card. Title "FRUIT BAT" (white) "MYSTERY!"
  (yellow); banner "From a bat... to a pig... to Singapore? 🔍". Different from EP15's (the TB rod splitting on a pink air-sac wall) and from the
  water bear's (EP17). The bat is friendly-realistic, never scary.
  Option B: the case-file folder "CASE: 1999" with a magnifier over a bitten mango, "WHO DID IT?".

## 6. The two Shorts (1080x1920, under 60 s, each one surprising fact, ending "Now you know!")

**Short 1 (Fri) "From a bat to a pig, on a mango!"** about 57 s. Fact: a virus can get from a fruit bat to a pig without the bat ever meeting
the pig, on a fruit the bat nibbled and dropped. YouTube title idea: "How Did A Virus Get From A Bat To A Pig? #Shorts"

| Seg | Scene | Words |
|---|---|---|
| q1 | qcard | **NEW:** "How can a virus get from a bat to a pig?" |
| j0 | povShrink | (silent 2.0 s) |
| j1, j3 | povTree, povBat | the episode's lines, word for word (j2 silent 2.2 s between them) |
| j4 | povFall | (silent 1.6 s) |
| j5 | povLook | the episode's line, word for word |
| j6 | povPig | (silent 1.6 s) |
| j7, basil2 | povPig | the episode's lines, word for word |
| watch | povGrow | "Watch the full episode on TheOneApp, Explored." (series line) |
| nyk | nyk | "Now you know!" |

**Short 2 (Mon) "The 1999 virus mystery"** about 51 s. Fact: in 1999 Singapore's doctors first suspected a mosquito virus, but it was a new
virus from fruit bats, and stopping live pig imports stopped it. YouTube title idea: "Singapore's 1999 Virus Mystery! #Shorts"

| Seg | Scene | Words |
|---|---|---|
| q2 | qcard | **NEW:** "In nineteen ninety-nine, Singapore's doctors had a mystery. Can you solve it?" |
| news2, pip2, news3, news4 | caseFile, newVirus, caseClosed | the episode's lines, word for word |
| watch, nyk | povGrow, nyk | as Short 1 |

The two do not repeat each other (Short 1: the journey; Short 2: the case file). Short 1 is close to 60 s: after voicing, if it runs over,
shorten the silent shots first, then drop basil2.

## 7. Schedule (proposal)

Nothing before Mon 7 Dec 2026 (all video work paused) and nothing before the teacher's "go". Upload after the teacher has watched the render: the
episode on the Thursday after EP15's upload (EP15's script proposes Thu 17 Dec 2026, so EP16 Thu 24 Dec 2026, 5 pm SGT; one week earlier each if
EP15 takes the old EP14 slot, Thu 10 Dec), Short 1 the Friday, Short 2 the Monday. EP17 (water bears) the Thursday after. Episode in "TheOneApp,
Explored"; Shorts ONLY in "TheOneApp Shorts" (rule 8). 1920x1080 at 60 fps (Shorts 1080x1920 at 60 fps).
