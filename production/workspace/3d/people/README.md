# Background people for Adventure S1 EP4: egg farmer, goat and frog farmer, ranger

Silent background people. No teacher paintings exist for them, so the designs are mine and need her OK.
Teacher (11 Dec 2026) said "yes" to spending 13.5 credits on front, side and back drawings (9 drawings at 1.5).

Drawings (`views/`, sheet `Farmers_and_ranger_views.jpg`), made on Higgsfield with model nano_banana_2, Uncle Lim's
front drawing (media 7aa3eeca-09bb-4b6e-84c8-6671b1177581) as the style reference for the fronts, and each front as
the reference for its own side and back. Faces are blank (nose and ears only) for face stickers. Each job submitted once.

| Person | Front job | Side job | Back job |
|---|---|---|---|
| Egg farmer (older woman, straw hat, yellow shirt, navy trousers, green boots) | 28e4be85-7c2d-4240-92a3-13184f206f86 | da8875d8-a5e0-4017-a113-bfa31dcda150 | b73545bc-8530-40fd-9112-ba0ac32f908b |
| Goat and frog farmer (man, red cap, blue shirt, grey shorts, black boots) | fde05f6d-b342-4593-aa58-9f81dc83e172 | a3e887df-919d-460d-a202-7a329710d9b8 | 998d3cbd-a513-48ce-8c2d-eaf045fdf5ee |
| Ranger (young woman, green cap, khaki shirt and trousers, no badge) | ec35c677-6b54-41a4-8cf2-c862160eed56 | 49c9e443-371d-47c4-9263-ea21100eb758 | 5259610a-7544-4f58-9bed-58cd5f64226b |

Next, ONLY after the teacher approves the drawings and the cost: one 3D model each WITH the automatic skeleton
(T-pose), 35 credits each, 105 for three (meshy_multi_image_to_3d, should_texture, enable_rigging, pose_mode t-pose,
front and back images, as for Uncle Lim). The side view is for checking the model. Not started.
Small difference seen: the ranger's ponytail is longer in the side and back views than in the front view.

## Change of plan (teacher, 11 Dec 2026): reusable BASE people, dressed here

Teacher: "designs approved, yes spend 105 credits for the 3 models. But anyway to develop these characters without cap
and accessories? just the body and movement. I want you to dres them up for future characters, ok?" Then: "yes, spend
13.5 credits for the bare-headed drawings".

So the three models are BASE bodies: bare head with full hair, plain clothes, plain dark grey shoes, no hat, belt or
accessories. Hats, caps, glasses, belts, boots, bags and tools are built here as separate pieces (free), clothes are
recoloured here (free), faces are stickers. The hatted drawings in `views/` stay as the dressing guide for EP4.

Bare-headed drawings (`views_base/`, sheet `Base_people_bare_headed_views.jpg`), nano_banana_2, each job submitted once:

| Base | Front job | Side job | Back job |
|---|---|---|---|
| Older woman | ac7260de-b7de-4ca6-a6a2-949d317ef51a | 61b3368e-5601-4c22-8b07-acc62e946d4d | d6a06294-a982-433a-9cce-025e81e39119 |
| Man | 609d8ed4-4319-4251-88b7-1d744a513e58 | 4d8a1f5c-74f9-47f1-8d5d-297adcf805ac | 3e0ec733-7a9c-46dd-bc1e-d54949ef9af1 |
| Young woman | 062196dd-e5df-4ff2-a5ae-aea57428a2d3 | 82709a49-14b0-4c5a-b8ce-ca5f12b8f9e5 | fe55b2c0-eea4-4a0b-aa4a-a9190def756d |

Credits spent on drawings so far: 27 (13.5 hatted + 13.5 bare-headed). Models (105 credits) not started: I told her I
would show these drawings first.

Teacher (11 Dec 2026): "yes, go ahead with the 3 models". Submitted once each (35 credits each, meshy_multi_image_to_3d, textured, rigging, t-pose, 30,000 polygons, front + back): older woman 36654ac6-44aa-409b-a696-bd6ddf0305ce, man c3430797-ae8b-4607-9587-9bec5780049f, young woman 5815c2ba-a3cd-4487-8019-361e7b551851. Do NOT submit again.

## Models arrived and measured (11 Dec 2026)

`models/OlderWoman_raw.glb`, `Man_raw.glb`, `YoungWoman_raw.glb` (as delivered) and `*_base_v1.blend` (imported by
`../lim/lim_import.py`). Each: 1 piece, 30,000 triangles, 0 open edges, 0 faulty edges, 1,700 mm tall, 24 standard
bones (same names as Uncle Lim and the buddies), one skin picture 2048 x 2048, front is -y. The `Icosphere` object is
only a bone display shape.

Pose test (`../lim/lim_pose_test.py -- IN OUTDIR poses`), share of skin edges stretched over 1.5 times:

| Pose | Older woman | Man | Young woman |
|---|---|---|---|
| stand | 0.2% | 0.1% | 0.2% |
| raise hand | 0.2% | 0.2% | 0.2% |
| fold arms | 0.1% | 0.0% | 0.2% |
| turn head | 0.8% | 0.4% | 0.7% |
| run pose | 0.4% | 2.0% | 0.5% |

Sheets `Base_people_models_views.jpg`, `Base_people_pose_tests.jpg`. Shown to the teacher; waiting for her verdict.
Not done: sticker faces, hats and boots for EP4 (straw hat, red cap, green cap, belt, rubber boots), recolour tool,
heights (all three are 1,700 mm like Uncle Lim), actions.

## Folded arms must stay outside the body (teacher, 11 Dec 2026)

Teacher, on the man's fold-arms test: "ensure the arms is outwards while folded. if not will overlap into the model".
Measured cause: these bodies are deeper (front to back about 200 mm from the shoulder line) than the upper arm is long,
so forearms laid flat across the chest sink in (old pose: 143 to 235 mm deep, about 950 points per arm).

`fold_arms_fit.py IN.blend OUTDIR NAME` searches 360 poses per person (elbows forward, out, raised; forearms angled
forward; forearms apart) and keeps the most folded one in which NO forearm or hand point is inside the chest, belly,
other upper arm or other forearm, with at least 8 mm to spare. Inside is decided by counting surfaces along a ray.
Results in `fold/NAME_fold.json`; sheet `Folded_arms_before_after.jpg`:

| Person | Clear of body (left, right) | Clear of other arm | Skin stretched over 1.5 times |
|---|---|---|---|
| Man | 24, 28 mm | 24 mm | 0.2% |
| Older woman | 28, 9 mm | 50 mm | 0.1% |
| Young woman | 19, 20 mm | 16 mm | 0.2% |
| Uncle Lim | 11, 12 mm | 34 mm | 0.2% |

RULE for every later pose and action with arms near the body (fold arms, hands on hips, hug, carry): measure with the
same inside test before showing it. The first inside test (nearest face normal) gave false readings at the armholes.
Uncle Lim's old fold-arms pose in `lim/lim_pose_test.py` has the same fault; use his fitted numbers instead.

## Faces and EP4 dressing (11 Dec 2026; teacher: "all ok, lets start")

**Faces.** `head_measure.py NAME=file ...` -> `head_landmarks.json` (neck joint, nose tip, hairline, chin, face
half-width, skin colour; skin-coloured points only, because a hair fringe was first taken for the nose).
`people_face.py IN.blend head_landmarks.json NAME OUTDIR` (derived from `../lim/lim_face.py`, nothing painted out)
places eyes, eyebrows and mouth between that person's nose tip, hairline and chin in Uncle Lim's measured proportions
(eyes 0.18 of nose-to-hairline above the nose and 0.40 of the face half-width out; eyebrows 0.52 to 0.65 up; mouth
0.52 of nose-to-chin below the nose, scaled down where the chin is short: man 0.71, young woman 0.79).
Files `models/*_base_v2_faced.blend`, pictures `faces/` (eyes 7, eyebrows 4, mouths 6, blink faces open/half/closed),
sheet `Base_people_faces.jpg`.

**Dressing.** `people_dress.py IN_faced.blend head_landmarks.json dress_guide_measured.json BASE ROLE OUT.blend OUTDIR`.
`dress_guide_measured.json` is measured on the approved hatted drawings in `views/` (boot height as a share of the
figure, boot, belt and hat colours, hat width). Boots and belt are PAINTED by height onto a copy of the skin picture
(they bend with the body); each boot has a rim ring fitted to its leg on the LeftLeg / RightLeg bone; the hat or cap
is ONE separate object `ROLE_Hat` on the Head bone, grown until no head or hair point above its rim is outside it.

| Role | Base | Boots | Hat |
|---|---|---|---|
| `models/EggFarmer_v1.blend` | Older woman | green, to 260 mm | straw hat, rim at 1,584 mm (on top of the head, hair shows below), brim 639 mm wide, brown band |
| `models/Farmer_v1.blend` | Man | black, to 260 mm | dark red cap, rim 1,551 mm |
| `models/Ranger_v1.blend` | Young woman | brown, to 187 mm, plus brown belt with buckle at 775 mm | green cap, rim 1,532 mm |

Faults fixed on the way: farmer boot height first read as 0.21 of the figure (dark outlines counted) -> 0.153; boot
rims first floated as loose hoops -> fitted as ellipses to each leg; straw hat first swallowed the hair -> sits on top.
Sheet `EP4_farmers_and_ranger_dressed.jpg`. Waiting for the teacher's verdict.
NOT DONE: the recolour tool (shirt, trousers, hair, skin by colour class), heights, actions, game files.

Teacher (11 Dec 2026): "faces and dressing approved, build the recolour tool". `*_base_v2_faced.blend`, `EggFarmer_v1.blend`, `Farmer_v1.blend`, `Ranger_v1.blend` are APPROVED.

## Recolour tool (11 Dec 2026, no credits)

`people_recolour.py IN.blend OUT.blend head_landmarks.json BASE [shirt=RRGGBB] [trousers=..] [hair=..] [skin=..] [shoes=..] [pic=OUT.png]`
Run on a `*_base_v2_faced.blend`; dress the result afterwards with `people_dress.py` if wanted (recolour first, then
dress, because the dress tool paints boots and belts over the same picture).

How it sorts the skin picture: each kind's colour is measured at a known place (hair above the hairline, skin at the
nose, shirt on the chest, trousers on the thigh, shoes at the foot); every point takes the nearest of the kinds allowed
at its height. Measured colours and shares:

| Base | hair | skin | shirt | trousers | shoes | shares (hair, skin, shirt, trousers, shoes) |
|---|---|---|---|---|---|---|
| Man | 25,26,26 | 247,173,128 | 126,141,172 | 146,145,145 | 104,104,104 | 11.3, 26.5, 30.2, 25.8, 6.1 % |
| Older woman | 187,187,187 | 255,197,151 | 254,230,156 | 45,52,84 | 92,94,97 | 18.5, 18.2, 30.0, 29.9, 3.3 % |
| Young woman | 6,6,7 | 254,199,161 | 185,170,125 | 184,169,125 | 87,89,87 | 14.6, 15.3, 30.3, 32.6, 7.2 % |

The young woman's shirt and trousers are the same khaki, so they are told apart at the measured waist (0.456 of the
height). Shading, folds, buttons and outlines are kept (new colour x the old point's brightness against its kind's
median, limited to 0.45 to 1.25).

Six test townspeople (not stored as files; made again in seconds), sheet `Recolour_tool_six_townspeople.jpg`:
Man shirt=C8463C trousers=2E3A5C hair=5A3A22 | Man shirt=F2F2EC trousers=8A7A56 skin=A9714B hair=1E1A18 shoes=6B4A2E |
Older woman shirt=B86FA8 trousers=4A4A4E hair=2A2422 | Older woman shirt=3F8F7A trousers=C9B48A skin=8C5A3C hair=E8E4DC |
Young woman shirt=E88A3C trousers=3B5E8C hair=6B4423 | Young woman shirt=F4F4F0 trousers=2B2B30 skin=B9825A shoes=C03A3A.
Small faults seen: a few light specks on recoloured hair at the back; the young woman's chest pockets show on every
shirt; hair SHAPE and body shape cannot be changed by this tool. Waiting for the teacher's verdict.

Teacher (11 Dec 2026): "recolour tool approved". `people_recolour.py` is APPROVED.
