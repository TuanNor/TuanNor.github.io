# Tiệm Băng Cũ (The Old Tape Shop)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/tiem-bang-cu](https://tuannor.github.io/tiem-bang-cu/)

![Joining pieces of tape, and a customer bringing in a cassette.](img/man-choi.jpg)

## 1. Summary

- **What it is:** an audio puzzle game with a story. You look after a tape repair shop; each customer brings a cassette that has been cut into pieces, along with something they misunderstand about a loved one.
- **What the player does:** listens to each piece, puts them back in order, removes the ones that don't belong, splices the tape, then tells the customer what really happened.
- **Core challenge:** the words can be arranged in many ways, but the sounds behind them (a clock, rain, a kettle, a train) have only one correct order.
- **Playable demo:** 12 tapes plus an endless mode, 2–4 minutes per tape; optional sound captions; runs in the browser. Headphones recommended. Section 6.4 reveals the ending.
- **Target platform:** phone, portrait, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Audio puzzle, narrative |
| View | 2D, the counter of an old tape shop |
| Platform | Phone in portrait, played in the browser |
| Target audience | People who like short stories and gentle mysteries, playing in the evening |
| Session length | 2–4 minutes per tape; 12 tapes plus an endless mode |
| Reference games | *SPLICE* (browser game, cutting tape to distort a witness's words), *Her Story* (piecing the truth together from separate recordings) |

**Inspiration.** *SPLICE* has the player cut a recording to distort what a witness said. Tiệm Băng Cũ goes the other way: the tape has already been cut, and the player finds the truth again by listening to what is behind the words.

### Player Fantasy

You are **the best listener in town**. Curious as the customer tells their story, then surprised when that story changes meaning because of a few chimes of a clock.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Listen to what's behind** | The clue is in the background sound, not the words | If a tape can be ordered from its dialogue alone, rewrite it |
| **Every tape clears up a misunderstanding** | Putting the sound in order means understanding a person again | If the correct order doesn't change the meaning of the story, cut the tape |
| **Everyone can play** | Players who can't hear still get the full game | Any clue that exists only as sound must come with a caption |

**Not in this game:** voice acting; losing lives for a wrong splice (the game only says how many pieces are in the right place); two pieces with the same background sound in one tape.

## 4. Core loop

```
 Hear the customer ──► Listen to each piece ──► Reorder, remove strays ──► Splice the tape ──► Tell the customer what really happened
         ▲                                                                                                       │
         └────────────────────────────────────── next customer, new tape ◄───────────────────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Hear the customer | The customer says what they believe | Curious |
| Listen to each piece | Taps a row, or circles a finger on the cassette to wind it, like using a pencil | Focused |
| Reorder | Drags rows up and down; the "Play 2 pieces" button plays two neighbouring pieces back to back to check the join | Deducing |
| Splice | If the order is wrong, the game only says how many pieces are in the right place | Tense |
| Answer the customer | Hears the whole tape again, then picks one of three answers | Everything clicks |

The last step makes sure the player understands the story instead of only sorting sounds. A correct splice on the first try plus a correct answer earns three stars.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Background sounds with an order | Listen to what's behind | The only clue you can trust |
| "Play 2 pieces" button | Listen to what's behind | Checks each join |
| Stray pieces mixed in | Listen to what's behind | If the background doesn't fit, remove it |
| A question at the end of each tape | Every tape clears up a misunderstanding | Players must understand the story, not just sort sounds |
| Tapes that connect to each other | Every tape clears up a misunderstanding | A character from one tape returns in another |
| Sound captions | Everyone can play | Listening becomes reading, and the game stays whole |

## 6. Systems

### 6.1 The central idea

The words can be arranged in many ways. The background sound has only one correct order.

In the first tape, for example, cô Sáu (Miss Sáu) believes her husband sent her away so he could bring someone else home. The four shuffled pieces sound exactly like that:

| Piece | Words | Background sound |
|---|---|---|
| A | "Hurry up and get in, she's gone!" | The clock strikes 7 |
| B | "Happy birthday, Sáu!" | The clock strikes 9 |
| C | "Shh, I hear the scooter. Lights off!" | The clock strikes 8 |
| D | "Honey, could you run out and get a bottle of fish sauce?" | The clock strikes 6 |

Count the chimes and the order is D, A, C, B, and the story becomes a surprise party.

### 6.2 Sound clues

| Sound | Why it has an order |
|---|---|
| Clock, rooster | The chimes or crows can be counted |
| Rain | Cicadas, first drops, heavy rain, downpour, then dripping |
| Kettle | Stove on, boiling, whistling, pouring |
| Train | Louder with a high whistle as it arrives, quieter with a low whistle as it leaves |
| Piano practice | The notes climb from low to high |
| Footsteps | Far, near, stop, a knock on the door |
| Music box | The recorder's battery is dying, so it gets slower and lower |

### 6.3 Sound captions

The first screen offers **Sound captions**. When they are on, each piece also shows a description such as *[clock strikes 7]* or *[train leaving, low whistle, fading]*. The game stays complete; it simply moves from listening to reading and deducing. The option is also handy in noisy places.

### 6.4 The story (reveals the ending)

Each tape clears up one small misunderstanding. The husband who stayed silent for forty years had in fact spoken, only the kettle was whistling at that moment. The father who sold the piano had in fact only borrowed it so his child could practise for one session.

The tapes are connected. The young couple who miss their train in tape 4 return in tape 11, in the words of the owner of the noodle stall where they ate that night.

The last tape has no customer. It is the voice of ông Bảy (old Mr. Bảy), the former shop owner. He was the one who cut the other eleven tapes, and all the customers had agreed to lend them. It was his lesson for his successor: "Listening to what people say is easy. Listening to what's behind it is hard." That line is also the rule the player has been using from the start.

## 7. Progression and difficulty

| Tape | What's new |
|---|---|
| 1–5 | One type of sound |
| 6–7 | Adds one stray piece to remove |
| 8–12 | Two types of sound in sequence: some pieces have only rain, some only footsteps, and one piece has both and acts as the bridge. The last tape links late-night chimes to a morning rooster. Tapes 9 and 12 also contain a stray piece |

### Verification

| Check | Result |
|---|---|
| No two pieces in a tape share the same background sound | 12/12 tapes |
| The starting order is always shuffled | 12/12 tapes |
| Random tapes that can be solved and don't start out solved | 399/399 test tapes |

## 8. Art and audio

### 8.1 Visual rules

- An old moss-green shop, wooden shelves full of tapes, one red lamp.
- The cassette always sits at the top and turns with whatever is playing.

### 8.2 Audio

All sound is generated directly in code, so every level of rain and every train whistle can be tuned to the order the player needs to hear. Dialogue appears as text with a murmur whose pitch depends on the character.

## 9. Player guidance

| When | What the game does |
|---|---|
| First screen | Recommends headphones; offers Sound captions |
| Tape 1 | Uses a single sound, the easiest one to count: clock chimes |
| After a wrong splice | Says how many pieces are in the right place, not which ones |
| Tape 6 | First stray piece, and only one |
| Tape 8 | First time two types of sound are joined, with a piece containing both as the bridge |

## 10. Controls and UI

| Action | Finger |
|---|---|
| Play a piece | Tap its row |
| Wind the tape | Circle a finger on the cassette, like using a pencil |
| Reorder | Drag rows up and down |
| Check a join | "Play 2 pieces" button |
| Splice the tape | Splice button |
| Answer the customer | Tap one of three answers |

On screen: the turning cassette at the top, the list of pieces below, the customer and their story.

## 11. Scope

| | Playable demo |
|---|---|
| Tapes | 12 plus an endless mode |
| Sound types | 7 groups of clues |
| Accessibility | Sound captions |
| Dialogue | Text, with a murmur for each character |
| Platform | Browser, portrait phone |

## 12. Glossary

| Term | Meaning |
|---|---|
| Piece | A cut section of tape with words and a background sound |
| Background sound | The sound behind the words; the clue to the order |
| Stray piece | A piece from another tape that got mixed in |
| Bridge | A piece with both types of background sound, joining two parts of the tape |
| Splice | Confirming the order you have set |
| Ông Bảy | The former shop owner, who left the eleven tapes behind |
