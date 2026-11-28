# shots_cfg.py: P4 EP1 v3's director settings for ../kit/plan_shots.py (the 10-second rule, teacher 28 Nov 2026). See kit/plan_shots.py.
# Rebuild: ./prep_v3.sh (census of the base staging -> shot list -> bubbles -> checks -> 4 fps preview + hold check), then ./run_v3.sh.
AUTO = ['cold', 'fixcards', 'bell', 'chain', 'brakes', 'runaway', 'race', 'lcbike', 'rchain', 'system', 'inbasil', 'words', 'finish']
SUBJECT = {}
KEEP = {'lcbike': [[330, 170, 1530, 930]], 'inbasil': [[330, 170, 1530, 930]]}   # the look-closer panel: Heart's shots show all of it
SHELF_ON = ['bay', 'bell', 'chain', 'brakes', 'runaway', 'race', 'lcbike', 'interact', 'reverse', 'rchain', 'rbell', 'system', 'inbasil', 'tree', 'kwrecap']
MAXSHOT = 6.5

def LOCK(c):
    return [(0, c.MK('thaw') + 3.4, 'the cold open: tight on Basil, the PAUSED freeze, the pull-back to the three-shot (base camera)'),
            (c.MK('rideoff') - .05, c.MK('flap') + 2.3, 'the ride-off from behind (shot B; base camera) and the round face close-up that follows'),
            (c.SC('runaway')['t0'], c.MK('splash') + .6, 'the runaway: four shots of the rolling bike (base staging)'),
            (c.SC('race')['t0'], c.LT('r702') - .2, "Heart's trailer: three letterbox push-ins (base camera)"),
            (c.MK('think') - .1, c.LT('v1007') - .2, 'the THINK card and its countdown (full frame)')]

def FORCE(c):
    return [c.LT('c104') - .2, c.LE('e1303') + .3]   # Uncle Lim leaves on these cuts (guests.js)

def OV(c):
    w0 = c.LT('w1203') - .2; g = c.MK('racego')
    return [
        # the race, split screen: closer on Basil's half (pedalling, nothing moves), then on Uncle Lim's half for his line
        (g + .15, c.LT('r703') - .25, (2.0, 470, 520), (2.12, 470, 530), "Basil's half of the split screen (close)", 'race'),
        (c.LT('r703') - .25, c.MK('slump') - .1, (1.55, 1330, 560), (1.62, 1320, 560), "Uncle Lim's half (his line)", 'race'),
        # the THINK card's silent countdown: a slow push-in on the question (it was 9 s of the same picture)
        (c.MK('think0') - .8, c.LT('v1007') - .2, (1.0, 960, 540), (1.1, 960, 470), 'slow push-in on the THINK card', 'rchain'),
        # the words that earn marks: Basil reads the card (373.0-384.1); the camera follows the sentence down the card
        (c.SC('words')['t0'] + .05, c.LT('w1202') - .2, (1.0, 960, 540), (1.1, 1060, 500), 'the card flies in (a slow push-in)', 'words'),
        (w0, w0 + 4.0, (1.35, 1150, 360), (1.42, 1160, 380), 'push-in on the words card (the first line)', 'words'),
        (w0 + 4.0, w0 + 8.0, (1.12, 860, 560), (1.12, 1010, 560), 'pan from Basil across the card', 'words'),
        (w0 + 8.0, c.SC('words')['t1'], (1.4, 1150, 470), (1.0, 960, 540), 'closer on the card, then pulling back to it all', 'words'),
        # the key-word read-along: the words are on the screen (fixed); the camera moves on the stage, Pip and the YOU bubble
        (c.SC('kwrecap')['t0'] + .25, c.LT('hk_function') - .15, (1.0, 960, 540), (1.1, 960, 520), 'slow push-in on the read-along', 'kwrecap'),
        (c.LT('hk_function') - .15, c.LT('hk_system') - .15, (1.55, 620, 700), (1.62, 600, 690), 'Pip and the YOU bubble (say it!)', 'kwrecap'),
        (c.LT('hk_system') - .15, c.LT('h864') - .1, (1.14, 960, 560), (1.0, 960, 540), 'pull back to the whole stage', 'kwrecap'),
        # "Now you know!": the trio getting ready, then a slow push-in on the slam
        (c.SC('nyk')['t0'] + .2, c.LT('h1304a') - .15, (1.5, 1450, 760), (1.58, 1440, 750), 'Momo and Basil getting ready (Say it with us!)', 'nyk'),
        (c.LE('h1305') + .2, c.SC('nyk')['t1'] - .05, (1.0, 960, 540), (1.18, 960, 470), 'slow push-in on "Now you know!"', 'nyk'),
    ]

# kit/staging_check.py: Uncle Lim only for his moments (guests.js); a bike helmet on a buddy only while Basil rides (helmets.js)
def GUEST(c):
    return {'lim': [(c.LT('c103') - .5, c.LT('c104') - .2), (c.SC('bay')['t0'], c.SC('bay')['t1']), (c.SC('race')['t0'], c.SC('race')['t1']),
                    (c.SC('ride')['t0'], c.SC('ride')['t1']), (c.LT('e1303') - .8, c.LE('e1303') + .3)]}
def HELMET_OK(c):
    return [(c.MK('rideoff'), c.MK('flap') + 1.0), (c.SC('race')['t0'], c.SC('race')['t1']), (c.SC('ride')['t0'], c.LT('e1101') - .5)]
