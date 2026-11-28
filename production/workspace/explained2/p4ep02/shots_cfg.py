# shots_cfg.py: P4 EP2 v4's director settings for ../kit/plan_shots.py (the 10-second rule, teacher 28 Nov 2026). See kit/plan_shots.py.
# Rebuild: ./prep_v4.sh (census of the base staging -> this shot list -> bubbles -> checks -> preview + hold check), then ./run_v4.sh
AUTO = ['cold', 'fixcards', 'water', 'lunch', 'lcparts', 'lcroots', 'system', 'glitch', 'repair', 'wait', 'transport', 'finish', 'words']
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
    w0 = c.LT('m903') - .2
    return [
        # the words that earn marks: Momo reads the card (369.5-389.0); the camera follows the sentence down the card, cuts to the reader
        (w0, w0 + 4.6, (1.35, 1150, 360), (1.42, 1160, 380), 'push-in on the words card (the first line)', 'words'),
        (w0 + 4.6, w0 + 9.2, (1.12, 860, 560), (1.12, 1010, 560), 'pan from Momo across the card', 'words'),
        (w0 + 9.2, w0 + 13.6, (1.4, 1150, 470), (1.46, 1150, 500), 'closer on the card (the middle lines)', 'words'),
        (w0 + 13.6, w0 + 17.0, (1.3, 1080, 600), (1.3, 1200, 580), 'pan along the last lines of the card', 'words'),
        (w0 + 17.0, c.SC('words')['t1'], (1.3, 1150, 560), (1.0, 960, 540), 'the whole card, pulling back', 'words'),
        # lunch: after MAKE FOOD has flown to the shelf, Pip ("My lunch only fed the pigeons.") with the leaf card and Chilli
        (c.MK('kw_make_food') + 1.8, c.SC('lunch')['t1'], (1.4, 686, 590), (1.48, 660, 580), 'Pip, Chilli and the leaf card', 'lunch'),
        # the cosy end: FAST crossed out, PROPERLY written on the sign
        (c.MK('sign') - .25, c.MK('clap') - .1, (1.6, 980, 760), (1.7, 980, 770), 'push-in on the sign (FAST -> PROPERLY)', 'finish'),
        # the key-word read-along: the words are on the screen (fixed); the camera moves on the stage, Pip and the YOU bubble
        (c.SC('kwrecap')['t0'] + .25, c.LT('hk_make_food') - .15, (1.0, 960, 540), (1.1, 960, 520), 'slow push-in on the read-along', 'kwrecap'),
        (c.LT('hk_make_food') - .15, c.LT('hk_transport') - .15, (1.55, 620, 700), (1.62, 600, 690), 'Pip and the YOU bubble (say it!)', 'kwrecap'),
        (c.LT('hk_transport') - .15, c.LT('h864') - .1, (1.14, 960, 560), (1.0, 960, 540), 'pull back to the whole stage', 'kwrecap'),
        # "Now you know!": a slow push-in on the trio while they get ready; the base staging's slam takes over on "Ready?"
        (c.SC('nyk')['t0'] + .2, c.LT('h1304a') - .15, (1.5, 1450, 760), (1.58, 1440, 750), 'Momo and Basil getting ready (Say it with us!)', 'nyk'),
        (c.LE('h1305') + .2, c.SC('nyk')['t1'] - .05, (1.0, 960, 540), (1.18, 960, 470), 'slow push-in on "Now you know!"', 'nyk'),
    ]

# kit/staging_check.py: Uncle Lim on screen only for his moments (the repair he does, up to the cut after "Okay, can look already."; his
# "Slowly, slowly lah." in the wait scene); no buddy rides a bike in EP2, so no bike helmet at all
def GUEST(c):
    return {'lim': [(c.SC('repair')['t0'], c.LT('r706') - .2), (c.SC('wait')['t0'], c.MK('weeks'))]}
def HELMET_OK(c):
    return []
