# P5 EP16 Explained, v2 SOCRATIC script (17 Dec 2026)

"Respiratory System: Nose, Windpipe, Lungs, Nitrogen | What Is Most of the Air You Breathe? | P5 EP16"

Teacher's rule (17 Dec): "ALL scientific concepts are to be self-realised instead of told directly by hearts. It must have 2-3 ways of
conversations between the buddies or heart herself. Include the socratic way of learning by the buddies instead. If episodes requires to be
1-2 minutes longer, it is ok."

How v2 follows it: every concept comes out of a 2-3 way exchange: a guess, the guess tested against something the buddies SEE, then a buddy
says the idea. Heart only asks, points ("Follow the white arrows", "Watch the green stream", "Count them") and gives the textbook word AFTER a
buddy has reached the idea in plain words. The textbook definitions stay on screen (chips, the YOUR TEXTBOOK SAYS strip, the four Mark
Sentence cards, the MY NOTES strip). The Explained format is kept: cold open, payoff, cards, MY NOTES, two countdowns, the subscribe end.
The source of truth for the lines is script.py (this file is written from the built timeline, tl_p1.json). Length: 7:30.1 (v1: 5:08.3).

## How each concept is reached

| Concept | Guess | Tested against | Who says the idea | Heart names |
|---|---|---|---|---|
| Where the air goes: nose, windpipe, lungs | Basil: "Into my tummy. Obviously." | the body picture, the white arrows | Pip (in at the nose, down a tube with rings); Basil (the tube splits, ends at two pink bags in the chest: "Not the tummy.") | windpipe, lungs, respiratory system |
| The windpipe | (the tube Pip and Basil found) | the lit tube between nose and lungs | Momo: "air moves through the windpipe, between the nose and the lungs"; in the ride Momo knows it by its rings | windpipe |
| The nose: hairs and mucus trap dust | Momo: "Are they here to tickle us?" | inside the nose: dust stuck on the hairs and the sticky walls | Basil (dust stuck on the hairs and in the sticky stuff); Pip (the dust stays, the air that goes on is cleaner); Momo ("So they are not for tickling! The hairs and the mucus trap dust!") | only the word: mucus |
| The nose warms and moistens | Momo: "The same! Air is air!" | two thermometers, outside and past the nose | Basil (the line climbs: warmer); Momo (it was wet in there, so the air gets damp); Pip puts the three together ("so the nose filters, warms and moistens the air!") | only the word: moist |
| The lungs | Momo: "like two balloons! Are they empty inside?" | landing inside a lung | Momo: "No! It's soft, and full of tiny air spaces!"; Pip: "it is spongy all the way through. So it can't be empty!" | lungs (named in the zoom) |
| Gas exchange | Basil: "It stays in the lungs. Stored. Obviously." | the green and purple streams at the tiny blood vessel | Momo (oxygen goes into the blood); Pip (carbon dioxide comes out of the blood, so we breathe it out); Basil ("Oxygen in. Carbon dioxide out. A swap."); Pip reads the textbook sentence from the strip | (nothing) |
| The mouth is not on the air's path | Pip's note 2 | the path the air took | Pip (nose, windpipe, lungs: "No mouth!"); Basil ("But I can breathe through my mouth too."); Momo ("only the nose catches the dust first") | (nothing: Momo reads the mark sentence) |
| What air is made of | Basil: pure oxygen; Momo: mostly carbon dioxide (cold open, picks) | the air from the jar as 100 squares, one colour per gas | Momo (three colours: not just one gas); Basil counts 21 green ("Not pure oxygen at all."); Pip counts 78 blue ("So most of the air is nitrogen!"); Momo (one last square: carbon dioxide is only a tiny part) | nitrogen as answer 1 |
| Water vapour | (Heart: "One more gas hides in that square. Basil, breathe on your cold jar.") | the cold glass fogs: tiny drops of water | Basil (the glass fogs up, tiny drops of water, "But I breathed out no drops."); Pip ("so the water was in the air, as a gas we cannot see!") | only the name: water vapour |

Sound words on screen (never spoken): SNIFF!, ZOOM!, WHOOOSH!, SQUISH!, HAAH!, POP!, STICK!. Air is never drawn: the jar looks empty, the
"air" in the ride is the space the buddies travel in, the 100 squares are a count, not a picture of air, and the fog on the cold jar is
water (drops), never the gas itself. Pronunciation (checked by speech recognition on the voice files): "moistens" keeps its own sound
(MOY-suhnz, no T); Pip says the list with a comma pause and 6 % slower (script opts "pron" {"warms and moistens": "warms, and moistens"}
and "bspeed" .94; the captions and bubbles keep the script words); Basil's mouth line is "But I can breathe with my mouth as well."

## The lines


### COLD OPEN (the hilltop: Basil bottles air in a jar) (0:00.0)

- `o001` 0:01.0 **BASIL**: Fresh hilltop air, in a jar. Pure oxygen. That's what breathing is for. Obviously.
- `o002` 0:08.6 **PIP**: Basil, what are you doing?
- `o003` 0:10.7 **MOMO**: Ooh! I thought air was mostly carbon dioxide.
- `o004` 0:16.3 **PIP**: Um... is air really just one gas?

### WELCOME (0:19.3)

- `h005` 0:19.7 **HEART**: Hello, I'm Heart! Hmm... what is most of the air you breathe? Let's investigate!

### THE BIG QUESTION (0:26.2)

- `l101` 0:26.5 **HEART**: Here's the big question.
- `l102` 0:28.3 **HEART**: Basil's jar holds air. Which gas makes up most of it?
- `l103` 0:32.5 **HEART**: Nitrogen, oxygen, or carbon dioxide?
- `l104` 0:37.3 **HEART**: Show me one, two or three fingers!

### THE BUDDIES PICK (0:46.7)

- `p101` 0:47.2 **BASIL**: Two. Oxygen. That's what breathing is for. Obviously.
- `p102` 0:52.7 **MOMO**: Three! Carbon dioxide! It's everywhere!
- `p103` 0:57.3 **PIP**: One. Um... nitrogen? I think oxygen is only part of it.

### ZOOM IN: where does the air go? (nose, windpipe, lungs) (1:03.8)

- `z101` 1:04.2 **HEART**: Let's find out. Basil, take a big breath in. Where does the air go?
- `z102` 1:09.7 **BASIL**: Into my tummy. Obviously.
- `z104` 1:12.5 **HEART**: Let's look inside. ZOOM IN!
- `z105` 1:16.0 **HEART**: Follow the white arrows. Where does the air come in?
- `z106` 1:19.6 **PIP**: Um... at the nose. Then down a tube with rings.
- `z107` 1:25.1 **BASIL**: The tube splits in two. It ends at two pink bags in the chest. Not the tummy.
- `z108` 1:30.8 **HEART**: Good eyes! That tube is called the windpipe.
- `z108b` 1:34.4 **HEART**: And the two pink bags are the lungs.
- `z109` 1:37.9 **MOMO**: So air moves through the windpipe, between the nose and the lungs!
- `z111` 1:41.9 **HEART**: Nose, windpipe, lungs. Together, they make up your respiratory system.
- `z112` 1:48.2 **MOMO**: The lungs look like two balloons! Are they empty inside?

### THE RIDE: inside the nose, down the windpipe, into a lung, beside a blood vessel (1:52.1)

- `r101` 1:52.5 **HEART**: Shrink down, everyone, and ride a breath of air in!
- `r102` 1:58.1 **HEART**: Inside the nose! What do you see?
- `r103` 2:01.0 **MOMO**: Hairs everywhere! Are they here to tickle us?
- `r104` 2:04.7 **HEART**: Look closely. What is stuck on the hairs, and on the sticky walls?
- `r105` 2:09.2 **BASIL**: Dust. Stuck on the hairs, and in the sticky stuff too.
- `r106` 2:13.0 **PIP**: Um... so the dust stays here. The air that goes on is cleaner!
- `r107` 2:18.6 **HEART**: Yes! The sticky stuff is called mucus.
- `r107c` 2:22.2 **MOMO**: So they are not for tickling! The hairs and the mucus trap dust!
- `m1s` 2:27.3 **BASIL**: Say it with me!
- `m101` 2:29.2 **BASIL**: Air enters the body through the nose.
- `r110` 2:33.8 **MOMO**: Rings all around! It's the windpipe! And it splits, into the lungs!
- `r111` 2:39.3 **HEART**: We have landed in a lung. Momo, is it empty, like a balloon?
- `r112` 2:43.9 **MOMO**: No! It's soft, and full of tiny air spaces!
- `r113` 2:47.8 **PIP**: Um... it is spongy all the way through. So it can't be empty!
- `m2s` 2:53.7 **PIP**: Say it with me!
- `m102` 2:55.7 **PIP**: The air then passes through the windpipe and into the lungs.
- `r114` 3:01.4 **HEART**: Look: a tiny blood vessel, right beside the air. What happens to the oxygen here?
- `r115` 3:07.1 **BASIL**: It stays in the lungs. Stored. Obviously.
- `r116` 3:11.3 **HEART**: Watch the green stream. Green is oxygen.
- `r117` 3:14.7 **MOMO**: It's going into the red tube! The oxygen goes into the blood!
- `r118` 3:19.3 **HEART**: And the purple stream? Purple is carbon dioxide.
- `r119` 3:23.1 **PIP**: Um... it comes out of the blood. So we breathe it out!
- `r120` 3:28.3 **BASIL**: Oxygen in. Carbon dioxide out. A swap. Noted.
- `r121b` 3:33.8 **PIP**: In the lungs, oxygen from the air enters the blood, and carbon dioxide is removed.
- `r122` 3:40.0 **HEART**: Which way is out?
- `r123` 3:41.5 **MOMO**: Back up the windpipe, and out through the nose! Time to go!

### SIDE BY SIDE: the air outside the nose and past it (3:49.1)

- `s101` 3:49.5 **HEART**: Now, side by side: the air outside your nose, and the air past your nose.
- `s103` 3:54.8 **HEART**: Guess: is the air past your nose as cool as the air outside?
- `s104` 3:58.7 **MOMO**: The same! Air is air!
- `s106` 4:01.5 **BASIL**: Two thermometers. Outside: cool. Past the nose: the line climbs. Warmer.
- `s107` 4:07.9 **MOMO**: Oh! And it was wet in there. So the air gets damp too!
- `s108` 4:13.0 **HEART**: Damp! Your textbook says moist.
- `s108b` 4:16.1 **PIP**: Um... so the nose filters, warms and moistens the air!

### MY NOTES: spot the mistake (countdown 2) (4:20.9)

- `n101` 4:21.3 **PIP**: My notes! One: the nose filters, warms and moistens the air.
- `n102` 4:26.8 **PIP**: Two: the mouth is part of the respiratory system.
- `n102b` 4:30.3 **PIP**: Three: the windpipe lets air move between the nose and the lungs.
- `n103` 4:34.4 **HEART**: One of these is wrong. Spot the mistake? Cross your arms!
- `n104` 4:45.0 **HEART**: Pip, which three parts did the air pass?
- `n105` 4:47.7 **PIP**: Um... nose, windpipe, lungs. No mouth! Oops.
- `n105b` 4:53.9 **PIP**: The mouth is for food. It is part of the digestive system.
- `n105c` 4:58.7 **BASIL**: But I can breathe with my mouth as well.
- `n105d` 5:01.1 **MOMO**: You can! But only the nose catches the dust first!
- `n106` 5:05.4 **MOMO**: The human respiratory system is made up of nose, windpipe and lungs.
- `n107` 5:10.6 **HEART**: Crossed your arms? You win a point!

### THE ANSWER: what air is made of (5:13.3)

- `a101b` 5:13.7 **HEART**: Here is the air from Basil's jar, as one hundred squares. One colour for each gas.
- `a102` 5:19.8 **MOMO**: Three colours! So air is not just one gas!
- `a103` 5:23.6 **HEART**: Basil, the green squares are oxygen. Count them.
- `a104` 5:27.7 **BASIL**: Twenty-one. Only twenty-one in a hundred. Not pure oxygen at all.
- `a105` 5:33.1 **HEART**: Pip, the blue squares are nitrogen.
- `a106` 5:35.6 **PIP**: Um... seventy-eight! So most of the air is nitrogen!
- `a107` 5:41.1 **HEART**: Number one: nitrogen!
- `a108` 5:43.6 **MOMO**: But where is my carbon dioxide?
- `a109` 5:46.1 **HEART**: Look at the very last square.
- `a110` 5:48.1 **MOMO**: One tiny square, shared with other gases? So carbon dioxide is only a tiny part!
- `a111` 5:54.3 **HEART**: One more gas hides in that square. Basil, breathe on your cold jar.
- `a111b` 5:59.7 **BASIL**: The glass fogs up. Tiny drops of water. But I breathed out no drops.
- `a111c` 6:05.2 **PIP**: Um... so the water was in the air, as a gas we cannot see!
- `a111d` 6:09.9 **HEART**: Yes! That gas is called water vapour.
- `m3s` 6:15.1 **MOMO**: Say it with me!
- `m103` 6:17.2 **MOMO**: We breathe in air, which is made up of different gases.
- `a112` 6:22.9 **HEART**: Picked one? You win a point, and so does Pip!
- `a113` 6:26.4 **BASIL**: Mostly nitrogen. Noted.
- `m4s` 6:29.5 **BASIL**: Say it with me!
- `m104` 6:31.4 **BASIL**: Some of these gases are nitrogen, oxygen, carbon dioxide and water vapour.

### THE PAYOFF (6:38.7)

- `y101` 6:40.8 **BASIL**: So THAT's how! Mostly nitrogen, about a fifth oxygen. My jar, labelled right!

### THE CLOSE (6:47.1)

- `c901` 6:47.5 **HEART**: Tell someone at home!

### KEY WORDS READ-ALONG (6:48.9)

- `h860` 6:49.4 **HEART**: Let's read today's key words together! Ready?
- `hk_oxygen` 6:52.9 **HEART**: Oxygen.
- `uk_oxygen` 6:54.0 **CHANT**: Oxygen.
- `hk_carbon_dioxide` 6:55.4 **HEART**: Carbon dioxide.
- `uk_carbon_dioxide` 6:56.9 **CHANT**: Carbon dioxide.
- `hk_nitrogen` 6:58.8 **HEART**: Nitrogen.
- `uk_nitrogen` 6:59.9 **CHANT**: Nitrogen.
- `hk_nose` 7:01.3 **HEART**: Nose.
- `uk_nose` 7:02.2 **CHANT**: Nose.
- `hk_windpipe` 7:03.5 **HEART**: Windpipe.
- `uk_windpipe` 7:04.5 **CHANT**: Windpipe.
- `hk_lungs` 7:05.9 **HEART**: Lungs.
- `uk_lungs` 7:06.8 **CHANT**: Lungs.
- `hk_respiratory_system` 7:08.0 **HEART**: Respiratory system.
- `uk_respiratory_system` 7:09.5 **CHANT**: Respiratory system.
- `hk_water_vapour` 7:11.4 **HEART**: Water vapour.
- `uk_water_vapour` 7:12.5 **CHANT**: Water vapour.
- `h864` 7:14.0 **HEART**: Well done!

### NOW YOU KNOW + like and subscribe (7:15.2)

- `u1300` 7:15.9 **CHANT**: Say it with us!
- `h1304a` 7:17.9 **HEART**: Ready?
- `h1304o` 7:18.7 **HEART**: One!
- `h1304t` 7:19.7 **HEART**: Two!
- `h1305` 7:20.7 **HEART**: Now you know!
- `u1305` 7:20.7 **CHANT**: Now you know!
- `h1306` 7:23.3 **HEART**: Grown-ups, if this helped, like and subscribe for the next adventure!
