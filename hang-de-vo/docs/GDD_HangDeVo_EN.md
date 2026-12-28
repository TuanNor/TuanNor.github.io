# Hàng Dễ Vỡ (Fragile Goods)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/hang-de-vo](https://tuannor.github.io/hang-de-vo/)

![Chipped Cup boosting across the bubble wrap in The Conveyor Belt](img/bia.jpg)

## 1. Summary

- **What it is:** an arcade racing game. At midnight in a warehouse, porcelain cups, eggs, light bulbs and piggy banks fit themselves with wheels and race in secret on bubble wrap.
- **What the player does:** the car drives itself; you only steer and drift. Popping bubbles gives you air for speed; drift sideways to pop more, then release to boost.
- **Core challenge:** each bubble pops only once. The track runs dry lap by lap, so every lap you have to find your way again.
- **Playable demo:** 30 levels, 6 worlds, 6 bosses, 8 racers, 12 stickers, plus two free-play modes.
- **Target platform:** phone and desktop browsers, single player.

## 2. Introduction

| Item | Details |
| --- | --- |
| Genre | Arcade racing focused on satisfying game feel |
| View | 3D chase camera; on an upright phone it sits higher to show the line ahead |
| Target audience | Casual phone players who want fun in the first minute; racing fans who want to optimise their line |
| Level length | About 1 to 1.5 minutes |
| Reference games | *Mario Kart* (drifting to charge a boost), *Burnout* (ramming rivals is the reward), *Trailblazers* (the road surface changes with the racers) |

**Inspiration.** Everyone has popped bubble wrap and found it hard to stop. In *Trailblazers*, racers paint more boost lanes onto the track. *Hàng Dễ Vỡ* goes the opposite way: boost lanes are everywhere from the start, and every car that passes takes some away.

### Player Fantasy

**You are the object everyone says to handle with care, and you are going flat out.** Bubbles crackle under your wheels, tea sloshes in the cup, one ram shatters a piggy bank. If you break, the pieces fly back, are mended with gold, and you drive on.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
| --- | --- | --- |
| **The track is used up** | Bubbles are both fuel and road surface, first come, first served | If a feature doesn't change which line you choose, it goes to the back of the queue |
| **Satisfying every second** | Something is always popping, drifting, boosting or breaking | If a feature makes players stop to read or calculate mid-race, cut it |
| **Break and keep going** | You lose a beat, not the whole race | If a penalty makes players want to quit, turn it into a chance to recover |

**Not in this game:** guns or attack items, car upgrades bought with money, a numeric health bar. Power comes from your line and your boost.

## 4. Core loop

During a race, the player repeats this chain every few seconds:

```
 Find a line ──► Pop bubbles ──► Drift ──► Boost
    ▲            (gain air)    (charge)      │
    └── the track wears bare, find another ──┘
```

| Step | What the player does | What the player feels |
| --- | --- | --- |
| Find a line | Looks for where the bubbles ahead are still thick | Quick calculation |
| Pop bubbles | Steers over bubbles, filling up with air and speeding up | Good to hear, good to feel |
| Drift | Swings the car sideways through a thick patch to pop wide and charge air | A little daring |
| Boost | Lets go, and the car shoots off, shattering whoever it rams | Explosive |

### Three laps, three feelings

| Lap | Track surface | What the player must do |
| --- | --- | --- |
| First lap | Bubbles intact everywhere | Learn the track and pop to your heart's content |
| Middle lap | The best lines are bare, with bubbles left only in veins | Read the track and choose between a short, bare inside line and a long, full outside one |
| Final lap | A giant roll of bubble wrap drops down and rolls ahead of the leader, covering the whole track again. Music and cars both speed up by 6% | Give it everything |

![The middle lap in The Night Warehouse: the track is down to bare cardboard, with only a few veins of bubbles left](img/vong-giua.jpg)

At the finish, all the remaining bubbles pop in a wave that runs around the track.

## 5. Features and pillars

| Feature | Pillar served | Why |
| --- | --- | --- |
| Bubbles pop once | The track is used up | The same corner is a different problem every lap |
| Glowing bubble veins | The track is used up | Show beginners the good line and give experts something to follow |
| Drift and boost | Satisfying | One action creates both the risk and the reward |
| Shattering rivals | Satisfying | Turns a boost into a memorable moment |
| Gold mending | Break and keep going | Cracks become an advantage, and beautiful |
| Final-lap bubble roll | The track is used up, satisfying | Ends the race on a climax |
| Shipping stickers | The track is used up | Each sticker changes how players read the same surface |

## 6. Systems

### 6.1 Bubbles and air

Air is the only fuel. With none left a car runs at 21.5 m/s, and with a full tank at 31 m/s. Driving over popped patches slowly leaks air.

| Bubble type | How to recognise it | Effect |
| --- | --- | --- |
| Ordinary | Transparent | Gives air |
| Gold | Yellow with a star | Collect 10 to mend one crack |
| Firecracker string | Red with white bands | Touch one end to set off a chain; follow the wave of pops to fill up on air |
| Frozen | Six-sided ice | Only pops if the car has enough speed; gives 1.7 times the air |
| Final-lap wrap | Rainbow sheen | Gives 1.3 times the air |

**Bubble veins.** Once the track has thinned out, stretches that are still thick glow jade green (The Cold Store uses purple to stand out on white). Follow a vein for 1.2 seconds and the car gains 2.8 m/s.

### 6.2 Drift and boost

Drifting turns the car sideways, so its popping trail is wider and longer. The strength of the boost depends on **how many bubbles were popped**, not how long you hold. Drifting over bare patches charges nothing.

| Level | Bubbles to pop while drifting through a thick patch | Extra speed | Boost time |
| --- | --- | --- | --- |
| 1 | About 100 | 9 m/s | 0.5 seconds |
| 2 | About 240 | 11.5 m/s | 1 second |
| 3 | About 400 | 14 m/s | 1.8 seconds |

- Level 2 and 3 boosts also pop a ring of bubbles around the car.
- Chain one drift into another and the next starts partly charged.
- Release on the beat of the music and the boost lasts 1.2 times as long.

![Chipped Cup boosting in The Conveyor Belt](img/phong.jpg)

### 6.3 Collisions, breaking and gold mending

| Situation | Result |
| --- | --- |
| Ramming a rival from behind while boosting | The rival shatters and you gain another boost |
| Ramming from behind while clearly faster | The rival shatters; only in Smash the Goods levels must you be boosting for it to count |
| A light touch | The two cars bump; heavier ones are pushed less |
| Rammed hard, hitting a wall hard, landing hard on a bare patch | One crack |
| Reaching the maximum number of cracks | Shatter, losing 1.35 seconds to be mended |

Each mending leaves a vein of gold on the body. Each gold vein gives 2.5% more speed, up to three, lasting until the end of the race.

**So that nobody breaks unfairly.** Anyone ramming from behind must be announced at least 0.8 seconds ahead by a red arrow on the exact side they are coming from. Without that warning, the ram only bumps and cracks. After being shattered by a ram, the player can't be shattered that way again for 7 seconds.

### 6.4 Jumping and landing

You can't pop bubbles in the air. Land on a thick patch: a whole area pops and pushes you forward. Land on a bare patch: you jolt to a near stop, and a hard fall leaves a crack. Players must look at the landing spot before they jump.

### 6.5 Racing close to rivals

| Action | Reward |
| --- | --- |
| Slipstreaming behind the car ahead (within 16 m) | Air fills up gradually and you go faster |
| Overtaking closely without touching | 20% air at once |
| Dodging an announced ram | Plenty of wind to chase them back |

Those behind have fewer bubbles, so these three rewards keep a comeback possible.

### 6.6 Objects on the track

| Object | Effect |
| --- | --- |
| Cardboard box | Smash through it for a small loss of speed |
| Hard crate | A real obstacle, must be avoided |
| Cardboard ramp, air cushion | Throws the car into the air |
| Conveyor belt | Adds or subtracts speed depending on direction |
| Stamping machine | Slams to the beat, with a warning shadow |
| Sticky tape | Slows you down and prevents drifting |
| Slippery ice | Poor grip, long slides |
| Fans, a tilting truck bed | Push sideways |
| Time gate | Adds time in Rush Delivery levels |

A common convention: helpful objects are round and bright with forward arrows; harmful ones are square and red or striped yellow and black.

### 6.7 Eight racers

Each racer excels at one way of driving. New ones unlock with the total number of stars.

| Racer | Unlocked at | Cracks before breaking | Special trait |
| --- | --- | --- | --- |
| Chipped Cup | 0 stars | 3 | Balanced; a missing chip got it returned to the warehouse three times |
| Egg | 2 stars | 2 | Fastest acceleration, tight corners, fragile |
| Piggy Bank | 5 stars | 4 | Heavy and tough, slow to steer |
| Light Bulb | 9 stars | 2 | Highest top speed, slow acceleration |
| Teapot | 14 stars | 3 | Boost lasts 22% longer |
| Vase | 19 stars | 3 | Long body that sweeps very wide in a drift |
| Lucky Cat | 25 stars | 3 | Nearby gold bubbles pop by themselves |
| Snow Globe | 32 stars | 3 | Charges fastest while drifting |

### 6.8 Twelve stickers

Before each race, the player puts two shipping stickers on the car.

| Sticker | Unlocked at | Gain | In exchange |
| --- | --- | --- | --- |
| LIGHTWEIGHT | 1 star | Much faster acceleration | Thrown far when rammed |
| RUSH DELIVERY | 3 stars | Start with full air | Air leaks faster |
| DOUBLE WRAPPED | 4 stars | Absorbs the first crack for you | Slightly slower |
| EXTRA AIR | 6 stars | Air leaks slowly | Shorter boost |
| QUICK MEND | 8 stars | Mended twice as fast after breaking | – |
| HEAVY GOODS | 10 stars | Even a light touch cracks others | Sluggish acceleration |
| WIDE WHEELS | 12 stars | Wider popping trail | Heavy steering |
| DO NOT TILT | 15 stars | Tilting, wind and ice weakened by more than half | – |
| GOLD MAGNET | 18 stars | Attracts gold bubbles around the car | – |
| DROP SHIPMENT | 22 stars | Landings pop an area one and a half times as large | – |
| FIRECRACKERS | 26 stars | Every boost pops a big ring | – |
| THIS SIDE UP | 30 stars | Long flights, always a soft landing | – |

Stickers without a price are only strong in the type of level they were made for.

![The garage: choosing a racer and applying stickers](img/gara.jpg)

## 7. Progression and difficulty

### 7.1 Six types of level

| Type | Levels | Goal |
| --- | --- | --- |
| Race | 12 | Finish ahead of five rivals |
| Rush Delivery | 3 | Drive alone, passing gates to add time |
| Pop Them All | 3 | Pop the required percentage of bubbles before time runs out |
| Smash the Goods | 3 | Shatter the required number of rivals |
| Don't Spill the Tea | 3 | Finish in time with plenty of tea left in the cup |
| Boss | 6 | Finish ahead of the boss |

Each level has three star conditions. Outside the journey there are also **Stress Relief** (no rivals, no clock, just pop away) and **Today's Order** (a new track every day, with records saved).

### 7.2 The journey of a parcel

Each world has five levels that follow a rhythm: easy, hard, rest, hard, boss. A new rule always appears alone in a safe place first, and only then mixes with earlier ones.

| World | Unlocked at | New rule | Five levels |
| --- | --- | --- | --- |
| 1. The Night Warehouse | 0 stars | Cardboard boxes, ramps, air cushions | Off the Shelf · Pop Every Last One · The Road up the Shelves · Ram Each Other · Boss Piggy Bank |
| 2. The Conveyor Belt | 4 stars | Conveyor belts, stamping machines | Onto the Belt · Express Order · Thud! Thud! Thud! · Don't Spill the Tea · The Tape Machine |
| 3. The Truck Bed | 9 stars | The whole truck bed tilts | Into the Pass · Bump Means Ram · Three Hairpins · Tea on the Pass · The Portable Speaker |
| 4. The Cold Store | 14 stars | Slippery ice, frozen bubbles | The Three-Blade Fan · The Slide · The Snowflake · Ice Breaker · The Frozen Lobster |
| 5. The Cargo Hold | 18 stars | Near weightlessness, crosswinds | Figure Eight · The Runway · A Spring to the Clouds · Leapfrog over the Clouds · The Vacuum Cleaner |
| 6. Gift-Opening Night | 23 stars | Firecracker strings, all earlier rules mixed | The Christmas Tree · Firecracker Bells · The Star · Late-Night Tea Party · The Bowling Ball |

Every track has a memorable shape and asks one question. *The Christmas Tree* is a tree-shaped track that asks: which end of the firecracker string should you light so you can still keep up with it? *The Road up the Shelves* climbs through hairpins and asks: jump the gap or drive around?

### 7.3 Six bosses

Each boss attacks the track surface itself. Attacks land on the beat and are announced two beats ahead. Laps one and two build up, and lap three changes the pattern.

| Boss | Attack | Lap three | How to respond |
| --- | --- | --- | --- |
| Boss Piggy Bank | Sweeps sideways and eats a strip of the track clean | Sweeps across, then back | Stay ahead of the pig's snout |
| The Tape Machine | Lays sticky tape behind it | Two lanes, leaving one gap | Slip through the gap and save your boost |
| The Portable Speaker | Blasts sound waves along the track | Two blasts in a row | Be on bubbles or in the air |
| The Frozen Lobster | Freezes a stretch behind it | Freezes the track ahead too | Keep your speed to break the ice, or get past it |
| The Vacuum Cleaner | Sucks air from nearby cars and swallows bubbles | Sneezes when full, spraying back fresh bubbles mixed with gold | Boost to escape, then collect what it sprays |
| The Bowling Ball | Aims, then charges straight; one touch shatters you | Rolls in zigzags | Watch the red arrow and swerve to the other side |

The first five bosses can be stunned by ramming them during a boost, and they drop gold. The Bowling Ball can't: the final boss is the only thing in the game that doesn't know how to break.

### 7.4 Test results on the playable demo

The figures below were measured by bot drivers, 24 runs per level; they are simulated, not from real players. The "beginner" driver reacts slowly with shaky hands, the "skilled" driver looks far ahead and knows how to charge a boost, and the "blindfolded" one weaves evenly from side to side without looking at the track.

| What had to be proven | Result |
| --- | --- |
| Beginners get into the game easily | At least one star in 93% of runs in worlds 1 and 2 |
| It gets harder later on | That figure is 76% in worlds 5 and 6 |
| Reading the track must be worth it | Total stars out of 90: blindfolded 34, skilled 63 |
| The final boss is hard but fair | Beginner wins 46%, skilled wins 92% |
| Three stars are possible in every level | The skilled driver has earned three stars in all 30 levels |

## 8. Art and audio

### 8.1 Visual rules

- **The player is only as big as a teacup.** Crates, the cat and the Christmas tree are all gigantic.
- **The track surface is the main character.** Unpopped bubbles are clear and catch the light; popped ones are wrinkled and dark, and the difference shows even from far away.
- **Differences in both colour and shape.** Bubble types and track objects never differ by colour alone.
- **Porcelain must look like porcelain.** Chipped Cup wears a blue-and-white glaze in the style of Vietnamese ceramics. Cracks gradually appear in the glaze and, once mended, become bright gold veins.
- **Silhouettes recognisable at once.** Each racer has one moving detail: tea sloshes, the bulb brightens with speed, the cat waves faster and faster.

### 8.2 The intent of each world

Players see these ideas in the scenery; the game doesn't explain them in words.

| World | Colours | What the player sees | Intent |
| --- | --- | --- | --- |
| The Night Warehouse | Teal, yellow lamps | Tightly wrapped goods tagged "in stock for 10 years", a stopped clock | Lying still inside the wrapping is safe, but it takes you nowhere |
| The Conveyor Belt | Orange, graphite | Every box is stamped GRADE 2, and each slides towards a different city | The stamp doesn't decide where you go |
| The Truck Bed | Dusk purple | Boxes strapped together stay upright, boxes standing alone fall | Everyone tilts on a bumpy road; don't fall alone |
| The Cold Store | White, ice blue | Objects trapped in ice, one block already split open and empty | A wrapping kept too long freezes, and only enough speed breaks it |
| The Cargo Hold | Dawn pink | A spinning compass, luggage tags with no destination | The moment you feel lightest is also when it's easiest to get lost |
| Gift-Opening Night | Red, gold, pine green | Gifts with perfect bows pushed to the edges, the light on a cup mended with gold | The one chosen isn't the most intact |

A cat travels through all six worlds: asleep in a box, stamped, sitting on a suitcase, shivering with cold, floating in the air, then home by the fireplace. Within each world, the five levels take place at five different times, each with its own light.

![The Cold Store, level The Snowflake](img/kho-lanh.jpg)

![Gift-Opening Night, level The Christmas Tree](img/dem-mo-qua.jpg)

### 8.3 Visual effects (VFX)

| Effect | When | Purpose |
| --- | --- | --- |
| Flying bits of plastic, small puffs of air | Popping bubbles | Constant feedback for the main action |
| Charged air changes colour and shape over three levels | Drifting | Tells you when to release |
| A jet of air, a shockwave ring | Boosting | Makes the power visible |
| Fragments to match the material, with tea, coins or petals | Shattering | Each racer breaks in its own way |
| Pieces fly back, gold veins flash | Mending | Turns failure into a beautiful moment |
| A wave of pops around the track, confetti on the beat | Finishing | The final reward of the race |

### 8.4 Music

Nine tracks, each in a genre chosen to suit its place. All of them hide the same six-note phrase of Chipped Cup. The phrase is missing one beat, just as the cup's rim is missing a chip, and the sound of a porcelain bowl fills exactly that gap. Only in the chorus and the final-lap boss track does the phrase close in full.

| Track | BPM | Genre |
| --- | --- | --- |
| Main menu | 92 | Unhurried jazz with teacups tapping the beat |
| The Night Warehouse | 124 | Nu-disco led by marimba |
| The Conveyor Belt | 120 | Breakbeat with ska horns |
| The Truck Bed | 140 | Vietnamese coach music: flute, đàn nguyệt (moon lute), đàn tranh (zither), đàn bầu (monochord), truck horns |
| The Cold Store | 172 | Crystal-clear drum and bass, celesta, glasses |
| The Cargo Hold | 126 | Bossa with disco, flute and whistling |
| Gift-Opening Night | 156 | Eurobeat, strings, bells |
| Boss, before the final lap | 150 | Tango, accordion and violin chasing each other |
| Boss, final lap | 150 | A samba parade drummed on crates, bottles and cups |

Music is part of the rules: the stamping machine, boss attacks and the reward for releasing on the beat all run on the rhythm of the track.

### 8.5 Sound effects (SFX)

| Group | Sound |
| --- | --- |
| Bubbles | Crisp pops that thicken with the number of bubbles; long chains add notes climbing in the key of the track |
| Track surface | Rolling on bubble wrap crackles, while bare cardboard is dry and sparse: your ears know too when you are on the wrong line |
| Breaking and mending | A different breaking sound for each material; gold mending sounds warm |
| Interface | Tearing a slip, sticking a label, stamping |

## 9. Player guidance

The game teaches by doing, one thing at a time. One tap on the title screen leads straight into the first level.

| When | What the game does |
| --- | --- |
| First level | Three steps: steer, roll over bubbles for air, drift and release to boost. Each step waits until the last one is done, and can be skipped at any time |
| The whole first level | Nobody can shatter the player |
| First bubble vein | One line pointing straight at the glowing trail |
| Entering a new world | A short picture card introduces the new rule while the race waits |
| First time meeting a boss | A card introduces the boss's attack |
| A failed ram in Smash the Goods | An immediate reminder: you must be boosting to shatter someone |
| Losing a level | The result slip suggests exactly one thing to try |

Instructions adapt to the device: finger, keys or gamepad. Steering assist helps the car take most corners by itself and can be switched off once you are used to it.

## 10. Controls and UI

| Action | Phone | Keyboard | Gamepad |
| --- | --- | --- | --- |
| Steer | Drag a finger left or right | ← → or A D | Left stick |
| Drift | Drag all the way and hold, or add a second finger | Hold Space or Shift | Hold A |
| Boost | Lift your finger | Release the key | Release A |
| Pause | Button in the top corner | Esc or P | Start |

**The interface is a waybill.** The map is the parcel's shipping route, level slips have barcodes and tear lines, and results are stamped: "Delivered" for a win, "Returned to warehouse" for a loss.

![The waybill map and a level slip](img/van-don.jpg)

**During a race**, information sits along the top edge to leave room for fingers: position, lap, minimap, level goal. Air is a strip of bubbles that gradually fills up.

## 11. Scope

| Item | Playable demo |
| --- | --- |
| Journey | 30 levels, 6 worlds, 6 bosses, with an ending |
| Free play | Stress Relief, Today's Order |
| Racers and stickers | 8 racers, 12 stickers |
| Music | 9 tracks |
| Language | Vietnamese |
| Platform | Phone browsers (upright and sideways) and desktop browsers, playable offline |
| Out of scope | Multiplayer, in-game purchases, ads |

### The ending

After beating The Bowling Ball, the cup rolls home beneath the Christmas tree, carrying the gold veins of its last race. The lights on the tree slowly come on. The final slip reads: *"Chipped once, broken a few times, still the most beautiful thing under the tree."* Players who finish without breaking even once will read a different line.

Throughout the game, players pop the very wrapping that protects them in order to go faster, break, and are mended. The ending answers the question raised on the very first shelf: something that was once returned still has a place to come home to.

## 12. Glossary

| Term | Meaning |
| --- | --- |
| Air | Fuel gained by popping bubbles; determines speed |
| Vein | A stretch still thick with bubbles when everything around it is bare |
| Boost | The burst of speed on releasing a drift |
| Gold mending | Being put back together after breaking, leaving gold veins on the body |
| Sticker | A label that changes how you drive; two are chosen for each race |
