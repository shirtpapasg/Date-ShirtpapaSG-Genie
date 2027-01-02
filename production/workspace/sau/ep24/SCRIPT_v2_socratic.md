# Explored EP24 Nuclear waste: v3 (Socratic micro-journey)

Teacher, 17 Dec 2026: "ALL scientific concepts are to be self-realised instead of told directly by hearts. It must have 2-3 ways of
conversations between the buddies or heart herself. Include the socratic way of learning by the buddies instead. If episodes requires to be
1-2 minutes longer, it is ok." And: "improve on the quality of the animation and design process of the microscopic landscape. Wow me with
good visuals, sound effects moving forward."

This file replaces SCRIPT.md's spoken script (SCRIPT.md is kept as the v1 record and for its source notes). Heart only **asks, points and
names**, everywhere: the journey, the world news, the textbook link, the close and both Shorts. Pip (he), Momo (she) and Basil (he)
**notice, guess, get it wrong, test it against what they see, and say the idea themselves**. Every science idea and every fact lands on a
buddy's line. make_segments.py checks every Heart sentence (episode and Shorts): each must be a question, a pointer ("Look...", "Watch...",
"Read...", "Here's..."), a name ("It's called...", "This is...") or the series frame. If she tells a fact anywhere, the build fails.

Goes out **21 December 2026, 10:00Z** (the Shorts at 12:00Z and 14:00Z). Length 9:08.8 (548.8 s), 95 segments. The journey runs
from 66 s to 293 s. Short 1 is 59.3 s (13 segments), Short 2 is 55.6 s (12 segments).
Next: EP25, Christmas.

## v5 (18 Dec 2026, round 2): what changed from v4

- Think about it: "Christmas in Singapore is hot, but in New York it's cold, and it can even snow. Why?" (was "in New York it snows"),
  re-voiced with the same Heart voice. The picture shows light snow on a bare street, not a snowstorm (a white Christmas in New York is
  about 1 year in 10). The NEXT card says "Why is Christmas hot in Singapore, and cold in New York?".
- Singapore: a detailed coastline (URA Master Plan 2019 subzones from data.gov.sg; the land around it from the OpenStreetMap coastline),
  saved for later episodes as `sau/geo_shared/singapore_detailed.json`. Sentosa, Jurong Island, Pulau Ubin and Pulau Tekong are labelled,
  Singapore is highlighted like France and India, and the camera eases out so Pulau Tekong stays clear of the key-word shelf.
- "Store it" has a downside too: Basil (openB2) says stored fuel stays dangerous for thousands of years and the USA still has no permanent
  place to keep it; an hourglass and a note join the scale.
- 20.2 s shorter (9:29.0 to 9:08.8). Cut: Momo's repeat at the cask (j6e), the second USA visit (con2, con2B, con3, con3P) and the 2027
  checklist (sg3, sgP), 38 s in all. The USA is now one visit: Basil reads when recycling stopped (usB) and Momo reads the 2026 news on the
  map (usM). Those two lines, openB2 and the longer New York line add 18 s back.
- Pictures: the pool racks are at true scale next to the workers and the 6 m label, and the Cherenkov glow hugs the fuel; the battery goes
  into the bin's slot; the dominoes in Try this branch like the atoms (one knocks two more); the workers on the bridge and in the USA move.
- Overlaps fixed: the rods label and the REAL SIZE card, the "uranium atom" label (off Pip's bubble), "water boils into steam", the 90,000
  tonnes card, the NUCLEAR ENERGY pill. Shorts: the captions are about 90 px higher (above y 1500) and title line 1 is below y 220.
  Also: the storing note sits higher, clear of the scale beam's rising end, and the turbine's yellow ring passes behind the "cooling" box
  instead of across its word.
- Upload text: nuclear energy and atoms are called an extra idea (not in the MOE Primary Science syllabus); the chapters, captions and
  upload plan follow the new times; the description credits the map data.

## v4 (18 Dec 2026): the checker's first round

- Momo checks her own guess against the yellow squares (only partly right: the easy-to-split U-235 runs low), and Basil works out that most
  of what is left is U-238, which only fast reactors can use (episode and Short 1). France recycles once: Momo reads the arrow (it doesn't
  go round again) and Basil the chart (about a tenth of France's nuclear power). In the pool, Momo follows the cooling pipes, and Basil
  spots the blue glow before Heart names it (episode and Short 2).
- India's map is India's official outline (Natural Earth's India point of view). Key-word pills, labels, meters and captions are kept clear
  of faces and of the Shorts' safe zones. Sound: one float mix, -16 LUFS, true peak -1.6 dBTP or lower.

## v3 (18 Dec 2026): what changed from v2

- v2 still had Heart telling the world news (France, the USA, India, Singapore), the close and the textbook rule. In v3 she points at a sign,
  a map, a card or a timeline and asks; a buddy reads it and says the fact.
- In the cold open, Momo answers where a used battery goes. Heart only asks.
- The close is three buddy rows (Momo, Pip, Basil); Heart asks "So, what do we remember?" and "What would you choose?".
- Visuals: the pool camera rises to the workers on the bridge and pulls back to show the whole 6 m of water; labels and meters stay clear of the
  Shorts' header and captions; the Cherenkov label is on two lines in the Short; five new "aha" chimes (France, India, the timeline,
  Singapore, the textbook rule). Every text is kept 40 px from the frame edge (checked frame by frame).

The words exactly as built are in ep24_segments.json, short1_segments.json and short2_segments.json (written by make_segments.py); the
tables below are printed from them.

## How each idea is reached

| # | Concept | Who says it | How they get there |
|---|---|---|---|
| 0 | Last time's question: why is used fuel called "waste"? | Basil, Pip, Momo; Pip at the bin | Heart asks where a used battery goes; Momo knows (the battery bin). Basil guesses "all used up, like a dead battery". Pip tests that guess against the question itself (lots of energy is still inside, so it can't be empty). Momo guesses that something gets in the way, so the reactor can't use it. The journey tests her idea, and Pip gives the answer back at the bin. |
| 1 | Nuclear fuel is solid pellets in metal rods (not green goo) | Basil, Momo | Basil's own cold-open guess is "glowing green goo". Beside the real thing, Heart only asks him "is it glowing green goo?" He looks and corrects himself; Momo adds the rods. Heart names them: uranium fuel pellets. |
| 2 | Fission: a neutron splits a uranium atom, and that gives off heat | Pip | "Watch that tiny neutron. What happens when it hits?" Pip sees the atom wobble and split, and feels it get warmer. Heart names it (fission) only after he has said it. |
| 3 | Chain reaction | Momo, Basil | Momo sees more neutrons fly out and split other atoms. Heart asks what that reminds them of. Basil: dominoes, a chain. Then Heart names it. |
| 4 | Heat boils water; steam spins a turbine; a generator makes electricity | Momo, Basil, Pip | Heart reminds Pip that he felt it get warmer and asks one question: "where does all that heat go?" Each buddy follows the pipes one step further in the cut-open power station. |
| 5 | Used fuel is still almost all there, with more than 90% of its energy | Pip, Momo | The calendar says five years later. The pellet is drawn as 100 squares. Pip counts the ones that turned into leftover bits (four). Momo reads the grid and the energy meter. |
| 6 | Why the reactor can't keep using it | Basil, Pip, Momo | "Watch that neutron. Where does it go?" Basil sees a leftover bit swallow it, with no split. Pip says it in his own words (ash in a campfire) and ties it back to Momo's guess. Momo checks her guess against the yellow squares: only partly right, because the easy-to-split U-235 has gone from about four squares to one. Basil works out that most of what is left is U-238, which only special fast reactors can use. |
| 7 | Used fuel is still hot, so water cools it | Basil, Momo | Basil reads the thermometer and sees the heat lines; Momo follows the pipes (warm water out to be cooled, cool water back in). |
| 8 | Used fuel gives off something the water blocks; it is named radiation | Pip, Basil | Heart has them listen to the same meter by the fuel and at the top. Pip hears the difference and works out that the water blocks it. Heart names it. Before that, Basil spots the blue glow by the fuel ("not green goo!") and Heart names it (Cherenkov light). |
| 9 | Radiation can harm living things, so the workers keep 6 m of water above the fuel | Momo | She reads the sign and explains why the workers stay up there; the camera pulls back to show the whole 6 m. |
| 10 | Dry casks: steel and concrete block radiation; air carries the heat away | Basil, Pip | Heart asks what the cask is made of. Basil links it to what the water did; Pip sees the air arrows and hears the quiet meter. (Momo says most of the energy is still inside once, back at the bin.) |
| 11 | Who recycles, and who stores | Pip, Basil, Momo | France: Pip reads the plant (used fuel in, some new fuel out) and its sign (since the 1970s); Momo sees the arrow doesn't go round again (recycled once); Basil reads the chart (about a tenth of France's nuclear power). USA: Basil reads the sign by the power stations (no recycling today; it stopped in the 1970s and early 1980s; rows of casks), Pip reads the card (more than 90,000 tonnes, mostly at the power stations) and Momo reads the 2026 news on the map (the US Department of Energy is exploring places to recycle it one day). India: Momo reads the ground (little uranium, lots of thorium), Basil follows the arrows of the three stages, Pip reads the Kalpakkam card. |
| 12 | Recycling is not simple: cost, plutonium, waste still left | Basil, Pip, Momo | Heart shows three clues and asks what they notice; each buddy reads one (the coins, the plutonium label, the drum of leftover bits). |
| 13 | Singapore has no nuclear power station; it is studying, not deciding | Basil, Momo | Basil searches the detailed map (Sentosa, Jurong Island, Pulau Ubin and Pulau Tekong are labelled); Momo reads the 2026 news. |
| 14 | The debate has two fair sides | Basil, Pip, Momo | Basil argues "use it", Pip argues "store it", then Basil gives storing's downside (stored fuel stays dangerous for thousands of years, and the USA still has no permanent place to keep it). Momo says both have good reasons. No verdict. |
| 15 | Energy changes form (Primary 6) | Pip, Momo | Heart names the topic and asks what happens to the energy; Pip names nuclear, heat, kinetic and electrical energy from what he saw; Momo says the rule. |
| 16 | A chain reaction is like dominoes | Basil | Heart sets the task and asks what happens; Basil answers. |
| 17 | The summary | Momo, Pip, Basil | Heart asks "So, what do we remember?"; each buddy gives one row; she ends on "What would you choose?" |

Heart names these words, each after a buddy has described the thing: uranium fuel pellets, fission, chain reaction, Cherenkov light,
radiation, dry cask, Kalpakkam. The key words on the shelf: NEUTRON, FISSION, CHAIN REACTION, RADIATION, PLUTONIUM, NUCLEAR ENERGY.

## The fair debate

For recycling: most of the energy is still there (Basil); France and India do it. Against: recycled fuel costs more than new uranium
(Basil reads the coins), plutonium could also be used to make weapons so it must be guarded (Pip), and a drum of waste is still left (Momo).
Storing has its downside too: stored fuel stays dangerous for thousands of years, and the USA still has no permanent place to keep it
(Basil, openB2).
Momo's last word: "You both have good reasons. No wonder people are still deciding!" Heart ends on "What would you choose?"

## The words

### Cold open and last time's question (EP23's Think about it) (from 0:00.6)
| ID | Who | Exact words |
|---|---|---|
| c0 | HEART | (no words: pictures only) |
| hook | HEART | When a battery runs out, where does it go? |
| hookM | MOMO | Into the battery bin! What it's made of gets recycled, and used again. |
| hook2 | HEART | And used fuel from a nuclear power station? People call it nuclear waste. But is it really waste? Could we use it again? |
| basil1 | BASIL | Nuclear waste? That's glowing green goo! I saw it in a cartoon! |
| last | HEART | First, last time's question! Used fuel still has lots of energy left inside, so why do we call it waste? What do you think? |
| basilA | BASIL | Easy! Because it's all used up. Empty, like a dead battery! |
| pipA | PIP | But the question says lots of energy is still inside. So it can't be empty! |
| momoA | MOMO | Then maybe something gets in the way, so the reactor can't use it. And things we can't use, we call waste! |
| welcome | HEART | Welcome to TheOneApp, Explored! Today, let's shrink down into a nuclear power station, and test Momo's idea. Let's go! |
| ready | HEART | Are you ready? Three! Two! One! Go! |

### The journey: the fuel (povDive, mwRod) (from 1:05.7)
| ID | Who | Exact words |
|---|---|---|
| j0 | HEART | (no words: pictures only) |
| j1a | HEART | We've shrunk! We're inside a nuclear power station, right beside the fuel. Basil, is it glowing green goo? |
| j1b | BASIL | No! It's solid. Little dark grey pellets, no bigger than a pencil eraser! |
| j1c | MOMO | And they're stacked inside long metal rods. Hundreds and hundreds of them! |
| j1d | HEART | These are uranium fuel pellets. Shall we look at their atoms? |

### The model of atoms (mwAtom) (from 1:33.8)
| ID | Who | Exact words |
|---|---|---|
| j2 | HEART | (no words: pictures only) |
| j2a | HEART | These are uranium atoms, in a model. Watch that tiny neutron. What happens when it hits? |
| j2b | PIP | The atom wobbles, and splits in two! And it's getting warmer in here. |
| j2c | MOMO | Look! More neutrons flew out. Now they're splitting other atoms too! |
| j2d | HEART | Splitting an atom is called fission. Now watch them go, one after another. What does that remind you of? |
| j2e | BASIL | Dominoes! Each one knocks over the next. It's a chain! |

### The power station (mwPlant) (from 2:06.2)
| ID | Who | Exact words |
|---|---|---|
| j3 | HEART | (no words: pictures only) |
| j3a | HEART | It's called a chain reaction! Pip, you felt it getting warmer, so where does all that heat go? |
| j3b | MOMO | Into the water! It's so hot that the water boils into steam. |
| j3c | BASIL | And the steam pushes the turbine round and round, like wind on a pinwheel! |
| j3d | PIP | The turbine spins a generator, and that makes electricity for homes. So that's what the heat is for! |

### Five years later (mwUsed) (from 2:30.3)
| ID | Who | Exact words |
|---|---|---|
| j4 | HEART | (no words: pictures only) |
| j4a | HEART | Look at the calendar: five years later! Here's our pellet, drawn as one hundred squares. How many have turned into leftover bits? |
| j4b | PIP | One, two, three, four. Only about four in a hundred! |
| j4c | MOMO | So nearly all the fuel is still here! The meter says more than ninety percent of its energy is still inside! |
| j4d | HEART | Then why can't the reactor keep using it? Watch that neutron. Where does it go? |
| j4e | BASIL | Into a leftover bit. Gulp! It got swallowed, and nothing split. |
| j4f | PIP | So the leftover bits get in the way, like ash in a campfire. The chain can't keep going. Momo was right! |
| j4g | MOMO | Only partly! Look at the yellow squares: the easy-to-split uranium, U two thirty-five. New fuel had about four. Now only one is left! |
| j4h | BASIL | So the easy-to-split kind is running out! Most of what's left is U two thirty-eight, and only special fast reactors can use that. |

### The pool (mwPool) (from 3:30.5)
| ID | Who | Exact words |
|---|---|---|
| j5 | HEART | (no words: pictures only) |
| j5a | HEART | Now we're used fuel, at the bottom of a deep pool. Read the thermometer. Are we cold? |
| j5b | BASIL | No, we're still hot! Look, heat is still coming off us, and it's warming the water. |
| j5g | MOMO | And see the pipes? Warm water flows out to be cooled, and cool water flows back in. So the water keeps cooling us down! |
| j5h | BASIL | Whoa, look! The water right next to us is glowing. It's blue light, not green goo! |
| j5c | HEART | It's called Cherenkov light. Now listen to the meter, down here, and up at the top. What do you notice? |
| j5d | PIP | Down here it clicks like mad. Up at the top, it's almost quiet! Something is coming off us, and the water blocks it. |
| j5e | HEART | It's called radiation. Now read the sign. Why must the workers stay up there? |
| j5f | MOMO | Radiation can harm living things, and nobody can see it or feel it. So six metres of water keeps the workers safe! |

### The dry cask (mwCask) (from 4:28.6)
| ID | Who | Exact words |
|---|---|---|
| j6 | HEART | (no words: pictures only) |
| j6a | HEART | Look: years later! This is a dry cask, out under the sky. What is it made of? |
| j6b | BASIL | Thick steel, and thick concrete! They block the radiation, just like the water did. |
| j6c | PIP | We're cooler now, so air is enough! It flows up the sides and carries our heat away. Listen, the worker's meter is almost quiet! |

### Back at full size (povPop, bin) (from 4:53.3)
| ID | Who | Exact words |
|---|---|---|
| jG | HEART | (no words: pictures only) |
| pip1 | PIP | So that's why people call it waste! The reactor can't use it any more, and it must be locked away safely. |
| momo1 | MOMO | But most of its energy is still inside. Couldn't we recycle it? |

### The world: France, the USA, India (from 5:06.7)
| ID | Who | Exact words |
|---|---|---|
| fr1 | HEART | Does anyone recycle it? Look at France! What goes into this plant, and what comes out? |
| frP | PIP | Used fuel goes in, and some new fuel comes out! And look, the sign says: recycling since the nineteen seventies! |
| frM | MOMO | But the arrow doesn't go round again. The new fuel is used once, and then it's stored. So it's only recycled once! |
| frB | BASIL | And this chart says recycled fuel makes only about one tenth of France's nuclear power. Most still comes from new uranium! |
| us1 | HEART | And the USA? Look at the sign by its power stations. What do you notice? |
| usB | BASIL | No recycling today! It stopped in the nineteen seventies and early eighties. So the used fuel just stays there, in rows and rows of casks. |
| usP | PIP | And this card says more than ninety thousand tonnes are stored, mostly at the power stations! |
| usM | MOMO | But look! Now the US Department of Energy is exploring places to recycle it one day! |
| in1 | HEART | And India? Look at what it has in the ground. What do you notice? |
| inM | MOMO | Only a little uranium, but lots and lots of thorium! |
| in2 | HEART | Here is India's plan, in three stages. Follow the arrows. What does each stage use? |
| inB | BASIL | Stage one uses uranium. Stage two uses fuel made in stage one. And stage three uses the thorium! |
| in3 | HEART | This is Kalpakkam, in Tamil Nadu. Read the card. What happened here in April twenty twenty-six? |
| inP | PIP | A new fast breeder reactor started its first chain reaction! And its fuel uses plutonium recovered from India's used fuel. |
| basil2 | BASIL | Then let's recycle all of it! Easy! |
| pip2 | PIP | Is it really that easy? |

### Three clues (problems) (from 6:44.4)
| ID | Who | Exact words |
|---|---|---|
| con1 | HEART | Good question, Pip! Here are three clues. What do you notice? |
| conB | BASIL | The recycled fuel has the taller stack of coins. It costs more than new uranium! |
| conP | PIP | This label says plutonium: it can make new fuel, but it could also be used to make weapons. So it must be guarded! |
| conM | MOMO | And there's still a drum of leftover bits. So recycling doesn't make all the waste go away. |

### Singapore (worldSG) (from 7:07.8)
| ID | Who | Exact words |
|---|---|---|
| sg1 | HEART | And Singapore? Look at the map. Can you find a nuclear power station? |
| sgB | BASIL | Nope! There isn't a single one. |
| sg2 | HEART | Now read this news from twenty twenty-six. What is Singapore doing? |
| sgM | MOMO | Studying small modular reactors! But it hasn't decided whether to use nuclear energy. |

### Both sides (scale) (from 7:26.8)
| ID | Who | Exact words |
|---|---|---|
| momo2 | MOMO | So, is recycling a good idea or not? |
| open | HEART | What do you think, Basil? And you, Pip? |
| openB | BASIL | Use it! So much energy is still inside. |
| openP | PIP | Store it! Recycling costs a lot, and plutonium must be guarded. |
| openB2 | BASIL | But stored fuel stays dangerous for thousands of years. And the USA still has no permanent place to keep it! |
| openM | MOMO | You both have good reasons. No wonder people are still deciding! |

### Textbook link (recap) (from 7:52.8)
| ID | Who | Exact words |
|---|---|---|
| tb | HEART | Textbook links! This is from Primary Six: energy. So what happens to the energy in a nuclear power station? |
| tbP | PIP | Nuclear energy in the fuel becomes heat energy. The spinning turbine has kinetic energy. And the generator makes electrical energy! |
| tbM | MOMO | So energy can be converted from one form to another! |

### Try this, Think about it, close (from 8:14.4)
| ID | Who | Exact words |
|---|---|---|
| try | HEART | Try this! Line up some dominoes and push the first one. What happens? |
| tryB | BASIL | It knocks the next, and the next! Just like a chain reaction: one split atom sends out neutrons that split more atoms. |
| think | HEART | Think about it! Christmas in Singapore is hot, but in New York it's cold, and it can even snow. Why? Answer next time! |
| close | HEART | So, what do we remember? |
| closeM | MOMO | Used nuclear fuel still has most of its energy inside! |
| closeP | PIP | Some countries recycle it, like France and India. |
| closeB | BASIL | But it's costly, the plutonium must be guarded, and some waste is still left. |
| close2 | HEART | What would you choose? |
| nyk | HEART | Now you know! |
| sub | HEART | Grown-ups, if you liked this, click like and subscribe for more science from your world! |

The Think about it is exactly: "Christmas in Singapore is hot, but in New York it's cold, and it can even snow. Why? Answer next
time!" EP25 (folder ep28xmas, already uploaded) answers it with the Earth's tilt; its answer fits the new wording. Its recap line still
quotes the old wording ("in New York it snows"); ep28xmas was not changed.

## The Shorts (both Socratic: Heart only asks, points and names)

### Short 1: "Is nuclear waste really waste?" (59.3 s, 13 segments)
| ID | Who | Exact words |
|---|---|---|
| q1 | HEART | Is nuclear waste really waste? |
| j4 | HEART | (no words: pictures only) |
| j4a | HEART | Look at the calendar: five years in a reactor! Here's a used fuel pellet, drawn as one hundred squares. How many have turned into leftover bits? |
| j4b | PIP | One, two, three, four. Only about four in a hundred! |
| j4c | MOMO | So nearly all the fuel is still here! The meter says more than ninety percent of its energy is still inside! |
| j4d | HEART | So why can't the reactor keep using it? Watch that neutron. |
| j4e | BASIL | A leftover bit swallowed it. Gulp! Nothing split. |
| j4f | PIP | So the leftover bits get in the way, and the chain can't keep going! |
| j4g | MOMO | But look at the yellow squares: the easy-to-split uranium. New fuel had about four. Now only one is left! |
| j4h | BASIL | So it's running out! And most of the rest, only special fast reactors can use. |
| watch | HEART | Watch the full episode on TheOneApp, Explored. |
| nyk | HEART | Now you know! |
| sub | HEART | Grown-ups, click like and subscribe! |

### Short 2: "Why is used fuel kept under water?" (55.6 s, 12 segments)
| ID | Who | Exact words |
|---|---|---|
| q2 | HEART | Why is used nuclear fuel kept under water? |
| j5 | HEART | (no words: pictures only) |
| j5a | HEART | This is used nuclear fuel, at the bottom of a deep pool. Read the thermometer. Is it cold? |
| j5b | BASIL | No, it's still hot! So the water is here to cool it down. |
| j5h | BASIL | Whoa, look! The water right next to it is glowing blue! |
| j5c | HEART | It's called Cherenkov light. Now listen to the meter, down here, and up at the top. What do you notice? |
| j5d | PIP | Down here it clicks like mad. Up at the top, it's almost quiet! The water blocks something. |
| j5e | HEART | It's called radiation. Read the sign. Why must workers stay up there? |
| j5f | MOMO | It can harm living things, and nobody can see or feel it. So the water keeps them safe! |
| watch | HEART | Watch the full episode on TheOneApp, Explored. |
| nyk | HEART | Now you know! |
| sub | HEART | Grown-ups, click like and subscribe! |

## Look and sound

- The buddies ride in glassy bubbles that bob, tilt and swell when they speak; in the world scenes they stand and change pose. The camera
  always drifts, in layers.
- mwRod: tall fuel rods in clear water, one cut open to show the stacked dark grey pellets. No glow, no goo (the "green goo" idea is crossed out).
- mwAtom / mwUsed: labelled "a model: atoms are far too small to see". A split is a soft thump and a warm swell, not an explosion.
- mwPlant: a cut-open power station; water boils, steam runs along the pipe, the turbine spins, the generator hums, lights come on in homes.
- mwPool: a deep dark-blue pool; the racks are at true scale next to the workers and the 6 m label; the blue-white Cherenkov glow (never
  green) hugs the fuel; heat lines rise; the radiation meter clicks fast by the fuel and slowly at the top; the camera rises to the workers
  on the bridge (they breathe, sway, step and lift their meters to read them), then pulls back to show the whole 6 m.
- mwCask: a sealed canister in a cut-open cask on a concrete pad; cool air in, warm air out; the Sun turns, clouds drift, the worker's meter is
  almost quiet.
- The world: real maps (France, the USA, India's official outline, and a detailed Singapore with its islands from
  `sau/geo_shared/singapore_detailed.json`), signs, cards, a STOPPED stamp and a three-stage diagram the buddies read.
- Both sides: a balance with an hourglass and a note on the storing side (dangerous for thousands of years; no permanent place in the USA).
- Try this: the dominoes branch like the atoms (one knocks two more). Think about it: Singapore sunshine, then New York with light snow on
  a bare street.
- Sound (amb24.py): reactor hum, bubbles, neutron zips, crane motor, meter clicks, steel thud, wind and birds, and a chime on each "aha".
  No music in the journey.

## Sources (every number and date; checked on the web, 17 and 18 Dec 2026)

| Claim in the episode | Source |
|---|---|
| More than 90% of its energy is still inside after five years; the USA does not recycle today; France does | US Department of Energy, Office of Nuclear Energy, "5 Fast Facts about Spent Nuclear Fuel", 3 Oct 2022 (energy.gov) |
| More than 90,000 tonnes stored, mostly at the power stations | US DOE (as above: about 90,000 metric tons); Congressional Research Service R48364 (about 91,000 tonnes at the end of 2022, at reactor sites) |
| The 100 squares: about 95 uranium, 1 plutonium, 4 leftover bits (fission products), by mass; the USA stopped recycling in the 1970s and early 1980s | Congressional Research Service, R48364, "Considerations for Reprocessing of Spent Nuclear Fuel", 23 Jan 2025 |
| New fuel has about 4 in 100 easy-to-split U-235, used fuel about 1; most of what is left is U-238, which only fast reactors can use | World Nuclear Association, "Processing of Used Nuclear Fuel" and "Fast Neutron Reactors" (world-nuclear.org) |
| Leftover bits swallow neutrons (fission products absorb neutrons, one reason fuel is replaced) | Standard reactor physics: fission products act as neutron "poisons" (US NRC glossary, "Poison, neutron"); US EIA, Nuclear explained |
| Fission gives off heat that boils water; steam spins a turbine and a generator | US EIA, Nuclear explained; US DOE, "Fission and Fusion: What is the Difference?" |
| Pools: about 20 feet (6 m) of water above the fuel, to cool and to shield; then dry casks of steel and concrete, cooled by air | US NRC, "Spent Fuel Pools" and "Dry Cask Storage" (nrc.gov) |
| The blue glow is real: Cherenkov light | IAEA, "What is Cherenkov radiation?" |
| Pellet about the size of a pencil eraser; rods about 4 m (12 ft) | US NRC Student Corner; US DOE |
| France: used fuel goes in, some new fuel comes out; recycling since the 1970s (la Hague has recycled power-station fuel since 1976, about 40,000 tonnes so far); the new fuel is used once, then stored; recycled fuel makes about a tenth of France's nuclear power | Orano, la Hague (orano.group: recycled materials make about 10% of France's nuclear electricity); World Nuclear Association, "Processing of Used Nuclear Fuel" (recycled once, as MOX fuel) |
| India: little uranium, lots of thorium, three stages; the Prototype Fast Breeder Reactor at Kalpakkam, Tamil Nadu, first chain reaction (criticality) 6 April 2026; its fuel uses plutonium recovered from India's used fuel | Department of Atomic Energy / PIB, 7 Apr 2026 (pib.gov.in); World Nuclear News |
| 2026: the US Department of Energy is exploring places to recycle used fuel one day; the six states on the map | US DOE, Nuclear Lifecycle Innovation Campuses (energy.gov): request for information 28 Jan 2026; the campuses could include "reprocessing used nuclear fuel"; memoranda of understanding in July 2026 (Utah, Tennessee, Oklahoma, Louisiana, Idaho) and September 2026 (West Virginia). On 1 Dec 2026 DOE said it will draft host agreements with Utah, Oklahoma and Tennessee, with no binding commitment (American Nuclear Society, 2 Dec 2026), so "exploring" still holds. |
| Singapore: no nuclear power station; studying small modular reactors, has not decided (the 2027 checklist was cut in v5) | MSE and EMA media release, 19 May 2026 (IAEA Integrated Nuclear Infrastructure Review, main mission in 2027) (mse.gov.sg, ema.gov.sg); gov.sg, "Is Singapore adopting nuclear energy?" |
| Stored used fuel stays dangerous for thousands of years; the USA has no permanent place for it yet | US NRC, Backgrounder on Radioactive Waste, Jan 2024: "At this time, there is no facility available for permanent disposal of high-level waste"; plutonium-239 has a half-life of 24,000 years |
| New York at Christmas: cold, and it can even snow (light snow shown) | Northeast Regional Climate Center (Cornell, with NOAA) and NOAA Climate.gov: a white Christmas in New York City is rare, about 1 year in 10 (the figures EP25 uses) |
| The Singapore map | URA Master Plan 2019 Subzone Boundary (No Sea), data.gov.sg dataset d_8594ae9ff96d0c708bc2af633048edfb, accessed 18 Dec 2026, Singapore Open Data Licence v1.0; the land around it from the OpenStreetMap coastline, (c) OpenStreetMap contributors, ODbL. Both credits are in the description. |
| Used batteries go to a battery bin and are recycled | NEA, "Where to recycle e-waste" (nea.gov.sg) |
| Textbook link | MOE Primary Science syllabus (P6 energy conversion; nuclear energy and atoms are an extra idea, not in the syllabus); NGSS 4-PS3-2, 4-PS3-4, 4-ESS3-1, 5-PS1-1; NCERT Curiosity Class 8 |
