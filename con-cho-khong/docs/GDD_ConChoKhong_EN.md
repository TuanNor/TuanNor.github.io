# Còn Chỗ Không? (Any Seats Left?)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/con-cho-khong](https://tuannor.github.io/con-cho-khong/)

![Seating the passengers, then the money chains off as the bus moves.](img/man-choi.jpg)

## 1. Summary

- **What it is:** a seating strategy game where every trip is different. You are the conductor on a Tết (Lunar New Year) holiday bus, seating passengers next to each other so that they bring in as much money as possible.
- **What the player does:** invites passengers at each stop, drags them into one of 16 seats, sends the bus off, then picks the next stop.
- **Core challenge:** each passenger type has exactly one rule about who sits next to them, and the deepest part comes when passengers get off: one person leaving can make a whole row pay.
- **Playable demo:** 5 legs plus a keep-driving mode, 21 passenger types, 14 decorations, 6 stop types, 3 buses; autosave; runs in the browser.
- **Target platform:** phone, portrait, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Seating strategy, roguelike (every trip is different) |
| View | 2D, a coach seen from above |
| Platform | Phone in portrait, played in the browser; mouse on desktop |
| Target audience | People who like planning and finding combinations |
| Session length | About 10 minutes per trip; autosaves, so players can stop midway |
| Reference games | *Is This Seat Taken?* (seating fussy passengers), *Luck be a Landlord* and *Balatro* (building your own money engine each run) |

**Inspiration.** The coach home for Tết: packed, and everyone has their own quirks. *Is This Seat Taken?* is a puzzle with a fixed solution. Còn Chỗ Không? has no right answer: on each trip the player builds their own way of making money.

### Player Fantasy

You are **the cleverest conductor at the station**. The best moment is when one passenger gets off and a whole row pays up, just as you planned.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **One passenger, one rule** | Each passenger type can be explained in one sentence | If a passenger needs two sentences, cut them |
| **Seating is the strategy** | Two people affect each other only when seated next to each other | A new rule must depend on seat position |
| **Easy first, deep later** | All numbers appear while dragging; the chain is kept as a surprise | If players have to do the sum in their heads, show it on screen |

**Not in this game:** a fixed solution; passengers with hidden rules; losing instantly because of one badly seated stop.

## 4. Core loop

```
 Invite 3 of 5 passengers ──► Drag into 16 seats ──► Bus moves: pay, get off ──► Pick the next stop ──► End of leg: pay the owner
             ▲                                                                                                      │
             └─────────────────────────────── pick a decoration, start the next leg ◄───────────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Invite | Five people are waiting; three can be invited per stop | Weighing options |
| Seat | Drags each person to a seat; the gold number on a seat updates as soon as a neighbour changes | Calculating |
| Drive | Everyone pays; those who have arrived get off, from the front of the bus to the back | Tense |
| Chain | Money pops up piece by piece with a rising sound | Satisfied |
| Pick a stop | Two choices, each busy with one type of passenger | Planning ahead |

Three stops make a leg. At the end of a leg the player must have enough to pay the bus owner, then picks a decoration. After five legs, the bus reaches home.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| 21 passenger types with one rule each | One passenger, one rule | Learned one at a time, then combined into a strategy |
| Two rows of seats with an aisle between them | Seating is the strategy | Only neighbours affect each other |
| Chain reactions when passengers get off | Seating is the strategy | The order of getting off adds a layer of planning |
| White dots for stops remaining | Seating is the strategy | Shows who will get off at the same time as whom |
| Gold numbers on seats, green highlights while dragging | Easy first, deep later | The result is visible before letting go |
| Decorations and bus types | Seating is the strategy | A new rule for every trip |
| Choosing the next stop | Easy first, deep later | Players can go looking for the passengers they need |

## 6. Systems

### 6.1 Why seats matter

The bus has two rows separated by an aisle. Two people affect each other only when they sit side by side in the same row, or one in front of the other.

| Passenger | Rule | The question it creates |
|---|---|---|
| Carsick guy | Unless he has a window seat, neighbours lose 3 | Who gets the window? |
| Lover | Next to exactly one other lover: plus 5 | How do you split up three of them? |
| Tycoon | If all neighbouring seats are empty: plus 13 | Are three empty seats worth it? |
| Fare dodger | Pays nothing, unless next to the policeman: plus 12 | Can you wait for a policeman? |
| Baby | Behaves next to a mum or an old lady, cries otherwise | Invite the baby before or after them? |

### 6.2 Chain reactions

- **The dozing man** wakes with a start and pays again every time a neighbour gets off.
- **The fortune teller** makes all neighbours pay again when getting off.
- **The lottery ticket seller** earns money every time anyone gets off.
- **The motorbike taxi driver** earns extra for each person who gets off before him.
- **The magician**, when getting off, keeps the neighbours on board for two more stops.

The number of stops each person has left, shown as white dots, matters as much as the fare. Arranging for several people to get off at the same stop, in the right order, produces the biggest payouts.

### 6.3 Every trip is different

| Component | Count | Role |
|---|---|---|
| Passenger types | 21 | Common, uncommon and rare; the further you go, the more often rare ones appear |
| Bus decorations | 14 | Change the rules for the whole trip, such as *Sudden Brake*: the first person to get off makes their neighbours pay extra |
| Stop types | 6 | Let players look for the passengers they need: many students at the school gate, many elderly people at the village pagoda |
| Bus types | 3 | The last two unlock by travelling far; each has one strength and one weakness |

## 7. Progression and difficulty

| Leg | Amount due | Complication |
|---|---|---|
| 1. Leaving the station | 50 | None |
| 2. Blazing sun | 105 | Window seats lose 1 |
| 3. Bumpy road | 135 | The back row loses 2 |
| 4. Toll booth | 150 | Each empty seat is fined 1 |
| 5. Home for Tết | 215 | Crowded: one extra passenger can be invited |

After leg 5, the player can keep driving, with the amount due rising each time.

### Balance

A program ran 400 trips for each play style. The table shows the share that got past each leg.

| Play style | Leg 1 | Leg 2 | Leg 3 | Leg 4 | Reached home |
|---|---|---|---|---|---|
| Random seating | 59% | 3% | 0% | 0% | 0% |
| Plans for this stop only | 100% | 80% | 51% | 29% | 21% |
| Plans for later stops too | 99% | 91% | 74% | 55% | 40% |

A new player who watches the numbers on the seats almost always clears the first leg, and looking more than one stop ahead nearly doubles the chance of getting home. The program picks stops and decorations at random, so a player who chooses well can do better.

## 8. Art and audio

### 8.1 Visual rules

- The bus is seen from above, in the red and gold of Tết.
- The twenty-one passenger types differ in head shape and shirt colour, so they can be recognised even when small in a seat.
- A gold number on each seat; white dots for stops remaining.

### 8.2 Audio

As the bus moves, money pops up piece by piece with a rising sound, so players can hear how long the chain is.

## 9. Player guidance

| When | What the game does |
|---|---|
| At all times | Tapping anyone shows their rule |
| When dragging someone to a seat | Affected seats glow green and every number updates before letting go |
| Before the bus leaves | The expected total for the stop is always shown, without the chain, so there is still a surprise |
| Leg 1 | No special complication and a low amount due |

## 10. Controls and UI

| Action | Finger or mouse |
|---|---|
| See a rule | Tap a passenger |
| Invite and seat | Drag a passenger to a seat; if dropped off target, the game picks the nearest empty seat |
| Change your mind | Drag a newly invited passenger back to the queue |
| Pick a stop or decoration | Tap the option |

On screen: 16 seats in two rows, the waiting queue, money earned and the amount due for the leg, the expected total for the stop.

## 11. Scope

| | Playable demo |
|---|---|
| Legs | 5 plus a keep-driving mode |
| Passengers | 21 types |
| Decorations | 14 |
| Stops | 6 types |
| Buses | 3 types |
| Platform | Browser, portrait phone and desktop |

## 12. Glossary

| Term | Meaning |
|---|---|
| Conductor | The player's role: the person who seats the passengers |
| Neighbour | Someone side by side in the same row, or directly in front or behind |
| Leg | Three stops; at the end the bus owner must be paid |
| Chain | Extra money triggered when a passenger gets off |
| White dots | The number of stops a passenger has left |
| Decoration | Chosen after each leg; changes the rules for the whole trip |
