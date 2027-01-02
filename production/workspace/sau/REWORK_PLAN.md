# Explored rework queue (teacher, 17 Dec 2026)

Teacher: Socratic micro-journeys (Rule 17 Dec 2026 in THEONEAPP_EXPLORED.md) and "wow" micro-world visuals and sound.
"also apply the Socratic rewrite to EP22 to EP29".

One helper at a time (teacher, 12 Dec: "use 1 agent at a time"). Order:
1. EP21 Monsoon (ep21m): v2 pilot script (SCRIPT_v2_socratic.md) -> rebuild, render, check, upload. IN PROGRESS.
2. Write SCRIPT_v2_socratic.md for EP22 Geminids, EP23 Ice, EP24 Nuclear, EP25 Sun, EP26 Dengue, EP27 ERP,
   EP28 Christmas (ep28xmas), EP29 Fireworks: journey about 3 min, concepts self-realised by the buddies in 2-3 way
   exchanges, Heart only asks, points and names; episode may run 1-2 min longer.
3. Build Christmas (EP28) right after EP21 so it still makes 22 Dec; then the rest in order, one at a time, with the EP21 visual and sound upgrades; check; upload into the next Explored slot
   (1 episode a day at 00:00Z, Shorts 04:00Z and 08:00Z; Christmas 22 Dec and Fireworks 27 Dec fixed).
Explained (P5/P6) fixes have no micro-journey; they render between Explored builds.
4. Food series 28-31 Dec (teacher 17 Dec): sugar, salt, oil, spices; plan in the vault Plans/videos/Explored-food-series.md. Scripts after step 3.
Helpers for writing and coding run on Fable (teacher, 17 Dec: "quality over quantity").

## P5 Explained (teacher, 17 Dec: "continue with P5 videos, following socratic method script"; chose "All 11")
Rewrite P5 EP16, EP18-24, EP26, EP27 (fixed but not yet uploaded) and the unmade P5 EP28 (electrical safety) the Socratic way:
the buddies work out each concept through 2-3 way exchanges (a guess, a wrong idea tested against something they see, the idea
said by a buddy); Heart only asks, points and names; keep the textbook definitions on screen. Episodes may run 1-2 min longer.
Then re-voice (all audio was lost), build, check, upload; one at a time on Fable. Explored dated slots come first (Christmas
22 Dec, Fireworks 27 Dec, food 28-31 Dec); P5 builds fill the gaps between them, in episode order. P6 EP5 and EP6 get the same rewrite (teacher, 17 Dec).

## All future videos (teacher, 17 Dec: "and all future videos")
Every new script in every series (Explained, Explored, food series, 2027 calendar) is written the Socratic way from the start.

Storage (17 Dec): /dev/shm is wiped on every restart (lost the finished Monsoon render once). Keep renders and voice on the root disk: link /dev/shm/<ep> and /dev/shm/<ep>_fix to /home/user/render_store/<ep>[_fix] before building (root has ~50 GB free).

## Release order, numbers and the "Think about it" chain (set 17 Dec)
| Date (00:00Z) | EP | Folder | Its "Think about it" (answered by the next) |
|---|---|---|---|
| 18 Dec | EP21 Monsoon | ep21m | Is a shooting star really a star? (uploaded) |
| 19 Dec (6 pm) | EP22 Geminids | ep22 | (keep: the question Ice answers) |
| 20 Dec | EP23 Ice | ep23 | (keep: "Used fuel still has energy left inside. So why do we call it waste?") |
| 21 Dec | EP24 Nuclear | ep24 | NEW: "Christmas in Singapore is hot, but in New York it snows. Why?" |
| 22 Dec | EP25 Christmas | ep28xmas | "A power station splits atoms; the Sun gets energy from atoms in a different way. What happens to the atoms inside the Sun?" |
| 23 Dec | EP26 Sun | ep25 | How does a mosquito find you? (keep) |
| 24 Dec | EP27 Dengue | ep26 | How does an ERP gantry know a car has paid? (keep) |
| 25 Dec | EP28 ERP | ep27erp | NEW: "How can you keep food cold without electricity?" |
| 26 Dec | EP29 Fridge without electricity | (new) | Where do firework colours come from? |
| 27 Dec | EP30 Fireworks | ep29 | NEW: leads into Sugar |
| 28-31 Dec | EP31-34 Sugar, Salt, Oil, Spices | (new) | each leads into the next |

## Helper limit (teacher, 17 Dec): "deploy 3 subagents at max". Up to 3 helpers at once (was 1).

## Helper models (teacher, 17 Dec 2026, updated same day: "yes, switch from the next episode, starting now")
- At most 3 helpers at once. The main session picks each helper's model itself; the teacher does not need to switch models.
- **Build** (writing scripts, coding, voicing, rendering videos, building app games): **Fable** helpers. They build, self-check, commit code only, and report back. They never upload, schedule, merge or deploy.
- **Quality check** of each finished video or game against the full quality checklist: a separate **Opus** helper at **max** effort (fresh eyes, a different model from the builder). Faults go back to the builder to fix before release.
- **Execute** (YouTube upload and scheduling, read-back checks, deleting old copies, opening the draft PR): the **main session** itself, using the scripted tools. Never deploys theoneapp.sg; never merges without the teacher.
- **Small lookups** (view counts, schedule checks, title checks): Haiku helper or the main session, low effort.
- **Model line (teacher, 17 Dec):** "always include the model used for each task at the start of the conversation". Every reply to the teacher opens with a short "Models now:" line naming the main session's model and each running helper's task and model (and effort where set).
- Builds already running on 17 Dec (P4 game, Explored EP22 Geminids, EP25 Christmas) finish on Opus at max; the new setup starts with the next episode.

## Daily release times (teacher, 17 Dec 2026: "yes every day")
- Explained: 8 am SGT (00:00Z), one a day.
- Explored episode: 6 pm SGT (10:00Z); its two Shorts the same evening, 8 pm (12:00Z) and 10 pm (14:00Z).
- Replaces the old slots (Explored 00:00Z with Shorts 04:00Z/08:00Z; Explained 00:00Z and 10:00Z).

## Fable limit (18 Dec): the Fable monthly limit is used up until 24 Dec 05:00Z. Until then builds run on Opus (max), and each is checked by a separate, fresh Opus (max) checker. From 24 Dec the normal rule applies again (Fable builds, Opus max checks).

- EP19 weather (vrzSiRythT4, public, 104 views) shows the de facto India outline at about 3:53. Teacher, 18 Dec: "Leave EP19 as is". From EP24 on, every India map uses the official (IND point-of-view) outline.

## Usage rule (teacher, 18 Dec: "ok" to cutting usage)
- Let the running helpers finish, then run ONE helper at a time.
- Builds and fixes: Opus at high effort, not max.
- Checkers: Sonnet, one contact sheet per scene plus the last 2 s of each file.
- Queue: Nuclear EP24 final check, then the Sun EP26 and Dengue EP27 re-checks.

- **No stretched arms, ever (teacher, 23 Dec 2026, on Adventure EP7 at 11:14: "do not ever build arms this way"):** never draw a limb as a long stretched tube or noodle to reach or hold something (Basil holding two magnets overhead on long rubbery arms; Glitch the robot with long pipe arms held out sideways). Arms keep the character's normal length and shape, joined at the shoulder, bending only at elbow and wrist. To reach, hold or point at something far away: move the character, bring the object close, change the camera, or use a tool or a second character. An object held overhead is small enough for normal-length arms. Applies to every series (Explained, Explored, Adventure) and every character, robots included. Check every still that has a reach, hold or point before rendering. See also the extra-arms fault in Adventure EP5.

- **Face the way you walk (teacher, 23 Dec 2026, Adventure EP7 roped climbers: "walking backwards again"):** a moving character faces the direction of travel (body and feet turned that way); a line of walkers is drawn side-on or from behind, never facing the camera while sliding sideways. Face the camera only when walking toward it or standing still. Check every walk or run shot before rendering.

## Channel strategy lessons for every new episode (teacher, 23 Dec 2026: "Learn from all these prompts when creating the new episodes")
From the YPP audit (production/youtube/CHANNEL_AUDIT_2026-12-23.md) and the performance review of 23 Dec:
- **Topic:** stay close to the syllabus and a child's own life (body, health, germs, Singapore weather, mould). Abstract adult topics (nuclear waste, trusting AI) drew the fewest views. Frame any such topic through a child's question.
- **Distinct episodes:** every episode asks its own question and ends differently from the last (not the same "Heart explains, buddies cheer" close). No swapped-prop repeats.
- **Titles:** lead with the specific hook in plain kid words. Series name and episode number go at the end. Never start several titles with the same two words.
- **Thumbnails:** one object, one face, at most 3 words, readable on a phone.
- **Descriptions:** 2-3 lines of episode-specific facts, the twist, a source line and "what is new in this episode". No hashtag dumps, no copied boilerplate on top.
- **Human angle:** each episode includes one real, anonymised pupil misconception or a PSLE-style trap answer that the buddies work through. This is the thing an AI or search answer cannot give.
- **Community posts:** each episode comes with 2-3 standalone posts (a quiz, a 3-slide carousel, or a one-slide hook) built from its facts. Never only "go watch".
- **Shorts:** each Short is a standalone hook with its own answer. Do not spend build time on Shorts until they show views.
- **Judging:** ignore the first 48 h. Compare at day 7 against the same pillar (Explained P-level, Explored, Adventure), not the channel average.
- **Weak videos:** at most one cheap thumbnail test (Studio Test & compare), otherwise move on. Effort goes into the next upload.
- **Quality first:** every shot is checked before upload (arms, walking direction, maps). One good episode beats two rushed ones.

- Playground scripts must be written by Opus (teacher, 23 Dec: "ensure is not written by sonnet"). Check the "model" field of every pasted Playground JSON; accept only claude-opus-*; reject and ask for a re-run if it says sonnet or haiku.

## Pre-render stills gate (teacher, 23 Dec 2026: "i am having so much re-rendering due to all the wrong body design, positions, hands and other errors")
No full render of any episode in any series until a stills sheet has been checked and passed:
1. When the scenes are drawn, render one still per shot (mid-shot, plus the frame with the widest arm or walk pose) onto labelled contact sheets (12 a sheet, with time and scene name).
2. Run the automatic checks first: facing_scan (movers face the way they travel), shot_rules, face_cover_scan.
3. The main session looks at every still against this checklist: arm length and shape (no tubes or noodles), hands joined to arms (nothing floating), no extra or missing limbs, nothing through a body or prop, facing direction, bubbles clear of faces and headings, and correct science on screen.
4. Fix, re-still only the changed shots, and pass. Only then start the full render.
5. Every fault the teacher reports becomes a check on this list (and an automatic scan where possible), so it cannot come back.
