# Chạy Mưa (Beat the Rain)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/chay-mua](https://tuannor.github.io/chay-mua/)

![Hang the laundry in the afternoon sun, then yank the whole line when the rain arrives.](img/man-choi.jpg)

## 1. Summary

- **What it is:** a reflex arcade game with planning. Hang laundry on a rooftop line, wait for it to dry, then pull it all in with one swipe before the rain hits.
- **What the player does:** drags clothes onto nine spots on the line, reads the sky, then swipes along the line to yank the dry pieces.
- **Core challenge:** the clouds roll in just as the clothes are nearly dry. Pull them in and you lose money; leave them and you gamble. The depth is in which piece goes where: weight, matching outfits and the patch of sun usually pull in different directions.
- **Playable demo:** 20 days plus an endless mode, about 40 seconds per day; runs in the browser.
- **Target platform:** phone, portrait, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Reflex arcade with planning |
| View | 2D, a single clothesline on a rooftop under a sky that changes colour |
| Platform | Phone in portrait, played in the browser; mouse on desktop |
| Target audience | People with a few spare minutes, playing with one finger |
| Session length | About 40 seconds per day; 20 days plus an endless mode |
| Reference games | *Rain Shower* (Nintendo, 1983), *No Time To Dry* (game jam): same theme of saving laundry from the rain |

**Inspiration.** Anyone who has hung laundry in the rainy season knows the scene: the clothes are almost dry, and here come the clouds. Other games on this theme are about dodging raindrops. Chạy Mưa moves the focus to the moments before the rain: arranging clothes by weight and choosing when to pull.

### Player Fantasy

**Tension as the sky darkens, then the satisfaction of clearing the whole line** one beat before the downpour.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **One finger** | Dragging and swiping are the only inputs | If a feature needs a new button, cut it |
| **Where you hang it is the decision** | The depth is in which piece goes in which spot | A new situation must change how clothes are arranged, not just demand faster hands |
| **Read the sky by eye** | Time is shown through sky colour, clouds and thunder | If information exists only as a number, draw it instead |

**Not in this game:** dodging individual raindrops; a numeric countdown; any input other than dragging and swiping.

## 4. Core loop

```
 Hang laundry ──► Wait for it to dry ──► Read the sky ──► Take some in or save it ──► Swipe to yank the line ──► Enough money: next day
       ▲                                                                                                                   │
       └────────────────────────────────── buy upgrades, each new day adds a situation ◄───────────────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Hang | Drags clothes from the tray onto nine spots on the line | Calculating |
| Wait | Watches the dryness ring on each piece; only a fully dry piece pays in full | Impatient |
| Read the sky | Clouds advance from the right, the sky darkens, thunder gives a warning | Tense |
| Decide | Takes in some dry pieces to free up space, or saves them for one big yank | Torn between risk and safety |
| Yank | Swipes along the line; the more dry pieces in one swipe, the higher the bonus | Satisfied |

Anything still on the line when the rain falls gets wet again. Reaching the day's money target unlocks the next day.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Drag to hang, swipe to yank | One finger | Two actions anyone can do |
| Bonus for the number of pieces in one swipe | Where you hang it is the decision | Encourages saving dry clothes for one big yank |
| Weight and the sagging line | Where you hang it is the decision | Heavy pieces have to hang near the poles |
| Matching outfits | Where you hang it is the decision | Pulls two pieces towards each other |
| Moving patch of sun | Where you hang it is the decision | The best spot changes over time |
| The sky as the clock | Read the sky by eye | Time can be felt without a number |
| False thunder | Read the sky by eye | Teaches players to watch the clouds, not just listen for thunder |

## 6. Systems

### 6.1 Weight

Wet clothes make the line sag, and it sags most in the middle. A piece that touches the ground gets dirty and loses value, so heavy clothes belong near the poles. While a piece is being dragged near the line, a ghost preview shows whether it will touch the ground.

### 6.2 Matching outfits

There are four matching pairs: socks with shorts, T-shirt with jeans, dress with áo dài (the traditional long tunic), bath towel with quilt. Hang a pair side by side, let both dry, then yank them in the same swipe to earn an extra half of the pair's total value.

### 6.3 The patch of sun

From day four, a patch of sun drifts along the line. Clothes inside it dry almost twice as fast.

These three rules often conflict. The T-shirt wants to hang next to the jeans, but the wet jeans need a spot near the pole, while the sun is in the middle. The player can hold a piece and drag it to a new spot when the plan changes.

### 6.4 Clothes

| Piece | Wet weight | Drying speed | Value | Role |
|---|---|---|---|---|
| Socks, shorts | Very light | Fast | Low | Fill the gaps in the middle of the line |
| T-shirt, floral dress | Medium | Medium | Medium | The staples |
| Bath towel, jeans | Heavy | Slow | High | Need a spot near the pole |
| Áo dài | Medium, but very long | Medium | High | Most likely to touch the ground |
| Quilt | Very heavy | Very slow | Highest | Hang it early or not at all |

### 6.5 Upgrades

Leftover money buys three upgrades, four levels each: a stronger line, clothes that are wrung out drier, and a neighbourhood loudspeaker that gives earlier rain warnings.

## 7. Progression and difficulty

Each early day introduces just one new thing; later days combine them.

| Day | What's new |
|---|---|
| 1–3 | Hanging and yanking, clothing weight, matching outfits, moving pieces |
| 4 | Wind swings the line; the patch of sun appears |
| 5 | Birds land on the line and dirty the clothes unless chased away |
| 7 | False thunder: you hear it, but no rain comes yet |
| 8 | The neighbour's dog snatches pieces that hang low |
| 9 | Harsh sun: clothes dry very fast, but fade if left out too long |
| 10–20 | Two to four situations combined |

### Balance

A test program played each day 12 times in two ways: hanging at random, and hanging with weight in mind.

| Day | Random (median score) | Planned (median score) |
|---|---|---|
| 4 | 258 | 456 |
| 10 | 219 | 560 |
| 20 | 229 | 541 |

The gap shows that placement really makes a difference. The money target for each day is set at around 55% of the random player's score, because the program acts faster than a person. Two and three stars are for players who plan.

## 8. Art and audio

### 8.1 Visual rules

- The background colour is the game's clock: the sky goes from warm orange to purple-grey as the clouds arrive, so players sense the time without looking at any number.
- Every piece has a dryness ring; the line visibly sags with weight.

### 8.2 Audio

Each piece pulled in plays a note higher than the last, so a long swipe sounds like a rising musical phrase. Thunder warns of rain; from day 7 there is also false thunder.

## 9. Player guidance

| When | What the game does |
|---|---|
| Days 1–3 | One new thing per day: hanging and yanking, then weight, then matching outfits and moving pieces |
| When a piece is dragged near the line | A ghost preview shows whether it will touch the ground |
| From day 4 | Each new situation appears on its own before being combined with others |

## 10. Controls and UI

| Action | Finger | Mouse |
|---|---|---|
| Hang | Drag a piece from the tray to the line | Drag and drop |
| Move | Hold a piece on the line and drag | Hold the button and drag |
| Yank | Swipe along the line | Drag along the line |

On screen: nine spots on the line, the laundry tray, a dryness ring on each piece, the day's money and its target.

## 11. Scope

| | Playable demo |
|---|---|
| Days | 20 plus an endless mode |
| Clothes | 8 types |
| Situations | Wind, patch of sun, birds, false thunder, neighbour's dog, harsh sun |
| Upgrades | 3 types, 4 levels each |
| Platform | Browser, portrait phone and desktop |

## 12. Glossary

| Term | Meaning |
|---|---|
| Yank | Swiping along the line to pull clothes in |
| Dryness | The ring on each piece; only a fully dry piece pays in full |
| Sag | The line dips under heavy wet clothes; anything touching the ground gets dirty |
| Matching outfit | Two pieces that go together; hang them side by side and yank them at once for a bonus |
| Patch of sun | A band of sunlight that drifts along the line and dries clothes almost twice as fast |
| False thunder | Thunder with no rain, from day 7 |
