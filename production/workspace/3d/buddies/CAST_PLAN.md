# 3D cast plan: schedule, credits and automation

Written 5 Dec 2026 for the teacher. Status: PROPOSAL, not started. Companion list of all 53 characters: `P5_P6_cast_credits.md`.

## Assumptions (to be confirmed by the teacher)

1. Higgsfield gives 1,000 credits a month, renewing on the 4th (the subscription credits arrived on 4 Dec).
2. Order of need: Adventure S1 EP2, then EP3, then the P5 story episodes from EP1, then P6.
3. The teacher approves each character's design picture before it is modelled (the standing rule).
4. The graphics-card render figures are estimates until the trial has been run.

## Prices

| Item | Credits |
|---|---|
| Design sheet (Nano Banana, 2k) | 2 per picture, up to 3 tries = 6 |
| Picture to 3D model | 30 per try; second try only if the model fails its checks |
| Expected per character | about 45 (cap 66) |
| Graphics card (L40S) | 71 per hour |

## Monthly budget (1,000 credits)

| Pot | Credits | Rule |
|---|---|---|
| Reserve | 150 | Not touched until the last 5 days before renewal (30th to 3rd) |
| Episode render on the graphics card | up to 450 | One Adventure episode a month; unused credits move to characters |
| Characters | 400 or more | About 8 characters a month alongside a render; about 18 in a month with no render |

## Who is needed first

| Order | Character | Needed for |
|---|---|---|
| 1 | Grandpa Chinchilla | Adventure EP2 climax |
| 2-4 | The 3 garden show judges | Adventure EP3 |
| 5 | Dr Shortcut | P5 (sets the look for every human) |
| 6 | Heart | P6 EP30, and MIRROR is copied from her |
| 7 | Dr Hoax | P6 |
| 8 | MIRROR | P6 EP24-30 |
| 9 onward | P5 villains in episode order (Ever-Young, Myth-Maker, Buzzkill, ...) then P6 villains | one per episode |

## Schedule

| When | Work | Credits |
|---|---|---|
| Month 1, week 1 (5-11 Dec) | Style board. Graphics-card trial. Design sheets for characters 1-8 | 40 + up to 48 |
| Month 1, week 2 (12-18 Dec) | 3D models for the approved designs; skeleton, eyes, mouth, turnaround pictures | about 240 to 480 |
| Month 1, week 3 (19-25 Dec) | Render Adventure EP2 on the graphics card | up to 450 |
| Month 1, last 5 days (30 Dec-3 Jan) | Reserve released: redo any failed model, then start P5 villains | 150 |
| Month 2 (4 Jan-3 Feb) | Render Adventure EP3; P5 villains EP1-8 | 450 + 360 |
| Month 3 onward | 8 villains a month with a render, or 18 without, in episode order | |

At 8 a month the 48 villains take 6 months; at 18 a month, under 3 months.

## Automation

One list drives everything: `cast_queue.json` (order, status, credits spent for each character).
Each character moves through: design -> teacher's OK -> model -> checks -> finished.

| Step | Automatic? | How |
|---|---|---|
| Pick the next characters | Yes | A weekly scheduled task reads the list and the credit balance |
| Draw design sheets | Yes | Nano Banana, always with the same style board attached |
| Approve designs | **No: the teacher** | One review page a week; reply "ok" or the numbers to redo |
| Make the 3D model | Yes | Starts when a design is marked approved |
| Check the model | Yes | Measured: one piece, right height, both sides match, stands on the ground |
| Skeleton, eyes, mouth, turnaround picture | Yes | The scripts already used for the buddies |
| Budget guard | Yes | Reads the balance before every spend; stops at the reserve; never repeats a job |
| Monthly report | Yes | What was made, what it cost, what is left |

Two things only the teacher can do: approve each design picture, and give a standing monthly budget in place of the
present rule (show the cost and wait for an OK before every spend). Without that standing budget the process cannot run by itself.

## Not yet verified

- That a scheduled task can use Higgsfield without the teacher present.
- That Blender runs on the rented graphics card, and how fast.
- That Nano Banana holds the style across humans, animals and robots (the Dr Shortcut pilot tests this).
