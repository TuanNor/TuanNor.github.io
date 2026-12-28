# Cả Phố Chịu (The Whole Street Puts Up With It)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/ca-pho-chiu](https://tuannor.github.io/ca-pho-chiu/)

![One end of the street is flooded into a water slide; at the other, a giant flying chicken blocks out the sun.](img/bia.jpg)

## 1. Summary

- **What it is:** a comedy logic puzzle. You run a shop that lends out magical gadgets; each one bends a law of physics, and when one person borrows it, the whole street has to live with it.
- **What the player does:** listens to two to six people say what they need, then places gadgets on the street so that everyone can put up with the result.
- **Core challenge:** a gadget doesn't affect one person, it affects the rules of the whole street. Solving one person's problem creates another person's, and when two rules meet they create a third situation.
- **Playable demo:** 24 days, 23 characters, 7 gadgets, 8 "accidents", plus two random-street modes; runs in the browser. Section 7 contains solutions for a few days.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Logic puzzle, comedy |
| View | 2D, a street of narrow tube houses seen from the side |
| Platform | Browser, played with mouse, keyboard or touch |
| Target audience | People who like gentle puzzles, played one short day at a time |
| Session length | A few minutes per day; 24 days and two random-street modes |
| Reference games | The *Doraemon* manga (gadgets with side effects), *Baba Is You* (changing the rules of the whole level) |

**Inspiration.** Stories about magical gadgets are usually about the person who borrows them. Here you are the one lending them out, so you also have to think about the people who borrowed nothing.

### Player Fantasy

You are **the keeper of the whole street's little shop of wonders**. Each time you place a gadget the street changes before your eyes, and your skill is seeing in advance what will clash with what.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **One gadget, one rule** | Each gadget fits in one word: Light, Big, Slippery, Rain, Double, Talk, Night | If a gadget needs two sentences to explain, cut it |
| **Rules collide on their own** | Depth comes from two rules meeting, not from adding gadgets | Prefer a new use for an old gadget over a new gadget |
| **See it at a glance** | Press a gadget and the street changes at once | If a consequence exists only in text, draw it or cut it |
| **Being wrong is fun too** | No losing, no timer | Anyone still unhappy complains in a line worth reading |

**Not in this game:** losing, timers, penalties for a wrong placement, a limit on undo.

## 4. Core loop

```
 Hear the street ──► Guess what helps without harm ──► Place it, the street changes ──► Two gadgets meet ──► Close the shop
        ▲                                                                                                          │
        └────────────────────────── new day, new people, new ways for rules to collide ◄───────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Listen | Two to six people say what they need in their own words, without naming a gadget | Curious |
| Guess | Looks for a gadget that helps one person without hurting another | Calculating |
| Place | One press; the whole street changes, and so does every face | Sees the result at once |
| Realise | Two gadgets meet and create a third situation, which is often the real key | "Oh, I see!" |
| Close up | Closes the shop once everyone can put up with the street | Content |

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Seven gadgets, one word each | One gadget, one rule | Learn it once, remember it forever |
| Eight accidents when two gadgets meet | Rules collide on their own | Depth from combinations, not from quantity |
| The Accident Book | Rules collide on their own | Players discover the eight accidents themselves |
| The street changes as soon as a gadget is placed | See it at a glance | No reading needed to know what happened |
| The street split in two | Rules collide on their own | Another layer of thinking without a new gadget |
| Complaints from people who can't cope | Being wrong is fun too | A wrong placement still gives a line worth reading |
| Unlimited undo | Being wrong is fun too | Trial and error costs nothing |

## 6. Systems

### 6.1 Seven gadgets and eight accidents

The seven gadgets: **Light, Big, Slippery, Rain, Double, Talk, Night.** When two are present together, they cause an accident:

| Two gadgets meet | Accident | What it's good for |
|---|---|---|
| Rain + Light | Rain falls upwards, the ground stays dry | Rain without anyone getting wet |
| Rain + Slippery | The road becomes a slide | Opening a water park |
| Light + Big | A giant flying chicken blocks the sun | Shade in the middle of the day |
| Night + Double | Two moons, bright as day | Midnight photos, but no stars |
| Talk + Double | Objects argue with their own copies | Bad for anyone who needs quiet |
| Talk + Big | A big chicken with a big voice | Just what the chicken wants, and only the chicken |
| Night + Talk | Objects whisper bedtime stories | Sending a baby to sleep |
| Rain + Big | Vegetables grow taller than the roofs | Mostly for fun, and it looks great on camera |

Players find these eight on their own. Each one found is written into the Accident Book.

### 6.2 A street in two halves

For the first thirteen days, every gadget covers the whole street. With seven gadgets there are only 128 possible setups per day, so a patient player could simply try them all. From day 14, a pedestrian crossing divides the street in two:

- The five ground gadgets affect only the half they are placed in, and there is only one of each.
- Rain and Night belong to the sky and always cover both halves.
- Two gadgets cause an accident only when they are in the same half.

![Day 17: two moons over one end of the street, darkness and a sky full of stars over the other.](img/hai-khuc.jpg)

The number of setups goes from 128 to 972 with no new gadget to learn. More importantly, the question changes from "which gadget?" to "how can both halves live under the same sky?". Two new characters tighten it further: Bác Tổ Trưởng (the Block Warden) allows only three gadgets on the whole street, and Mi Quay Clip (Mi the Clip Maker) demands two accidents at once.

### 6.3 Star rating

Three stars are an invitation, not a gate: finish the day, use the fewest gadgets, press the fewest times.

## 7. Progression and difficulty

| Day | What it teaches or tests | Example |
|---|---|---|
| 1–3 | A gadget helps one person and hurts another | Bà Tư wants a light wardrobe or a slippery road; old Mr. Sáu is afraid of falling |
| 4–6 | Two gadgets create a third situation | Day 4: a promise on TV of "heavy rain, and nobody gets wet" |
| 7–10 | Adds Night and Double; some gadgets are stuck outside and can't be taken back | Day 8: it must be night yet bright, and there must be shade |
| 11–13 | All seven gadgets, only one solution | Day 13: everything on the shelf has to be lent out |
| 14–19 | The two-part street, with short but tricky solutions | Day 15: rain covers the whole street but only one side may stay dry |
| 20–23 | The two halves demand opposite worlds | Day 21: one side dark and wet, the other bright and dry |
| 24 | The ending | Bà Ngoại (Grandma) only wants to see the street as it was before the shop |

**The last day.** It opens with all seven gadgets already outside, and the solution is to put them all away. After 23 days of adding wonders to please each person, the last thing anyone asks for is an ordinary street. Our convenience is always carried by someone else; that is what the game wants to say, and the last day says it with the same action the player has used from the start.

### Verifying the difficulty

A program tried every possible setup for every day:

| Check | Result |
|---|---|
| Days that can be solved | 24/24 |
| Days with exactly one solution | 18/24 |
| Accidents that appear in at least one solution | 8/8 |
| Random streets with exactly one solution | 300/300 test streets, half of them two-part |

## 8. Art and audio

### 8.1 Visual rules

- Tube houses with striped awnings, power lines, lanterns and a flame tree, so players see a familiar place before its rules break.
- Each rule is drawn only once and layered over the others, so every setup produces its own scene without drawing each scene by hand.
- Every face changes as soon as the street does: coping, not coping, or delighted.

### 8.2 Smoothness

The street and characters are pre-rendered as images, and each frame only pastes them back. The game uses no external libraries, and its fonts are bundled.

## 9. Player guidance

| When | What the game does |
|---|---|
| Days 1–3 | Few gadgets and few people; each day teaches exactly one thing: what helps one person hurts another |
| Day 4 | The promise on TV makes the player combine two gadgets for the first time and see their first accident |
| Wrong placement | Whoever can't cope complains in a line that is funny and also points to what they lack |
| Press H | A hint for the current day |

## 10. Controls and UI

| Action | Mouse or finger | Keyboard |
|---|---|---|
| Place a gadget | Press it on the shelf | 1–7 |
| Place it at the far end (from day 14) | Press the lower row of the shelf | Hold Shift while pressing 1–7 |
| Undo | Undo button | Z |
| Hint | Hint button | H |

One press does the job. On the two-part street the shelf has two rows: the upper row is the near end of the street and the lower row is the far end, so there is no need to pick a gadget and then a place. The shelf always sits at the bottom of the screen, within reach of a thumb, and every gadget keeps its position from day to day. Undo goes back as many steps as the player likes.

## 11. Scope

| | Playable demo |
|---|---|
| Days | 24 |
| Characters | 23 |
| Gadgets | 7 |
| Accidents | 8 |
| Extra modes | Two random-street modes (one-part and two-part) |
| Platform | Desktop and phone browsers |

## 12. Glossary

| Term | Meaning |
|---|---|
| Gadget | An item in the shop; each bends one law of physics for the whole street |
| Accident | The third situation created when two gadgets are present together |
| Accident Book | Where the accidents a player has found are recorded |
| Put up with | Someone on the street can accept the street as it is now |
| Two-part street | From day 14 the street is split; ground gadgets affect only their own half |
| Sky gadgets | Rain and Night, which always cover both halves |
