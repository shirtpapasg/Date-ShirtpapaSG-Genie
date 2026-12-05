# shots_cfg.py: P4 EP2's director settings for ../kit/plan_shots.py. v5 (28 Nov 2026): THE CUT-BASED DIRECTOR (the teacher: "I do not like
# the panning camera shots... Stop doing that."): every shot a still framing, cuts to whoever speaks, at most 2 deliberate moves (MOVES).
# Rebuild: ./prep_v5.sh (camera probe -> cuts -> census -> framings -> bubbles -> checks -> preview, hold and motion checks), then ./run_v5.sh
AUTO = ['cold', 'fixcards', 'water', 'lunch', 'lcparts', 'lcroots', 'system', 'glitch', 'repair', 'wait', 'waitw', 'transport', 'finish', 'words']
SUBJECT = {s: 'chilli' for s in ['cold', 'fixcards', 'water', 'lunch', 'lcparts', 'system', 'repair', 'wait', 'finish', 'glitch']}
# lib.js SHELF_HIDE: the key-word shelf (top right, under the score bar) shows in every other scene
SHELF_ON = ['water', 'lunch', 'lcparts', 'lcroots', 'system', 'glitch', 'repair', 'wait', 'transport', 'kwrecap']
MAXSHOT = 6.5
KEEP = {'lcparts': [[330, 170, 1530, 930]], 'lcroots': [[330, 170, 1530, 930]]}   # the look-closer panel (p2.js PNL2): Heart's shots show all of it

def LOCK(c):
    return [(0, c.MK('hop1') + .45, 'the cold open: the base camera pulls back and Chilli hops in (one take)'),
            (c.MK('press') + .3, c.LT('d506') + .05, 'the freeze-frame (white border, the world stops)'),
            (c.MK('think0') - .15, c.MK('air') - .2, 'the THINK card (full frame)'),
            (c.SC('glitch')['t0'], c.LT('g451') + 2.7, 'GLITCH rolls in and the base camera pulls back (a director move on top made him seem to roll backwards)')]

def FORCE(c):
    return [c.LT('r706') - .2]   # Uncle Lim leaves on this cut (after "Okay, can look already.")

def OV(c):
    """hand-placed STILL framings (v5: the old pushes and pans along the words card are now cuts between still framings)"""
    w0 = c.LT('m903') - .2
    return [
        # the words that earn marks: Momo reads the card (369.5-389.0): close on the first line, Momo with the card, the middle lines,
        # the last lines, then the whole card
        (w0, w0 + 4.6, (1.38, 1150, 370), None, 'close on the words card (the first line)', 'words'),
        (w0 + 4.6, w0 + 9.2, (1.12, 900, 560), None, 'Momo with the card', 'words'),
        (w0 + 9.2, w0 + 13.6, (1.42, 1150, 480), None, 'closer on the card (the middle lines)', 'words'),
        (w0 + 13.6, w0 + 17.0, (1.3, 1140, 590), None, 'the last lines of the card', 'words'),
        (w0 + 17.0, c.SC('words')['t1'], (1.0, 960, 540), None, 'the whole card', 'words'),
        # lunch: after MAKE FOOD has flown to the shelf, Pip ("My lunch only fed the pigeons.") with the leaf card and Chilli
        (c.MK('kw_make_food') + 1.8, c.SC('lunch')['t1'], (1.44, 672, 585), None, 'Pip, Chilli and the leaf card', 'lunch'),
        # the cosy end: FAST crossed out, PROPERLY written on the sign
        (c.MK('sign') - .25, c.MK('clap') - .1, (1.65, 980, 765), None, 'close on the sign (FAST -> PROPERLY)', 'finish'),
        # the key-word read-along: the words are on the screen (fixed); the stage, then Pip and the YOU bubble, then the whole stage
        (c.SC('kwrecap')['t0'] + .25, c.LT('hk_make_food') - .15, (1.0, 960, 540), None, 'the read-along', 'kwrecap'),
        (c.LT('hk_make_food') - .15, c.LT('hk_transport') - .15, (1.58, 610, 695), None, 'Pip and the YOU bubble (say it!)', 'kwrecap'),
        (c.LT('hk_transport') - .15, c.LT('h864') - .1, (1.0, 960, 540), None, 'the whole stage', 'kwrecap'),
        # "Now you know!": the trio getting ready; the base staging's slam takes over on "Ready?"
        (c.SC('nyk')['t0'] + .2, c.LT('h1304a') - .15, (1.54, 1445, 755), None, 'Momo and Basil getting ready (Say it with us!)', 'nyk'),
        (c.LE('h1305') + .2, c.SC('nyk')['t1'] - .05, (1.0, 960, 540), None, '"Now you know!"', 'nyk'),
    ]

# the deliberate camera moves (at most 2 in the episode; kit/motion_check.py counts them). EP2 v5 keeps exactly two, both for the journey
# into the plant: the camera SHRINKS into Chilli's roots (the journey starts) and PULLS BACK out of the plant (it ends). Every other move of
# the base staging (the cold open's pull-back from Chilli, the look-closer pushes, the system push-in...) is now a cut.
def MOVES(c):
    return [(c.MK('shrinkw') - .05, c.SC('waitw')['t1'], 'the shrink into Chilli: the camera dives into the soil (the journey starts)'),
            (c.SC('pullout')['t0'], c.SC('pullout')['t1'], 'the pull-back out of the plant (the journey ends)')]

# kit/staging_check.py: Uncle Lim on screen only for his moments (the repair he does, up to the cut after "Okay, can look already."; his
# "Slowly, slowly lah." in the wait scene); no buddy rides a bike in EP2, so no bike helmet at all
def GUEST(c):
    return {'lim': [(c.SC('repair')['t0'], c.LT('r706') - .2), (c.SC('wait')['t0'], c.MK('weeks'))]}
def HELMET_OK(c):
    return []
