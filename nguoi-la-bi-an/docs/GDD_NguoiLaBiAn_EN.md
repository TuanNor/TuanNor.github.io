# Người Lạ Bí Ẩn (The Mysterious Stranger)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/nguoi-la-bi-an](https://tuannor.github.io/nguoi-la-bi-an/)

![A funeral in the rain at the village cemetery. The stranger, with a black umbrella and a red rose, stands apart from the relatives.](img/bia.jpg)

## 1. Summary

- **What it is:** a dark comedy management game. You run a service that rents out "mysterious strangers": clients book while they are still alive, and at their funeral a stranger appears, weeps quietly and leaves, so that the whole family wonders about it for the rest of their lives.
- **What the player does:** reads the client's file, spends the client's budget on an actor and props, then watches the funeral unfold, handles incidents and presses **F** at exactly the sacred moment.
- **Core challenge:** the three scoring criteria (Grandeur, Solemnity, Mystery) pull in different directions, and every dollar saved is your profit.
- **Playable demo:** 3 locations, 9 funerals, about 25–30 minutes, runs in a desktop browser.
- **Target platform:** PC, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Management, event planning, dark comedy |
| View | 2D pixel art, camera looking down at an angle (3/4 view, about 75°) |
| Platform | PC (the playable demo runs in the browser) |
| Target audience | Ages 18–35, casual to mid-core, fans of "job" games with a story such as *Papers, Please* |
| Length of an order | 3–4 minutes: 1–2 minutes of planning, a 72-second funeral, 30 seconds of scoring |
| Reference games | *Papers, Please* (a budgeted problem each day), *Two Point Hospital* (humorous management), *Hitman* (keeping a secret in a crowd) |

**Inspiration.** In the US there is a service called Dark Secret: for around 500 USD, they send a stranger to a funeral to act as if they had a special relationship with the deceased, then disappear without explanation. The game places that idea in a Vietnamese funeral: white mourning headbands, incense bowls, yellow chrysanthemums, a brass band and a family that loves to gossip.

### Player Fantasy

You are **the director of the last story** the deceased wants to leave behind. Nobody knows you exist, but years later, at every death anniversary, the relatives still ask each other about your stranger.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Every dollar is a choice** | The client's budget is the pressure behind every decision | If a feature creates no money trade-off, it goes to the back of the queue or gets cut |
| **Mystery is the product** | Clients don't buy a funeral, they buy a question nobody can answer | When choosing between explaining and leaving it open, leave it open |
| **Dark comedy that respects the dead** | The humour comes from the living (nosy relatives, an actor forgetting the part, reporters), never from death | If a joke mocks the deceased, cut it; if a funny incident is caused by the living, keep it |

**Not in this game:** combat, gore or the supernatural (the mystery comes from people); managing several branches (each order must be a specific problem); and an answer to the client's secret.

## 4. Core loop

```
 Order book ──► Client file ──► Planning ──► Funeral (72 seconds) ──► F at the grave ──► Scoring
      ▲                                                                                     │
      └───────────────── open a new order, or replay for a better result ◄──────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Client file | Reads age, job, wishes and notes about the family; checks the budget and three thresholds | Curious about this person |
| Planning | Hires an actor and picks props; three forecast bars update at once | Torn: save money or play safe |
| Funeral | Watches the plan run, handles incidents, presses F at the right time | Mildly tense, solemn |
| F at the grave | Presses F one last time, and the whole family bows | Closing a story |
| Scoring | Sees the three bars, stars, payment and what the relatives say | Satisfied, or wants another go |

The playable demo was built to answer one question: is it fun to trade off three criteria on a limited budget, and then watch your own plan run (or fall apart)?

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Budget and profit | Every dollar is a choice | Leftover money is the player's real score |
| Three bars and thresholds | Every dollar is a choice | Each item raises one bar and lowers another |
| Each client's special rules | Mystery is the product | Only a close reading of the file reveals what the client wants |
| Actors with personalities | Dark comedy, respect | Cheap ones forget the part, expensive ones almost never slip |
| Incidents during the funeral | Dark comedy, respect | The living cause trouble, and the player smooths it over |
| The F key and the sacred moment | Dark comedy, respect | A serious ritual set inside an internet joke |
| Gossip after the funeral | Mystery is the product | Shows players how well their "product" worked |
| Three locations | Mystery is the product | Each keeps secrets in a different way |

## 6. Systems

### 6.1 Orders, budget and payment

Each order has a budget, three minimum thresholds, an expected number of incidents and 1–3 special rules written in the file.

The cost of a plan is the total price of the actor and props, and can't exceed the budget. After the funeral, the client pays according to the number of thresholds met:

> **Payment = Budget × (40% + 20% × thresholds met)** · **Profit = Payment − Cost**

Meeting all three thresholds earns the full budget. Each one missed costs 20%, so a miss isn't an outright loss, but a plan that saves too hard can lose money.

**Example (ông Tư's order, budget $400):** hire Cô Mai ($50), then choose Artificial Rain ($80), Handwritten Letter ($25), Black Umbrella ($20) and Lanterns ($40). Cost: $215.
All three thresholds met: profit 400 − 215 = **$185**. One missed: 400 × 80% − 215 = **$105**.

Each order shows 1 to 3 stars, one per threshold met. The order book keeps the best result for each order, and players can redo any order already unlocked.

### 6.2 Three bars

| Bar | What it measures | Usually raised by | Usually lowered by |
|---|---|---|---|
| **Grandeur** | Is the funeral grand enough? | Limousine, wreath, brass band | A plan that is too plain |
| **Solemnity** | Is the mood dignified? | An actor with real tears, lanterns, F at the right time | Band music, sunglasses, an actor laughing by mistake, F at the wrong time |
| **Mystery** | Will the relatives wonder? | An unsigned letter, fog, a black umbrella, a cold actor | A wreath with a name on it, being questioned, being photographed |

> **Score per bar = Location base + Actor + Props + Client's special rules + Events during the funeral**, limited to 0–100.

In the example above (ông Tư's order at the village cemetery): Grandeur 25, Solemnity 65, Mystery 70, against thresholds of 25 / 40 / 40, so all three are met. Mystery is made up of base 5, Cô Mai 10, rain 15, letter 20, umbrella 10, and ông Tư's special rule for "an unsigned letter", which adds 10.

During planning and during the funeral, bars show only their length and a white threshold line, with no numbers, so that players judge by eye instead of calculating like a spreadsheet. Numbers appear only on the scoring screen.

Base values for each location:

| Location | Grandeur | Solemnity | Mystery |
|---|---|---|---|
| Village cemetery | 5 | 25 | 5 |
| City cemetery | 10 | 20 | 10 |
| Pine hill | 5 | 30 | 15 |

### 6.3 Actors

Each funeral hires exactly one actor to play the stranger.

| Actor | Personality | Price | Grandeur | Solemnity | Mystery | Chance of forgetting the part | Drives off nosy relatives | Available from |
|---|---|---|---|---|---|---|---|---|
| Cô Mai | Rookie | $50 | 0 | +10 | +10 | 55% | – | Week 1 |
| Anh Khải | Cold as ice | $100 | +5 | +5 | +25 | 25% | 50% | Week 1 |
| Bà Lan | Real tears | $120 | 0 | +20 | +10 | 10% | – | Week 1 |
| Ông Quý | The old phantom | $170 | +10 | +15 | +30 | 5% | 40% | Week 2 |

The actor's price is how the game "sells" safety: a cheap actor saves money but creates more work during the funeral.

### 6.4 Props

| Prop | Price | Grandeur | Solemnity | Mystery | In the scene |
|---|---|---|---|---|---|
| Black limousine | $150 | +25 | +5 | +15 | Drives in, the stranger steps out, and it leaves at the end |
| Glossy black umbrella | $20 | 0 | +5 | +10 | The stranger holds it throughout |
| Artificial rain | $80 | +10 | +10 | +15 | Rain falls over the whole scene, with sound |
| Deep red rose | $30 | +5 | +5 | +10 | Carried by the stranger and laid on the grave on leaving |
| Dark sunglasses | $15 | 0 | −3 | +8 | Nobody sees the stranger's eyes |
| Sealed handwritten letter | $25 | 0 | +5 | +20 | An unsigned letter appears on the grave after the stranger leaves |
| Paper lanterns | $40 | +10 | +10 | 0 | Two lanterns, one on each side of the grave |
| Fog | $60 | +5 | 0 | +15 | Thick fog drifts through the scene |
| Giant wreath | $70 | +25 | +5 | −10 | A wreath with the sender's name on its ribbon |
| Brass band | $90 | +30 | −5 | −5 | Three musicians play, and everyone turns to look |

The wreath and the band are the two "trap" items: very strong for Grandeur but harmful to other bars, and some clients have special rules that punish them heavily.

### 6.5 The live funeral

Every funeral lasts 72 seconds and follows a fixed timeline, so that players can learn the rhythm and anticipate the sacred moments.

| Second | Beat | What happens in the scene |
|---|---|---|
| 0 | Gathering | The relatives stand around the grave |
| 10 | The stranger appears | With the limousine: it drives in, the stranger steps out and walks to their place (until second 20). Without: the stranger walks in from the right edge |
| 26 | Lowering the coffin | The coffin is lowered over 7 seconds. **Sacred moment 1** (27–30.5 seconds) |
| 38 | Weeping | The stranger stands in silence as tears fall |
| 54 | Leaving | The stranger turns and walks away, laying the rose on the grave if there is one. **Sacred moment 2** (55–58.5 seconds). The letter appears at second 58, and the limousine drives off at second 62 |
| 66 | Watching | The whole family looks after them |
| 72 | F at the grave | The game waits for the player to press F to end the ceremony |

#### Incidents

Incidents fall between 13–23, 31–35 and 39–52 seconds and never overlap a sacred moment, so players never have to choose between handling an incident and pressing F. Each allows **4.5 seconds** to respond, shown by a yellow icon above the character with a closing time ring (turning red below 30%).

| Incident | Signal in the scene | How to handle it | In time | Missed |
|---|---|---|---|---|
| **Nosy relative** | A ! above a relative walking towards the stranger | Click that person, or press E | Mystery +2 | Mystery −15 |
| **Actor forgets the part** | A ? above the stranger, who looks around in confusion | Click the actor, or press E | Solemnity +2 | Solemnity −10, Mystery −8 |
| **Paparazzi** (from week 2) | A ! above someone with a camera coming in from the right edge | Click the reporter, or press E | Mystery +2 | Mystery −15, the screen flashes white |

Each incident is chosen as follows: first the game rolls against the actor's chance of forgetting the part; if that doesn't happen, from week 2 there is a 45% chance of a reporter, and otherwise it is a nosy relative. With nosy relatives, Anh Khải (50%) and Ông Quý (40%) may make the person lose their nerve and go back on their own, for Mystery +3 with no action from the player.

Nosy relatives standing to the left of the grave walk around below it, never across it. The E key always handles the incident with the least time left.

### 6.6 The F key and the sacred moment

"Press F to pay respects" started out as a famous gamer joke. Here it becomes a serious ritual in two parts:

| Part | Rule |
|---|---|
| **F at the right time** | Pressed during a sacred moment: Solemnity +8, counted once per moment. Pressed outside one, or pressed again: Solemnity −4, with a reaction from a relative ("Huh, is it time already?") |
| **F at the grave** | After second 72, the ceremony ends only when the player presses F: the bell tolls, the whole family bows, the scene darkens and a beam of light falls on the grave |

A sacred moment is announced by **three signals within the scene**: the bell tolls once with a ring wave spreading from the grave, the whole family bows, and the scene dims gently except around the grave. The game uses no button prompt or countdown bar, so that F feels like a ritual and not a response to a prompt.

![The sacred moment as the coffin is lowered: the bell tolls, the family bows, and the scene darkens around the grave.](img/khoanh-khac-thieng.png)

### 6.7 Results and gossip

The scoring screen shows the three bars with numbers and thresholds, the stars, the accounts (payment, cost, profit), the number of F presses, and everything that happened (which special rules added or subtracted points, which incidents were handled in time).

The Mystery result is told through a line of family gossip, because that is the "product" the client bought:

| Mystery | What the relatives say |
|---|---|
| 85 and up | A year later, the death anniversary has a single topic: "Who on earth was that stranger?" |
| 60–84 | The relatives debate it all through dinner and split into two camps |
| 35–59 | Someone wonders about it for a few days, then forgets |
| Below 35 | A cousin recognises the stranger from a shampoo advert. The secret doesn't last through lunch |

## 7. Progression and difficulty

Nine orders are divided into three weeks, each in one location. Within a week, playing one order unlocks the next. A new week opens once every order of the week before has been played. Each week ends with a summary and a title based on the week's total stars: 8 stars and up is "Director of Questions", 5–7 stars is "Professional Stranger", under 5 stars is "Still Recognisable".

| # | Client | Location | Budget | Thresholds G / S / M | Incidents | Special rules | Plans that earn 3 stars |
|---|---|---|---|---|---|---|---|
| 1 | Ông Tư, bicycle repairman | Village | $400 | 25 / 40 / 40 | 2 | Letter: Mystery +10 | 1,204 / 1,757 |
| 2 | Bà Hạnh, literature teacher | Village | $550 | 35 / 60 / 50 | 3 | Band: Solemnity −30 · Rose: Solemnity +10 | 908 / 2,861 |
| 3 | Ông Bảy, tycoon | Village | $650 | 70 / 55 / 80 | 4 | Wreath: Mystery −20 · Limousine: Grandeur +10 | 156 / 3,058 |
| 4 | Cô Vy, lounge singer | City | $600 | 60 / 60 / 70 | 3 | Rain: Solemnity +10 · Band: Grandeur +10, Solemnity +15 | 1,254 / 3,918 |
| 5 | Ông Khang, accountant | City | $500 | 30 / 60 / 75 | 4 | Limousine: Solemnity −10 · Letter: Mystery +10 | 788 / 3,248 |
| 6 | Bà Diệu, gold shop owner | City | $900 | 80 / 60 / 85 | 5 | Wreath: Mystery −25 · Sunglasses: Mystery +5 | 203 / 4,096 |
| 7 | Thầy Minh, đàn bầu (monochord) master | Pine hill | $550 | 35 / 80 / 65 | 4 | Band: Solemnity −30 · Fog: Solemnity +10 | 868 / 3,660 |
| 8 | Anh Phong, pilot | Pine hill | $700 | 60 / 50 / 90 | 5 | Limousine: Grandeur +5 · Letter: Mystery +10 | 917 / 4,086 |
| 9 | Cụ Nguyệt, aged 96 | Pine hill | $1,000 | 80 / 75 / 95 | 6 | Rose: Mystery +10 · Wreath: Mystery −25 · Band: Solemnity −20 | 28 / 4,096 |

*G / S / M: Grandeur / Solemnity / Mystery.*

**How to read the last column.** A program tried every combination of actor and props within the budget of each order (the number after the slash), then counted those that meet all three thresholds when the player presses F correctly twice and misses no incidents. The column shows that every order can be won, and that difficulty rises as intended:

- Each week ends with a "gatekeeper" order with very few solutions (order 3: 156, order 6: 203, order 9: only 28).
- Orders in the middle of a week are easier, so players can try new props and actors.
- Incidents rise from 2 to 6. The most profitable plan usually only just meets the thresholds, so a single missed incident costs a star: players choose between more profit and more safety.

An automated bot also completed all 9 orders with a safe plan and earned the full 27/27 stars.

### Each week teaches one new thing

| Week | What's new | How it's taught |
|---|---|---|
| 1 · Village | Three bars, the budget, nosy relatives and forgotten parts, the F key | Order 1 is the tutorial (section 9) |
| 2 · City | Paparazzi, the actor Ông Quý, a client with a "reversed" rule (Cô Vy loves the band) | The first incident of order 4 is always a reporter, with a pause to explain |
| 3 · Pine hill | Very high Solemnity and Mystery thresholds, several incidents at once | Nothing new is taught; this is the final exam |

## 8. Art and audio

### 8.1 Visual rules

- **320×180 pixel art**, scaled up with sharp edges. The 3/4 camera shows faces and postures (weeping, bowing, turning to look), because the mystery in this game comes from people.
- **The crowd is warm grey**, with close family in white mourning headbands.
- **Only what the player has staged gets an accent colour:** the deep red of roses and ribbons, the orange of lanterns, the glossy black of the umbrella and limousine. The test: players must recognise their own items within one second.
- **Amber is reserved for incident markers** and never used as decoration. Markers always come with a shape (! or ?) and a time ring, never colour alone.
- The main grave has a portrait, an incense bowl with rising smoke and two pots of yellow chrysanthemums.

### 8.2 The intent of each location

Each location is both a different mood and a statement about how secrets survive.

| Location | Light and colour | Weather and ambience | Intent |
|---|---|---|---|
| **Village cemetery** | Warm late-afternoon sun from the top left, yellowish greens, a banyan tree, rice fields | Light wind, falling leaves, crickets | An ordinary life comes to a close. Ông Tư "never had a single secret", so the first secret in the game is a small gift |
| **City cemetery** | Cold blue-grey, rows of identical headstones, halos of street light on wet asphalt | Constant drizzle | The dead easily become anonymous in a city. The new threat is the lens: here, a secret gets photographed |
| **Pine hill** | Moss green, early sun slanting through the pines | Constant drifting mist, wind in the pine forest | A place where nobody sees anybody clearly. The deepest secret (cụ Nguyệt's seventy years) is kept in the haziest place |

![The city cemetery: rain, street lights, and a nosy relative walking towards the stranger.](img/dam-tang-thanh-pho.png)

![The pine hill: morning mist and sun slanting through the pines.](img/dam-tang-doi-thong.png)

### 8.3 Visual effects (VFX)

| Effect | When | Purpose |
|---|---|---|
| Ring wave from the grave | The bell tolls at a sacred moment and at F at the grave | A visible signal for the sacred moment |
| Rising golden sparks | F pressed at the right time | Rewards a correct action |
| Red border around the screen | F at the wrong time, an incident missed | Signals an error without words |
| Camera flash | A reporter gets the photo | Lets players "see" the secret exposed |
| Dispersing puff of smoke | An incident is resolved | Confirms that the action worked |
| Tears, falling rose petals | The stranger weeps, or leaves | Tells the story without words |
| Rain with splashes, drifting mist, incense smoke, falling leaves | Depending on location and props | A mood of its own for each place |
| Beam of light on the grave | F at the grave | The most beautiful image of each funeral |

### 8.4 Sound (SFX)

All sound is synthesised in code right in the browser, with no files to load.

| Group | Sound |
|---|---|
| Ritual | A long temple bell: the strongest sound in the game, reserved for sacred moments and F at the grave |
| Characters and props | Footsteps, the limousine engine, a car door, rustling paper, the band, a camera shutter |
| Feedback | Two soft notes when right, a low tone when wrong, a small bell for an incident, coins for payment, a star sound for scoring |
| Ambience | Rain, wind, the murmur of the crowd (falling silent as the ceremony ends), crickets in the village, thunder when rain is hired in the city |

The game has no background music: the quiet between the rain and the murmuring makes the bell stand out, so players can hear a sacred moment even without looking at the screen.

## 9. Player guidance

The game teaches by doing, one thing at a time, and pauses only when the player meets something for the first time:

| When | What the game does |
|---|---|
| First launch | A short introduction: what the service is, and the four steps of play |
| Order 1 | Two incidents are chosen in advance (one nosy relative, one forgotten part) so that players meet both kinds |
| First sacred moment, nosy relative, forgotten part and final F | The game pauses and shows 1–2 lines of explanation below the scene; press Enter to continue |
| Sacred moments in order 1 | A small faint F appears on the grave. From order 2 it is gone, and players read the signals in the scene themselves |
| First reporter (order 4) | The game pauses and explains |

## 10. Controls and UI

| Action | Mouse | Keyboard |
|---|---|---|
| Choose an actor or props | Click a card | – |
| Handle an incident | Click the character with a ! or ? (hovering shows a selection frame) | E (the incident with the least time left) |
| Pay respects | The F button on the right | F |
| Pause | – | Esc (the game pauses by itself when you switch tabs) |
| Sound on or off | Button at the top of the page | M |

The funeral screen is split in two: the scene on the left; on the right, the caption for the current beat, three bars, the incident card (repeating it in words), the F button and an event log. Progress is saved in the browser.

![The funeral screen: the scene on the left, with bars, incident card and F button on the right.](img/dam-tang-thanh-pho-ui.png)

![The planning screen: choosing an actor and props while three forecast bars update at once.](img/len-ke-hoach.png)

## 11. Scope

| | Playable demo | Vision for the full game |
|---|---|---|
| Funerals | 9 | About 30 |
| Locations | 3 | 3–4, adding an ancestral hall |
| Actors and props | 4 actors, 10 props | About 10 actors, 40 props |
| Incident types | 3 | Adds late deliveries, a second stranger, relatives quarrelling |
| Economy | Profit per order, order book | Actor salaries, company upgrades, VIP clients |
| Consequences | A line of gossip after each funeral | Families you have served start investigating the company |
| Platform | Desktop browser | PC, built in Unity |

## 12. Glossary

| Term | Meaning |
|---|---|
| The stranger | The character played by the company's actor, who appears at the funeral |
| Three bars | Grandeur, Solemnity, Mystery |
| Threshold | The minimum score the client requires for each bar; a white line on screen |
| Special rule | An instruction in the client's file that adds or subtracts points when the player uses that prop |
| Sacred moment | Two short windows (as the coffin is lowered and as the stranger leaves) when pressing F earns points |
| F at the grave | The required F press that closes every funeral |
| Incident | Something unexpected during the funeral that must be handled within 4.5 seconds |
| Order book | The order select screen, which keeps the best stars and profit for each order |
