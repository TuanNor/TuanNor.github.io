# Bóc Lịch (Tear the Days)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/boc-lich](https://tuannor.github.io/boc-lich/)

![The rooster warden peers through the gap where a calendar page has just been torn off. The whole game is built from torn-paper collage.](img/bia.jpg)

## 1. Summary

- **What it is:** a combo-building roguelike played on tear-off calendars. You are in jail for tearing a page off your neighbour's calendar, and the only way to finish your sentence is to tear more.
- **What the player does:** pulls calendar pages down one by one to collect matching weekdays or line up consecutive days, then yanks the rope to **RIP** the whole wall and reduce the sentence.
- **Core challenge:** each case gives only 8 strength for tearing and 4 rips. Tear one more page for a bigger combo, or rip now before you run out of strength?
- **Playable demo:** 7 terms, 21 cases, 46 cellmates, 11 judges, 2 endings. A run takes an estimated half hour.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Combo-building roguelike with multiplied scoring |
| View | 2D, facing the wall of the prison cell. Torn-paper collage |
| Platform | Desktop and phone browsers (upright or sideways) |
| Target audience | Fans of *Balatro* and other "just one more run" games; people who have never played the genre but can read a calendar |
| Session length | The first case takes under a minute, a full run an estimated 30 minutes, and you can stop at any time |
| Reference games | *Balatro* (build combos then multiply, side cards that change how you play), *Slotbound* (a slot machine you can adjust by hand) |

**Inspiration.** Every home in Vietnam has had a tear-off calendar, with one page torn off each morning. And "bóc lịch", tearing off calendar pages, is also slang for doing time in jail. The two meanings meet in the rules: each calendar is a slot machine reel, but turned by hand, and **everyone already knows the order on the reel**: after Thursday comes Friday. An ordinary slot machine makes people hope for luck. Here they can calculate.

### Player Fantasy

You are the only prisoner who **can make time run faster**. With every yank of the rope the whole wall of calendars rips open, a number drops with a heavy thud, and beyond the bars the seasons, the streets and whole ice ages rush past.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Everyone knows the reel** | Players can always tell which weekday the next page will be, so each tear is a calculation and not a gamble | If players must memorise anything new beyond the calendar, simplify it or cut it |
| **Tearing must feel great** | The paper rips exactly as far as the hand pulls. The bigger the score, the wilder the cell | If a feature doesn't make tearing or ripping more satisfying, it goes to the back of the queue |
| **The number is time** | The score isn't on a scoreboard, it drifts past the window | If players can't see the consequence of a number, leave it out |

**Not in this game:** paid prize spins, daily check-ins, streaks that punish a missed day, or staged "near misses". The last calendar only slows down when it can really complete a combo.

## 4. Core loop

```
 Hear the sentence ──► Pages flip ──► Tear pages ──► Pull the rope: RIP ──► Served? ──► Visit ──► Next case
                        ▲                                             │
                        └────────── rips left: go again ◄─────────────┘      none left, not served: LIFE
```

| Step | What the player does | What the player feels |
|---|---|---|
| Hear the sentence | Sees how much must be ripped; in Night cases, reads the judge's decree too | Wary |
| Tear pages | Pulls down on each calendar, with a label showing which weekday it will land on | Calculating, greedy |
| Pull the rope | Watches each calendar and each cellmate add to the number | Tense, then thrilled |
| Outside the window | Time passes by exactly the number just ripped | Amazed |
| Visiting day | Spends instant noodles on cellmates, tools and notebooks | Dreams of the next rip |

![The opening case of a run: two Thursdays and a Wednesday. Without reading any rules, players instantly want to tear one page.](img/choi.jpg)

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Pull to tear, with a label showing the weekday to come | Everyone knows the reel | The result of each page is known before paying strength |
| Limited strength | Everyone knows the reel | Once you know the way, the only question left is whether it's worth it |
| Cellmates | Tearing must feel great | Each one jumps up to contribute before your eyes and completely changes what you look for |
| Tools, strange inks, odd calendars | Everyone knows the reel | Players edit the very reel they already know |
| Night case judges | Everyone knows the reel | An awkward decree forces a rethink of old habits |
| Paper storms scaled to the rip | Tearing must feel great | A huge rip must look nothing like one that barely serves the sentence |
| Growing units of time | The number is time | Every number stays short while its meaning grows enormous |
| The cell window | The number is time | The reward for a high score is watching the world change |

## 6. Systems

### 6.1 Calendars, strength and rips

- The top page of each calendar has a **weekday** and a **number** (1 to 31). At the start of each round, all calendars flip rapidly by themselves and stop one after another.
- **Tearing:** pull down to tear off one or more pages. Each page costs 1 strength, and the weekday and number move on by a day just like a real calendar. Every torn page also takes 1 off the sentence, and there is sometimes a gift on the back.
- **RIP:** pull the rope, and the top pages of all calendars are scored at once, then the wall flips again.
- Each case has **8 strength** shared across all **4 rips**. Rip enough and you have served your time, with leftover rips turned into noodles. Run out of rips before that and it's a life sentence, ending the run.

### 6.2 Scoring

> **Score of a rip = (sum of the numbers on the pages + combo bonus) × (1 + combo multiplier)**

There are two ways to combine pages, and every combo you have counts:

| Same weekday | Bonus | Multiplier | Consecutive days | Bonus | Multiplier |
|---|---|---|---|---|---|
| Pair | +10 | +2 | Three in a row | +15 | +4 |
| Three of a kind | +25 | +9 | Four in a row | +30 | +10 |
| Four of a kind | +50 | +28 | Five in a row | +50 | +20 |
| Five of a kind | +90 | +75 | Six in a row | +75 | +40 |
| Six of a kind | +150 | +200 | Full week | +120 | +120 |
| Seven of a kind | +250 | +500 | | | |

**Example,** using the exact wall shown in the picture in section 4: Thursday 7, Wednesday 7, Thursday 16, with a sentence of 420 days.

- Rip now and you get a pair: (7 + 7 + 16 + 10) × (1 + 2) = **120**. Nowhere near enough.
- Tear one page off the middle calendar, so Wednesday 7 becomes Thursday 8, and you have three of a kind: (7 + 8 + 16 + 25) × (1 + 9) = **560**. Sentence served in a single rip.

One sheet of paper is the distance between those two results. That is why people always want to tear just one more page.

### 6.3 Cellmates

The cell has room for 5. Each cellmate contributes to the rip, counted from left to right, so seating is a decision too. There are 46 of them: 19 common, 13 uncommon, 11 rare and 3 one of a kind. Here are some that represent different styles of play:

| Cellmate | Crime | Effect | Style it pulls players towards |
|---|---|---|---|
| Monkey | Climbed over Monday | Each Monday page +50 days | Collecting one weekday |
| Hundred-Joint Bamboo | Grew fast without permission | With consecutive days: adds a bonus, then grows longer forever | Lining up consecutive days |
| Elephant | Remembered for too long | Each page torn since the start of the run: +2 days | Tearing like mad |
| Sloth | Missed the deadline | Each strength left when ripping: adds to the multiplier | Tearing very little |
| Hibernating Bear | Overslept by four months | Once 4 pages have been torn in the case, any round without tearing: ×3 | Eat your fill, then sleep |
| Termite | Ate old calendars before being invited | Eats one calendar page after every case, and grows forever in exchange | Sacrifice |
| Mr. Eighthday | Doesn't exist | Multiplies several times over when a day that doesn't exist turns up | Hunting strange days |

### 6.4 Editing the calendar

Each calendar is a loop of seven pages, and players can edit that loop for the rest of the run. Turn a Wednesday into a Sunday, and that calendar will have two Sundays every week.

| Kind | Quantity | Used for |
|---|---|---|
| Tools | 20 items, single use | Cutting out pages, pasting in pages, changing weekdays, copying one page over another, nailing a calendar so it stops flipping |
| Strange inks | 6 types | Gold leaf adds to the multiplier, tough paper costs no strength to tear, scorched paper multiplies hugely and then is gone |
| Odd calendars | 11 calendars | The Worker's Calendar has no Sunday, the All-Monday Calendar is seven Mondays, the Doomsday Calendar drops a page every round |
| Notebooks | Pairs, Sets, Runs and each weekday | Permanently raise the score of one kind of combo or one weekday |
| Privileges | 10 items | More bunks, more strength, more rips until the end of the run |

There are also **days that don't exist**: Eighthday (Vietnamese weekdays are numbered, and there is no eighth), the 32nd, and February 30. Any calendar that happens to flip to February 30 multiplies the score by 4.

### 6.5 Visiting day

After each case, the neighbour, an old goose, comes by with a basket. Prison money is **instant noodles**: each case pays 3, 4 or 6 packs, plus 1 pack for every rip left over. Noodles you save will **swell**: every 5 packs grow 1 more, up to 5. Players must always weigh buying now against saving for the swelling.

The basket holds seven items: four single items, two mystery packs and one privilege. If nothing appeals, pay a few packs to rummage again. From the fourth term, the goose **sews a jersey** for one cellmate on each visit; after a cellmate in a jersey contributes, the score is multiplied by another 1.5. The more jerseys sewn, the more they cost, and the further back a cellmate sits, the more a jersey is worth.

![The visiting slip: seven items in the basket, the goose, and your row of cellmates below.](img/tham-nuoi.jpg)

### 6.6 Judges

The third case of each term takes place at night and has a judge. Each one sets a decree aimed at exactly one of the player's habits.

| Judge | Decree | The habit in question |
|---|---|---|
| Woodpecker Clerk | Mondays don't count | Collecting only one weekday |
| Vulture | Sundays don't count | Collecting only one weekday |
| Hermit Crab | Half the strength | Tearing a lot |
| The Pendulum | 2 fewer rips, sentence at 85% | Relying on the next round |
| Alarm Clock | After every 3 pages torn, the calendar just torn is flipped again | Tearing non-stop |
| Night Owl | All calendars are face down until torn or ripped | Planning everything ahead |
| The Ruler | A combo type already used in the case no longer adds its multiplier | Repeating one combo |
| The Hourglass | The sentence grows by 10% after every rip | Slow and steady |
| Bookworm | Chews up one calendar every round | Relying on many calendars |
| The Mirror | Locks up one cellmate every round | Relying on one cellmate |
| **Infinity** (final court) | Bans one more weekday after every rip | Every old habit |

![The Pendulum's sentence: the crime, the court's decree and the number to rip.](img/ban-an.jpg)

### 6.7 Replay

- **Six case files** change the starting point; for example, Half Asleep has only 3 strength but 6 rips. **Five sentence levels** raise the difficulty step by step.
- The **Prison Book** records every cellmate, item and judge encountered. There are 37 things that unlock through what the player does.
- **Today's Page:** each real day has one run that is the same for everyone. Finish it and you get to tear off that day's calendar page and stick it in the book. For days you didn't play, the book simply says: *"You were busy living that day. Good."*
- **Next Week:** keep playing forever after winning.

## 7. Progression and difficulty

A run is one week: seven terms named after the seven weekdays, each with three cases: Morning, Noon and Night. With every term, **one point is worth more time**, so the numbers on screen stay short while the story they tell keeps growing.

| Term | Each point is | Calendars | Sentence: Morning · Noon · Night | What's new | Runs that end in this term |
|---|---|---|---|---|---|
| 1 · Monday | 1 day | 3 | 420 · 563 · 714 | Combos, cellmates, judges | 0% |
| 2 · Tuesday | 1 week | 4 | 6,000 · 8,040 · 10,200 | Fourth calendar, Gift Calendar pack | 2% |
| 3 · Wednesday | 1 month | 4 | 18,000 · 24,120 · 30,600 | The hard judges | 14% |
| 4 · Thursday | 1 year | 5 | 50,000 · 67,000 · 85,000 | Fifth calendar, sewing jerseys | 18% |
| 5 · Friday | 1 century | 5 | 118,000 · 158,120 · 200,600 | Take two items from mystery packs | 22% |
| 6 · Saturday | 10,000 years | 6 | 420,000 · 562,800 · 714,000 | Sixth calendar | 15% |
| 7 · Sunday | 1 billion years | 6 | 1,250,000 · 1,675,000 · 2,125,000 | The final court, Infinity | 12% |

*Night sentences are also multiplied by 0.72 to 1.15 depending on how harsh the judge's decree is.*

**How to read the last column.** A program playing by the game's real rules with the skill of an average player (knows how to build combos, buys what feels right, sometimes miscalculates) played 800 runs. It won **18%** of them. Most of the others ended in the middle stretch, once the player had managed to build an engine of their own and knew what it was missing.

| Bot skill | How it plays | Runs | Wins |
|---|---|---|---|
| Beginner | Tears on instinct, buys at random | 600 | 0%. 89% clear the first term, most stop in terms 2 and 3 |
| Average | Knows how to build combos, buys what feels right | 800 | 18% |
| Skilled | Considers every way of tearing, saves strength, buys to fit its engine | 240 | 61% |

With the same rules, someone who calculates wins more than three times as often as someone who plays by feel. That is the evidence for the promise of "a slot machine you can calculate".

There is one more test for the first pillar. Take a run that is going strong at the end of the second term, then hand it to a bot that only pulls the rope, never tears and never buys. On average, that bot must lose within three cases. If it gets further, some cellmate is playing the game for the player, and that cellmate has to be fixed. The Hibernating Bear has to "eat its fill before sleeping" because of this test.

## 8. Art and audio

### 8.1 Visual rules

- **Everything is torn-paper collage.** Every edge has a frayed white border and every layer casts a shadow, so the page the player tears and the world outside are made of the same material.
- **One colour per weekday,** from the grey of Monday to the red of Sunday. The spine of each calendar shows a band of colours for the pages to come. Weekday names are always written out, never relying on colour alone.
- **The cell is grey, the world outside is vivid.** Only in the ending does colour flood into the room.
- **The hills, clouds and sky outside the window are pasted together from old calendar pages.** Look closely and you can see faint printed words and numbers: the world outside is made of the days the player has torn away.
- The warden is a rooster, because roosters keep the time. Every cellmate has committed a crime against time: Pickle Jar was left so long it turned sour, and Mayfly has "a one-day sentence, which means life".

### 8.2 The intent of each term

All seven terms look out of the same window. The neighbour's red-tiled house appears in all seven scenes, standing still while everything around it changes.

| Term | Outside the window | Intent |
|---|---|---|
| Day | A small alley, lights switching on and off, laundry on the line | The neighbour's calendar hangs right there, missing one page |
| Week | A weekend market unfolds and packs up, bougainvillea slowly climbs | Life has a rhythm, and that rhythm doesn't wait for you |
| Month | A tropical almond tree through four seasons, the moon waxing and waning | The egg at the foot of the tree hatches into a gosling |
| Year | Tube houses grow into a big city; the gosling flies a red kite until it is an old goose, then hands the string to a grandchild | You have just ripped through a whole lifetime |
| Century | Flying cars stuck in traffic above the clouds, then moss, then cats found a nation | What seems eternal is also only a moment |
| Ten thousand years | An ice age, a sea rising until fish swim through the bars, a desert | There is nobody left to compare yourself with |
| Billion years | The sun swells red, the stars go out one by one | Only the light in the neighbour's window is still on |

![Seven terms, the same window: day, week, month, year, century, ten thousand years, billion years.](img/bay-ky.jpg)

### 8.3 Visual effects (VFX)

| Effect | When | Purpose |
|---|---|---|
| Paper curls with the finger and tears from the corner along the perforation | Every tear | Tearing is the most frequent action, so it must feel the best |
| Numbers pop up right on the calendar or cellmate | As each part is added | Shows who contributed how much without reading a table |
| The whole cell freezes for a third of a second | Just before the total drops | Lets players hold their breath |
| Paper storm | Rips of 5 times the sentence or more, bigger still from 20 times | Three levels that can be told apart at a glance |
| Time passes outside the window | After every rip, longer or shorter according to the number | Gives the score a shape |
| Paper piles up on the floor, and the wind sweeps it away after the case | Throughout the case | Shows how much you have torn |

![Three rips: just enough for the sentence, 8 times and 40 times the sentence.](img/bao-giay.jpg)

### 8.4 Music

Twelve tracks grow out of **one whistled tune**, set to the tones of the Vietnamese sentence "Xé thêm một tờ nữa thôi" (Just tear one more page). The tune has one note left hanging as if waiting, then two knocks in place of the last two notes, so throughout the game it is never sung to the end. A ticking clock keeps time instead of drums.

| Track | Genre | Main instruments |
|---|---|---|
| Day · the alley | Bolero, a languid cha-cha | Guitar, double bass, whistling |
| Week · the market | Syncopated baião | Accordion and harmonica haggling, pots and pans keeping time |
| Month · four seasons | Pentatonic | Đàn tranh (zither), flute and đàn nhị (two-string fiddle) taking turns by season |
| Year · the city | City pop with funk | Electric piano, saxophone |
| Century · flying cars | 18th-century-style counterpoint | Early synthesiser, a machine voice that knows only the words "tick" and "tock" |
| Ten thousand years · ice and sea | Slow ambient | Stone chimes, glasses, a distant choir |
| Billion years · dying stars | Almost silence | Celesta, thin strings; the ticking slows down and stops |
| In court | A solemn but funny tango | Organ, with the gavel on beat one |
| Final court · Infinity | Orchestral, in 7/8 | The whistled tune inverted as if in a mirror |
| Visiting day | Waltz | Old piano, cello, a spoon stirring a cup of tea |

In the ending the clock falls silent. The whistled tune finally reaches its end: the two knocks become two notes, sung on exactly the words "hôm nay" (today), and instruments from all seven terms step out one by one to join in.

### 8.5 Sound effects (SFX)

Tearing uses the sound of real paper. Each extra page grabbed gives a slightly higher "tick", so the ear can count the pages in your hand. During scoring, each addition climbs in the key of the current track. Every cellmate has its own sound when contributing, and big rips add the sound of a whole stack of paper bursting up and fluttering down.

## 9. Player guidance

The tutorial is also the opening of the story, and lasts less than half a minute:

| When | What the game does | What the player learns |
|---|---|---|
| Title screen | The game's title is printed on a calendar page hanging in the neighbour's house, with the rooster warden lurking outside the door. To play, tear it | How to tear, and has just committed a crime without knowing it |
| "Accidentally tore a page off the neighbour's calendar. Sentence: 3 days." | The cell has a single calendar. Tear three pages and the sentence is over, and the door opens | Each page is one day |
| "Hold on. Did you just tear a calendar?" | Arrested again for tearing a calendar in jail, and the wall gains two more | The game's real rules, told as a joke |
| First real case | The wall can always make three of a kind with just one page. One hint: "Pull 1 page to make it Thursday" | Combos, through their own first big rip |
| From then on | Each new thing gets a single line, shown once at the right moment | Cellmates, tools, strength, court |

## 10. Controls and UI

| Action | Touch | Mouse | Keyboard |
|---|---|---|---|
| Tear one page | Tap or flick | Click, or scroll one notch | The calendar's number key |
| Tear several pages | Pull down slowly | Pull down slowly | Press repeatedly |
| Rip the whole wall | Pull the rope or tap the RIP sign | Same as touch | Space |
| View or reorder cellmates | Tap to view, drag to reorder | Same as touch | |
| Skip through scoring | Tap | Click | Space |
| Take a break | Button in the right corner | Button in the right corner | Esc |

Everything needed for a decision is on one screen: the sentence remaining, the wall of calendars, strength, the current combo and the row of cellmates. The current combo updates while the hand is still pulling. There are three speed settings, plus options for large text, reduced flashing, reduced motion and left-handed play. Runs save automatically in the browser.

![On a phone: the title screen, during play, and visiting day.](img/dien-thoai.jpg)

## 11. Scope

| Item | Playable demo |
|---|---|
| One run | 7 terms, 21 cases |
| Content | 46 cellmates, 20 tools, 6 inks, 11 odd calendars, 11 judges, 10 privileges |
| Replay | 6 case files, 5 sentence levels, 37 things to unlock, a daily run, endless play |
| Music | 12 tracks |
| Language | Vietnamese |
| Platform | Desktop and phone browsers |

### The story and its two endings

The torn page belonged to the old goose, and on its back was a recipe for chè (a sweet dessert soup). During a run, the first page torn in a case may carry a scrap of a letter from the goose. There are twelve scraps, scattered from days to billions of years.

> *"I only remember up to 'add the sugar and you absolutely must not'. Must not what?"*
>
> *"The little one asked where the man next door was. I said he'd be away for a few days. They sat down and counted."*
>
> *"I remember the last part now: you absolutely must not eat it alone. The door isn't locked."*

Win the final court, and the judge passes an infinite sentence. Only one page is left on the wall: **TODAY**.

- **Tear it** and the window goes dark. *"You have served your time. There are no days left to go anywhere."*
- **Leave it**, doing nothing at all, and the door opens. *"The door was never locked. You just looked busy tearing."* Then the goose's voice: *"Come over for some chè. It's still hot."*

For twenty-one cases, the game teaches players that to move on they must tear. The last thing to relearn is to stop. Wishing the days away is the same as tearing up your own life, and the game never says so anywhere.

![Leaving Today's Page alone: the cell wall opens like a sheet of paper torn in two, and outside is the neighbourhood from all seven terms.](img/ket.jpg)

## 12. Glossary

| Term | Meaning |
|---|---|
| Sentence | The number that must be ripped in one case |
| Case, term | A case is one level; the Morning, Noon and Night cases make a term; seven terms make a run |
| Strength | The number of pages you can tear singly in a case |
| Rip | A pull of the rope; each case allows a limited number |
| Combo | Pages of the same weekday, or consecutive days |
| Cellmate | A character who shares your cell and contributes to every rip |
| Decree | The judge's own rule in a Night case |
| Instant noodles | Money. Saved noodles swell |
| Visiting day | The shopping stop after each case |
| Today's Page | A daily run shared by everyone; also the last calendar page of the story |
