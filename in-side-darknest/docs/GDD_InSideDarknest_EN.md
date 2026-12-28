# In Side Darknest

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/in-side-darknest](https://tuannor.github.io/in-side-darknest/)

![Rosalind's room in the dream.](img/cover.png)

## 1. Summary

- **What it is:** a 2D pixel-art deduction mystery. A detective sleeps to rebuild the crime scene from testimony; wherever someone lied, the dream is wrong.
- **What the player does:** questions witnesses and inspects objects by day, enters the dream by night to find what is wrong and link it to the line of testimony that created it, then answers four questions in the morning to expose the culprit.
- **Core challenge:** a good liar always mixes in some truth. The question to ask is "which part of this is wrong?", not "can this person be trusted?".
- **Playable demo:** 3 standalone cases, 6 dreams, 27 slips, 12 locations, 15 characters; in Vietnamese and English. This document contains solutions: sections 6.7 and 7 reveal the culprits and methods of all three cases.
- **Target platform:** PC and web browser, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Deduction mystery |
| View | 2D pixel art, seen from above at an angle; characters are 32 × 48 pixels |
| Platform | PC and web browser, keyboard and mouse |
| Target audience | Fans of *Ace Attorney*, *The Case of the Golden Idol* and *The Darkside Detective*: people who like working things out for themselves, one compact case per sitting |
| Length of a case | Two days, two nights and a concluding morning |
| Reference games | *The Darkside Detective* (standalone cases, a funny companion), *The Case of the Golden Idol* (filling in the conclusion yourself), *Ace Attorney* (exposing contradictions in testimony) |

**Inspiration.** Most detective games catch contradictions in text: read the testimony, pick the false line. In Side Darknest turns a contradiction into a place. Players don't read the lie, they walk into it: a clock that keeps jerking backwards, a window that has become a patch of darkness, two walking sticks overlapping in the same spot. The setting is Lethford, a fictional Victorian city, and the player runs a pawnshop.

### Player Fantasy

You are **the detective who can see lies**. Nobody knows you have walked through the crime scene in a dream; in the morning you only have to lay the right clue on the table.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Lies take shape** | A contradiction is something wrong in a space | Between a slip in space and a contradictory line of text, always choose the slip in space |
| **Fair play** | Every answer can be deduced from what the player has seen | Slips don't glow and have no special outline |
| **Day and night need each other** | Anything found by day must be useful at night, and the other way round | If a detail is only used in one half, cut it or link it to the other |
| **Mysterious but gentle** | The days are warm with a little humour; the nights unsettle through silence | If a feature relies on jump scares, cut it |

**Not in this game:** combat, lost lives, replaying after a wrong link, glowing slips, branching story choices.

## 4. Core loop

```
 Day: question and inspect ──► Evening: light a candle, sleep ──► Night: find slips, link testimony ──► Morning: answer 4 questions
             ▲                                                                                                       │
             └───────────── second day, then the next case; the final choice appears in the newspaper ◄──────────────┘
```

![The hall of Stillmere House by day.](img/day.png)

| Beat | What the player does | What the player feels |
|---|---|---|
| Day | Visits locations, inspects objects, questions witnesses; testimony is recorded in the notebook line by line | Curious |
| Evening | Returns to the shop, lights a candle and goes to sleep | Tense |
| Night | Enters the scene, finds a slip, links it to the line that created it; a correct link calms the dream and yields a clue | Unsettled, focused |
| Concluding morning | Answers 4 questions, each supported by a clue as evidence | Under pressure |
| End of the case | Chooses how to tell the truth to those left behind | Haunted |

Sleep is only possible once the player has heard all the testimony the dream needs. The dream is built from testimony; if players could sleep early, they would meet a slip without having heard the lie behind it, and could only guess.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Dreams built from testimony | Lies take shape | A contradiction becomes a place to walk into |
| Testimony in several lines | Fair play | Players find the exact false part instead of guessing at the person |
| Six kinds of slip | Lies take shape | Each is a different way for a lie to appear in space |
| Ordinary objects mixed in | Fair play | Inspecting everything is no substitute for observation |
| Four-question conclusion board | Fair play | Every answer needs a clue as evidence |
| No sleep until all testimony is heard | Day and night need each other | The day prepares the night |
| Inky's notebook | Mysterious but gentle | A warm, funny place, and where Inky's own story slowly emerges |
| The choice at the end of a case | Mysterious but gentle | A small echo, with no right answer |

## 6. Systems

### 6.1 Testimony in several lines

Each testimony has one or two lines, and each line can be true or false on its own.

> "I left at nine (true); the master was still at his bench, lamp lit (false)."

### 6.2 Six kinds of slip in the dream

| Kind | How it appears | Example | Appears from |
|---|---|---|---|
| **Time** | Something keeps returning to one moment | Clock hands jerk back to 8:45 | Case 1 |
| **State** | Something isn't as they said it was | The lamp is "still lit" but its wick is cold | Case 1 |
| **Presence** | Something is where they said it wasn't | Muddy footprints at the back door | Case 1 |
| **Sound** | A noise doesn't fit its source | A music box with broken teeth plays the whole tune | Case 1 |
| **Gap** | What was hidden is only a patch of darkness in its own shape | The window a witness avoids mentioning | Case 2 |
| **Double** | Two accounts of one object lie on top of each other | Two letters in the same handwriting | Case 3 |

### 6.3 Linking slips to testimony

![The second dream of case 2.](img/dream.png)

- Each slip belongs to exactly one false line. There are never two correct answers.
- After a wrong link the dream shudders and the line that was tried is marked. No lives are lost and nothing has to be replayed.
- A room always holds at least as many ordinary objects as slips.
- Every night includes at least one testimony that is entirely true. People who tell the truth can look suspicious too.

**The inspect marker.** Everything that can be inspected, wrong or not, shows four small twinkling stars when the player comes close. The marker only says "you can look at this", never "this is wrong". Red appears only after the player has inspected a real slip.

### 6.4 The conclusion board

Four questions: **who, what, how, why.** Each needs both an answer and a clue that proves it. When two clues prove the same thing, both are accepted.

If the player is wrong, Inky only says whether one piece doesn't fit or several, not which. That is enough information to correct yourself, but not enough to test every slot by trial and error.

### 6.5 Inky's notebook

| Page | Content |
|---|---|
| Statements | Each line, marked "exposed" or "revised" |
| Clues | What the dreams and witnesses have given |
| Notes | Witnesses' habits that Inky has noticed |
| Edit history | Lines that have been crossed out. This is where Inky's own story slowly emerges |

### 6.6 Characters and world

![The cast.](img/cast.png)

- **Lucian Veil**, pawnshop owner and detective. He can enter the dream of any crime scene except his own.
- **Inky** (Ada Blott), assistant and note-taker. Quick-witted and thorough, she writes down everything Veil sees. Almost everything.
- **Inspector Plumb** believes only in what can be measured. **Ned Wick**, the lamplighter, turns up in several cases and always remembers the time precisely.

Every name must sound like a real person's name and reveal its meaning only after the case is solved. No name is ever a substitute for evidence.

| Name | Hidden meaning |
|---|---|
| Lucian **Veil** | A veil |
| Ada **Blott** | An ink blot, and "blot out" means to erase |
| **Lira** Hartwell | An anagram of "liar"; Hartwell is close to "heart" |
| Nell **Whist** | An old word for "hush" |
| Jasper **Coyle** | Sounds like "coil", like a coiled snake |
| **Cecil** Fenn | From a Latin root meaning "blind" |
| Amos **Pitt** | One letter y away from "pity" |

**The question running through the game:** is hiding a truth to protect someone you love a lie? Each case looks at this question through a different reason for hiding.

### 6.7 The three cases

| | Case 1: The Ten O'Clock Music Box | Case 2: The Whistle in the Wall | Case 3: The Letter from Valparaíso |
|---|---|---|---|
| **Reason for hiding** | Love | Fear | Pity |
| **Question** | Does loving someone give us the right to do wrong on their behalf? | Is staying silent out of fear any different from complicity? | Is hiding something to spare someone pain kind, or condescending? |
| **Mystery** | The victim died before nine, so why was there music at ten? | A young woman dies in a bolted room without a single wound | Who killed the shipping company's man in a village full of kind people? |
| **Truth** | The housekeeper, Lira, pushed her master to protect her son, then set the timer on another music box | The steward, Coyle, shut and reopened the gas valve in the cellar to hide that he had spent the fund | Dr. Pitt pulled at the satchel holding a death notice, and Mr. Toller fell |
| **Twist** | The suspected apprentice is the culprit's own son | The maid had seen him test it a week earlier and was too afraid to say so | The blind father had known all along that his son was dead |
| **Final choice** | What do you tell the son? | How do you answer the maid? | Do you say that he already knew? |

Cases 2 and 3 are inspired by two of Conan Doyle's Sherlock Holmes stories, *The Speckled Band* and *The Boscombe Valley Mystery*. The culprit, motive or method has been changed in each, so readers of the originals still have to solve the case themselves.

The choice at the end of a case has no right answer and doesn't branch the story. Its consequence is small and indirect: a newspaper item in the next case that the player may well miss.

## 7. Progression and difficulty

Case 1 teaches the four basic kinds of slip on its first night. After that, each case adds exactly one new kind, and the new kind always speaks to the theme of the case: the case about silence adds the Gap, the case about a lie shared by many people adds the Double.

### Inside a case: case 2

![Rosalind's room by day and in the dream.](img/compare.png)

| Testimony (false line) | Slip in the dream | Kind | What the player deduces |
|---|---|---|---|
| Coyle: "the gaslights burned steady all night" | The light is out but its tap is still open | State | Gas kept coming without burning |
| Nell: "I didn't touch anything in there" | The window is only a patch of darkness | Gap | Someone opened the window, then hid it |
| Nell: "there was no odd smell in the room" | The canary lies on the floor of its cage | Presence | What killed her was in the air |
| Dr. Thorne: "I slept straight through that night" | Footsteps stop outside the door for a long time | Sound | He was in the corridor but didn't go in |

The second night moves down to the cellar, where the gas valve is. Four details were planted during the day to keep the answer fair:

| Detail | First seen | Used again |
|---|---|---|
| Coyle clears his throat twice | His greeting in the hall, noted by Inky | Someone clears their throat before the whistle |
| Green sealing wax only Coyle uses | On his desk | Smeared on the second cellar key |
| The lights flicker first, then the whistle | Imogen's account of the week before | Ned explains why a gas pipe whistles |
| Rosalind was afraid of the dark | Imogen mentions the night light | The reason her room had a flame to go out |

### Level design

- **Every location is a real house**, with rooms divided by function. The camera stops at each room.
- **By day you roam the whole house; at night only one room remains.** Players have to know the room in the light before they can tell what is wrong with it in the dark.
- **Important rooms open late.** The Stillmere cellar and the boathouse are locked on the first day. A lock that is freshly oiled or still wet is already a question.
- **The house tells a story too.** At Stillmere the bells are wrapped in cloth, the hinges are muffled with rags, the bolts are on the outside, and the rules for servants have a single line: "Do not speak until spoken to." Players understand that the house teaches people silence before anyone says so. When the case closes, an iron bolt falling to the floor is the first loud sound in the house.
- **Every place carries a hidden idea.** The village of Fallow takes care of everything for someone who will never come home: blankets changed each morning, polished boots, a new bell rope.

![The riverbank at Fallow Weir.](img/weir.png)

### Verifying the cases

A deduction game breaks as soon as one answer can't be deduced. The data for each case is checked by two automated layers:

| Layer | What it checks |
|---|---|
| Data check | Every false line has at least one slip; no true line creates a slip; there are enough ordinary objects; every clue needed for an answer can be obtained before the conclusion; every object can be reached |
| Full playthrough | A program plays all three cases from the opening scene to the closing card: 295 inspections and conversations, linking all 27 slips |

These two layers guarantee that the cases can be solved. Whether they are any good is still for players to answer.

## 8. Art and audio

### 8.1 Visual rules

| | By day | In the dream |
|---|---|---|
| Colour | Wood brown, old-paper yellow, gaslight | Cold blue and purple, with a single halo of candlelight |
| Red | Not used | Appears only once a slip has been inspected |
| Notebook | Blue ink, Inky's neat handwriting | Veil's pencil strokes |

Characters follow real human proportions, except that the head is slightly larger so that eyes and mouth read at 32 × 48 pixels. Each has a silhouette of their own: hat, cane, bag, posture.

### 8.2 Audio

- Daytime music is Victorian chamber music (strings, piano); in the dream it is a low drone, with the music-box motif running throughout.
- Sound is a clue: throat-clearing, footsteps and a whistling gas pipe come from their exact position in the room and grow louder as the player approaches.

## 9. Player guidance

| When | What the game does |
|---|---|
| First night of case 1 | Teaches all four basic kinds of slip in one room |
| First time near something that can be inspected | Four small stars twinkle, saying only "you can look at this" |
| Trying to sleep without enough testimony | Inky names the person to question instead of a locked message appearing |
| Wrong link | The dream shudders and the line that was tried is marked |
| Wrong conclusion | Inky says whether one piece doesn't fit or several, not which |
| Start of case 2 and case 3 | The new kind of slip appears on the first night of the case |

## 10. Controls and UI

| Action | Keyboard | Mouse |
|---|---|---|
| Move | W A S D or arrow keys; hold Shift to walk faster | – |
| Inspect, talk, open doors | E | Left click |
| Continue reading | Space | – |
| Open the notebook | Tab | – |
| Change language | F2 | – |

![The dialogue interface.](img/ui.png)

## 11. Scope

| | Playable demo |
|---|---|
| Cases | 3, standalone |
| Dreams | 6 |
| Slips | 27 |
| Locations | 12 |
| Characters | 15 |
| Languages | Vietnamese and English, switchable at any time |
| Platform | PC (Unity 6) and web browser |

## 12. Glossary

| Term | Meaning |
|---|---|
| Line of testimony | One part of a testimony; each line is true or false on its own |
| Slip | A spot in the dream that doesn't match the real scene, created by a false line |
| Ordinary object | Something that can be inspected but isn't wrong, mixed in so that players have to observe |
| Link | Attaching a slip to the line of testimony that created it |
| Conclusion board | The four questions who, what, how and why, each with a clue |
| Inky's notebook | Holds statements, clues, notes and edit history |
| Lethford | The fictional Victorian city where the game takes place |
