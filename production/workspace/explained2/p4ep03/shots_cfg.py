# shots_cfg.py: P4 EP3's director settings for ../kit/plan_shots.py (the shared kit; v2's own plan_shots.py / census.js here are kept for the
# record). v3 (28 Nov 2026): THE CUT-BASED DIRECTOR (the teacher, on the live EP2/EP3: "I do not like the panning camera shots. They are
# terrible... Stop doing that."): every shot a still framing, an instant cut to whoever speaks, at most 2 deliberate moves (MOVES).
# Rebuild: ./prep_v3.sh (camera probe -> cuts -> census -> framings -> bubbles -> checks -> preview, hold and motion checks), then ./run_v3.sh
AUTO = ['cold', 'witness', 'fixcards', 'colour', 'size', 'lcleaf', 'suspects', 'glitch', 'reveal', 'words', 'finish', 'next', 'netveins']
SUBJECT = {}
KEEP = {'lcleaf': [[330, 170, 1530, 930]]}   # the look-closer panel: Heart's shots show all of it
HUDBOX = [[0, 0, 400, 100], [1430, 14, 1905, 116]]   # the logo, the four-face score bar
SHELF_ON = ['colour', 'size', 'lcleaf', 'netveins', 'suspects', 'kwrecap']   # lib.js SHELF_HIDE: the key-word shelf shows only in these
MAXSHOT = 6.5

def LOCK(c):
    return [(c.LT('q812') - .12, c.MK('clr2') - .17, 'the edge trace (full frame, its own cuts: mango edge, mystery-leaf edge, both)'),
            (c.MK('think0') - .1, c.LT('q812') - .12, 'the THINK card (full frame)'),
            (c.MK('freeze') - .05, c.LT('q809') + .1, 'the freeze frame')]

def OV(c):
    """hand-placed STILL framings (v3: the old pushes and racks are cuts between still framings)"""
    l = c.SC('lcleaf'); w = c.SC('words')
    return [
        # the look-closer panel: the whole panel while Heart starts, closer on the leaf blade, Basil beside the panel, the main vein, Momo
        (l['t0'] + .5, c.LT('l602') - .2, (1.0, 960, 540), None, 'the look-closer panel', 'lcleaf'),
        (c.LT('l602') - .2, c.LT('l602') + 3.2, (1.2, 850, 520), None, 'closer on the leaf blade (panel)', 'lcleaf'),
        (c.LT('l602') + 3.2, c.LT('l603') - .2, (1.1, 1180, 560), None, 'Basil beside the panel', 'lcleaf'),
        (c.LT('l604') + 2.4, c.LT('l605') - .2, (1.13, 900, 520), None, 'the main vein (panel)', 'lcleaf'),
        (c.LT('l605') - .2, l['t1'], (1.15, 740, 650), None, 'Momo peeking in', 'lcleaf'),
        # Uncle Lim's one line (g908): a cut to him as he starts and away as GLITCH answers (he is drawn only between those two cuts)
        (c.LT('g908') - .2, c.LT('g908') + 4.74, (1.58, 1300, 730), None, 'Uncle Lim (his one line)', 'glitch'),
        (c.LT('g908') + 4.74, c.LT('g909') - .2, (1.72, 1358, 760), None, 'two-shot GLITCH + Uncle Lim', 'glitch'),
        # the words that earn marks: the card, closer on the read words, then Pip with the card
        (c.LT('m1003') - .2, c.LT('m1003') + 4.2, (1.0, 960, 540), None, 'the words card', 'words'),
        (c.LT('m1003') + 4.2, c.LT('m1003') + 8.2, (1.18, 1070, 410), None, 'closer on the card (the read words)', 'words'),
        (c.LT('m1003') + 8.2, w['t1'], (1.1, 820, 600), None, 'Pip with the card', 'words'),
        # the key-word read-along: the key words, then the buddies cheering
        (c.SC('kwrecap')['t0'] + .3, c.LT('hk_net_veins') - .2, (1.14, 760, 470), None, 'the key words', 'kwrecap'),
        (c.LT('hk_net_veins') - .2, c.SC('kwrecap')['t1'], (1.0, 960, 540), None, 'the buddies cheering', 'kwrecap'),
    ]

# the deliberate camera moves (at most 2 in the episode; kit/motion_check.py counts them). EP3 v3 keeps exactly two, both for the journey
# into the leaf: the camera DIVES into the hibiscus leaf (the journey starts) and PULLS BACK out of it (it ends). Every other move of the base
# staging (the opening push-out from the leaf, the whip pans, the witness push-in, the colour pan, the look-closer pushes...) is now a cut.
def MOVES(c):
    return [(c.MK('shrinkw') - .05, c.SC('dive')['t1'], 'the dive into the leaf (the journey starts)'),
            (c.SC('pullout')['t0'], c.SC('pullout')['t1'], 'the pull-back out of the leaf (the journey ends)')]

def FORCE(c):
    return [c.LT('g908') - .2, c.LT('g909') - .2]   # Uncle Lim comes and goes on these cuts

# kit/staging_check.py: Uncle Lim only for his line g908; no bike in EP3, so no bike helmet at all
def GUEST(c):
    return {'lim': [(c.LT('g908') - .25, c.LT('g909') - .15)]}
def HELMET_OK(c):
    return []
