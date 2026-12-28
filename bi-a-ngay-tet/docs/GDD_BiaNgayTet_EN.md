# Bi-a Ngày Tết (Tết Billiards)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/bi-a-ngay-tet](https://tuannor.github.io/bi-a-ngay-tet/)

![The second-day dinner: four relatives are busy arguing, and "Rôm rả!" (Lively!) appears over the table.](img/bia.jpg)

## 1. Summary

- **What it is:** a 2D ball-bouncing action game seen from above a Tết (Lunar New Year) dinner table. Your relatives' questions fly at you like billiard balls.
- **What the player does:** doesn't dodge and doesn't answer. You turn a tray of candied fruit to bounce questions into other people, so that the relatives start talking to each other. While the whole table is chattering, you slip away towards the door.
- **Core challenge:** each person has one sore spot and one person they tend to argue with. Hit the right person and two or three of them argue in a chain; keeping the whole table busy at once takes good angles and timing.
- **Playable demo:** 3 dinners, 6 relatives, a grandmother and a little cousin, about 7 minutes per run, in a desktop browser.
- **Target platform:** PC, single player. Made for Global Game Jam 2027, held in late January, right before Tết.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Physics action (ball bouncing), family situation comedy |
| View | 2D, looking straight down at the dinner table |
| Platform | PC (the playable demo runs in the browser, mouse only) |
| Target audience | Vietnamese game jam judges and Vietnamese players in general: everyone has been questioned over a Tết dinner |
| Session length | 3 dinners: 1.5–2, 2–3 and 3 minutes, 6.5–8 minutes in total without retries |
| Reference games | Billiards (reflection angles, chain collisions); *Heart-to-Heart* (dodging mum's questions as bullets); *Epic Showdown: New Year Reunion* (coping with relatives' questions at Tết) |

**Inspiration.** Other games on this theme have the player answer or shoot back at each question. Here the question is the ball and the dinner is the billiard table: you don't reply to anyone, you only bounce things so that your relatives talk among themselves, and you win by sneaking off. The setting is the three days of Tết: day 1 with dad's parents, day 2 with mum's parents, day 3 at the big family party.

### Player Fantasy

**You get past the whole family without answering a single question.** "How much do you earn?" comes flying in, you tilt the tray, and it sails into Uncle Tư, who is showing off his motorbike and turns to argue with Uncle Hai; across the table, Aunt Ba and Aunt Năm are fighting over who made the soup. The whole table is buzzing, and you are already at the door.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Never answer, only redirect** | Players never choose an answer; everything is done by bouncing questions | If a feature adds a dialogue menu or a choice of words, cut it |
| **Know everyone's sore spot** | Knowing which topic gets to which relative is the key, more than quick hands | If a feature rewards only reflexes and not knowledge of the characters, it goes to the back of the queue |
| **A lively table is a win** | You win when others are busy talking to each other, not when someone is beaten | If a feature makes a relative lose or lose face, cut it |

**Not in this game:** choosing answers; health bars for relatives; throwing food at people; questions about truly painful things. Topics stay light: salary, motorbikes, sweethearts, exam scores, dishes, Chinese chess.

## 4. Core loop

```
 A relative is about to ask ──► Aim the tray at a sore spot ──► Bounce (smash if timed well) ──► The chain spreads ──► Chair slides towards the door
              ▲                                                                                                                      │
              └─────────────────────────── new questions; chains die down on their own, so keep bouncing ◄───────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Watch | Sees a relative raise their chopsticks and clear their throat, with a topic icon overhead | Startled |
| Aim | Turns the tray towards whoever has that topic as a sore spot | Thinking fast |
| Bounce | The question rebounds off the tray; a well-timed press smashes it | Thrilled on a hit |
| Chain | Whoever is hit turns to argue with someone else, and more people become busy | Laughter and chaos |
| Sneak | The chair slides towards the door while enough people are busy | Tense |

Getting hit by too many questions fills the embarrassment bar: you are pulled back to your chair and replay the dinner. Reaching the door wins the dinner, and a photo appears: the whole table buzzing, your chair empty.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Candied-fruit tray that bounces questions | Never answer, only redirect | It is the player's only action |
| Well-timed smash | Never answer, only redirect | Rewards timing and opens difficult shots past people in the way |
| Each person's hidden sore spot | Know everyone's sore spot | Players discover it and remember the characters |
| Lively chain | A lively table is a win | One good bounce keeps several people busy |
| Sneak bar | A lively table is a win | You win by disappearing, not by beating anyone |
| Grandma serving food | A lively table is a win | A warm breather in the middle of the rush |
| End photos and the ending | A lively table is a win | Closes the game on the message that they ask because they care |

## 6. Systems

### 6.1 The tray

| Parameter | Value | Reason |
|---|---|---|
| Position | In front of the character, rotating around them with the mouse, radius 0.6 m | Players only aim; no movement needed |
| Tray length | 1.0 m | Enough to block, not enough to cover everything |
| Normal bounce | Reflects off the tray surface, keeping 90% of its speed | As predictable as billiards |
| Smash | Left click within 0.15 seconds before contact: speed ×1.6, passes through 1 person whose sore spot it isn't | Rewards timing and difficult shots |
| Predicted path | The next stretch of the bounce is shown faintly | Goes easy on new players |

### 6.2 Questions

| Topic | Icon | Example |
|---|---|---|
| Money | Coin | "How much do you make this year?" |
| Motorbike | Motorbike | "When are you getting a motorbike?" |
| Love life | Heart | "Are you seeing anyone yet?" |
| Studies | Book | "What did you get in your exams?" |
| Cooking | Pot | "Who made this dish?" |
| Chinese chess | Chess piece | "Who won the game yesterday?" |

- Before asking, a relative raises their chopsticks and clears their throat for 0.8 seconds, with the topic icon overhead.
- Flight speed: 4 m/s in dinner 1, 5 m/s in dinner 2, 6 m/s in dinner 3. If a question hits someone whose sore spot it isn't, that person asks you again, 1 m/s faster.
- Question rate: one every 4 seconds in dinner 1, one every 1.2 seconds in dinner 3. Each relative rests at least 4 seconds between questions, and this rest takes priority over the question rate.
- A question survives 3 bounces at most, and dissolves into laughter when it leaves the table.

### 6.3 Sore spots and lively chains

| Step | What happens |
|---|---|
| A sore spot is hit | That person blushes, is busy for 6 seconds, and fires a retort (a red ball) at the person they tend to argue with |
| The retort hits someone | That person is busy for 6 seconds and fires in turn |
| A busy person is hit again | Busy for 3 more seconds, with no new retort |
| Their usual opponent isn't at the table | No retort |

The rule "stay busy longer, but don't argue more" means a chain always dies out, so the player has to keep bouncing. Retorts never go for you: they pass through your tray and your body without counting, because the relatives are arguing with each other, not with you.

A chain is measured by how many relatives are busy at once. From 3 people, "Rôm rả!" (Lively!) appears in large letters. From 5 people, "Cả mâm rôm rả!" (The whole table's lively!) appears and everyone stops asking for 3 seconds.

### 6.4 Embarrassment and sneak bars

| Bar | Rules |
|---|---|
| Embarrassment (0–100) | +20 when hit by a question; drops by 7 per second when not being hit; when full, the dinner is lost |
| Sneak (0–100) | Rises 1.5 per second when at least half the relatives are busy (rounded up), 3 per second when all of them are. Counts only the relatives at the table who ask questions, not Grandma or the little cousin. Being hit while sneaking pauses it for 1 second without lowering it. If nobody is busy it stands still. When full, you reach the door and win the dinner |

The sneak bar never drops, so players always see themselves moving forward. The tray still works while sneaking.

For example, dinner 2 has 4 relatives who ask questions: with 2 busy, the bar rises 1.5 per second and takes about 67 seconds to fill; with all 4 busy it rises 3 per second and takes only about 33 seconds.

### 6.5 Special characters

- **Grandma** never asks anything. When a question hits her, she serves food to the whole table: everyone stops to eat for 3 seconds, neither asking nor busy. During those 3 seconds every clock stands still: busy timers, the sneak bar and the embarrassment bar. From dinner 2, she sometimes rolls a lucky-money envelope towards you; touching it gives −30 embarrassment.
- **The little cousin** (dinners 2 and 3) runs around the table and blocks questions. A question that hits them bounces off as if it had hit the table edge (counting as one bounce), and they giggle and run faster.

### 6.6 Relatives

| Person | Personality | Usually asks about | Sore spot | When it's hit, turns to |
|---|---|---|---|---|
| Uncle Hai | Head of the family, stern but kind, loves Chinese chess | Money | Chinese chess (just lost to Uncle Tư) | Uncle Tư: "You cheated yesterday!" |
| Uncle Tư | Cheerful, crazy about motorbikes, a show-off | Motorbike | Motorbike (starts bragging as soon as he's asked) | Uncle Hai: "I just put a new exhaust on mine!" |
| Aunt Ba | Dotes on her child, a good cook | Love life | Studies (her child just got in) | Aunt Năm, showing off her child's exam score |
| Aunt Năm | Capable, always comparing | Studies | Cooking (claims credit for the soup) | Aunt Ba: "I made this soup!" |
| Uncle Sáu | Quiet, loves bonsai, often dozes off | Chinese chess | Money (won a small lottery prize and hid it from the family) | Uncle Tư, who asks to borrow money for his motorbike |
| Cousin Út | Just started working, as afraid of questions as you are | Cooking | Love life | Aunt Ba: "What about you? Back in the day…" |

Each topic is asked by exactly one person, so every sore spot can be hit by a question. The table creates two chain loops: Uncle Hai with Uncle Tư, and Aunt Ba with Aunt Năm. Uncle Sáu and Cousin Út are the ways in: hit them and the chain runs into one of the two loops. A single bounce keeps 3 people busy at most; to have 5 or more busy at once in dinner 3, the player must hit both loops within a few seconds.

Sore spots are hidden at first. Once one has been hit, its icon appears faintly on that person's chair.

## 7. Progression and difficulty

| Dinner | Seated | What's new | Layout | Time |
|---|---|---|---|---|
| Day 1 · Dad's parents | Uncle Hai, Uncle Tư, Grandma | The tray, sore spots, a 2-person chain, the sneak bar | 1 round table, door right behind you | 1.5–2 minutes |
| Day 2 · Mum's parents | Aunt Ba, Aunt Năm, Uncle Sáu, Cousin Út, Grandma, little cousin | A 3-person chain, smashing through people, the cousin blocking shots, lucky money | 1 long table, door at the end of the room | 2–3 minutes |
| Day 3 · The big family party | All 6 relatives, Grandma, little cousin | Two tables: bounce from one to the other; chains of 5 or more | 2 tables side by side, the furthest door, an escape route past the other table | 3 minutes |

| Dinner | 0–30 seconds | 30–90 seconds | End of the dinner |
|---|---|---|---|
| Day 1 | Only Uncle Hai asks, slowly | Uncle Tư starts asking; his first "Motorbike" question is thrown at an angle that is easy to bounce back into him | The first question to hit Grandma introduces her rule |
| Day 2 | Four people ask in turn | The little cousin runs in, and questions come thicker | Aunt Ba and Aunt Năm argue loudly, with the music at full volume |
| Day 3 | The two tables alternate | Questions cross between the tables | In the last 15 seconds everyone asks at once: the most dangerous moment, and also the best chance for a big chain |

When a question gets close, time slows slightly so new players can aim. Each dinner has three star goals for those who want to replay it.

### Test results on the playable demo

The chain from Uncle Tư to Uncle Hai in dinner 1 works as designed: bounce a "Motorbike" question into Uncle Tư, he starts bragging about his bike, and Uncle Hai argues back. All three dinners run to the end without errors.

## 8. Art and audio

### 8.1 Visual rules

- Seen straight from above, with a round table and big-headed characters in the style of Tết folk prints, in warm reds and golds.
- Table setting: bánh chưng (sticky rice cakes), yellow apricot blossom, bowls and chopsticks, paper firecrackers.
- Each relative has 4 states: normal (eating, picking up food), about to ask (chopsticks raised, looking at you), busy (turned to someone else, pointing, blushing), and re-asking (frowning, turned back to you).
- Topic icons must be clear without words, so that international judges can play too.

### 8.2 The intent of each dinner

| Dinner | Mood | Intent |
|---|---|---|
| Dad's parents | Small, warm, few people | A familiar meal, a safe place to learn the rules |
| Mum's parents | More crowded, louder | The first feeling of being surrounded |
| The big family party | Two tables, a distant door | The true "whole family" feeling; the way out runs past the other table |

### 8.3 Audio

| Layer | Content |
|---|---|
| Music | Original spring music in layers: each busy person adds an instrument, so the longer the chain, the fuller the music |
| Questions | Mumbled voices with a questioning tone |
| Tray | A "clonk"; a smash leaves a streak of light |
| Table | Bowls and chopsticks, distant firecrackers, chatter that grows with the number of busy people |

## 9. Player guidance

| When | What the game does |
|---|---|
| Start of dinner 1 | Only Uncle Hai asks, slowly, with the line "Turn the tray to bounce" |
| Uncle Tư's first "Motorbike" question | Thrown at an angle that is easy to bounce back into him, so players almost certainly see their first chain |
| First hit on someone's sore spot | The topic icon appears faintly on that person's chair |
| First question to hit Grandma | She serves food to the whole table, introducing her rule |
| At all times | The next stretch of the bounce is shown faintly in front of the tray |

## 10. Controls and UI

| Action | Mouse | Keyboard |
|---|---|---|
| Turn the tray | Move the mouse | – |
| Smash | Left click just before the question touches the tray | – |
| Pause | – | P |

On screen: the embarrassment and sneak bars, discovered sore-spot icons on each chair, and "Rôm rả!" when a chain is long enough. The stars earned at each dinner are saved between sessions.

## 11. Scope

| | Playable demo | Full jam version |
|---|---|---|
| Dinners | 3 | 3 |
| Characters | 6 relatives, Grandma, little cousin | Same as the demo |
| End photos | One after each dinner | Adds a caption based on the longest chain, such as "Uncle Hai and Uncle Tư argue about a chess game for 3 minutes straight" |
| Language | Vietnamese | Adds English subtitles |
| Out of scope | Choosing answers, multiplayer, character customisation | Same as the demo |
| Platform | Desktop browser | PC, built in Unity, plus a web build |

### The ending

At the end of dinner 3 you reach the gate, and Grandma calls out: "Where are you off to, dear? Come and eat!" The whole family turns round smiling, with a place already saved for you. The last photo is of the whole family, this time with you in the middle. For the whole game the player looks for ways to escape, and the ending says the opposite: they ask because they missed you and they care, not to make things hard.

## 12. Glossary

| Term | Meaning |
|---|---|
| Tray | The tray of candied fruit the player uses to bounce questions |
| Smash | A press timed to when the question touches the tray: it flies faster and passes through one person |
| Sore spot | The topic that makes a relative blush and turn to argue with someone else |
| Retort | The red ball a busy person fires at whoever they usually argue with |
| Busy | The state of arguing with someone and not asking you anything |
| Lively chain | The number of relatives busy at the same time |
| Embarrassment bar | When full, the dinner is lost |
| Sneak bar | When full, you reach the door and win the dinner |
