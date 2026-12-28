# Phiên Dịch Bậy (The Lying Interpreter)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/phien-dich-bay](https://tuannor.github.io/phien-dich-bay/)

![The engagement visit: the King of the Sea insults the house, and the player picks how to translate it for Miss Sáu.](img/dich-1.jpg)

## 1. Summary

- **What it is:** a game of comic dialogue and memory. You interpret between two families about to be joined by marriage, that of cô Sáu (Miss Sáu), a fishmonger, and that of the King of the Sea. Translate honestly and they flip the table; lie and you must remember what you made up.
- **What the player does:** for each line, picks one of three translations before time runs out, then answers correctly when asked again about the things they invented.
- **Core challenge:** every lie is a debt. They will ask again, usually just as you have managed to forget, and some lies even come true before your eyes.
- **Playable demo:** 5 consecutive ceremonies of 3–4 minutes, each with a new translation rule; runs in the browser. This document reveals the endings in section 6.6.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Dialogue comedy, memory |
| View | 2D, a family on each side and the interpreter in the middle |
| Platform | Browser, played with mouse, keyboard or touch |
| Target audience | People who enjoy family comedy; playable straight away, no gaming experience needed |
| Session length | 5 ceremonies, 3–4 minutes each |
| Reference games | *Papers, Please* (remembering and cross-checking under pressure), *Ace Attorney* (being cross-examined on testimony), *Heaven's Vault* (translation as a mechanic) |

**Inspiration.** In most games with dialogue, once you pick a line it's over. Here every lie lives on: it comes back as a question, or as something that happens in front of you.

### Player Fantasy

You are **the only person who understands both sides**. That power is also a burden: every lie comes out of your mouth, and only you know. The feeling to aim for is laughing and sweating at the same time.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **A lie is a debt** | Every important lie has to come back | If a lie is never asked about and never causes trouble, cut it or rewrite it |
| **The player knows more than the characters** | The original line is always visible | If a feature hides the original line from the player, cut it |
| **Every line is worth picking** | Honest and invented lines both get their own reaction | If a card is only there to make up three, rewrite it |
| **A new translation rule each ceremony** | The action is always picking one of three lines; what changes is the reason to pick | If a new rule needs a new action, turn it into a condition on the cards |

**Not in this game:** free text input; answers that can be deduced when a question comes back (they can only be remembered); having to replay the whole game because of one slip.

## 4. Core loop

```
 One side speaks ──► Three translation cards ──► Pick before time runs out ──► The listener reacts ──► A few lines later, asked again
        ▲                                                                                                            │
        └────────────────────── end of ceremony: quizzed on every lie, then the next ceremony ◄──────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Listen | Reads the original line; the King of the Sea speaks Fish, which only the player can read | Sees the trouble coming |
| Pick | Three cards: usually one honest translation and two invented ones, shuffled | Torn, rushed |
| Reaction | Anger raises the "Ready to flip the table" bar, happiness lowers it | Relieved or sweating |
| Asked again | "What did you say he does for a living again?" | Racking their memory |
| The grilling | Everything invented is asked about in a row, with less time | Stressed and laughing |

If time runs out, the interpreter blurts out the truth.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Lies are recorded and asked about again | A lie is a debt | A lie stays alive until the end of the ceremony |
| Lies that come true | A lie is a debt | Players write their own trouble |
| The original line stays visible | The player knows more than the characters | Shows the gap between what was said and what was translated |
| A unique reaction for every card | Every line is worth picking | Honest or invented, there is something to see |
| Five translation rules | A new translation rule each ceremony | One action carries five ceremonies |
| "Ready to flip the table" bar | A lie is a debt | The price of honesty and of forgetting |

## 6. Systems

### 6.1 Ready to flip the table

Each character has their own bar from 0 to 100. When one fills up, that character flips the table and the ceremony falls apart.

| Mistake | Increase in ceremony 1 | Why |
|---|---|---|
| Translating an insult honestly | 36 | Three times means losing, enough to show that honesty won't save you |
| Getting your own lie wrong | 42 | The heaviest, because memory is the heart of the game |
| Tripping over an overheard word | 34 | A little lighter, because this is each ceremony's new rule |

Each later ceremony adds another 7% compared with ceremony 1. The player can afford about two mistakes with each side: tense, but without a restart because of one slip.

### 6.2 Memory

What the player invents is recorded and used until the end of the ceremony. When a question comes back, the right answer sits next to the truth or another invention on the same subject, and each one sounds plausible. It can't be deduced, only remembered.

Lies are written to be easy to remember as images: the broom is "the queen's sceptre", "the bride's grandfather", or "the thing that sweeps the ocean clean".

### 6.3 Lies that come true

Some lies have visible consequences. Cô Sáu asks for twenty taels of gold (cây vàng), you translate it as twenty golden cats, and a while later cats really do fall into the yard. Then you have to keep lying to explain it. This is the game's main source of comedy.

### 6.4 Five translation rules

| Ceremony | New rule | How the player has to think differently |
|---|---|---|
| **1. The engagement visit** | Little Na has overheard a few words of Fish; the translation must contain those words | A lie has to fit part of the truth |
| **2. Booking the banquet** | The King of the Sea knows a few Vietnamese words; the translation must not contain the forbidden words | Read every word closely, even one hidden inside another, like mực (squid) in "đúng mực" (proper) |
| **3. The wedding** | Loudspeakers reach both families; build a speech from three parts | One sentence has to please both sides at once |
| **4. A visit to the seabed** | Every word costs breath; longer lines are more pleasant but cost more; pop bubbles to breathe | Balance politeness against survival |
| **5. The delivery room** | Three people hear three different versions | Also remember who has been told what |

Players learn how to play only once. Each ceremony puts a new question on the same three cards: does this line have the required words, does it let a forbidden word through, will it offend the other side, is there enough breath, and who am I talking to?

![Ceremony 4: the bubbles on each card show how much breath the line costs.](img/dich-2.jpg)

**Ceremony 4** drops the timer and replaces it with a breath bar. A translation costs 3 to 24 breath depending on its length, and each bubble popped gives back 7. For the first time, the player has something to do while listening.

![Ceremony 5: the doctor, Miss Sáu and the King of the Sea each hear a different version.](img/dich-3.jpg)

### 6.5 Scoring

Stars depend on how many times the player made someone angry: 0 or 1 time earns 3 stars, 2 or 3 times earns 2 stars. The end screen lists how many lies were told and how many were remembered correctly, like a confession.

### 6.6 The story

The five ceremonies form one thread: the families meet, book the banquet, hold the wedding, visit the in-laws, then welcome the grandchildren. Each ending answers part of the question of why people don't speak plainly to each other.

- **Ceremony 1.** Cô Sáu suddenly speaks Fish. She has sold fish at the market for thirty years and understood everything from the start. The King of the Sea knows Vietnamese too. They let you lie, because if they had spoken plainly they would have been fighting from the first line.
- **Ceremony 3.** The interpreter is invited to say something of their own, and realises they have never once done so.
- **Ceremony 4.** The Queen admits she practised smiling in the mirror for a week because she was afraid of meeting her in-law. For the first time you translate honestly, and that honest line turns out to be the gentlest of all.
- **Ceremony 5.** Forty grandchildren speak both languages. The families no longer need an interpreter, so you are invited to sit down and eat.

The game begins with lying to keep the peace and ends where nobody needs to lie.

## 7. Progression and difficulty

Each ceremony adds one translation rule (section 6.4), and anger rises 7% more than in the ceremony before. Ceremony 3 is deliberately easier than the ones on either side of it, because the focus shifts to building the speech and gives players a rest before the last two. Ceremony 5 is the hardest, because players must remember both the lies and who heard them.

### Balancing the difficulty

Difficulty was measured with an automated test player, 60 runs of each play style per ceremony. The goal: honesty can't win, a perfect memory always wins, and remembering most of it still gives a good chance.

| Ceremony | Random picks | Always honest | Lies, then forgets | Remembers 60% | Remembers 85% | Remembers all |
|---|---|---|---|---|---|---|
| 1. The engagement visit | 0% | 0% | 27% | 72% | 100% | 100% |
| 2. Booking the banquet | 2% | 0% | 47% | 73% | 100% | 100% |
| 3. The wedding | 7% | 0% | 48% | 87% | 100% | 100% |
| 4. A visit to the seabed | 0% | 0% | 8% | 72% | 97% | 100% |
| 5. The delivery room | 3% | 0% | 3% | 60% | 92% | 100% |

## 8. Art and audio

### 8.1 Visual rules

- A paper-cut theatre: a family on each side, with the interpreter always stuck in the middle.
- Faces are the information display: players look at eyes and whiskers to know whether they saved the moment or ruined it, before they even read the anger bar.

### 8.2 The intent of each ceremony

| Ceremony | Main colour |
|---|---|
| The engagement visit | Late-afternoon countryside sun |
| Booking the banquet | Restaurant green |
| The wedding | Evening-party purple |
| A visit to the seabed | Deep-sea blue |
| The delivery room | Hospital white |

### 8.3 Audio

Voices babble along with the syllables and tones of the line. The King of the Sea speaks in low gurgles; when he is revealed to know Vietnamese, his voice becomes human.

## 9. Player guidance

| When | What the game does |
|---|---|
| The first line | The line that teaches the rule: the King of the Sea says the house is smaller than a snail shell. Translate it honestly and cô Sáu is furious at once; lie and she invites him to sit |
| The first lie | The consequence comes before the question: say the King of the Sea is a doctor and cô Sáu immediately asks him to look at her back. Players learn that a lie lives on, and only then get their first question |
| Start of each ceremony | The new rule is introduced in dialogue: little Na proudly says she has just learned Fish, and the interpreter can only say "Oh no." |
| On losing | The end screen repeats the exact line that ruined things |

## 10. Controls and UI

| Action | Mouse or touch | Keyboard |
|---|---|---|
| Pick a translation | Press the card | 1, 2, 3 |
| Breathe (ceremony 4) | Press a bubble | – |

On screen: the original line at the top, three cards at the bottom, the timer (the breath bar in ceremony 4), and each character's "Ready to flip the table" bar.

## 11. Scope

| | Playable demo |
|---|---|
| Ceremonies | 5, telling one continuous story |
| Translation rules | 5, one per ceremony |
| Characters | Cô Sáu's family, the King of the Sea's family, little Na, the doctor |
| Platform | Desktop and phone browsers |

## 12. Glossary

| Term | Meaning |
|---|---|
| Card | One of three translations the player can pick |
| Lie | A translation that differs from the original; remembered until the end of the ceremony |
| Asked again | A character asks about something invented; only memory gives the right answer |
| The grilling | The end of a ceremony, when every lie is asked about in a row |
| "Ready to flip the table" bar | Each character's anger; when it fills, the ceremony falls apart |
| Forbidden word | A word the King of the Sea understands; the translation must not contain it (ceremony 2) |
| Breath | What speaking costs on the seabed (ceremony 4) |
