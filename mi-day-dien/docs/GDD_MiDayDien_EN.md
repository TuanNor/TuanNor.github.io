# Mì Dây Điện (Power Line Noodles)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/mi-day-dien](https://tuannor.github.io/mi-day-dien/)

![2 a.m.: the giant's chopsticks reach down into the street and twirl a tangle of power lines like noodles.](img/bia.jpg)

## 1. Summary

- **What it is:** a physics comedy played with one finger. At 2 a.m., a starving giant looks down at the street and mistakes the tangle of power lines for a bowl of noodles.
- **What the player does:** holds the giant's chopsticks. **Hold to twirl, release to slurp.** Whatever the wire is tied to comes flying too: signs, water tanks, whole tube houses.
- **Core challenge:** twirl a little longer for a bigger bite, or let go just before the strain makes the chopsticks slip?
- **Playable demo:** 24 levels across 4 neighbourhoods, an ending, and an endless mode called The Street That Never Sleeps.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Physics, light puzzle, comedy |
| View | 2D side view, with the whole street fitting on one screen |
| Target audience | People who want satisfaction from the very first bite and a few minutes of play in spare moments; careful players get three stars and an endless mode |
| Level length | About 10 seconds in the first level, over a minute in the last ones |
| Reference games | *Katamari Damacy* (from tiny things to enormous ones), *Cut the Rope* (the rope is the puzzle), *Donut County* (swallowing a whole neighbourhood while staying cute) |

**Inspiration.** Tangled wires on a pole are a familiar sight to anyone who has lived in a Vietnamese city, and stare at them long enough and they really do look like a nest of noodles. From that comes the single rule of the whole game: **anything long is noodles.** Power lines, washing lines, fairground lights and kite strings can all be eaten in the same way.

### Player Fantasy

**You are huge, hungry and clumsy, trying to have a midnight snack without waking the street.** You twirl once, the wire tightens, the chopsticks tremble, then you let go: an entire house flies into your mouth.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Tension, then slurp** | Everything happens between holding and letting go | If a feature needs a second button, cut it |
| **Every wire leads to something tasty** | Players read the lines to plan their bite | If an item isn't connected to a wire, it is only scenery |
| **Stars show when the lights go out** | Wherever you eat, the lights go off and the sky appears | If destruction doesn't make the sky more beautiful, it goes to the back of the queue |

**Not in this game:** stacking multipliers, prize spins, login rewards, ads or purchases; real brand names; anybody getting hurt (people whose house is pulled up just look dazed, then open an umbrella and float down).

## 4. Core loop

```
 Probe a wire ──► Hold to twirl ──► Wire tightens ──► Let go or hold on? ──► Slurp ──► Stronger
    ▲                                                  │                        │
    │                          hold too long and slip: lose one sleep           │
    └──────────────────── look for something bigger, up to the main dish ◄──────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Probe | Taps a wire lightly to see which item it leads to | Curious, calculating |
| Twirl | Holds; the wire flows onto the chopstick tips and forms a roll | Satisfied |
| Tighten | The wire turns from yellow to red, and the clips on the pole pop off with a twang | Tense, greedy |
| Slurp | Lets go, and the whole bunch shoots into the sky | Release |
| Get stronger | Chopstick strength rises, so bigger items can now be pulled out | Hungry for more |

Eating the **main dish** wins the level. The main dish is in plain sight from the start, but the chopsticks aren't yet strong enough to pull it out. Players choose for themselves what to eat first in order to grow.

![One big bite: the chopsticks pull up, and two houses pop off their foundations and stick to the roll of noodles.](img/nho-nha.jpg)

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Only hold and release | Tension, then slurp | Understood in seconds, playable with one finger |
| Chopstick strength and slipping | Tension, then slurp | Only a limit makes pushing further exciting |
| Last-second slurp | Tension, then slurp | Rewards players who dare to hold until the final moment |
| Probing wires | Every wire leads to something tasty | Careful players can plan a whole bite before taking it |
| Eaten wire is gone for good | Every wire leads to something tasty | Eat carelessly and you cut your own path to the main dish |
| Lights go out bite by bite | Stars show when the lights go out | Players instantly see how they have changed the street |
| Star map | Stars show when the lights go out | Every level won adds stars to a constellation |
| Bill and tasting notebook | Tension, then slurp | Retell the meal as a joke, so players are curious about the next dish |

## 6. Systems

### 6.1 Twirling and slurping

- The chopstick tips have a **chopstick ring**. Every wire inside the ring is twirled at the same time.
- Slack wire flows in very fast. Tight wire pulls back and drags whatever is at the other end.
- Dragging away from an item makes that item tighten first and pop off first. This is how you choose what to pull out when one wire connects two items.
- On release, everything that has broken loose flies into the giant's mouth. The wire already twirled is gone for good.

### 6.2 Chopstick strength and slipping

Every level starts with a chopstick strength of **16**. Each item that hasn't broken loose pulls back with some force. If the total force exceeds the strength for more than **0.55 seconds**, the chopsticks slip: the roll unravels, everything springs back into place and the street loses one sleep.

> **Strength needed = Item sturdiness ÷ 1.1** · **Eat an item: strength + nutrition** · **Last-second slurp: strength + nutrition × 1.5**

A *last-second slurp* means letting go when the chopsticks have been overloaded for almost the whole 0.55 seconds. Beginners don't need to know about it; experts use it to finish in fewer bites.

**Example (level Karaoke at 2 a.m.).** The karaoke bar has a sturdiness of 28 and needs a strength of about 25.5. Eat a 3-storey house (nutrition 4) and a 4-storey house (nutrition 5), and strength rises to 16 + 4 + 5 = **25**, just short. If the 3-storey house was a last-second slurp, you get 16 + 6 + 5 = **27**, and the karaoke bar is within reach.

| Item | Sturdiness | Nutrition | Notes |
|---|---|---|---|
| Shop sign | 2.2 | 0.8 | The starter, found everywhere |
| Air conditioner unit | 3.2 | 1.1 | |
| Water tank | 6 | 2 | Heavy and swinging; whatever it hits pops loose |
| Tube house, 2–5 storeys | 7–13.5 | 3–6.5 | The biggest bite before the main dish |
| Power station | 8 | 2.5 | Eat it and the whole block stops giving electric shocks |
| Main dish | 5–120 | wins the level | Connected to many wires at once |

### 6.3 Three sleeps and the moon

| Limit | How it shows | When it is lost |
|---|---|---|
| **Three sleeps** | Three letter Zs in the left corner | The chopsticks slip, or you pull off something forbidden |
| **The night is limited** | The moon crosses the sky | When the moon sets it is morning, and the meal is over |

**Forbidden items** are things that melt your heart at a glance: little Na's study lamp, old Tám's hammock, the lost children's desk, a sleeping buffalo. They hang on the same wires as tasty things, so players must probe before biting.

Lose, and the lights in every house come on while the chopsticks stand still, pretending to be power poles.

### 6.4 Chú Tư mends the wires

Careless eating can leave the main dish without a single wire. When that happens chú Tư (Uncle Tư), the electrician, climbs up and strings a new one. The player loses time waiting but never gets stuck.

### 6.5 A different noodle for each neighbourhood

The controls never change from start to finish. Each neighbourhood adds one rule that makes players think differently about the wire.

| Neighbourhood | Noodle type | New rule | How players must rethink |
|---|---|---|---|
| **Power Line Street** | Power lines | Electric pulses run in rhythm; bite just as one arrives and your hand goes numb, with strength halved for a moment | From "where to bite" to "when to bite" |
| **The Old Apartment Blocks** | Washing lines | Clothes slide with slope and wind; balconies are stacked, so pulling out a lower one makes the upper ones wobble; rain makes things one and a half times as heavy | From pulling hard to choosing the right order |
| **The Night Fair** | Light strings | Balloons lift and help you; pull one cabin and the whole Ferris wheel turns | From using your own strength to borrowing it |
| **The Countryside** | Kite strings | Strings stand upright, with a kite at the top and a stake or a sleeping buffalo at the bottom; in the last level a neighbour fights you for the food | Look vertically, and along the wind |

### 6.6 Three stars

| Star | Condition |
|---|---|
| 1 | Eat the main dish |
| 2 | Never let the chopsticks slip |
| 3 | The level's own challenge (table in section 7) |

On a win the camera looks up, the stars come out and join into a shape. A bill rolls out, listing everything eaten at outrageous prices, and ends with: **"Customer paid with: a starry sky."**

![A level won: the street's lights are out, the Noodle Bowl constellation appears, and the bill carries three stamps.](img/hoa-don.jpg)

### 6.7 The Street That Never Sleeps

The endless mode. The street runs on forever to the right, while dawn is an edge of sunlight chasing from the left. Each main dish eaten pushes dawn back, by more than 40 seconds at first and only 24 seconds later on. The result is counted in kilograms eaten.

After each block, the player picks one of three **seasonings**. Every seasoning has a downside:

| Seasoning | Gain | Loss |
|---|---|---|
| Fish sauce | Clips on poles pop off 40% more easily | Slippery chopsticks, 7% weaker |
| Bird's eye chilli | Twirl 50% faster | Wires tighten 45% faster |
| Steel chopsticks | 35% stronger | Wires tighten 25% faster, and electric shocks numb you twice as long |
| Plastic chopsticks | Immune to electric shocks | 10% weaker |
| Squeeze of lime | One extra sleep | The night is 15% shorter |
| Fresh herbs | Always see which wire leads to the main dish | The night is 7% shorter |
| Soft-boiled egg | One slip forgiven in each block | Clips are 25% harder to pop |
| Fried shallots | Chopstick ring 60% wider | Wires tighten 20% faster |

![Choosing a seasoning after each block: gain one thing, lose another.](img/gia-vi.jpg)

### 6.8 The tasting notebook

The first time an item is eaten, the notebook records one line of the giant's impressions. There are **117 items**. The notebook gives no points or rewards; players collect because they want to read the next line.

- *Neon phở bowl:* "Looks steaming, bites cold. I was tricked and I'm still happy."
- *HỦ TIẾU sign (a noodle soup stall):* "Has the words, but no bowl. Hungrier than ever."

## 7. Progression and difficulty

Four neighbourhoods with 6 levels each. The first level of each teaches the new rule while there is room to breathe, and the last one brings all of that neighbourhood's rules together.

| Level | Name | Main dish (sturdiness) | Night (seconds) | Challenge for star 3 | Win rate: new · familiar · skilled |
|---|---|---|---|---|---|
| 1-1 | The Neon Phở Bowl | Neon phở bowl (5) | 120 | 4 items in one bite | 100 · 100 · 100 |
| 1-2 | Wires by the Theatre | Theatre (18) | 90 | Finish in 3 bites | 100 · 100 · 100 |
| 1-3 | House for Quick Sale | House for quick sale (23) | 90 | Lift 2 houses in one bite | 100 · 100 · 100 |
| 1-4 | Karaoke at 2 a.m. | Five-storey karaoke bar (28) | 60 | Little Na's study lamp stays on | 83 · 100 · 100 |
| 1-5 | This One Tingles | Broadcasting tower (38) | 54 | No electric shocks | 67 · 92 · 100 |
| 1-6 | The Hotel with Burnt-Out Letters | Hotel (50) | 74 | Little Na's lamp and the power station stay on | 50 · 96 · 100 |
| 2-1 | Forgotten Laundry | Peacock blanket (19) | 80 | 5 pieces of laundry in one bite | 100 · 100 · 100 |
| 2-2 | Balcony Cage on Balcony Cage | Water reservoir (72) | 80 | Finish in 6 bites | 33 · 92 · 100 |
| 2-3 | Wind under the Tin Roof | Tin roof (33) | 60 | Never touch wet jeans | 50 · 83 · 100 |
| 2-4 | Old Tám Is Sleeping | Ward loudspeaker (30) | 57 | Old Tám sleeps until morning | 42 · 96 · 100 |
| 2-5 | Midnight Rain | Outdoor staircase (38) | 57 | Swallow no wet laundry | 50 · 92 · 100 |
| 2-6 | The Whole Stairwell Block | Stairwell block (120) | 86 | Old Tám still asleep | 33 · 92 · 100 |
| 3-1 | Wooden Horses Can Fly | Merry-go-round (34) | 68 | Lift it with all 3 balloon bunches | 75 · 100 · 100 |
| 3-2 | A Bear on the Ferris Wheel | Teddy bear (35) | 52 | Bear and cabin in one bite | 54 · 92 · 100 |
| 3-3 | See You Again | Welcome gate (36) | 48 | Helped by 2 balloon bunches | 42 · 96 · 100 |
| 3-4 | The Lost Children's Desk | Bouncy castle (35) | 56 | The lost children's desk stays lit | 33 · 100 · 100 |
| 3-5 | The Lô Tô Stage | Lô tô (bingo show) stage (40) | 64 | Never go numb | 33 · 96 · 100 |
| 3-6 | The Last Ride | Ferris wheel (52) | 86 | The lost children's desk stays lit | 25 · 79 · 100 |
| 4-1 | Flying Kites at Midnight | Dragon kite (30) | 66 | The dragon kite and 3 small kites in one bite | 100 · 100 · 100 |
| 4-2 | Mực Is Sleeping | Village gate (36) | 64 | Mực the buffalo sleeps soundly | 38 · 92 · 100 |
| 4-3 | The Mill Is Out of Rice | Windmill (44) | 71 | Pull it out together with 2 kites | 42 · 83 · 100 |
| 4-4 | The Firefly Field | Melon-field watch hut (24) | 150 | Gather 14 clusters of fireflies | 96 · 100 · 100 |
| 4-5 | The Football Pitch Lights | Football pitch lights (50) | 90 | Never go numb | 29 · 96 · 100 |
| 4-6 | The Neighbour | Village culture house (37) | 68 | Finish within 35 seconds | 33 · 75 · 100 |

**How to read the last column.** These are the results of three simulated players, 24 runs per level, as percentages: *new* bites whatever is nearest, *familiar* knows how to probe and when to let go, *skilled* plans the wires ahead. A cell can be off by about 10 percentage points. The column shows three things:

- Every level can be won, even by a new player.
- Nobody loses the first three levels. The opening level of each neighbourhood (2-1, 3-1, 4-1) and level 4-4 are places to rest.
- The gap between *new* and *familiar* is what players can learn. The reservoir in 2-2 has a sturdiness of 72, but for anyone who realises that the balcony cage below should go first, only 22 is left.

In The Street That Never Sleeps, the three simulated players got through an average of **6.4 · 10.4 · 21.8** blocks.

### Showcase level: Old Tám Is Sleeping

Old Tám's hammock shares a wire with the ward loudspeaker. Every earlier level has taught that dragging away from an item makes it pop loose. Here the player must do the opposite: drag **towards** old Tám so that the hammock's line goes slack and only the loudspeaker is pulled out. Your hunger still gets satisfied, as long as you are willing to think of the person asleep at the other end of the wire.

## 8. Art and audio

### 8.1 Visual rules

- **The main light comes from the street's own lamps.** Pull off an item and its light goes out at once, while more stars appear in the sky above.
- **Edible wire is always the brightest thing in the scene.** Its colour shows the tension: yellow is slack, red is about to pop.
- **The chopsticks are red,** and nothing else in the scene shares that colour and shape, so they are always easy to find.
- **On touch screens, the chopstick tips sit higher than the finger,** so the hand doesn't cover the roll of noodles.
- **The words on the signs are the street's own jokes:** HOUSE FOR QUICK SALE, OWNER DIRECT, a hotel with burnt-out letters.

### 8.2 The intent of each neighbourhood

The whole journey runs from the brightest place to the darkest. The further you go, the more stars there are.

| Neighbourhood | Light and colour | Intent |
|---|---|---|
| **Power Line Street** | Charcoal purple, pink neon, yellow windows, wet asphalt | So bright that nobody remembers there is a sky above |
| **The Old Apartment Blocks** | Faded moss green, warm yellow windows, gaudy laundry | Homes pressed together, where tugging one wire disturbs the neighbours |
| **The Night Fair** | Pink, orange, twinkling light strings | Even the brightest fun has a closing time |
| **The Countryside** | Deep blue, silver rice, fireflies | The darkest place, with the most stars |

![The Old Apartment Blocks: washing lines, stacked balconies and windows still awake.](img/tap-the.jpg)

![The Night Fair: a Ferris wheel hanging among strings of lights.](img/hoi-cho.jpg)

![The Countryside: upright kite strings, a windmill and fireflies.](img/dong-que.jpg)

### 8.3 Visual effects (VFX)

| Effect | When | Purpose |
|---|---|---|
| Wire turns from yellow to red, chopsticks tremble | The wire tightens | Warns of overload without words |
| Sparks and the word "TWANG" | A clip pops off a pole | Even small steps are rewarded |
| The house shudders, rises, soil falls | The foundations are about to give | Stretches the wait before a big bite |
| Screen edges darken | About to slip | A reminder to let go |
| The roll of noodles unravels | The chopsticks slip | Losing a beat is still funny |
| A whole row of lights goes out, stars appear | A power station or main dish is eaten | The most beautiful moment of each level |

### 8.4 Music

The character who runs through the whole game is **anh Gõ and his hủ tiếu gõ cart** (a street noodle cart that announces itself by knocking). His "knock, knock-knock" rises all the way to the clouds and wakes the giant with hunger. All eight tracks grow out of that knocking, each place playing it in a different style:

| Track | Style | Main instruments |
|---|---|---|
| Opening | Saigon bolero | Đàn bầu (monochord), đàn tranh (zither), bamboo flute |
| Power Line Street | Pavement swing | Đàn tranh, guitar, bowls and chopsticks |
| The Old Apartment Blocks | Waltz | Accordion, old piano, leaks dripping into a basin |
| The Night Fair | Lô tô cha-cha-cha | Trumpet, electric organ, drums |
| The Countryside | Northern Vietnamese rural music | Bamboo flute, đàn bầu, kite flutes |
| The Neighbour | Odd 7/8 metre, tuồng (classical opera) drums | Đàn tranh duelling with đàn nguyệt (moon lute) |
| The Street That Never Sleeps | 1960s Saigon rock and roll | Guitar, horns, drums |
| Ending | Lullaby | Instruments from all four neighbourhoods sitting down together |

The music follows the player's hand: it thickens as the wire tightens, drops almost entirely to a heartbeat just before a slip, and thins out as the lights go off.

### 8.5 Sound effects (SFX)

| When | Sound |
|---|---|
| Chopsticks go in | A wooden "clack" |
| Twirling | A rustle, rising in pitch |
| A clip pops | A "twang" like a plucked đàn tranh, each note higher than the last and in key with the background music |
| Pulling out a house | A deep boom, bricks crunching |
| Slurping | "Ssss... lurp", chewing, the occasional burp |
| Slipping | The whole bunch of wires goes "boing", and dogs bark |

## 9. Player guidance

Open the game and you are already playing: the title is a neon sign hanging on a tangle of wires. The player holds on the tangle, **eats the game's own title**, and level 1 begins.

| When | What the game does |
|---|---|
| Title screen | A hand points at the tangle with the words "Hold on the tangle" |
| 1-1 | Hold then release; impossible to lose |
| 1-2 | "Thick tangles pull hard. Find a thin spot." |
| 1-3 | "Drag towards QUICK SALE, and the other house pops first." |
| 1-4 | The first forbidden item, with "Tap lightly to see whose wire is whose." |
| 1-5 | "Wait for the spark to pass, then bite." |
| First level of each neighbourhood | One short line for the new rule, and a guiding hand where something needs trying out |

Only one line at a time, two short clauses at most, shown below the scene without stopping the game.

![Tap lightly to probe: items at the end of the wire show their names and whether you are strong enough to pull them out.](img/do-day.jpg)

## 10. Controls and UI

| Action | Phone | Desktop |
|---|---|---|
| Probe a wire | Tap lightly and lift | Hover the mouse over the wire |
| Twirl | Hold a finger down | Hold the left mouse button or Space |
| Direct the pull | Keep holding and drag | Keep holding and drag |
| Slurp | Lift your finger | Release the mouse button or Space |
| Look sideways | Drag on empty space | Drag on empty space, or arrow keys |
| Pause | Button in the right corner | Esc |
| Restart | Button in the pause menu | R |

During play the screen has almost no panels: the moon is the clock, the three Zs are the mistakes left, and the bar at the bottom shows chopstick strength and how much is still missing to pull out the main dish. The level list is a **star map**: each neighbourhood forms a constellation (Noodle Bowl, Balcony Cage, Ferris Wheel, Buffalo). Progress is saved in the browser.

![The star map: each level won lights more stars in that neighbourhood's constellation.](img/ban-do-sao.jpg)

## 11. Scope

| Item | Playable demo |
|---|---|
| Levels | 24 levels in 4 neighbourhoods, one ending |
| Replay | 72 stars, a tasting notebook with 117 items |
| Endless | The Street That Never Sleeps with 8 seasonings |
| Music | 8 tracks |
| Language | Vietnamese |
| Platform | Desktop and phone browsers |

### The ending

Beyond the darkest field, the chopsticks reach up to the Milky Way, the longest strand so far. The player holds as always. The chopsticks stop.

*"This one really is long. But it's for looking at."*

The rule "anything long is noodles" is broken by the giant himself. Then from the fields below comes "knock, knock-knock", and the townspeople carry out a pot of real noodles for him, with spring onions and all. The next day the wires go back up as before, except that from then on, every night, someone reaches over and turns off one light.

![The ending: a pot of real noodles steaming under the Milky Way.](img/ket.jpg)

## 12. Glossary

| Term | Meaning |
|---|---|
| Bite | One hold and release |
| Main dish | What must be eaten to win the level |
| Chopstick strength | The maximum pull the chopsticks can take |
| Slip | Overloaded for 0.55 seconds; everything springs back into place |
| Last-second slurp | Letting go just before a slip, for one and a half times the nutrition |
| Clip | Where a wire is fastened to a pole; it pops off when pulled too tight |
| Sleep | The number of mistakes allowed, shown as three Zs |
| Forbidden item | Something on the same wire that costs one sleep if pulled off |
| Block | A stretch of The Street That Never Sleeps, ending with a main dish |
