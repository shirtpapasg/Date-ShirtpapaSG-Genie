# Insects and spider for Adventure S1 EP4 (built here from shapes, no credits)

Built 11 Dec 2026 with `insect_animals.py OUTDIR [names]` (uses `../tank/shapekit.py`). Faceless, EYE STICKERS ONLY
(teacher's rule), each with a skeleton. Waiting for the teacher's OK. The designs are mine.

The lesson is "six legs against eight", so the script counts the legs and stops if a count is wrong.

| Animal | Body parts | Legs | Feelers | Wings | Bones | Built size (mm, x y z) | Third size: height, width |
|---|---|---|---|---|---|---|---|
| Ant | 3 | 6 | 2 | 0 | 17 | 969 1329 545 | 182, 323 |
| Bee | 3 | 6 | 2 | 4 | 21 | 858 1052 587 | 196, 286 |
| Butterfly | 3 | 6 | 2 | 4 | 21 | 1096 1042 670 | 223, 365 |
| Dragonfly | 3 | 6 | 2 | 4 | 23 | 1665 1474 467 | 156, 555 |
| Beetle (ladybird) | 3 | 6 | 2 | wing cases painted | 17 | 706 906 410 | 137, 235 |
| Spider | 2 | 8 | 0 | 0 | 26 | 1589 1306 619 | 206, 530 |

Every body point follows a bone (0 without). Legs, feelers and wings are rigid parts on their own bones
(`R_Leg1L1`, `R_ForeWingL`, `R_FeelerL` ...). All insect legs and wings join the THORAX; all spider legs join `FrontBody`.

Files: `*_v1_eyes.blend` (built size), `*_v2_third_size.blend` (made with `buddies/game/game_resize.py NAME 0.3333`;
size not yet approved), `faces/` (eyes open, half, closed, happy, surprised), `Insects_and_spider_views.jpg`,
`Insects_beside_frog_hen_Pip.jpg`.

Cartoon choices to tell the teacher: two large eyes each (a real spider has eight small eyes; insects have compound
eyes); sizes are cartoon sizes. The beetle is a seven-spot ladybird; its hind wings under the cases are not built.
The spider's two short front "feeding arms" are not legs. Not tested: walking and flying.

Teacher (11 Dec 2026): "both bee and ant 1/3 smaller. Make the hen 1.5 times bigger". Read as two thirds of the third size (factor 0.2222 of built size): `Ant_v3_two_ninths_size.blend` 121 mm high, `Bee_v3_two_ninths_size.blend` 131 mm high. The v2 ant and bee files are removed. Hen: `../farm/Hen_v3_three_quarter_size.blend`, 698 mm to the tail tip. Line-up `Sizes_small_animals_v2.jpg`. Waiting for her OK.

Teacher (11 Dec 2026): "all approved, move on to the snake and crocodile". The six small animals are APPROVED at their current sizes (ant and bee v3, the other four v2).
