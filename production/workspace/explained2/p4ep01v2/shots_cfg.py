# shots_cfg.py: P4 EP1's director settings for ../kit/plan_shots.py. v4 (28 Nov 2026): THE CUT-BASED DIRECTOR (the teacher: "I do not like
# the panning camera shots... Stop doing that." and, for EP1, "Remove the panning scene"): every shot a still framing, an instant cut to
# whoever speaks, at most 2 deliberate moves (MOVES). Rebuild: ./prep_v4.sh, then ./run_v4.sh.
AUTO = ['cold', 'fixcards', 'bell', 'chain', 'brakes', 'runaway', 'race', 'lcbike', 'rchain', 'system', 'inbasil', 'words', 'finish']
SUBJECT = {}
KEEP = {'lcbike': [[330, 170, 1530, 930]], 'inbasil': [[330, 170, 1530, 930]]}   # the look-closer panel: Heart's shots show all of it
SHELF_ON = ['bay', 'bell', 'chain', 'brakes', 'runaway', 'race', 'lcbike', 'interact', 'reverse', 'rchain', 'rbell', 'system', 'inbasil', 'tree', 'kwrecap']
MAXSHOT = 6.5

def LOCK(c):
    return [(0, c.MK('thaw') + 3.4, 'the cold open: tight on Basil, the PAUSED freeze, then a cut to the three-shot'),
            (c.MK('rideoff') - .05, c.MK('flap') + 2.3, 'the ride-off from behind (base framing) and the round face close-up that follows'),
            (c.SC('race')['t0'], c.LT('r702') - .2, "Heart's movie trailer (the mock-epic moment: letterbox bars, the three insets, ONE RACE. ONE CROWN. ONE SNAIL.)"),
            (c.MK('think') - .1, c.LT('v1007') - .2, 'the THINK card and its countdown (full frame)')]

def FORCE(c):
    # Uncle Lim leaves on these cuts (guests.js); the trailer's three insets each start on a cut
    return [c.LT('c104') - .2, c.LE('e1303') + .3, c.MK('tr1') - .1, c.MK('tr2') - .1, c.MK('tr3') - .1]

def OV(c):
    """hand-placed STILL framings (v4: the old pushes and pans are cuts between still framings)"""
    w0 = c.LT('w1203') - .2; g = c.MK('racego')
    return [
        # the race, split screen: both halves while Uncle Lim rides his loop (ring ring!, squeak, zoom.: the sound-words stay in), then
        # Uncle Lim's half for his line, then close on Basil's half as he slumps
        (g + .15, c.LT('r703') - .25, (1.0, 960, 540), None, 'the split screen (both halves)', 'race'),
        (c.LT('r703') - .25, c.MK('slump') - .1, (1.58, 1325, 560), None, "Uncle Lim's half (his line)", 'race'),
        (c.MK('slump') - .1, c.LT('r703m') - .3, (2.05, 470, 525), None, "Basil's half of the split screen (close: the slump)", 'race'),
        # the THINK card's silent countdown: the question, then closer on it (it was 9 s of the same picture)
        (c.MK('think0') - .8, c.MK('think0') + 1.0, (1.0, 960, 540), None, 'the THINK card', 'rchain'),
        (c.MK('think0') + 1.0, c.LT('v1007') - .2, (1.14, 900, 480), None, 'closer on the THINK card (the countdown)', 'rchain'),
        # the words that earn marks: Basil reads the card (373.0-384.1)
        (c.SC('words')['t0'] + .05, c.LT('w1202') - .2, (1.0, 960, 540), None, 'the words card', 'words'),
        (w0, w0 + 4.0, (1.38, 1150, 370), None, 'close on the words card (the first line)', 'words'),
        (w0 + 4.0, w0 + 8.0, (1.12, 900, 560), None, 'Basil with the card', 'words'),
        (w0 + 8.0, c.SC('words')['t1'], (1.0, 960, 540), None, 'the whole card', 'words'),
        # the key-word read-along: the words are on the screen (fixed); the stage, then Pip and the YOU bubble, then the whole stage
        (c.SC('kwrecap')['t0'] + .25, c.LT('hk_function') - .15, (1.0, 960, 540), None, 'the read-along', 'kwrecap'),
        (c.LT('hk_function') - .15, c.LT('hk_system') - .15, (1.58, 610, 695), None, 'Pip and the YOU bubble (say it!)', 'kwrecap'),
        (c.LT('hk_system') - .15, c.LT('h864') - .1, (1.0, 960, 540), None, 'the whole stage', 'kwrecap'),
        # "Now you know!": the trio getting ready, then the slam
        (c.SC('nyk')['t0'] + .2, c.LT('h1304a') - .15, (1.54, 1445, 755), None, 'Momo and Basil getting ready (Say it with us!)', 'nyk'),
        (c.LE('h1305') + .2, c.SC('nyk')['t1'] - .05, (1.0, 960, 540), None, '"Now you know!"', 'nyk'),
    ]

# the deliberate camera moves (at most 2 in the episode; kit/motion_check.py counts them). EP1 v4 keeps two:
#  1. the mock-epic moment (teacher, 28 Nov 2026: "this scene where it sets an entirely serious tone, one something comical is also well
#     done"): the solemn slow push on the KING OF THE VOID DECK crown on its stool, in the trailer's letterbox inset, under ONE CROWN.;
#  2. the ride along the chain inside the bike (the BE-THE-THING journey: the drop rides the chain round the gear, then the camera pulls
#     out to the whole wheel).
# Every other move of the base staging (the cold open's pull-back, the runaway's following camera, the look-closer pushes, the tree pull-back,
# the dive into the chain and the pull-out...) is now a cut.
def MOVES(c):
    return [(c.MK('tr2') - .1, c.MK('tr3') - .1, 'the mock-epic crown: a solemn slow push on the KING OF THE VOID DECK crown (ONE CROWN.)'),
            (c.SC('shrink')['t0'], c.SC('shrink')['t1'], 'the ride along the chain (the journey), then out to the whole wheel')]

# kit/staging_check.py: Uncle Lim only for his moments (guests.js); a bike helmet on a buddy only while Basil rides (helmets.js)
def GUEST(c):
    return {'lim': [(c.LT('c103') - .5, c.LT('c104') - .2), (c.SC('bay')['t0'], c.SC('bay')['t1']), (c.SC('race')['t0'], c.SC('race')['t1']),
                    (c.SC('ride')['t0'], c.SC('ride')['t1']), (c.LT('e1303') - .8, c.LE('e1303') + .3)]}
def HELMET_OK(c):
    return [(c.MK('rideoff'), c.MK('flap') + 1.0), (c.SC('race')['t0'], c.SC('race')['t1']), (c.SC('ride')['t0'], c.LT('e1101') - .5)]
