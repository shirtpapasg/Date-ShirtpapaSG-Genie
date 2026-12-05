# Start phrases for the 3D cast work

Agreed with the teacher on 5 Dec 2026: fully hands-off running is not possible, so the teacher starts each batch of work
by replying with a start phrase. Each phrase below is the whole brief for that batch.

Rules that hold for every phrase:
- A start phrase is the teacher's OK to spend **up to the cap written in that phrase**, and nothing more.
- **Renting a graphics card always needs its own separate OK**, whatever the phrase says.
- Read the Higgsfield balance before every spend. Never go below the reserve of 150 credits before the last 5 days of the
  credit month (the month renews on the 4th). Submit every job once; never repeat a job that failed without reporting it first.
- No character is modelled until the teacher has approved its design picture.
- Every design sheet is drawn with the same style references (in `cast_queue.json`): Pip, Uncle Lim and GLITCH, and for
  humans also Dr Shortcut's approved sheet.
- Update `cast_queue.json` (status and credits) after every step, commit and push, and end with a short report:
  what was made, what it cost, what is left, what the teacher must look at.

---

## Start phrase 1: "Start phrase 1" (designs for the main cast)

Cap: 40 credits.
Draw one design sheet each (front, three-quarter, side, back, plain white background, no text) for the characters in
`cast_queue.json` that are still `todo` among orders 2-8: the 3 garden show judges, Heart, Dr Hoax, MIRROR.
Grandpa Chinchilla already has a test sheet: show it again for a yes or no.
Up to 2 tries per character. Heart must be drawn from the teacher's own picture of Heart (ask for it if it is not in the repo);
MIRROR is Heart's copy, so draw MIRROR only after Heart is approved.
Send one review picture with every sheet numbered. The teacher replies "ok" or the numbers to redo.

## Start phrase 2: "Start phrase 2" (3D models of the approved designs)

Cap: 300 credits (30 per model; a second try only if the model fails its checks, and say so first).
For every character whose status is `design_approved`: make the 3D model from its sheet, download it, and check it by
measurement (one piece, both sides match, stands on the ground, height on the cast height chart).
Send one picture with all the models side by side, each numbered.

## Start phrase 3: "Start phrase 3" (finish the models in Blender; no credits)

Cap: 0 credits.
For every `modelled` character the teacher has accepted: skeleton, eye states and blinking, talking mouth, the same way as
the buddies; a turnaround picture and a short test clip (walk, talk, blink). Save the final .blend files under `buddies/final/`.
Mark them `finished`.

## Start phrase 4: "Start phrase 4" (render an Adventure episode)

Cap: 0 credits unless the teacher separately approves a graphics-card rental with a stated price and time.
Render the next Adventure episode scene by scene with the finished cast, join it to the published soundtrack,
run the measured checks, and send the clip.

## Start phrase 5: "Start phrase 5" (last 5 days of the credit month: use the reserve)

Cap: the reserve, 150 credits. Only from the 30th to the 3rd.
First redo anything that failed this month. Then draw design sheets for the next villains in episode order
(up to 8), for approval.

## Start phrase 6: "Start villains N" (a batch of 8 villains, N = 1, 2, 3 ...)

Cap: 50 credits for designs; after the teacher's "ok" on the designs, up to 300 credits for their models.
Batch 1 = P5 EP1-8, batch 2 = P5 EP9-16, and so on through P5, then P6 (names in `P5_P6_cast_credits.md`).
Same steps as phrases 1, 2 and 3 for these 8. Robots and machines may be built free in Blender when that looks as good.

---

## Suggested month

| Week | Phrase |
|---|---|
| 1 | Start phrase 1 |
| 2 | Start phrase 2, then Start phrase 3 |
| 3 | Start phrase 4 |
| last 5 days | Start phrase 5 |
| any spare week | Start villains N |

---

## Which Claude model does what (teacher: do not use Fable all the time)

| Work | Model | Claude usage |
|---|---|---|
| Uploading references, submitting Higgsfield jobs, downloading results, updating the list | Sonnet helper | light |
| Writing the design prompts; judging a sheet or a model against the style | Fable | medium (looking at pictures is the costly part) |
| Skeleton, eyes and mouth scripts in Blender; fixing a model that fails its checks | Fable | heavy |
| Rendering | none while the machine renders | light: starting it and checking a contact sheet at the end |

Ways the usage is kept down: one numbered review picture per batch instead of one picture per character; contact sheets
instead of single frames; routine steps handed to a Sonnet helper; no polling while a render runs.
There is no usage meter inside the session: the teacher sees the real figure under Settings > Usage in claude.ai.
