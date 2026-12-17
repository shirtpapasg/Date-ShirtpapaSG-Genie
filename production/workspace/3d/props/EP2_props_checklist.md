# EP2 props checklist (Prompt D)

Updated 5 Dec 2026. Props file: `props/EP2_props_v1.blend` (built by `props/ep2_props.py`), one collection per scene group.
Every prop is an empty `PROP_<name>` with its parts under it. All signs, cards, boards and maps are blank.

Status words: **exists** = already in a set or in the cold open scene; **built** = new, in the props file; **missing** = not made yet.
"PH" = the shape comes from Poly Haven (free, CC0), repainted in the cartoon style.

## Cold open (SET_Garden)

| Prop | Status | Where / note |
|---|---|---|
| Basil's big terracotta flower pot | exists | SET_Garden `basil_pot` |
| Blank sign on a string for Basil's chest | exists + built | in the cold open scene; also `PROP_chest_sign_on_string_blank` |
| Watering can | exists | SET_Garden `watering_can_*` |
| Water drops | built | `PROP_water_drops_x6` |
| NATURE TRAIL DAY banner (blank) on the start arch | exists | SET_Garden `start_arch_banner_blank` |
| 6 arrow signposts | exists | SET_Garden `signpost_1..6` (post + arrow board) |
| Pip's fat nature notebook with drawings poking out | built | `PROP_fat_nature_notebook` (the cold open scene still uses the plain block; swap is the next step) |
| 10 loose drawing pages that can flutter | exists + built | in the cold open scene; also `PROP_loose_drawing_pages_x10` |
| GLITCH's signs (grasshopper, log, red-leaf plant, Basil, 2 more) | exists + built | in the cold open scene; also `PROP_glitch_wrong_signs_x6_blank` |
| Grasshopper on a leaf (own object, can hop) | exists + built | `PROP_grasshopper_on_leaf` |
| Mushroom log | exists | SET_Garden `mushroom_log` + 6 mushrooms |
| Red-leaf plant in a pot | exists + built | `PROP_red_leaf_plant_in_pot` |
| Biscuit | built | `PROP_biscuit` (the inset picture itself stays 2D) |

## Act 1

| Prop | Status | Where / note |
|---|---|---|
| Basil's water bottle | built | `PROP_basil_water_bottle` |
| Rain tree (hero) | exists | SET_Garden `rain_tree_hero_*` |
| Two-column board on legs, SAME / DIFFERENT (blank) | built (PH) | `PROP_board_same_different_blank` |
| 4 big wooden crates with lids, able to slide | built (PH) | `PROP_crate_1_plants` .. `PROP_crate_4_bacteria`; lid is its own object; blank label plate |
| 12 picture cards | built, **pictures missing** | `PROP_picture_cards_x12_blank`: named cards with a blank picture area. The pictures should come from the 2D episode's own card art |
| Pot cut-away of a hibiscus showing the roots | built | `PROP_hibiscus_pot_cutaway_with_roots` |
| Stone table with 4 identical kopi cups | exists | SET_Garden `kopi_table_*`, `kopi_cup_1..4` |
| 4 saucers | built | `PROP_saucers_x4` |
| The cup with a small chip on its rim | built | `PROP_kopi_cup_with_chip_and_saucer` |
| Reading glasses for Uncle Lim | built | `PROP_uncle_lim_reading_glasses` |

## Act break 1 and Act 2

| Prop | Status | Where / note |
|---|---|---|
| Mushroom log, dry and drooping in the sun / perky in the shade | exists | same log; the 6 mushrooms are separate objects, so droop and perk are done in the shot |
| Spray bottle | built (PH) | `PROP_spray_bottle` |
| Big leaf GLITCH holds like an umbrella | built | `PROP_big_leaf_umbrella` |
| Earthworm peeking out of the soil | built | `PROP_earthworm_peeking_from_soil` |
| Dark cupboard, door opens | built (PH) | `PROP_dark_cupboard_with_doors` (two hinged doors, shown open) |
| Pale, thin bean seedling in a pot | built | `PROP_pale_bean_seedling_in_pot` |
| Log with new small mushrooms | built | `PROP_new_small_mushrooms_for_the_log` (to stand on the log) |
| White paper, mushroom cap, ring of brown spore dust | built | `PROP_spore_print_on_white_paper` |
| 2 photo frames side by side | built (PH) | `PROP_photo_frame_1_bean_in_the_dark_blank`, `PROP_photo_frame_2_mushroom_in_the_dark_blank` |
| Ride 1 sets | built | `sets/set7_loginside.py`, `sets/set8_soiltunnel.py` |

## Act break 2 and Act 3

| Prop | Status | Where / note |
|---|---|---|
| TRAIL MAP board with a BACTERIA box that tears off and tapes back | built | `PROP_trail_map_board_with_tear_off_box`; `map_box_bacteria_blank_TEAR_OFF` and 2 tape strips are their own objects |
| Sign in the soil bed, NOTHING LIVING HERE (blank) | built | `PROP_sign_nothing_living_here_blank` |
| Garden scoop of brown soil | built (PH) | `PROP_garden_scoop_of_soil` |
| Magnifier | built (PH) | `PROP_magnifier` |
| Ruler | built | `PROP_ruler` (tick marks only, no numbers) |
| Microscope, blue and white | built (PH) | `PROP_microscope_blue_and_white` |
| Small table | built | `PROP_small_table` |
| Ride 2 set | built | `sets/set9_soilmicro.py` |
| Uncle Lim at the cups | exists | Uncle Lim v6 + kopi table |

## Climax and the end

| Prop | Status | Where / note |
|---|---|---|
| Crowd of families at the trail start; Grandpa Chinchilla waves | **missing** | These are characters. I need your OK and your pictures (or flat cards from the 2D episode) before making them |
| Uncle Lim's mop bucket, upside down | built | `PROP_mop_bucket_upside_down` |
| Moss patch on a stone, with the pale yellow square (separate) | built | `PROP_moss_patch_on_stone_with_pale_square`; `moss_pale_yellow_square` is its own object |
| Pip's big checklist board | built | `PROP_pip_checklist_board` |
| Last sign MOSS / PLANT (blank) | built | `PROP_last_sign_moss_plant_blank` |
| Small map printer | built | `PROP_map_printer` (the map coming out is its own object, hinged at the slot) |
| Stack of printed trail maps (blank, 4 boxes) | built | `PROP_stack_of_printed_trail_maps_blank` |
| 3 big round buttons (LIKE, bell, SUBSCRIBE), blank, pressable | built | `PROP_big_round_button_like_blank`, `..._bell_blank`, `..._subscribe_blank`; each cap `..._cap_PRESS` moves |
| Confetti | built | `PROP_confetti_x40` |
| Blooper: maps each with Basil's face | built, **face missing** | `PROP_blooper_maps_with_face_card_x6_blank`: a blank round card on each map for Basil's painted face |
| Sting: GLITCH's little charging dock | built | `PROP_glitch_charging_dock` (glowing ring) |

## Not modelled, on purpose

Pick board and cards, score bar, clock cards, P3 LOG cards, orange ? marks, BUT WAIT! and NEW IDEA pills, word cards, MISSION COMPLETE stamp: these stay 2D overlays.

## Poly Haven: what was used

Used for the shape, repainted: standing chalkboard, wooden crate, painted cabinet, standing picture frame, cleaner spray bottle, trowel, magnifying glass, vintage microscope.
Downloaded but not used: watering can, clay pot, moss (the set already has cartoon ones), binder notebook (too thin for a "fat" notebook), vintage cabinet.
Poly Haven has nothing for: biscuit, picture cards, map printer, big buttons, mop bucket, charging dock, blank signs. Those are built from simple shapes.
