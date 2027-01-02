# P5 EP21 Explained, v2 SOCRATIC script (19 Dec 2026)

"Systems Working Together: Heart Rate, Breathing Rate | Why Does Your Heart Race at PE? | P5 EP21"

## The teacher's rule

"ALL scientific concepts are to be self-realised instead of told directly by Heart. It must have 2-3 ways of conversations between the
buddies or Heart herself. Include the Socratic way of learning by the buddies instead. If episodes require being 1-2 minutes longer, it is OK."

## How v2 follows the rule

v2 uses the same method as P5 EP18 v2. Every concept comes out of a 2-3 way exchange:
1. A buddy guesses, often wrongly.
2. Heart asks the buddies to look at or test something on screen.
3. Another buddy notices what it shows.
4. A buddy says the idea in their own words.
5. Only then does Heart name the textbook word.

Heart only asks, points ("Look at the wrist", "Read the sign on the muscle", "Watch the heart, and watch our drop") and names. Every v1
Heart line that explained is gone: z101, z102, z104-z106, z108, r101, r103-r105, s101-s104, s106, n104 and a101-a103.

### What stays the same

- The cold open, the pick and the picks.
- The four Mark Sentence cards: same wording, same readers, same order, never back to back.
- Basil's three notes, the countdowns and Pip's strip.
- The payoff, the close, the read-along, Now you know and the like and subscribe line.
- KEYWORDS and the shelf order.

### What is new in the build

- No new scene names and no new marks.
- Kept lines keep their v1 ids. Every new or changed line has a new id.
- 155 spoken lines (v1: 78). Most new lines are short.

The source of truth for the lines is script.py.

### The shelf

The shelf pops in the same order, in the same scenes, with the same kw ids:

| Key word | Line | kw id |
|---|---|---|
| HEART RATE | `l103` (the pick, asked as a question; its meaning is worked out at `z111e`) | kwhr |
| BREATHING RATE | `z112g` | kwbr |
| VIGOROUS | `z114g` | kwvig |
| DIGESTIVE SYSTEM | `s111f` | kwdig |
| RESPIRATORY SYSTEM | `s112h` | kwresp |
| CIRCULATORY SYSTEM | `s113f` | kwcirc |

### The card readers

| Card | Reader | Why this buddy (the beat just before) |
|---|---|---|
| 1 | Pip | `z107` the bars keep climbing; `z114f` the harder the activity, the higher both rates |
| 2 | Basil | `r112e` a working muscle needs more oxygen and digested food; `r106` faster deliveries |
| 3 | Momo | `s105` three systems, one team; `s115c` all our systems work together |
| 4 | Momo | `a111f` the heart rate goes up; `a105` tired legs need more |

## How each concept is reached

| Concept | Wrong guess (who) | What they look at or test | Who works it out | Line ids |
|---|---|---|---|---|
| The pulse: one push for every heartbeat | (Pip asks: "is that the heart? All the way down at the wrist?") | the pulsing wrist on the screen | Momo: "Something pushes up under the skin. Again and again!"; Basil: "A pulse. One push for every heartbeat." | `z110`, `z110b`, `z110c`, `z110d` |
| Heart rate | Basil: "How hard the heart beats. Big, strong beats." | the words next to the wrist: beats a minute | Momo reads them: "counting the beats, not how hard"; Pip: "heart rate is how many times your heart beats in a minute!"; Basil: "Not how hard. How many." Heart names it (HEART RATE popped in the pick, `l103`) | `l103`, `z111`, `z111b`, `z111c`, `z111d`, `z111e`, `z111f`, `z111g` |
| Breathing rate | Pip: "measure how big each breath is?" | the chest rising and falling; what was counted at the wrist | Momo: "It rises as we breathe in, and falls as we breathe out!"; Momo: "count how many breaths you take in a minute!" Heart names BREATHING RATE | `z112`, `z112b`, `z112c`, `z112d`, `z112e`, `z112f`, `z112g` |
| The rates rise with activity | Pip: "Same hearts, same heart rate, surely?" | the bars, read aloud as they rise: sitting 75 beats / 20 breaths, marching 105 / 30, jumping 140 / 45 | Momo, Basil and Momo read the numbers; Pip: "the bars keep climbing!" | `z113`, `z113b`, `z113c`, `z120`, `z121`, `z122`, `z107` |
| Both rates rise; vigorous | Basil: "The breathing line hardly moves." | the breathing chart again: twenty, thirty, forty-five | Momo: "It more than doubles!"; Basil: "Both lines climb. I was wrong."; Pip: "the harder the activity, the higher the heart rate and breathing rate!" Heart names VIGOROUS; card 1 (Pip) | `z114`, `z114b`, `z114c`, `z114d`, `z114e`, `z114f`, `z114g`, `m1s`, `m101` |
| The heart pumps blood | Basil: "Air, of course. Muscles need air." | look down: what the trio rides on | Pip: "a red drop. We're riding in the blood!"; Basil: "the heart pumps blood, not air." | `r111`, `r111b`, `r111c`, `r111d`, `r111e` |
| A working muscle needs more oxygen and digested food | Momo: "Resting! Tired legs rest, so they need less." | the sign on the glowing leg muscle: NEEDS MORE: OXYGEN, DIGESTED FOOD | Pip reads the sign; Basil: "A working muscle needs more oxygen and more digested food." Momo is left wondering about tired legs, answered at `a105`. Card 2 (Basil) | `r112`, `r112b`, `r112c`, `r112d`, `r112e`, `r112f`, `m2s`, `m102` |
| Faster breathing: more oxygen in, more carbon dioxide out | Pip: "from the digested food?" | the lungs filling and emptying | Momo: "faster and faster!"; Basil: "we breathe faster, to take in more oxygen"; Pip: "Faster breathing gives out more of it too!" | `r113`, `r113b`, `r113c`, `r113d`, `r113e`, `r113f`, `r113g` |
| A faster heart delivers more quickly | Momo: "Slower, to save its strength?" | the heart and the trio's drop | Pip: "the heart beats faster, and our drop shoots to the muscle!"; Momo: "the blood delivers oxygen and digested food more quickly!"; Basil: "Faster heart. Faster deliveries." | `r114`, `r114b`, `r114c`, `r114d`, `r114e`, `r106` |
| Digestive system | Basil: "From the lungs, with the air." | the first system: where the food goes | Momo: "Down to the stomach and the intestines. It gets broken down there!"; Pip: "it breaks down food, so digested food can enter the blood!" Heart names DIGESTIVE SYSTEM; Basil drops his guess | `s111`, `s111b`, `s111c`, `s111d`, `s111e`, `s111f`, `s111g` |
| Respiratory system | Pip: "carbon dioxide?" (as what the lungs take in) | the second system (the lungs); the muscle's sign from the ride | Basil: "Oxygen. And carbon dioxide went the other way"; Momo: "the lungs take in oxygen and give out carbon dioxide!" Heart names RESPIRATORY SYSTEM; Pip: "Got it." | `s112`, `s112b`, `s112c`, `s112d`, `s112e`, `s112f`, `s112g`, `s112h`, `s112i` |
| Circulatory system | Momo: "It makes the oxygen?" | the third system (heart and blood vessels); what the blood did on the ride | Basil: "It carried oxygen and digested food to the muscle"; Pip: "carbon dioxide away. To and from every part of the body!" Heart names CIRCULATORY SYSTEM; Momo: "It carries the oxygen. It doesn't make it." | `s113`, `s113b`, `s113c`, `s113d`, `s113e`, `s113f`, `s113g` |
| The systems work together | Basil: "The circulatory system could [do the whole job alone]." | all three systems side by side | Pip: "Without them, the blood has nothing to deliver"; Momo: "Three systems, one team!"; Basil: the skeletal and muscular systems; Momo: "All our systems work together!" Card 3 (Momo) | `s114`, `s114b`, `s114c`, `s114d`, `s105`, `s115`, `s115b`, `s115c`, `m3s`, `m103` |
| Spot the mistake (MY NOTES, line 3) | Basil's note: "the heart beats faster to pump more air to the muscles" | the red drop they rode | Momo: "Line three! We rode a red drop. The heart pumps blood, not air!"; Basil: "Blood, not air."; Pip reads the strip | `n101`, `n102`, `n102b`, `n103`, `n110`, `n110b`, `n105`, `n106`, `n107` |
| The answer: the heart rate goes higher | Momo's pick: "Lower! The legs get tired and rest!" (and Pip's "the same") | FLAT / STEEP HILL; the hill pupil: the heart faster, red drops to the legs | Basil: "more vigorous"; Momo: "They need more oxygen and digested food"; Pip: "the heart beats faster"; Momo: "The heart rate goes up!" Heart gives the answer card (number two); card 4 (Momo) | `a110`, `a111`, `a111b`, `a111c`, `a111d`, `a111e`, `a111f`, `a112`, `a104`, `a105`, `m4s`, `m104` |

## Science check (Singapore Primary 5, Systems)

- Heart rate is the number of heartbeats in a minute. Breathing rate is the number of breaths in a minute.
- The pulse at the wrist is felt once for every heartbeat.
- Vigorous activities raise both rates, because the working muscles need more oxygen and digested food.
- The lungs take in more oxygen and give out more carbon dioxide.
- The heart pumps blood, not air, faster, so the blood delivers the oxygen and digested food more quickly.
- The digestive system breaks down food so digested food can enter the blood.
- The respiratory system takes in oxygen and gives out carbon dioxide.
- The circulatory system carries them to and from every part of the body.
- The skeletal and muscular systems help us move. The systems work together.

Every wrong guess is corrected on screen in the same beat:
- Basil's "how hard", "hardly moves", "air", "from the lungs" and "alone"
- Pip's "same", "how big", "from the digested food" and "carbon dioxide"
- Momo's "need less", "slower" and "makes the oxygen"

Momo's tired-legs doubt (`r112f`) is put right at `a111c`, `a111f` and `a105`.
