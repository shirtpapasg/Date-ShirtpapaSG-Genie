import html, json
E = html.escape
# kind: H human, A animal, C creature, R robot/machine.  method: HF = Higgsfield model, BL = built in Blender (free)
MAIN = [
 ("Dr Shortcut", "H", "HF", "P5 mastermind. P5 EP21, 27, 28; P6 EP12, 25 to 30", "APPROVED 5 Dec 2026",
  "Tall, thin scientist in a white lab coat with a small lightning-bolt badge, navy jumper, grey trousers, brown boots. Round glasses, a sly smile, and wild grey hair that looks like a short circuit.",
  "Built Heart and GLITCH and wanted to launch early; skips tests. Impatient, clever, not cruel. Turns good at the end of P6."),
 ("Dr Hoax", "H", "HF", "P6 mastermind. P6 EP1, 12, 21, 25 to 30", "to design",
  "A polished TV science celebrity, drawn to match Dr Shortcut's build. Bright teal suit, perfect white smile, dark hair with one silver streak, a clip-on microphone, a shiny fake award badge, and a tablet that shows fake graphs.",
  "Fakes tests where Dr Shortcut skipped them. Charming on camera, cold off it. Wants a copy of Heart's trusted voice."),
 ("Heart", "host", "HF", "Voice only until P6 EP30, when she wakes on screen", "needs the teacher's own picture",
  "To be drawn only from the teacher's picture of Heart. Nothing is proposed here.",
  "The host. Careful, warm, never skips a test. Her heartbeat is carried by GLITCH."),
 ("MIRROR", "copy of Heart", "HF", "P6 EP24 to 30", "after Heart is approved",
  "Heart's exact shape, flipped left to right, in cold silver-blue. The smile is too perfect and the eyes never blink out of time. No heartbeat glow; the picture flickers at the edges.",
  "A rogue copy made from Heart's old backups and GLITCH's copied heartbeat. Can only repeat, never explain why."),
 ("Grandpa Chinchilla", "A", "HF", "Adventure S1 EP2 climax: waves at the trail start", "test sheet drawn, awaiting yes or no",
  "An elderly chinchilla in the same fur style as Pip: slightly darker grey, bushy white eyebrows, white whiskers, kind sleepy eyes, a little stooped. Wears nothing, carries nothing.",
  "Pip's grandpa. Gentle and proud."),
 ("Garden show judge 1", "H", "HF", "Adventure S1 EP3: the judges' table", "to design",
  "A kindly older woman in a batik blouse and a wide sun hat, holding a clipboard. Same build style as Dr Shortcut, shorter and rounder.",
  "The head judge. Fair, smiles with her eyes."),
 ("Garden show judge 2", "H", "HF", "Adventure S1 EP3", "to design",
  "A tall, neat man in a polo shirt and long trousers, with a small magnifier on a cord. Greying hair, calm face.",
  "Looks closely at everything before he speaks."),
 ("Garden show judge 3", "H", "HF", "Adventure S1 EP3", "to design",
  "A cheerful young woman in a green garden apron with a hand bell and a pencil behind her ear.",
  "Rings the bell for the judging at 5 p.m."),
]
P5 = [
 (1,"Ever-Young","Forever Lamp","Living things reproduce; the cell is the basic unit of life; characteristics are passed on","The Last Herd: the island's deer have no fawns and their numbers are falling","Radiation","A group keeps its numbers without reproducing","H","HF","A vain showman in a shiny silver suit with a tall quiff, carrying a lamp on a staff. Keeps checking a hand mirror.","silver, lilac"),
 (2,"Myth-Maker","Mix-Up Projector","Fertilisation in human reproduction","The science centre's exhibit is rewritten overnight, just before a school visit","Sabotage","The baby grows in the stomach; many sperms fertilise one egg","H","HF","A storyteller in a patchwork cloak and a film-reel hat, with a small projector strapped to her front. Big, sweeping gestures.","purple, gold"),
 (3,"Buzzkill","Swarms of steel Robo-Bees","Flower parts and pollination","The Silent Orchard: rambutan and durian trees flower but no fruit sets","Famine / drought","Pollen only has to touch the flower somewhere; all flowers are bright","H","HF","A grumpy beekeeper in a black-and-yellow striped boiler suit, mesh hat pushed back, with a magnet-shaped backpack. The Robo-Bees are built free in Blender.","black, yellow"),
 (4,"Quick-Pick","Harvest robot that snips every flower as soon as pollen lands","Fertilisation in plants; compared with humans","Fruit Feud: two kampong farms accuse each other of stealing fruit","Conflict","Pollination is the same as fertilisation","R","BL","A small round orange-and-cream robot on one wheel, with rounded snipper hands, a basket on its back and a hurried screen face. A test sheet already exists.","orange, cream"),
 (5,"Plop","Parent Dome and River Boom","Seed dispersal","The Seed Route: a boom across the river and a dome over the forest stop seeds travelling","Blocked trade route","Dispersal is for germination; seeds grow best beside the parent; a coconut floats because it is light","H","HF","A round, slow man in a green raincoat shaped like a seed pod, with a bucket hat. Sits down on things whenever he can.","leaf green, brown"),
 (6,"Sprout-Blaster","Turbo Germinator","Conditions for germination","Seed-sharing day: a pressure tank that promises instant sprouts overheats","Explosion","Seeds need light to germinate","H","HF","A hyper young inventor in an orange jumpsuit with a belt of pressure gauges and bright lamps on a headband.","orange, white"),
 (7,"Fast-Forward","Skip-Heat Lamps","The flowering plant's whole story; plants that reproduce by spores","Greenhouse Heatwave: the botanic garden's greenhouse overheats and flowers drop","Fire / heatwave","The stages can come in any order; all plants make seeds","H","HF","A jittery woman in a tracksuit printed with fast-forward arrows, a stopwatch on a cord, hair swept back as if by wind.","red, white"),
 (8,"Over-Grow","More-is-More Seeder, spreading lab-made plant C","A new plant moves in","Over-Grow: a fast lab-made vine takes over the nature park","Mutation","More plants together always help each other","C","HF","A leafy vine creature with a round pod head, curly tendril arms and a lab tag marked C on one leaf. Cheeky, not scary.","bright green, pink buds"),
 (9,"Thermo-Tom","Hot-Hand Gauge","Melting, freezing and boiling; melting and boiling points","Seed Bank Thaw: the island seed bank's cold store is tampered with","Sabotage","Temperature keeps rising while ice melts; a hotter flame heats water above 100 °C","H","HF","A cook-like man in a coat that is red on one side and blue on the other, an oven mitt on one hand and an ice mitt on the other, a dial on his hat.","red, blue"),
 (10,"Mister Mist","Fog Cannon and 'leak-stop' wraps","Condensation","Fog Farm: a hill farm in a dry spell gets its water from cold dew plates, which are wrapped up","Famine / drought","Mist is water vapour; drops on a cold can seep through from inside","H","HF","A tall, wispy gentleman in a pale grey suit and top hat, with a scarf like a cloud, pushing a fog cannon on a cart.","pale grey, white"),
 (11,"Soggy Sam","Never-Dry Tarps","Factors affecting the rate of evaporation","After the Flood: a flash flood leaves the community garden waterlogged","Flood","Wind slows drying; folding dries faster; evaporation only happens when water boils","H","HF","A damp man in a dripping yellow raincoat and wellies, folded tarps under one arm.","yellow, blue-grey"),
 (12,"Cloud-Snatcher","Sky Bottle","The water cycle; a clean water catcher","The Sky Bottle: a giant glass dome over the reservoir catches the water that evaporates","Sabotage","Water moves only when it rains; clouds are a gas","H","HF","A sky pirate in a puffy white coat, with a big glass bottle on her back and a long net for catching clouds.","white, sky blue"),
 (13,"Litterbug Lou","Dump-and-Run Drone","Water for life; saving water; water pollution","Litter Tide: litter is dumped in the reservoir every night","Pollution","A little litter makes no difference; a running tap wastes little","C","HF","A round beetle-like character with a bin-lid shell, short limbs and a sideways cap. The drone is built free in Blender.","olive, rust"),
 ("14-15","Patch","A fake update; later Dr Shortcut's voice","Water-carrying tubes and how water moves up a plant (EP14); food-carrying tubes (EP15)","Corrupted: a computer virus spreads through GLITCH and the garden's watering robots","Outbreak, then Conflict","Plants take in water through their leaves; water tubes are only in the stem; food and water travel in the same tube","R","BL","A small see-through blue-green gremlin made of square pixels, with big ears and a stitched patch over one eye. It flickers.","cyan, magenta flicker"),
 (16,"Smog-Hog","Dust Cannon; sells 'Pure-O' oxygen cans","Air is a mixture of gases; the respiratory system","Haze Day: a dusty haze rolls over Sports Day","Pollution","We breathe in only oxygen; air goes straight to the lungs","A","HF","A stout hog in a brown trench coat with a dust mask pushed up on his snout, selling cans from a tray.","brown, dusty orange"),
 (17,"Huff","Breath-Bag Barricade","Inhaled and exhaled air","Breath Panic: at a community-hall concert Huff says the hall is filling with pure carbon dioxide","Explosion","We breathe out only carbon dioxide","H","HF","A puffed-up man in a blue blazer whose cheeks are always full, with paper bags tied to his belt.","blue, cream"),
 (18,"Gill-Bert","Lung-Fish Mutator","How plants, fish and humans take in oxygen","Lung-Fish: the fish farm's pond is being drained","Mutation","Fish breathe with lungs; plants do not take in oxygen","C","HF","A mudskipper-like fish scientist in a lab apron, with a round bowl of water as a helmet.","teal, yellow"),
 (19,"Clot-Bot","Jam-Maker","The circulatory system","The Blocked Loop: the island's ring road is jammed at the central interchange","Blocked trade route","The lungs pump blood; blood goes from the lungs straight to the body","R","BL","A red robot shaped like a traffic cone, with barrier arms and a stop-sign screen face.","red, white"),
 (20,"Pump-King","Tree-Heart Pumps","Transport in plants and in humans compared","Tree-Hearts: pumps drilled into the heritage rain trees flood their roots","Flood","Plant tubes are the same as blood vessels; a plant needs a pump","H","HF","A small king in overalls, with a crown made of pipe fittings and a wrench for a sceptre.","royal blue, brass"),
 (21,"Sit-Down Sid","Guard robot, with the Shadow Giant","Systems working together: heart rate and breathing rate","The Glow on Pulau Pintas: rumours of a 'radiation glow' over a small island","Radiation","Only one body system works at a time; sitting raises the heart rate more","R","BL","A wide guard robot shaped like a sofa, with stubby legs, a sleepy screen face and a cushion on top. The Shadow Giant is a shadow, not a model.","grey, mustard"),
 (22,"Near-Miss","Gap-Gun","Closed and open circuits","Hatchery Blackout: the bird park's incubators go cold","Power outage","A bulb lights if the wire is near enough; a bulb uses up electricity","H","HF","A thin, fidgety woman in electric blue with a gap in her fringe and a gap in her smile, carrying a tool like big tweezers.","electric blue, black"),
 (23,"Shiny","Chrome-look fakes","Electrical conductors and insulators","Port Freeze: the port's crane controls fail and a ship of animal feed waits at sea","Blocked trade route","Shiny things conduct electricity; every non-metal is an insulator","A","HF","A magpie in a chrome-silver waistcoat with mirror sunglasses and pockets full of spoons.","black, white, chrome"),
 (24,"Scribble","Doodle Diagrams","Circuit diagrams","Leaf-Spot: a mould outbreak spreads through the plant nursery on its fans","Outbreak","A circuit diagram must look like the real parts","H","HF","A messy artist in a paint-splashed smock, a pencil behind each ear, hair like a scribble, rolls of paper under one arm.","cream, many paint colours"),
 (25,"Stack-Attack","Stacks batteries any way round","Number of batteries in series","Mega-Beam: a giant floodlight over the nature reserve has an overheating battery pack","Explosion","Batteries work any way round","H","HF","A burly builder in a yellow hard hat, with a tower of batteries on a back frame and mismatched plus and minus badges.","yellow, grey"),
 (26,"Dimmer","Share-the-Glow Wiring","Number of bulbs in series and in parallel","Dim Farm: the vertical farm's grow-lights go dim","Famine / drought","Bulbs in parallel share brightness; more bulbs in series make the circuit stronger","H","HF","A gloomy thin man in a long dark-blue coat, with a dial for a bow tie and a string of tiny bulbs as a scarf.","dark blue, warm yellow"),
]
P6 = [
 (1,"Label-Liar","Zero-Cal Stickers","Living things need energy; plants get it from the sugar they make, animals from food","Zero-Cal: the island's food-aid boxes are swapped for 'energy water'","Famine / drought","Only living things that move need food for energy; a heavier food always has more energy","H","HF","A slick salesman in a checked jacket covered in stickers, a roll of stickers on one arm, a wide grin.","red, yellow"),
 (2,"Shade-Maker","Sun-Stopper Dome","The Sun is the primary source of energy","Sun-Stopper: a dome over the rooftop farm 'to block dangerous rays'","Radiation","Animals get their energy from food, not from the Sun","H","HF","A tall woman in a sun hat as wide as a parasol, dark glasses and a long grey cloak.","grey, black"),
 (3,"Gloss","Shine-On Sprayer (a wax)","Photosynthesis: water, carbon dioxide, light, chlorophyll, tiny openings","Leaf-Gloss: a shiny coating is sprayed on the park's trees 'to keep them clean'","Pollution","Plants get their food from the soil","H","HF","A glamorous stylist with glossy hair, a pink-and-white outfit and a sprayer shaped like a perfume bottle.","pink, white"),
 (4,"Panic Pete","Scare-Cam and a fake test","Sugar stored as starch; the iodine test","Blue-Black Scare: a video claims leaves and potatoes that turn blue-black are 'poisoned'","Conflict","The gas collected as bubbles is carbon dioxide","H","HF","A wide-eyed cameraman in a rumpled shirt, a camera on his shoulder, hair standing up, a megaphone on his belt.","khaki, red"),
 (5,"Night-Shift Nell","Lights-Forever switch","Respiration in plants and animals; photosynthesis and respiration","Night-Lights: floodlights stay on all night in the gardens","Sabotage","Plants get the energy to grow from the soil; plants respire only at night","H","HF","A sleepy security guard in a navy uniform and slippers, with a torch and a big ring of switches on her belt.","navy, yellow"),
 (6,"Rush-Hour Rex","Full-Speed Loader","Kinetic energy, speed and mass","Runaway Freight: overloaded carts race through the depot to the port","Blocked trade route","A heavier toy car always travels further; only speed matters","H","HF","A burly delivery driver in a hi-vis vest and a backwards cap, always leaning forward, with a stopwatch.","hi-vis yellow, orange"),
 (7,"Max Wind","Mega-Winder","Potential energy: gravitational, elastic, chemical","Over-Wound: a giant over-wound catapult net hangs over the durian orchard","Explosion","A fully wound-up toy has kinetic energy before it is released","H","HF","A clockmaker in a striped waistcoat with a springy moustache and a giant wind-up key on his back.","brass, maroon"),
 (8,"Dazzle","Dazzle Rig","Light, sound, heat and electrical energy","The Ray Panic: at the bay festival, speakers warn of 'deadly rays' from the stage lights","Radiation","Light, sound and heat are not energy, they are 'rays' or 'stuff'","H","HF","A pop-star showman in a sequinned jacket and star-shaped glasses, with a speaker-and-lamp rig on wheels.","gold, purple"),
 (9,"Free-Lunch","Forever Box (hiding batteries)","Energy conversion and conversion chains","Free-Lunch: a 'free energy box' needs no fuel, so the island switches its power station off","Power outage","The fan's energy comes from the switch; energy can be made from nothing","H","HF","A smiling fairground huckster in a straw boater and striped blazer, carrying a box tied with a ribbon.","red-and-white stripes"),
 (10,"Loop-Lola","Forever Coaster","Gravitational potential energy and kinetic energy on ramps","Forever Coaster: a 'never-stopping' roller coaster has overheating brakes above dry grassland","Fire / heatwave","A rider can rise back to the starting height by itself; the 'missing' energy just disappears","H","HF","A roller-coaster daredevil in a racing suit with loop stripes and a helmet with a loop on top.","turquoise, orange"),
 (11,"Gas-Bag","Hoard Barrier","Sources of energy: fossil fuels, solar, wind, moving water","Fuel Blockade: a floating barrier blocks the fuel tankers' sea route","Blocked trade route","The energy for a fan comes from the wall socket and nothing further back; fossil fuels are renewable","C","HF","A round, balloon-like man in a tight grey suit who floats a little off the ground, with a fuel can for a briefcase.","grey, green"),
 (12,"Always-On Ollie","Never-Off Clamp","Conserving energy","Always-On: every switch in the estate is clamped ON in a heatwave","Power outage","A fully compressed spring rider has kinetic energy before release; saving energy makes no difference","H","HF","A wired young man in a power-button T-shirt, with headphones and glowing gadgets, a clamp in one hand.","lime, black"),
 (13,"Rope-Trick","Magnet Rope","A force is a push or a pull","Tug-of-Lies: a rigged rope at the inter-school tug-of-war starts a feud","Conflict","A push cannot change an object's shape, only a pull can","H","HF","A stage magician in a cape and top hat, with a coil of rope and a horseshoe-magnet wand.","black, red"),
 (14,"Gate-Crasher","Stuck-Open Wedge","The effects of forces","Flood Gate: in a king-tide storm the canal gates are wedged open","Flood","A moving object slows down and stops by itself, with no force acting","A","HF","A stocky ram with curled horns in a party shirt and a party hat, carrying a big wedge.","cream, party colours"),
 (15,"Lucky-Magnet Mo","Mag-Band","Types of forces; magnetic force acts without contact","Lucky Magnets: 'lucky magnet bands' are sold to stop sniffles and people skip washing hands","Outbreak","Every force needs the objects to touch; magnets stop germs","H","HF","A market-stall seller with trays of bands, lucky charms on her hat and horseshoe-magnet earrings.","green, gold"),
 (16,"Slick","Oil Jet","Frictional force; rough and smooth; water and oil reduce it","Slick: an oil spill in the harbour; oily slipways","Pollution","Friction is always bad and should be removed completely","H","HF","A smooth man in a shiny black suit with slicked-back hair and a small oil-jet backpack. Slides instead of walks.","black, oily rainbow"),
 (17,"Grip-Trick","Gecko Grabber cages; 'gecko gloves'","Friction: useful, a problem, ways to reduce it","Grip-Trick: a 'discovery' of mutant super-grip geckos; lizards are caught all over the estate","Mutation","Friction only ever helps, so more grip is always better","H","HF","A sporty coach in a gecko-logo cap with oversized rough gloves and a chalk bag.","green, grey"),
 (18,"Tide-Turner","Anti-Gravity Dish","Gravitational force acts all the time; tides","Tide-Turner: a machine that will 'switch off gravity' to stop the king tide","Flood","Gravitational force only pulls on an object while it is falling","H","HF","An old sea captain with a white beard, a coat with wave trim and a small satellite dish for a hat.","navy, white"),
 (19,"Weightless Wanda","Space-Seed Capsule","Weight; mass and weight","Space Seeds: seeds grown in space 'gain mutant mass and turn giant'","Mutation","Mass changes from place to place","H","HF","A pretend astronaut in a puffy silver suit, bubble helmet tipped back, walking on tiptoe as if floating, with seed packets.","silver, orange"),
 (20,"Boing","Super-Squash Clamp","Elastic spring force","Boing: the playground spring riders and nest-box poles are over-compressed and clamped","Explosion","A spring only exerts a force once it is released","C","HF","A bouncy jester whose legs are coiled springs, in green and yellow, holding a clamp.","green, yellow"),
 (22,"Clean-Sweep Cora","Rip-It-All Rake robots","What makes up an environment: living things and non-living factors","Garden Blight: a leaf mould spreads in the school eco-garden; a hoax video says pull out every plant","Outbreak","Water only supports fish; an environment is only its living things","H","HF","A neat-freak in a spotless white apron and rubber gloves, hair in a tight bun, holding a rake. The rake robots are built free in Blender.","white, mint"),
 (23,"Sunny-Side Sly","Shade-Shredder","Factors that affect survival","Heat Dome: a heatwave; a hoax says cut the trees down for more sun","Fire / heatwave","More light always means more living things of every kind","A","HF","A sly fox in a flowery shirt and sunglasses, with a small shredder on a strap.","orange, turquoise"),
 (24,"Count-Off","Fake-Census Drone","Organism, population, community; different habitats","Plastic Tide: plastic is dumped in the wetland reserve; a fake census says the wetland is empty","Pollution","A habitat with a low count has no community at all","R","BL","A robot shaped like a clipboard, with an abacus on its chest and a tiny drone that sits on it like a hat.","white, red"),
]
KIND = {"H":"Human","A":"Animal","C":"Creature","R":"Robot or machine","host":"Host","copy of Heart":"Copy of Heart"}
def cost(m): return ("2 to 6 design + 30 to 60 model = 32 to 66" if m=="HF" else "2 to 6 design; built free in Blender")
def vcard(season, v):
    ep,name,gad,topic,crisis,theme,mis,kind,meth,look,pal = v
    return f'''<article class="card"><header><span class="ep">{season} EP{ep}</span><h4>{E(name)}</h4><span class="tag k{kind}">{KIND[kind]}</span><span class="tag m{meth}">{'Higgsfield' if meth=='HF' else 'Blender, free'}</span></header>
<dl><dt>Topic</dt><dd>{E(topic)}</dd><dt>Crisis</dt><dd>{E(crisis)} <span class="theme">{E(theme)}</span></dd><dt>Wrong idea he or she stands for</dt><dd>{E(mis)}</dd><dt>Gadget</dt><dd>{E(gad)}</dd><dt>Proposed look</dt><dd>{E(look)}</dd><dt>Colours</dt><dd>{E(pal)}</dd><dt>Credits</dt><dd>{cost(meth)}</dd></dl></article>'''
def mcard(m):
    name,kind,meth,where,status,look,role = m
    return f'''<article class="card main"><header><h4>{E(name)}</h4><span class="tag k{'H' if kind=='H' else 'A' if kind=='A' else 'C'}">{KIND[kind]}</span><span class="tag st">{E(status)}</span></header>
<dl><dt>Appears in</dt><dd>{E(where)}</dd><dt>Who they are</dt><dd>{E(role)}</dd><dt>Look</dt><dd>{E(look)}</dd><dt>Credits</dt><dd>{cost(meth)}</dd></dl></article>'''
n5hf = sum(1 for v in P5 if v[8]=="HF"); n6hf = sum(1 for v in P6 if v[8]=="HF"); nbl = len(P5)+len(P6)-n5hf-n6hf
allhf = 8 + n5hf + n6hf
lo = 53*2 + allhf*30; hi = 53*6 + allhf*60
SCHED = [
 ("1","5 Dec 2026 to 3 Jan 2027","Main cast (8)","5 to 11 Dec","12 to 18 Dec","19 to 25 Dec","26 to 29 Dec: Adventure EP2","30 Dec to 3 Jan"),
 ("2","4 Jan to 3 Feb 2027","Villains 1: P5 EP1 to 8 (8)","4 to 10 Jan","11 to 17 Jan","18 to 24 Jan","25 to 29 Jan: Adventure EP3","30 Jan to 3 Feb"),
 ("3","4 Feb to 3 Mar 2027","Villains 2: P5 EP9 to 17 (8)","4 to 10 Feb","11 to 17 Feb","18 to 24 Feb","25 to 27 Feb: next episode","27 Feb to 3 Mar"),
 ("4","4 Mar to 3 Apr 2027","Villains 3: P5 EP18 to 26 (9)","4 to 10 Mar","11 to 17 Mar","18 to 24 Mar","25 to 29 Mar: next episode","30 Mar to 3 Apr"),
 ("5","4 Apr to 3 May 2027","Villains 4: P6 EP1 to 8 (8)","4 to 10 Apr","11 to 17 Apr","18 to 24 Apr","25 to 28 Apr: next episode","29 Apr to 3 May"),
 ("6","4 May to 3 Jun 2027","Villains 5: P6 EP9 to 16 (8)","4 to 10 May","11 to 17 May","18 to 24 May","25 to 29 May: next episode","30 May to 3 Jun"),
 ("7","4 Jun to 3 Jul 2027","Villains 6: P6 EP17 to 24 (7)","4 to 10 Jun","11 to 17 Jun","18 to 24 Jun","25 to 28 Jun: next episode","29 Jun to 3 Jul"),
]
rows = "".join(f"<tr><td class='num'>{a}</td><td>{b}</td><td><b>{c}</b></td><td>{d}</td><td>{e}</td><td>{f}</td><td>{g}</td><td>{h}</td></tr>" for a,b,c,d,e,f,g,h in SCHED)
CSS = '''
/* layout: one reading column for the plan, then wide card grids for the cast */
:root{--bg:#f6f8fb;--panel:#ffffff;--ink:#162033;--muted:#55627a;--line:#d7dee9;--accent:#0f6b6f;--accent-soft:#d9efee;--warn:#9a3b12;--warn-soft:#fbe6d8;--ok:#1d6b3a;--ok-soft:#dbf0e2;--blue-soft:#dfe8fb;--violet-soft:#ebe2f8;
--display:"Space Grotesk",system-ui,sans-serif;--body:"Inter",system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0f1620;--panel:#17212e;--ink:#e6ecf5;--muted:#9fb0c6;--line:#2b394b;--accent:#5fd0cf;--accent-soft:#12383a;--warn:#f2a878;--warn-soft:#40261a;--ok:#7fd49c;--ok-soft:#173524;--blue-soft:#1d2c4a;--violet-soft:#2c2342;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0f1620;--panel:#17212e;--ink:#e6ecf5;--muted:#9fb0c6;--line:#2b394b;--accent:#5fd0cf;--accent-soft:#12383a;--warn:#f2a878;--warn-soft:#40261a;--ok:#7fd49c;--ok-soft:#173524;--blue-soft:#1d2c4a;--violet-soft:#2c2342;color-scheme:dark}
body{background:var(--bg);color:var(--ink);font-family:var(--body);font-size:15px;line-height:1.55;padding-block:28px 60px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.wrap{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:34px}
.read{max-width:70ch}
h1{font-family:var(--display);font-size:clamp(28px,5vw,42px);line-height:1.1;margin:0;text-wrap:balance}
h2{font-family:var(--display);font-size:24px;margin:0 0 10px;text-wrap:balance}
h3{font-family:var(--display);font-size:17px;margin:18px 0 6px}
h4{font-family:var(--display);font-size:17px;margin:0;flex:1 1 auto;min-width:0}
.eyebrow{font-family:var(--mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin:0 0 6px}
p{margin:0 0 10px} .muted{color:var(--muted)}
.ask{background:var(--accent-soft);border-left:4px solid var(--accent);padding:12px 14px;border-radius:6px}
.tbl{overflow-x:auto;border:1px solid var(--line);border-radius:8px;background:var(--panel)}
table{border-collapse:collapse;width:100%;font-size:14px;font-variant-numeric:tabular-nums}
th,td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{font-family:var(--mono);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
tr:last-child td{border-bottom:0} td.num{font-family:var(--mono);color:var(--accent);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:14px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px 14px 10px;min-width:0;break-inside:avoid}
.card header{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin-bottom:8px}
.ep{font-family:var(--mono);font-size:12px;color:var(--accent);font-weight:600}
.tag{font-family:var(--mono);font-size:11px;padding:2px 7px;border-radius:999px;background:var(--blue-soft);white-space:nowrap}
.tag.kA{background:var(--ok-soft)} .tag.kC{background:var(--violet-soft)} .tag.kR{background:var(--warn-soft)} .tag.mBL{background:var(--ok-soft);color:var(--ok)} .tag.mHF{background:var(--accent-soft)} .tag.st{background:var(--warn-soft);color:var(--warn)}
dl{margin:0;display:grid;grid-template-columns:1fr;gap:2px}
dt{font-family:var(--mono);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-top:6px}
dd{margin:0} .theme{font-family:var(--mono);font-size:11px;border:1px solid var(--line);border-radius:4px;padding:0 5px;white-space:nowrap}
ol,ul{margin:0 0 10px;padding-left:20px} li{margin-bottom:4px}
nav{display:flex;flex-wrap:wrap;gap:8px} nav a{font-family:var(--mono);font-size:12px;padding:4px 10px;border:1px solid var(--line);border-radius:999px;color:var(--ink);text-decoration:none;background:var(--panel)} nav a:focus-visible{outline:2px solid var(--accent)}
@media print{body{font-size:11px;padding:0} .grid{grid-template-columns:repeat(3,1fr);gap:8px} nav{display:none} .card{padding:8px} h2{break-after:avoid}}
'''
BODY = f'''<title>3D Cast Master Plan</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;600&display=swap">
<style>{CSS}</style>
<div class="wrap">
<section class="read"><p class="eyebrow">TheOneApp 3D · proposal · written 5 Dec 2026</p>
<h1>3D Cast Master Plan</h1>
<p class="muted">Every character still to be made in 3D for Adventure Season 1 and the P5 and P6 story: who they are, what they look like, what each costs, and when each is made.</p>
<p class="ask"><b>What is decided and what is not.</b> Only Dr Shortcut's look is approved. Every other look below is my proposal, taken from the name and gadget in your Crisis Map. Nothing is drawn or modelled until you reply with a start phrase, and nothing is modelled until you approve its design picture.</p>
<nav><a href="#summary">Summary</a><a href="#steps">Steps</a><a href="#schedule">Schedule</a><a href="#credits">Credits</a><a href="#usage">Claude usage</a><a href="#main">Main cast</a><a href="#p5">P5 villains</a><a href="#p6">P6 villains</a><a href="#open">Open points</a></nav></section>

<section id="summary" class="read"><p class="eyebrow">Summary</p><h2>56 characters, 7 months, one batch a month</h2>
<div class="tbl"><table><tr><th>Group</th><th>Characters</th><th>Made by Higgsfield</th><th>Built free in Blender</th></tr>
<tr><td>Main cast (Dr Shortcut, Dr Hoax, Heart, MIRROR, Grandpa Chinchilla, 3 judges)</td><td class="num">8</td><td>8</td><td>0</td></tr>
<tr><td>P5 villains of the week</td><td class="num">{len(P5)}</td><td>{n5hf}</td><td>{len(P5)-n5hf}</td></tr>
<tr><td>P6 villains of the week</td><td class="num">{len(P6)}</td><td>{n6hf}</td><td>{len(P6)-n6hf}</td></tr>
<tr><td><b>All</b></td><td class="num">{8+len(P5)+len(P6)}</td><td>{allhf}</td><td>{nbl}</td></tr></table></div>
<p></p><ul><li>The earlier count of 53 did not include the 3 garden show judges; with them it is 56.</li>
<li>Whole job: about <b>{lo:,} to {hi:,} Higgsfield credits</b> over 7 credit months, with no graphics-card rental counted.</li>
<li>Finish date if every batch starts on time: <b>3 July 2027</b>.</li>
<li>Already in 3D and not counted: Pip, Momo, Basil, GLITCH, Uncle Lim.</li></ul></section>

<section id="steps" class="read"><p class="eyebrow">Steps</p><h2>The six steps every character goes through</h2>
<div class="tbl"><table><tr><th>Step</th><th>What happens</th><th>Who</th><th>Credits</th><th>Start phrase</th></tr>
<tr><td class="num">1</td><td>Design sheet: front, three-quarter, side and back, drawn with the same style references every time</td><td>Nano Banana</td><td>2 a try, up to 3 tries</td><td>Start phrase 1 / Start villains N</td></tr>
<tr><td class="num">2</td><td>You approve the design: one numbered review picture a batch; reply ok or the numbers to redo</td><td><b>You</b></td><td>0</td><td></td></tr>
<tr><td class="num">3</td><td>3D model from the approved sheet (robots and machines are built by hand in Blender instead)</td><td>Higgsfield</td><td>30 a try</td><td>Start phrase 2</td></tr>
<tr><td class="num">4</td><td>Measured checks: one piece, both sides match, stands on the ground, right height on the cast chart</td><td>Script</td><td>0</td><td>Start phrase 2</td></tr>
<tr><td class="num">5</td><td>Skeleton, eye states and blinking, talking mouth, the same way as the buddies; turnaround picture and a short test clip</td><td>Blender</td><td>0</td><td>Start phrase 3</td></tr>
<tr><td class="num">6</td><td>You accept the finished character; it is marked finished in the cast list</td><td><b>You</b></td><td>0</td><td></td></tr></table></div>
<h3>Rules that hold in every batch</h3><ul><li>A start phrase is your OK to spend up to the cap written for it, and no more.</li><li>Renting a graphics card always needs your separate OK.</li><li>The balance is read before every spend; a failed job is reported, never silently repeated.</li><li>150 credits are kept back until the last 5 days of each credit month.</li></ul></section>

<section id="schedule"><p class="eyebrow">Schedule</p><h2>Month by month</h2><p class="muted read">Your credits renew on the 4th, so each credit month runs from the 4th to the 3rd. Each row is one batch.</p>
<div class="tbl"><table><tr><th>Month</th><th>Dates</th><th>Batch</th><th>Designs + your OK</th><th>3D models</th><th>Finish in Blender</th><th>Episode render</th><th>Reserve days</th></tr>{rows}</table></div>
<p class="muted read" style="margin-top:10px">In the reserve days I redo anything that failed, then draw the next batch's design sheets so you can approve them before the new month starts.</p></section>

<section id="credits" class="read"><p class="eyebrow">Higgsfield credits</p><h2>What a month costs</h2>
<div class="tbl"><table><tr><th>Pot</th><th>Expected</th><th>Cap</th><th>Rule</th></tr>
<tr><td>8 design sheets</td><td class="num">32</td><td>48</td><td>2 a try, up to 3 tries each</td></tr>
<tr><td>8 models</td><td class="num">300</td><td>480</td><td>30 a try; a second try only if a model fails its checks</td></tr>
<tr><td>Episode render on a rented card</td><td class="num">about 400</td><td>450</td><td>Estimate only, until the speed test is run. Needs your OK each time</td></tr>
<tr><td>Reserve</td><td class="num">150</td><td>150</td><td>Last 5 days only</td></tr>
<tr><td><b>Month</b></td><td class="num">about 880</td><td>1,000</td><td>The caps add up to more than 1,000, so the budget guard stops spending at the reserve</td></tr></table></div>
<p></p><p>Robots and machines cost only their design sheet, because I build them by hand in Blender. That is {nbl} of the 56.</p>
<p><b>Today's balance is about 9 credits</b>, so month 1 cannot start until the 1,000-credit plan is active.</p></section>

<section id="usage" class="read"><p class="eyebrow">Claude usage</p><h2>Where Claude's usage goes</h2>
<p class="ask">I cannot give token numbers: there is no usage meter inside a session. The table uses one <b>work block</b> as its unit, meaning roughly one hour-long sitting of Fable work. Treat it as a guide to proportion, not a bill. Your real figure is under Settings &gt; Usage in claude.ai.</p>
<div class="tbl"><table><tr><th>Step</th><th>Model</th><th>Per batch of 8</th><th>Why</th></tr>
<tr><td>Writing design prompts, submitting, downloading</td><td>Sonnet helper</td><td class="num">under 1</td><td>Routine</td></tr>
<tr><td>Judging the sheets against the style; review picture</td><td>Fable</td><td class="num">1</td><td>Looking at pictures</td></tr>
<tr><td>Submitting and checking models</td><td>Sonnet helper + script</td><td class="num">under 1</td><td>Checks are measured by script</td></tr>
<tr><td>Skeleton, eyes, mouth for 8 characters</td><td>Fable</td><td class="num">4 to 6</td><td>The heavy step: each character is fitted and looked at</td></tr>
<tr><td>Fixing a model that fails</td><td>Fable</td><td class="num">1 each</td><td>Only when needed</td></tr>
<tr><td><b>Characters, per month</b></td><td></td><td class="num">about 7 to 9</td><td></td></tr>
<tr><td>Building and fixing the scenes of one 13-minute episode</td><td>Fable</td><td class="num">20 to 30</td><td>By far the largest share; about 180 shots to pose, frame and time</td></tr>
<tr><td>The rendering itself</td><td>none</td><td class="num">0</td><td>The machine works while Claude waits</td></tr></table></div>
<p></p><p>So in a month with one episode, the episode uses about three times as much Claude as the eight characters do.</p></section>

<section id="main"><p class="eyebrow">Month 1 · 5 Dec 2026 to 3 Jan 2027</p><h2>Main cast</h2><div class="grid">{"".join(mcard(m) for m in MAIN)}</div></section>
<section id="p5"><p class="eyebrow">Months 2 to 4 · villains made by Dr Shortcut</p><h2>P5 villains of the week</h2><p class="muted read">EP27 and 28 are Dr Shortcut himself. Each villain stands for one wrong idea from the topic and is beaten by the correct science.</p><div class="grid">{"".join(vcard("P5",v) for v in P5)}</div></section>
<section id="p6"><p class="eyebrow">Months 5 to 7 · villains made by Dr Hoax</p><h2>P6 villains of the week</h2><p class="muted read">EP21 is Dr Hoax in person; EP25 to 30 are Dr Hoax, MIRROR and Dr Shortcut.</p><div class="grid">{"".join(vcard("P6",v) for v in P6)}</div></section>

<section id="open" class="read"><p class="eyebrow">Open points</p><h2>What I need from you, and what is not yet proven</h2>
<h3>From you</h3><ol><li>The 1,000-credit plan, before month 1 can start.</li><li>Your own picture of Heart. MIRROR waits for it.</li><li>A yes or no on each proposed look, at the design-sheet stage. Change anything you like: these are first ideas.</li><li>Whether the three judges are as proposed.</li></ol>
<h3>Not yet proven</h3><ul><li>The speed and cost of rendering on a rented graphics card. The test scene is ready and needs about 6 credits and your OK.</li><li>That Nano Banana keeps this style over 50 or more characters. Three tests held; the human came out taller and more realistic than Uncle Lim, and you chose to keep that look.</li><li>The Claude work blocks above are my estimates from this week's work, not measurements.</li><li>Topics and wrong ideas are copied from your Crisis Map of 28 Nov 2026; I have not re-checked them against the textbooks.</li></ul></section>
</div>'''
open('cast_master_plan.html','w').write(BODY)
json.dump({"main":MAIN,"p5":P5,"p6":P6}, open('cast_master_plan.json','w'), indent=1)
# markdown copy for the repo
md = ["# 3D Cast Master Plan (5 Dec 2026, proposal)\n", f"56 characters; about {lo:,} to {hi:,} Higgsfield credits over 7 credit months; finish 3 July 2027 if every batch starts on time. Only Dr Shortcut's look is approved; every other look is a proposal.\n", "## Schedule\n", "| Month | Dates | Batch | Designs + OK | Models | Finish | Episode render | Reserve days |", "|---|---|---|---|---|---|---|---|"]
md += [f"| {a} | {b} | {c} | {d} | {e} | {f} | {g} | {h} |" for a,b,c,d,e,f,g,h in SCHED]
md += ["\n## Main cast\n", "| Character | Appears in | Status | Look | Role |", "|---|---|---|---|---|"] + [f"| {m[0]} | {m[3]} | {m[4]} | {m[5]} | {m[6]} |" for m in MAIN]
for nm, L in (("P5", P5), ("P6", P6)):
    md += [f"\n## {nm} villains\n", "| EP | Villain | Kind | Made by | Topic | Crisis (theme) | Wrong idea | Gadget | Proposed look | Colours |", "|---|---|---|---|---|---|---|---|---|---|"]
    md += [f"| {v[0]} | {v[1]} | {KIND[v[7]]} | {'Higgsfield' if v[8]=='HF' else 'Blender, free'} | {v[3]} | {v[4]} ({v[5]}) | {v[6]} | {v[2]} | {v[9]} | {v[10]} |" for v in L]
open('CAST_MASTER_PLAN.md','w').write("\n".join(md) + "\n")
print(len(P5), len(P6), n5hf, n6hf, nbl, allhf, lo, hi)
