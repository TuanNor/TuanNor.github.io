# Ợ! (Burp! Big Fish Eat Little Fish)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/o-ca-lon-nuot-ca-be](https://tuannor.github.io/o-ca-lon-nuot-ca-be/)

![Dragon holds Elephant, Elephant holds Pig, and so on inwards. At the very centre sits Tép Riu.](img/bia.jpg)

## 1. Summary

- **What it is:** a combo-building puzzle game. You are Tép Riu, the tiniest shrimp in the river, stuck in a fish's belly. The only way out is to make that fish burp.
- **What the player does:** yanks tails hanging down the throat so that animals drop into the belly, lets big ones swallow small ones into a nest, then presses BURP.
- **Core challenge:** each belly doubles everything inside it, and multiplies more when the sizes fit exactly. Pulls and space are both limited, so you must always choose between swallowing now and waiting for the right size.
- **Playable demo:** 9 hosts, 34 species to pull, 25 treasures, 40 puzzle positions and one endless mode.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Puzzle, combo building; every trip is different, and losing means starting over |
| View | 2D, looking straight into the host's belly |
| Target audience | People who like discovering their own combos in short runs; a general audience drawn to quirky art |
| Trip length | Aimed at 12–20 minutes; stop at any time and pick up where you left off |
| Reference games | *Balatro* (build your own combo to chase a rising target), *Patrick's Parabox* (things inside other things) |

**Inspiration.** Everyone knows the saying "big fish eat little fish", and it is usually told from the big fish's side. The game retells it from the side of the smallest one. The imagery comes from Đông Hồ folk woodblock prints: flat areas of colour, thick charcoal lines, shell-coated paper.

**What sets it apart.** Here a combo isn't a row of cards but a shape you can see: a belly in a belly in a belly. Look at the outermost animal and you can read the whole calculation.

### Player Fantasy

**You are the smallest one, and precisely because you are the smallest and the deepest, you are multiplied the most.** You build a clever nest with your own hands, press the button, and hear it burp until the whole screen shakes.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Nesting is power** | Points are born from the shape of a belly inside a belly | If a feature doesn't make players rethink how they nest, cut it |
| **You only know it once you pull its tail** | The fun of opening a present, but each species has its own tail, so the more you play the better you guess | If players learn nothing from a random reward, cut it |
| **Funny first, maths second** | People who don't understand the score still have fun | If an onlooker doesn't laugh within ten seconds, redo it |

**Not in this game:** real-money purchases, countdown timers, rewards that force daily returns; gore or digestion, since everyone inside a belly stays perfectly healthy and yawns at length.

## 4. Core loop

```
 Pull a tail ──► An animal drops in ──► Big ones swallow small ──► BURP! ──► Strong enough: out
      ▲                                              │                  │
      └────────── pulls left, wait for a fit ◄───────┴── not enough ◄───┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Pull a tail | Picks one of three tails, for one pull | Excited, guessing and second-guessing |
| Nest | Drops a small animal into a big one; costs no pulls and can be undone | Calculating, greedy for one more layer |
| Burp | Presses the button and watches each belly multiply | Holds their breath, then feels smug |
| Escape | Flies out of the host's mouth shouting "FREEDOM!" | Relieved for exactly one second |
| Swallowed again | That fish turns out to be inside something bigger | Bursts out laughing, wants another go |

Out of pulls, with nothing left to nest and still not enough power, Tép leaves by the **back way**. End of the trip.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Perfect fit and full belly | Nesting is power | The same animals nested differently give very different scores |
| Each host has its own rule | Nesting is power | Forces players to drop old nesting habits and find new ones |
| The Tail Book | You only know it once you pull its tail | Turns luck into knowledge that is kept across all trips |
| The Treasure Toad | You only know it once you pull its tail | Opening presents with the right to stop, and the odds of losing written on the button |
| Burps shown from the inside out | Funny first, maths second | Both a reward and an explanation of the score |
| The back way | Funny first, maths second | Even losing is a joke |

## 6. Systems

### 6.1 Pulling tails

- Three tails hang down the throat. Pull one and an animal drops into the belly, using up one pull.
- For a species never met before, the tag on the tail shows a question mark. After that it shows its name and size.
- **Golden tail:** a VIP guest who stays for one level only. Each tail has a 5% chance of being golden from the second host on, and staying long enough in a level guarantees one.
- **Already fed:** some animals drop in with another one already in their belly. The sign is a trembling tail.
- **Tickle the throat:** twice per level, swap all three tails. Golden tails stay.
- **Elephant head, mouse tail** (a Vietnamese saying): the Elephant's tail looks exactly like the Mouse's. Even players who know every tail still get a surprise now and then.

### 6.2 Swallowing and releasing

- A bigger animal can swallow a smaller one as long as there is room in its belly. Each has its own **capacity**.
- Swallowing costs no pulls and can be undone until the next pull or burp. Players can experiment freely before they decide.
- The host's belly has a fixed number of **spaces**. When they are full a new animal has nowhere to drop, so swallowing is also a way to clear space.

### 6.3 Burp power

Calculated from the inside out, once for each belly:

> **Burp power of a belly = (its own gas + burp power of everything inside) × multiplier**

| Condition of the belly | Multiplier |
|---|---|
| Something is inside | ×2 |
| **Perfect fit:** exactly 1 size bigger than the one inside | adds 1 |
| **Full belly:** filled to capacity | adds 1 |
| Knacks and treasures | add varying amounts, and a few double the entire burp |

**Example.** The same four animals: Tép (2 gas), Tadpole (size 1, 2 gas), Perch (size 2, 3 gas), Frog (size 3, 4 gas).

| Nesting | Calculation | Burp power |
|---|---|---|
| Stuff all three into the Frog | (4 + 2 + 2 + 3) × 4 | **44** |
| Tép into the Tadpole, into the Perch, into the Frog | (2 + 2) × 4 = 16; (3 + 16) × 3 = 57; (4 + 57) × 3 | **183** |

Only a nest with Tép inside can burp. If a burp isn't strong enough, the points are kept, the whole nest flies out, and Tép drops back into the belly to build a new one with the pulls that are left.

### 6.4 The burp

This is the moment the whole game builds up to. Press BURP and the camera dives right to the centre, where Tép sits looking fed up, then backs out one belly at a time. With each layer the gas is added, the multiplier stamp slams down, and the pitch climbs. At the outermost layer there is a beat of silence, then **BURP**. Players watch their reward and see with their own eyes where the score came from. A tap fast-forwards the scene, and its speed can be changed in the settings.

![Pressing BURP: the camera starts with Tép at the centre, backs out through each belly, and burps at the last one.](img/tieng-o.jpg)

### 6.5 The animals

Each animal has a size, gas, capacity and one knack short enough to remember after a single reading. 22 species are available from the start, and the rest unlock over time.

#### Common

| Animal | Size | Gas | Holds | Knack |
|---|---|---|---|---|
| Tadpole | 1 | 2 | 1 | None, just for nesting |
| Ant | 1 | 1 | 1 | +3 gas for each other Ant in the same belly. |
| Perch | 2 | 3 | 2 | None, just for nesting |
| Gecko | 2 | 3 | 1 | The first pull only breaks off its tail and costs nothing. |
| Frog | 3 | 4 | 3 | None, just for nesting |
| Mouse | 3 | 4 | 2 | +8 gas when alone in a belly. |
| Snake | 4 | 4 | 1 | Can swallow its own size, or 1 size bigger. |
| Hen | 4 | 5 | 3 | Every 3 pulls, lays 1 Egg in its own belly if there is room. |
| Pig | 5 | 6 | 3 | With anyone inside, +2 gas on every pull. |

#### Uncommon

| Animal | Size | Gas | Holds | Knack |
|---|---|---|---|---|
| Firefly | 1 | 1 | 1 | +1 gas for each belly wrapped around it. |
| Mosquito | 1 | 1 | 1 | Sucks all the gas out of whoever's belly it enters. |
| Crab | 2 | 2 | 1 | Pinch: each Crab adds 1 to the multiplier of the belly holding it. |
| Snail | 2 | 2 | 1 | Carries its home: the shell doubles once more. |
| Pufferfish | 2 | 3 | 1 | Puffs up: whatever belly it is in counts as full. |
| Carp | 3 | 3 | 2 | Burped out from within 5 bellies or more, it becomes a Dragon. |
| Cat | 4 | 4 | 2 | Cats are liquid: a perfect fit in any belly, with anyone inside. |
| Eel | 4 | 3 | 1 | Slippery: slides back into the belly after a burp, 1 size smaller each time. |
| Fox | 4 | 4 | 2 | Borrowed might: adds 3 to the multiplier if swallowed by someone 3 sizes bigger or more. |
| Rescue Dog | 5 | 5 | 2 | Adds 4 to the multiplier when holding Tép directly. |
| Pelican | 6 | 7 | 6 | A pouch for six: adds 1 to the multiplier for every 2 animals in it. |
| Python | 6 | 7 | 1 | Squeeze: adds 1 to the multiplier for every 2 bellies from itself inwards. |
| Crocodile | 7 | 10 | 4 | Drops in with 1 Pebble already in its belly. |

#### Rare

| Animal | Size | Gas | Holds | Knack |
|---|---|---|---|---|
| Bullfrog | 3 | 4 | 2 | Swells by 1 size and adds 1 to the multiplier for everyone it swallows. |
| Purple Toad | 3 | 3 | 2 | Gives 3 extra pulls when burped out, once per level. |
| Myna | 4 | 3 | 1 | Mimic: the highest scorer in the same belly counts once more. |
| Monkey | 5 | 5 | 2 | Copycat: adds the biggest multiplier among those it has swallowed. |
| Ox | 6 | 9 | 3 | Chews the cud: everything in its belly counts twice. |
| Tiger | 7 | 12 | 2 | King of the forest: adds 3 to the multiplier if nobody is outside the nest. |
| Elephant | 8 | 16 | 4 | Elephant head, mouse tail: from the tail you would swear it was a Mouse. |
| Whale | 8 | 14 | 6 | On dropping in, sucks up every size 1 and 2 animal lying around, adding 1 to the multiplier for each. |

#### Legendary

| Animal | Size | Gas | Holds | Knack |
|---|---|---|---|---|
| Dragon | 9 | 25 | 3 | Adds 1 to the multiplier for each different species in its belly. |
| Tỳ Hưu (a mythical wealth beast) | 9 | 5 | bottomless | Eats and never lets go: the gas of what it eats goes to Tép for the whole trip. |
| Ouroboros | 9 | 9 | 1 | Swallows itself too: its multiplier is multiplied by itself, so ×3 becomes ×9. |
| Thao Thiết (a mythical glutton) | 9 | 12 | 9 | On dropping in, swallows everyone lying around and nests them from smallest to biggest. |

### 6.6 Menus and nesting styles

The **menu** is the list of animals that will drop in over the whole trip. Players choose one at the start, then add and remove animals at the market. Countryside is available from the start, and the other three unlock over time.

| Menu | Suggested style | Starting treasure |
|---|---|---|
| Countryside | Every size from tiny to medium, easy to nest for perfect fits. | Napkin |
| Deep Burrow | All tight bellies: one animal each, nest very deep. | Tight Shirt |
| Ant Nest | Lots of small animals, stuff the whole crowd into one belly. | Family Tree |
| Toad Pond | Small burps, many burps, each stronger than the last. | Fizzy Water |

There are six nesting styles, each relying on a different group of animals and treasures:

| Style | How it wins | Animals and treasures that suit it |
|---|---|---|
| Deep nest | Many layers, one animal per belly | Snake, Eel, Python, Firefly; Tape Measure, Tight Shirt, Ladder |
| Whole crowd | Few layers, each belly packed | Ant, Pelican, Whale; Elastic Trousers, Feast Tray, Queen Ant |
| Fermenting | Nest early, then leave it for the gas to grow | Pig, Hen; Rice Wine Yeast, Hourglass |
| Burp chains | Many small burps, each stronger than the last | Purple Toad, Eel; Fizzy Water, Napkin, Mint |
| Mimicry | One strong animal counted many times | Myna, Monkey, Ox, Ouroboros |
| Raising Tép | Pour all the gas into the one at the centre | Rescue Dog, Mosquito, Tỳ Hưu; Rice Ball, Golden Scale, Mirror |

### 6.7 Three seconds of freedom

Between two bellies, Tép gets exactly "three seconds" outside. The next mouth is already open and waits very politely, with no timer. There is a market here, where you spend **scales**.

| Stall | What it sells |
|---|---|
| Travel companions | Three animals to invite onto the menu |
| Treasures | Two items that work for the whole trip; the bag holds up to 5 |
| Kitchen jobs | Two jobs, each permanently changing one animal on the menu |
| Eat a chilli | Scales right away, in exchange for a harder next level |
| The Treasure Toad | Pay 3 scales to poke the toad's belly. Take what it burps out, or stuff it back and poke again for something rarer |

Scales are earned on escaping: 4 per host, plus 2 for a boss; 1 for each unused pull, up to 5; and up to 5 more for burping far beyond the target. Playing efficiently and playing powerfully are both rewarded.

**The Treasure Toad** has four tiers of gifts. Poke again and the toad may swallow the item you are holding, with the odds written on the button: 20%, 35%, then 50%.

| Kitchen job | Price | Effect |
|---|---|---|
| Nourish | 3 | One animal gains +4 gas. |
| Day Off | 3 | Removes one animal from the menu. |
| Duplicate | 5 | Adds an identical animal to the menu. |
| Fasting | 3 | One animal becomes 1 size smaller (the smallest is size 1). |
| Fatten Up | 4 | One animal becomes 1 size bigger (the biggest is size 9). |
| Stretch the Belly | 4 | One animal's belly holds 1 more. |
| Stitch the Belly | 3 | One animal's belly holds 1 fewer, so it fills up more easily. |

| Chilli | You get at once | In exchange |
|---|---|---|
| Sky-Pointing Chilli | 5 scales | 2 fewer pulls in the next level. |
| Bird's Eye Chilli | 5 scales | The next level needs one and a half times the burp power. |
| Bell Pepper | 4 scales | 1 fewer space in the next level. |
| Siamese Chilli | 3 scales | No tickling the throat in the next level. |
| Chilli Powder | 3 scales | Stinging eyes in the next level: tails have no names. |

![Three seconds of freedom: the market in front of the next host's mouth, and the Treasure Toad.](img/cho.jpg)

### 6.8 Treasures

| Treasure | Price | Effect |
|---|---|---|
| Rice Ball | 3 | Tép +6 gas. |
| Chicken Feather | 3 | Tickle the throat 2 more times per level. |
| Elastic Trousers | 4 | Bellies that hold 2 or more hold 1 more. |
| Napkin | 4 | 1 extra pull after each burp (up to 4 per level). |
| Swim Ring | 4 | Tép has a private spot on the ring and takes up nobody's space. |
| Tin Can | 4 | Each unused pull gives 1 extra scale. |
| Appendix | 5 | 1 more space in the stomach. |
| Gloves | 5 | 1 in every 4 pulls is free. |
| Mint | 6 | The first burp of each level is twice as strong. |
| Family Tree | 4 | +3 gas for each animal with a relative of its own species in the nest. |
| Golden Scale | 4 | Tép +2 gas for every 4 scales kept in the bag. |
| Starving | 4 | +3 gas for anyone swallowed on an empty belly. |
| Torch | 5 | Shows which tail is holding what. Already-fed animals also turn up more often. |
| Mirror | 5 | The belly holding Tép directly has its multiplier doubled. |
| Queen Ant | 5 | Start each level with 1 Ant; gain 1 more every 4 pulls. |
| Tape Measure | 6 | A perfect fit adds 2 to the multiplier instead of 1. |
| Tight Shirt | 6 | Bellies with exactly 1 animal add 1 to the multiplier. |
| Feast Tray | 6 | Full belly: adds as much to the multiplier as there are animals inside. |
| Rice Wine Yeast | 6 | On each pull, everyone currently swallowed gains +1 gas. |
| Fizzy Water | 6 | Within a level, the second burp is doubled, the third tripled… |
| Five-Fruit Tray | 6 | A nest with no repeated species burps twice as hard. |
| Crooked Tooth | 6 | A nest with an animal of size 7 or more burps twice as hard. |
| Golden Hook | 7 | Always start a level with 1 golden tail. |
| Hourglass | 7 | The longer Tép stays in a nest, the stronger the burp: +20% per pull. |
| Ladder | 8 | If 4 layers in a row outwards from Tép are perfect fits, the burp is twice as strong. |

### 6.9 The Tail Book

The book records every tail pulled, treasure used, host escaped and record set. It is kept when you lose. 25 new animals, treasures and menus unlock through concrete deeds such as "burp a nest 5 layers deep" or "escape a level with 5 pulls to spare". Each milestone is a hint: try nesting like this.

## 7. Progression and difficulty

### 7.1 Nine hosts

The first host has no tricks; from the second on, each belly has a rule of its own. The whole trip has 114 pulls.

| # | Host | Spaces | Pulls | Burp power needed | Its own rule | What players learn |
|---|---|---|---|---|---|---|
| 1 | Paradise Fish | 5 | 8 | 60 | A gentle belly with no tricks. Nest to your heart's content. | Nesting multiplies, and a perfect fit multiplies more |
| 2 | Frog | 6 | 10 | 250 | Sticky tongue: every 3 pulls it snaps up 1 more small animal. | Space is precious; extra animals are a gift or rubbish, depending on you |
| 3 | Snake | 6 | 10 | 500 | Tube belly: you can only swallow a direct neighbour. New animals can squeeze in anywhere. | The order they drop in is a puzzle too |
| 4 | Owl | 6 | 11 | 3,600 | Pitch dark: tails have no names. Everybody tends to snack before dropping in. | Whether you really know every tail by heart |
| 5 | Golden Ox (boss) | 8 | 15 | 20,000 | 1 space closes every 2 pulls, and someone gets thrown out when it's too tight. A burp opens them all. | Sometimes you have to accept an early burp |
| 6 | Crocodile | 6 | 12 | 26,000 | Swallows stones: every 2 pulls, 1 Pebble with no gas drops in. | Useless things have a use: Pebbles fill bellies |
| 7 | Whale | 8 | 16 | 48,000 | Tides: every 3 pulls, anyone outside with an empty belly drifts away. | Make sure everyone is holding someone |
| 8 | Dragon (boss) | 8 | 15 | 140,000 | Fire in the gut: whoever lies on the fire is cooked, with triple gas but unable to swallow anyone. | A danger becomes a tool: push small ones into the fire, pull big ones out |
| 9 | You (boss) | 7 | 17 | 200,000 | Inside out: only SMALL ones can swallow BIG ones, Tép included. | Every habit of nesting from small to big now has to be reversed |

The nine bellies form a chain: the paradise fish is snapped up by the frog, the frog jumps into the snake's mouth, the owl snatches the snake, the ox eats the straw where the owl is asleep, the ox goes down to the river to drink and meets the crocodile, the river flows out to sea where the whale lives, and the whale leaps up to show off its belly just as the dragon flies past. Then the dragon flies across the screen.

![Nine bellies, each with its own palette and shapes.](img/chin-bung.jpg)

### 7.2 Three bosses

| Boss | What it forces on players | How to answer |
|---|---|---|
| Golden Ox | The belly closes in, with less and less space | Accept a burp that isn't strong enough to open the belly again |
| Dragon | Fire licks each space in turn, and cooked animals can't swallow anyone any more | Push small ones into the fire for triple gas, pull big ones elsewhere |
| You | Everything is inside out, small ones swallow big ones | The biggest goes at the centre, and Tép swallows last |

**The last belly belongs to the person playing.** The frame of the screen turns into a mouth. Tép Riu, whom everybody could swallow all game long, can now swallow everyone.

### 7.3 Spice levels

For experienced players: win at the current level to unlock the next.

| Spice level | Change, added to those of the levels below |
|---|---|
| Not spicy | An ordinary trip. |
| Spice 1 | Every host needs one and a half times the burp power. |
| Spice 2 | 1 scale fewer for each level escaped. |
| Spice 3 | No more tickling the throat. |
| Spice 4 | The three boss hosts give 3 fewer pulls. |
| Spice 5 | The burp power needed is three times that of an ordinary trip. |

### 7.4 Two other modes

- **Belly Positions:** 40 puzzles with the animals already laid out and only one burp allowed. The cleverer the nest the more stars, and three stars mean the best possible nesting. Each position teaches a trick you can use again in the main trip.
- **Bottomless:** opens after the first win. Random hosts, ever-rising targets, go as far as you can.

### 7.5 Results of machine testing

Three simulated players played full trips at normal difficulty, with the animals and treasures available from the start.

| Style of play | Trips | Wins | Notes |
|---|---|---|---|
| Hasty: swallows whenever possible | 40 | 0% | Not one trip got past the Golden Ox |
| Ordinary: knows to wait for a perfect fit | 40 | 25% | Tends to stop in the second half of the trip |
| Clever: tries many nestings before choosing | 24 | 88% | An average of 1.15 burps per host |

With the same rules and the same luck, the way you nest decides who wins. All 40 puzzle positions were also solved by machine, to be sure that a solution exists and to set the star thresholds.

## 8. Art and audio

### 8.1 Style

Đông Hồ woodblock prints that can burp: flat colours printed slightly off the lines, thick charcoal borders, shading done with carved strokes instead of gradients.

- **Every animal is a round belly** with a window that shows what is inside. Players read the whole nest with their eyes, without opening a panel.
- **Each species has its own tail**, recognisable even in solid black. The exceptions are the Elephant and the Mouse, deliberately drawn alike.
- **Two colours have fixed meanings:** gold is a golden tail, seal red is the multiplier and the BURP button.
- **Animals in bellies are still alive:** they look around, yawn and wave. Only Tép always looks fed up.

### 8.2 The intent of the nine bellies

| Belly | Emotion | Colours | Shapes |
|---|---|---|---|
| Paradise Fish | Curious, warm | Lotus pink, pale yellow | Small arcs, bubbles |
| Frog | Quirky | Rice-shoot green, verdigris | Lotus leaves, a curled tongue |
| Snake | Cramped | Sophora yellow, vermilion | Winding guts, scales |
| Owl | Mysterious | Dark indigo, moon white | Feathers, bright eyes, stars |
| Golden Ox | Imposing, closing in | Earth brown, cream, straw | Stomach chambers, stalks of straw |
| Crocodile | Swampy, a rest | Moss green, earthy orange | Pebbles, roots, teeth |
| Whale | Vast | Sea blue, shell white | Big waves, gigantic ribs |
| Dragon | Blazing and tense | Vermilion, gold, charcoal | Fiery clouds, dragon scales |
| You | Inside out, eerie but funny | Negative: charcoal ground, white lines | An inverted print, with the edge of the screen as lips and teeth |

The first eight bellies are full of colour, and at the last one the whole screen suddenly turns negative. The message lies in that very image: everyone is inside the belly of something bigger, including the person holding the device.

### 8.3 Music

Chèo (folk opera) clown music with funk, as if a clown were dancing in the guts: wooden temple block, coin clappers, small and rice drums, bamboo flute, đàn nhị (two-string fiddle), đàn nguyệt (moon lute), đàn tranh (zither), plus slap bass and handclaps for the funk. Inside a belly, each track has three layers playing at once: **the more layers Tép's nest has, the more parts the music gains**. After a burp it drops back to the base layer.

| Used in | Character | BPM |
|---|---|---|
| Title screen and market | All parts, unhurried | 100 |
| Paradise Fish, Frog | Bouncy, inviting | 116 |
| Snake, Owl | Tiptoeing | 92 |
| Crocodile, Whale | Wide, with waves | 58 |
| Golden Ox | Lumbering, squeezed | 80 |
| Dragon | Two sections, the second completely different | 132 |
| You | All material reversed, with the second section in 7/8 | 126 |
| Ending | Warm, sunrise over the river | 76 |

### 8.4 Sound effects

| When | Sound |
|---|---|
| Tugging a tail | Stretching rubber, tighter and tighter, then a "pop" when the tail comes loose |
| Swallowing | A "gulp", lower for bigger animals |
| Perfect fit | A "pop" with a bright temple block |
| Adding gas, stamping | Rising "ticks", then drums and temple block |
| Burping | Five sizes, from a baby burp to an earthquake, according to burp power |

## 9. Player guidance

There is no long page of rules. The first host teaches one thing at a time, in Tép's own words:

1. **Try pulling a tail.** "There's a tail hanging down, go on, give it a tug!"
2. **Climb into the Perch and burp.** Players get their first burp almost immediately, even though it isn't strong enough.
3. **Wait for the right size.** Tép stops you: "Don't climb in yet, wait for someone exactly one size bigger than me!"
4. **Squeeze one more in between.** This is when the game clicks: add a layer in the middle and every layer outside grows with it.

At each new host, Tép says one line about the rule and one line of advice. Lose to the first host on the very first trip and you can retry on the spot. The first market has only two stalls so that it's easy to take in. Players can skip or repeat the tutorial at any time.

## 10. Controls and UI

| Action | Desktop | Phone |
|---|---|---|
| Pull a tail | Click or drag a tail, keys 1, 2, 3 | Tap or drag a tail |
| Swallow | Drag a small animal onto a big one | Drag and drop, or tap the small one then the big one |
| Burp | BURP button, Space | BURP button |
| Release | Z key | Release button |
| Tickle the throat | Q key | Tickle button |
| Pause | Esc | Button in the top corner |

- The BURP button always shows the current nest's burp power and how much is missing, so nobody has to do sums in their head.
- On desktop, the right-hand column writes out the calculation for the selected nest line by line.
- Settings include separate music and sound volumes, burp scene speed, reduced shaking and large text.

![On a phone: the title screen, inside the Snake, the market, the Tail Book.](img/dien-thoai.jpg)

## 11. Scope

| Item | In the playable demo |
|---|---|
| Hosts | 9, including 3 bosses |
| Animals to pull | 34 species |
| Treasures | 25 items |
| Market | Travel companions, treasures, 7 kitchen jobs, 5 kinds of chilli, the Treasure Toad |
| Modes | A trip, Belly Positions (40 puzzles), Bottomless |
| Difficulty | Normal and 5 spice levels |
| Music | 8 tracks |
| Saving | Saved automatically on the device after every action |

### The ending

The last dragon fits snugly inside Tép's belly. Tép lets out a tiny burp, then the whole screen shakes and Tép is flung out, sticks to the glass, looks at the player and waves: "Thank you."

## 12. Glossary

| Term | Meaning |
|---|---|
| Host | The animal holding Tép and everyone else in its belly; each host is one level |
| Nest | An animal together with everything nested inside it |
| Size | How big an animal is, from 0 (Tép) to 9 |
| Gas | An animal's base score |
| Capacity | How many animals fit in one belly |
| Perfect fit | A belly exactly 1 size bigger than the one inside |
| Full belly | A belly filled to capacity |
| Pull | The number of times you may pull a tail in a level |
| Tickle the throat | Swap all three tails |
| Scales | Money spent at the market |
| Treasure | An item that works for the whole trip |
