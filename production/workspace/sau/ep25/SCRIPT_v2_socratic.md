# Explored EP26 The Sun: v2 (Socratic micro-journey)

The folder is `ep25` (the v1 draft called it EP25); the episode goes out as **EP26**, public on **23 December 2026, 10:00Z**.

Teacher, 17 Dec 2026: "ALL scientific concepts are to be self-realised instead of told directly by hearts. It must have 2-3 ways of
conversations between the buddies or heart herself. Include the socratic way of learning by the buddies instead. If episodes requires to
be 1-2 minutes longer, it is ok." And: "improve on the quality of the animation and design process of the microscopic landscape. Wow me
with good visuals, sound effects moving forward."

Heart only **asks, points and names** (in the Shorts too). The buddies **notice, guess, get it wrong, test the guess against something they
see, and say the idea themselves**. Every idea on screen pops on a buddy's own word. `make_segments.py` fails the build if a Heart line in
a Short tells a fact, or if the episode's Heart lines explain.

What changed from SCRIPT.md (v1, 11 Dec): last time's answer is worked out by the buddies (lastQ); the journey is rebuilt as a micro-world
(mwCore to mwEarth); two new scenes answer the brief: fission next to fusion (versus) and fusion on Earth, told fairly (lab: ITER and
NIF); Singapore's floating solar panels (worldSG) are dropped for time; the safety talk, the world tour, the turn, the textbook links and
the Try this are rewritten so the buddies say each idea. The Think about it is new (it sets up the mosquito episode).

Length: **7:06.7** (426.7 s) and the journey 2:31 (47.5 s to 199.0 s). That is 2:11 longer than v1 (4:56): the brief added last time's
answer as a worked-out exchange, fission against fusion and ITER and NIF.

**18 Dec 2026 checker pass** (7:57.6 cut to 7:06.7; every Socratic exchange kept): Heart now asks in the hook ("What can you feel on your
skin?", Momo says it) and in last time's question (Pip says what a fire needs; Basil what a power station does); the empty cards, the
welcome and the countdown are gone; the US and India tour and the lab are tighter (in3 merged into in2; ITER without the members list;
NIF and the plug in shorter words); "warms, feeds plants, makes electricity" is said once (in the textbook links), not three times (j7c
and j7d dropped; closeP now says how fast the light travels). India is drawn from India's official boundary (geo25_in.py, from Natural
Earth's IND point-of-view file), with no LoC or LAC lines. The power station has a cooling tower with white water vapour. The Try this
uses thermometers (touch can't judge warmth fairly), the grown-up stays, the clock reads 9:00 to 9:30 am, no steam lines, and the light
bounces off the white cloth. Key-word boxes pop where they cover no face (after the render review, the balance comes in once the
HELIUM box has gone, the ITER card sits right of the machine, and the PRIMARY SOURCE OF ENERGY and PHOTOSYNTHESIS boxes keep clear
of the chip and the leaf). The Shorts keep everything out of YouTube's top 220 px, bottom 420 px and right 160 px. Short 1 no longer
promises "isn't on fire": its title and thumbnail ask "Why does the Sun shine?".

## How each concept is reached

| Concept | Who asks | How the buddies reach it |
|---|---|---|
| Sunshine brings light and heat | Heart: "What can you feel on your skin?" | Momo: "It's warm! That's the Sun's light and heat!" |
| The Sun is not a fire | Heart: "A fire? Pip, what does a fire need?", later "Basil, do you see any flames, or smoke?" | Basil guesses "a giant fire"; Pip: air! A candle under a jar goes out, and space has no air. At the surface Basil sees no flames, no smoke, a bubbling glow: "It glows because it's so hot!" |
| Atoms join in the Sun (last time's answer) | Heart: "Basil, what does a nuclear power station do to a big atom?", then "What's the opposite of splitting?" | Basil: it splits it. Momo: joining, so maybe small atoms join. In the core the buddies watch it happen. |
| Why they join: hot and squeezed | Heart: "Why do they crash so hard in here?" | Pip reads 15 million °C ("zooming about so fast"); Momo feels the squeeze; Momo puts the two together: too fast and too squeezed to dodge. |
| Fusion: 4 hydrogen in, 1 helium out | Heart names "fusion", then asks them to count | Pip counts four in and one bigger nucleus out; Heart names it helium. |
| A little mass becomes a lot of energy | Heart: "Which is heavier?", then "Where did the missing mass go? Remember the flash." | Basil guesses "the same"; Pip reads the scale (helium a tiny bit lighter, about 0.7 %); Momo links it to the flash: mass became light and heat. |
| Light takes ages to get out, then 8 min 20 s to Earth | Heart: "Is it flying straight out?", "Start the clock!" | Basil sees the bumping maze; Pip reads the calendar (thousands of years); Momo reads 150 million km; Pip stops the clock at 8:20. |
| What sunlight does on Earth | Heart: "What does our light do here?" (later the textbook links) | Momo: it warms land and sea; in the textbook links Basil, Momo and Pip add heat and light, food for plants and electricity. |
| Never look at the Sun | (Basil wants to use binoculars) | Pip stops him; Heart asks how much energy is in that light; Momo works out it could burn your eyes, and binoculars gather more. |
| Fission vs fusion | Heart names "fission", asks "what's different?" | Pip: fission splits big atoms (uranium), fusion joins the smallest (hydrogen); Basil: either way a tiny bit of mass becomes energy. |
| Fusion on Earth, told fairly | Momo asks; Heart points at ITER and NIF and asks "why hotter than the Sun?" and "can we plug in now?" | Pip reads ITER's plan (150 million °C, ten times the Sun's core); Basil reasons the Sun's weight squeezes its core, so a machine needs more heat; Momo reads NIF's December 2022 result; Pip: the lasers used far more electricity than the fusion gave back, so fusion power is many years away. |
| Primary source of energy, photosynthesis, energy conversion | Heart asks (textbook links) | Basil, Momo and Pip each say one link. |
| Dark colours take in more light (Try this) | Heart sets the fair test and asks which is warmer | Basil guesses the same; Pip checks with thermometers; Momo: only the colour changed, so it's fair; dark takes in more light, which turns into heat. |

## Cold open and last time's question

| ID | Who | Exact words | What we see and hear |
|---|---|---|---|
| c0 | - | (no words, 3.4 s) | 📍 A PLAYGROUND, SINGAPORE (the card at the top): a child steps out of the void deck's shade into the sunshine and puts on a cap; heat lines rise. |
| hook | HEART | Step into the sunshine in Singapore. What can you feel on your skin? | A beam of sunlight reaches the child; a "?". |
| hookM | MOMO | It's warm! That's the Sun's light and heat! | Momo's cameo (the buddy rail); "light" and "heat" pop on her words. |
| hookQ | HEART | So why does the Sun shine? And how does its energy reach us? | Space: the Sun and Earth, a dotted path; the chips "Why does the Sun shine?" and "How does its energy reach us?". |
| basil1 | BASIL | Easy! The Sun's a giant fire, like a barbecue pit! | Basil's close-up: his guess as a note, "a giant fire?", and a barbecue pit (the Sun itself is never drawn as a fire). |
| last | HEART | A fire? Pip, what does a fire need? | Basil's guess "a giant fire?"; a candle. |
| pipA | PIP | Air! Look: cover the candle, and it goes out. And there's no air in space! | "a fire needs air" on "Air!"; the jar comes down on "cover", the flame goes "out!"; a window on space: no air, and the Sun shines on; the guess is crossed. |
| lastQ2 | HEART | So, last time's question: what happens to the atoms inside the Sun? Basil, what does a nuclear power station do to a big atom? | ❓ LAST TIME'S QUESTION and the question card; the Sun, a "?"; the power station (a cooling tower with white water vapour); a zoom bubble on its big atom. |
| basilB | BASIL | It splits it into two smaller atoms! | The big atom splits on "splits" (a soft flash): "two smaller atoms". |
| heartB | HEART | And what's the opposite of splitting? | "the opposite?". |
| momoA | MOMO | Joining! Maybe in the Sun, small atoms join together! | Two small ones join in a bubble (a bloom); the Sun on "Sun"; "Momo's idea" on "Maybe". The buddy rail stays on all scene. |
| go | HEART | Shall we shrink into the Sun's core and see? | The notes fade; on "shrink" the camera dives into the Sun. SOUND: a whoosh. |

## The journey (you and the buddies shrink and become hydrogen nuclei in the Sun's core)

Heart only asks, points and names. No music: the Sun's own sounds.

| ID | Who | Exact words | What we see and hear |
|---|---|---|---|
| j0 | - | (no words, 3.0 s) | The dive into the Sun: through the glowing surface, down to the core. SOUND: a falling whoosh, a deep roar. |
| j1a | HEART | We've shrunk into the Sun's core! Momo, read our label. What are we now? | First person in a white-gold glow; nuclei (plain glowing balls, never little planets) jiggle and zoom past; each buddy floats in a warm bubble; a label on our bubble. SOUND: deep roar, crackle, zooming whooshes. |
| j1m | MOMO | Each of us is a nucleus: the tiny centre of a hydrogen atom! | "nucleus" pops on her word (NUCLEUS, key word, clear of every face). |
| j1t | HEART | Pip, read the thermometer! | The thermometer. |
| j1b | PIP | Fifteen million degrees Celsius! No wonder we're zooming about so fast! | A thermometer climbs to 15,000,000 °C; source tag (NASA). |
| j1c | HEART | And how much room do we have? | The crowd thickens. |
| j1d | MOMO | Hardly any! We're squeezed on every side. | The crowd presses in; "squeezed" arrows. SOUND: a rumble. |
| j2 | - | (no words, 3.2 s) | SLOW MOTION: two nuclei race together, crash, stick; a warm soft bloom (never a strobe). SOUND: a slowed swoop, a deep boom. |
| j2a | HEART | Slow motion! What happened to those two? | A WATCH label; the pair stuck together. |
| j2b | BASIL | They were so fast that they crashed, and stuck together! | "stuck!" pops on his word. |
| j2c | HEART | Why do they crash so hard in here? | A "?" between the nuclei. |
| j2d | MOMO | It's so hot that we zoom super fast, and so squeezed that we can't dodge! I was right: atoms join! | "so hot" and "so squeezed" notes; ATOMS JOIN ✓ stamp. Sparkle chime. |
| j2e | HEART | Joining has a name: fusion. Now count. How many hydrogen go in, and what comes out? | The word FUSION (key word) and "fusion = small nuclei join into a bigger one"; it slides aside for the COUNT card (IN / OUT). |
| j2f | - | (no words, 2.6 s) | Two more joins in a few steps (tagged "simplified"); the IN count rises 2, 3, 4. SOUND: a plink as the third and fourth join. |
| j2g | PIP | Four hydrogen go in. One bigger nucleus comes out! | IN 4, OUT 1; the bigger nucleus glows blue-white. |
| j3a | HEART | Its name is helium. Now weigh them: four hydrogen, and one helium. Which is heavier? | HELIUM (key word); a balance with four hydrogen and one helium. |
| j3b | BASIL | They'll be the same! Nothing fell off. | Label "the same?". |
| j3c | PIP | Look closely! The helium is a tiny bit lighter. Some mass is missing! | A magnifier on the pointer: "a tiny bit lighter, about 0.7 % of the mass is missing"; 1,000 g against 993 g ("if the four hydrogen were 1,000 g"). SOUND: a beep. |
| j3d | HEART | So where did the missing mass go? Remember the flash. | The flash replays small. |
| j3e | MOMO | It turned into energy! A tiny bit of mass became a lot of light and heat. That's why the Sun shines! | "a tiny bit of MASS became a LOT of ENERGY: light and heat"; the glow floods out. SOUND: boom and shimmer. |
| j4a | HEART | Now follow that light. Is it flying straight out of the Sun? | A ray of light leaves the core; "straight out?". |
| j4b | BASIL | No! Bump! Bounce! It keeps crashing into the crowd. It's like a maze! | The ray zigzags; BUMP! BOUNCE! words; a maze outline. SOUND: soft boings. |
| j4c | HEART | Pip, read the calendar while it bounces. | A tear-off calendar. |
| j4d | PIP | A thousand years. Ten thousand. A hundred thousand! Getting out takes ages! | Pages flip on his words: 1,000, 10,000, 100,000 years; then "about 170,000 years to climb out of the deep Sun (NASA)". The progress bar sits small at the bottom right, clear of faces. SOUND: page flips. |
| j5 | - | (no words, 2.2 s) | Up through the Sun to its surface. |
| j5a | HEART | The surface, at last! Basil, do you see any flames, or smoke? | The bubbling surface (granules) and loops of glowing gas. |
| j5b | BASIL | No flames. No smoke. It's bubbling, like hot porridge! It isn't burning. It glows because it's so hot! | "no flames ✗ no smoke ✗"; "glows because it's so hot". SOUND: thick bubbling, no fire sounds. |
| j6 | - | (no words, 1.8 s) | Out into space; the whole Sun behind us with its corona. |
| j6a | HEART | Now the light is free. Start the clock! How far is it to Earth? | A clock starts at 0:00; the ride beside the light (tagged "not to scale"). SOUND: space hum, ticking. |
| j6b | MOMO | A hundred and fifty million kilometres! There goes Mercury. And Venus! | 150 million km; Mercury and Venus pass at their real shares of the distance. |
| j6c | PIP | Earth! Stop the clock! Eight minutes and twenty seconds. | Earth (continents, clouds) grows; the clock stops at 8:20. SOUND: a ding. |
| j7 | - | (no words, 1.6 s) | Down through the clouds to Singapore. |
| j7a | HEART | We've landed in Singapore! What does our light do here? | Singapore by day (the map fills the frame); the sunlight lands. SOUND: birds, a breeze. |
| j7b | MOMO | It warms the land and the sea! | Momo stands on the sand; warmth shimmers off land and sea. (j7c and j7d, the leaf and the solar panel, were cut: the textbook links say them.) |
| jG | - | (no words, 1.6 s) | The pop back to full size. SOUND: a whoosh and a jingle. |

## Safety, the world tour, fission and fusion, fusion on Earth

| ID | Who | Exact words | What we see and hear |
|---|---|---|---|
| basil2 | BASIL | Cool! Let's look at the Sun through my binoculars! | The playground; Basil lifts his binoculars (he is never drawn looking at the Sun). |
| pip1 | PIP | No, Basil! Never look straight at the Sun. Not even with sunglasses, and never through binoculars! | In the void deck's shade Pip points, and Basil lowers the binoculars into his lap. NEVER look straight at the Sun! |
| safeQ | HEART | Pip's right! Think back to our trip. How much energy is in that light? | A thought bubble of the trip: light leaving the Sun for Earth; "?" on "energy". |
| safeM | MOMO | Enough to warm the whole Earth! It could burn your eyes. And binoculars gather even more light. | The light warming the whole Earth; an eye, "it could burn your eyes"; binoculars gather light into one bright spot. |
| momo1 | MOMO | So how do scientists study the Sun? | Momo's close-up; the Sun and a probe with a "?". |
| usA | BASIL | Not with sunglasses! With special Sun filters? Or by sending a spacecraft? | HOW CAN WE STUDY THE SUN? ✗ sunglasses, ✓ special Sun filters (for scientists), ✓ a spacecraft. |
| us1 | HEART | This is NASA's Parker Solar Probe, from the USA. Pip, read its record! | The US map; a pin on Washington, DC (NASA); NASA · USA; the probe in a window on "Parker". |
| us2 | PIP | In December twenty twenty-four, it flew within about six million kilometres of the Sun's surface, faster than anything ever built! | The probe swoops close to the Sun, heat shield first; DECEMBER 2024; "about 6 million km"; "not to scale"; its 30th close pass (1 Dec 2026, NASA). |
| in1 | HEART | And this is Aditya L1, from ISRO, in India. Momo, what did it spot? | The map of India (India's official boundary, all of Jammu and Kashmir and Ladakh, no LoC or LAC lines); ISRO's pin (Bengaluru); Aditya-L1 in a window. |
| in2 | MOMO | It watches the Sun all day. In August twenty twenty-six, ISRO said it saw tiny bright spots, hours before big bursts: an early warning for satellites! | At L1, 1.5 million km out, watching all day; AUGUST 2026 · ISRO: tiny bright spots, then a flare; satellites and "safe". (ISRO, 28 Aug 2026, "Aditya-L1 catches the Sun's early warning signs".) |
| vs1 | HEART | Now put the nuclear power station next to the Sun. Splitting has a name too: fission. So what's different? | Left (violet): the power station; right (orange): the Sun. FISSION (key word). A "?". |
| vs2 | PIP | Fission splits big atoms, like uranium. Fusion joins the smallest atoms, hydrogen! | FISSION: splitting (a big uranium nucleus splits in a zoom bubble); FUSION: joining (two hydrogen nuclei join). |
| vs5 | BASIL | Split or join, a tiny bit of mass goes missing, and becomes lots of energy! | Both bloom; "a tiny bit of mass → lots of energy". SOUND: two booms. |
| lab1 | MOMO | If the Sun can do it, can people make fusion on Earth? | Earth and the Sun; "fusion on Earth?". |
| lab4 | HEART | This is ITER, being built in France. Pip, read its card! | ITER, a ring-shaped machine drawn simply; its card ("in a ring of magnets"). SOUND: a lab hum, a plasma whirr. |
| lab5 | PIP | The plan: heat hydrogen to a hundred and fifty million degrees. That's ten times hotter than the Sun's core! | Bars: the Sun's core 15, ITER's plan 150 million °C (×10). The Sun beside a small Earth, "sizes not to scale". |
| labQ | HEART | Why does it need to be hotter than the Sun? | A "?". |
| labB | BASIL | The Sun's huge weight squeezes its core. We can't squeeze that hard on Earth, so it needs more heat! | Arrows squeeze the Sun's core; a machine on Earth can't (a cross); "so: more heat!". |
| lab6 | HEART | And this is the National Ignition Facility, in the USA. Momo, what happened here in twenty twenty-two? | NIF's chamber, alive: lights chase round the ports, the ring turns, the pellet glows; beams round a tiny pellet. |
| lab7 | MOMO | Giant lasers squeezed a tiny pellet of hydrogen. For the first time, more fusion energy came out than the laser light put in! | "192 lasers" (24 drawn); the pellet squeezed, one burst; bars: 2.05 MJ in, 3.15 MJ out (December 2022). SOUND: a laser volley, a flash. |
| lab8 | HEART | So can we plug into fusion power now? | A plug and a socket, "?". |
| lab9 | PIP | Not yet! The lasers used far more electricity than the fusion gave back. Fusion power is still many years away. | Bars: about 300 MJ of electricity for the lasers against 3.15 MJ out; "still experiments"; ITER's plan: research 2034, hydrogen fuel 2039; "many years away". |

## The turn, textbook links, Try this, Think about it, the close

| ID | Who | Exact words | What we see and hear |
|---|---|---|---|
| momo2 | MOMO | So the sunshine on my face right now: how old is it? | Momo's close-up in the sunshine. |
| turnP | PIP | Eight minutes and twenty seconds through space. But before that, many thousands of years, bouncing inside the Sun! | A line of light runs back across space to the Sun (8 min 20 s), then zigzags in to the core (many thousands of years). |
| turnB | BASIL | So this sunshine is older than the pyramids! Whoa. | The Great Pyramid; bars: about 4,500 years against many thousands of years. SOUND: desert wind. |
| tb | HEART | Textbook links! In Primary Six, what is our primary source of energy? And what two things does it give the Earth? | Textbook links; the P6 book; "?". |
| tbB | BASIL | The Sun is our primary source of energy! It gives us heat and light. | Heat and light arrows; PRIMARY SOURCE OF ENERGY (key word) pops on his word "primary", then the definition card. |
| tbM | MOMO | Plants use the light to make food. That's photosynthesis! | The board: leaf row lights; PHOTOSYNTHESIS (key word). |
| tbP | PIP | And a solar panel changes light energy into electrical energy. | The board: solar panel row, light energy → electrical energy. |
| try | HEART | Try this, with a grown-up! Fill two same cups with the same water. Wrap one in a dark cloth, and one in a white cloth. Leave both in the morning sun for half an hour, and wait in the shade. Which will be warmer? | Two same cups, the same water, wrapped dark and white; on a ledge in the morning sunshine; the pupil and the grown-up in the shade; the clock goes 9:00 to 9:30 am (+30 minutes); "Which?". Nobody looks at the Sun (it is never in the picture). |
| tryB | BASIL | The same! They got the same sunshine. | "the same?". |
| tryP | PIP | Let's check with thermometers. The dark one is warmer! | A thermometer in each cup (touch can't judge warmth fairly, P4); the dark cup's reads higher. No steam lines. |
| tryM | MOMO | Only the colour changed, so it's a fair test. Dark colours take in more light, and it turns into heat. So wear light colours on a hot day! | A FAIR TEST card; light goes into the dark cloth and it glows warm ("→ heat"); each ray meets the white cloth and bounces back off it; light colours on a hot day. |
| think | HEART | Think about it! Even in the dark, a tiny mosquito knows where you are. How does a mosquito find you? Answer next time! | Night; a small mosquito drawn plainly, a "?". SOUND: night crickets, a faint whine. |
| close | HEART | So, buddies: why does the Sun shine? | The summary card. |
| closeB | BASIL | It isn't a fire! Deep in its core, hydrogen joins into helium: fusion. | Row 1 pops on his words. |
| closeM | MOMO | A tiny bit of mass becomes a lot of energy. | Row 2. |
| closeP | PIP | Its light travels to us in about eight minutes. Just never look straight at it! | Row 3; the card warms on "travels"; the playground and the safety line on "never look". |
| nyk | HEART | Now you know! | |
| sub | HEART | Grown-ups, if you liked this, click like and subscribe for more science from your world! | The end card; a warm pad. The key-word shelf has faded out for good at "Now you know!". |

## The Shorts (Socratic too: Heart asks, points and names; the buddies say the ideas)

Both Shorts keep key content out of YouTube's top 220 px, bottom 420 px and right 160 px: the picture fills x 0-920, y 600-1290, the
brand tag and the question sit just under the top zone, the captions just above the bottom zone.

**Short 1, "Why does the Sun shine?"** (51.3 s; the mwFuse and mwMass scenes, framed for 9:16). Its title and thumbnail ask why the Sun
shines (they no longer promise "the Sun isn't on fire", which this Short never shows).

| ID | Who | Exact words |
|---|---|---|
| q1 | HEART | Why does the Sun shine? Let's shrink into its core and see! |
| j0, j2 | - | (the dive; the slow-motion crash) |
| s2a | HEART | We're in the Sun's core, in slow motion. What happened to those two hydrogen nuclei? |
| s2b | BASIL | They crashed so hard that they stuck together! |
| s2e | HEART | Joining is called fusion. Count: how many hydrogen go in? |
| j2f | - | (two more joins) |
| s2g | PIP | Four go in. One helium comes out! |
| s3a | HEART | Now weigh them. Which is heavier? |
| s3c | PIP | The helium is a tiny bit lighter. Some mass is missing! |
| s3d | HEART | So where did it go? |
| s3e | MOMO | It turned into energy! That's why the Sun shines! |
| watch / nyk / sub | HEART | Watch the full episode on TheOneApp, Explored. / Now you know! / Grown-ups, click like and subscribe! |

**Short 2, "Can you look at the Sun?"** (50.7 s; playground, eyes, worldUS)

| ID | Who | Exact words |
|---|---|---|
| q2 | HEART | Can you look at the Sun if you wear sunglasses? |
| b2s | BASIL | Sure! And binoculars make it bigger! |
| pip1 | PIP | No, Basil! Never look straight at the Sun. Not even with sunglasses, and never through binoculars! |
| sQs | HEART | Pip's right! How much energy is in that light? |
| safeM | MOMO | Enough to warm the whole Earth! It could burn your eyes. And binoculars gather even more light. |
| momo1 | MOMO | So how do scientists study the Sun? |
| usA | BASIL | Not with sunglasses! With special Sun filters? Or by sending a spacecraft? |
| us1s | HEART | Look! This is NASA's Parker Solar Probe. Pip, read its record! |
| us2s | PIP | December twenty twenty-four: about six million kilometres from the Sun's surface! |
| watch / nyk / sub | HEART | Watch the full episode on TheOneApp, Explored. / Now you know! / Grown-ups, click like and subscribe! |

## Look and sound of the micro-world (the EP21 pilot's tools, as ep23/mw23.js)

- **Depth:** four layers moving at different rates with the camera: the far glow and its specks (0.35), the crowd of nuclei (0.7), the
  buddies' bubbles (1), near blobs rushing past big and soft (1.7); our own bubble is the warm rim round the frame.
- **Light:** the core's white-gold glow, a halo on every nucleus, a glint on every bubble, one warm soft-edged bloom for each fusion
  (never a strobe), sunlight streaming in space.
- **Real things, true to the science:** a nucleus is a plain ball (never a little planet with orbit rings); the Sun glows, it does not
  burn (granules, spots, loops of glowing gas and a corona; no flames, no smoke, never a campfire); four hydrogen end as one helium "in a
  few steps" (tagged simplified); helium about 0.7 % lighter; Mercury, Venus and Earth at their real shares of the distance; the clock reads
  8:20 at Earth; distances in space tagged "not to scale".
- **Camera:** gentle drift and roll; slow motion for the crash; a pull back to the whole Sun; a ride beside the light to Earth.
- **Motion:** every object keeps moving after it appears (labels float, nuclei jiggle, the Sun bubbles and flares everywhere it shows,
  planets turn). Buddies in their bubbles and on the rail move in the Explained style (buddy_motion.js: gestures from their words,
  talking bounce, pose changes, listeners lean in), never a still pose with only the mouth moving.
- **Sound (no music; amb25.py):** the core: a deep roar, crackle, nuclei zooming past, the squeeze's rumble; the crash: a slowed swoop and
  a deep boom per fusion, plinks as the third and fourth join; the weighing beep, a boom and shimmer as mass becomes light; the maze's soft
  boings and page flips; the surface's thick bubbling (no fire sounds); space hum, sparkle, the clock ticking until Pip's ding; Earth's
  birds and breeze; a sparkle chime on each buddy's "aha". Outside the journey: the candle's flicker, the countdown beeps, the playground's
  birds, the flare's swell, fission and fusion booms, the lab's hum, ITER's whirr, NIF's laser volley, the desert wind, night crickets
  under the mosquito, a warm pad under the end card. The layer ducks 6 dB under the voices.

## Sources (every number and date checked on 17-18 Dec 2026)

- Core about 15 million °C; hydrogen fused into helium; 150 million km; energy takes about 170,000 years to leave the core:
  NASA Science, Sun: Facts, https://science.nasa.gov/sun/facts/
- Light takes about 8 minutes 20 seconds (about 500 s): NASA SOHO FAQ, https://soho.nascom.nasa.gov/explore/faq.html ; Smithsonian
  National Air and Space Museum, https://howthingsfly.si.edu/ask-an-explainer/how-long-does-it-take-light-sun-get-earth
- Four hydrogen to one helium, about 0.7 % of the mass becomes energy: OpenStax, Astronomy 2e, 16.2 Mass, Energy, and the Theory of
  Relativity, https://openstax.org/books/astronomy-2e/pages/16-2-mass-energy-and-the-theory-of-relativity
- Fission splits heavy atoms such as uranium; fusion joins light atoms; power stations use fission: US DOE, Fission and Fusion: What is
  the Difference?, https://www.energy.gov/ne/articles/fission-and-fusion-what-difference ; US EIA, Nuclear explained,
  https://www.eia.gov/energyexplained/nuclear/
- Never look at the Sun; ordinary sunglasses are not safe; binoculars without a proper solar filter cause severe eye injury: NASA,
  Eclipse safety, https://science.nasa.gov/eclipses/safety/
- Parker Solar Probe, 24 Dec 2024: 3.8 million miles (about 6.1 million km) from the solar surface, about 430,000 mph, the fastest object
  made by humans: NASA, https://science.nasa.gov/science-research/heliophysics/nasas-parker-solar-probe-makes-history-with-closest-pass-to-sun/ ;
  30th close pass, 1 Dec 2026: https://science.nasa.gov/blogs/parker-solar-probe/2026/12/09/nasas-parker-solar-probe-marks-30th-solar-encounter/
- Aditya-L1 (launched 2 Sep 2023; in its orbit round L1, about 1.5 million km from Earth, since 6 Jan 2024; watches the Sun
  continuously): ISRO, https://www.isro.gov.in/Aditya_L1.html ; the small bright spots seen hours before flares, 28 Aug 2026:
  https://www.isro.gov.in/ISRO_EN/Aditya_L1_Catches_the_Suns_Early_Warning_Signs.html
- ITER: seven members (China, the EU, India, Japan, Korea, Russia, the USA), being built in France, plasma at 150 million °C, ten times
  the Sun's core; fusion on Earth needs higher temperatures because there is no Sun-sized gravity to squeeze the fuel: Fusion for Energy,
  https://fusionforenergy.europa.eu/iter/ and https://fusionforenergy.europa.eu/what-is-fusion ; the 2024 baseline (research operation
  2034, deuterium-tritium 2039): ITER Organization, https://iter.org/sites/default/files/media/2024-07/baseline_press_conference_summary_july-2024_b.pdf
- NIF ignition, 5 Dec 2022 (announced 13 Dec 2022): 192 lasers, 2.05 MJ in, 3.15 MJ out, the first time: LLNL,
  https://www.llnl.gov/article/49306/lawrence-livermore-national-laboratory-achieves-fusion-ignition ; US DOE,
  https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition ; the lasers drew about 300 MJ from
  the grid: Physics Today, https://physicstoday.aip.org/news/national-ignition-facility-surpasses-long-awaited-fusion-milestone
- The Great Pyramid of Giza, built about 2560 BCE (about 4,500 years ago): Encyclopaedia Britannica,
  https://www.britannica.com/topic/Great-Pyramid-of-Giza
- Textbook links: MOE Primary Science syllabus (P6 energy: the Sun as our primary source of energy, photosynthesis, energy conversion;
  P3 fair test; P4 heat); NGSS 4-PS3-2, 4-PS3-4, 5-PS3-1; NCERT Curiosity, Class 6, Beyond Earth.
