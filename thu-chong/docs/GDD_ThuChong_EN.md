# Thu Chồng (Overdub)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/thu-chong](https://tuannor.github.io/thu-chong/)

![Four musicians surround the boss, the Tape Eraser, on a giant reel of tape.](img/bia.jpg)

## 1. Summary

- **What it is:** a rhythm action boss fight. Every 8 seconds, the player's own recording stays and fights the boss beside them. You start alone and end up as a whole band.
- **What the player does:** moves and presses one attack button on the beat. Each loop uses one instrument; when the loop ends, every step and hit just made becomes a take that repeats forever.
- **Core challenge:** where you stand now is your formation for the loops to come. Players dodge what is in front of them, set things up for their own takes, and protect those takes from the boss's magnet.
- **Playable demo:** 1 boss, 4 instruments, a fight of 1–1.5 minutes, runs in phone and desktop browsers, in Vietnamese and English.
- **Target platform:** phone and desktop, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Rhythm action, boss fight |
| View | 2D top-down; the round arena is a reel of tape |
| Platform | Web browser on phone and desktop |
| Target audience | People who like short action games and music but are new to rhythm games |
| Length of a fight | 1–1.5 minutes |
| Reference games | *Crypt of the NecroDancer* (action on the beat), *Cursor\*10* (cooperating with recordings of yourself), the loop pedals used by street musicians |

**Inspiration.** Most rhythm games hand you a finished song and score how well you keep up. In Thu Chồng, the song doesn't exist when the fight begins. Every hit on the beat gives one beat its sound, and every loop adds an instrument. Play well and the song is full; miss and it has holes, and both are the player's own making.

### Player Fantasy

**"This whole band is me."** Once the boss is down, every take gets its full colour back and plays the entire song you have just built during the fight.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **One button, one beat** | Every woodblock tick is one hit | No extra buttons or key sequences. All four instruments share one action and differ only in effect |
| **The past is your teammate** | Players cooperate with themselves from earlier loops | Everything recorded must repeat exactly, positions and mistakes included |
| **Fighting makes music** | The fight and the song are one | Damage and sound always go together. Losing a take means losing both its attacks and a layer of music |

**Not in this game:** key sequences or combos; a pre-written song to play along to; randomness in the boss's attacks; harsh penalties for players who are off the beat (an off-beat hit still has force, it only loses its sound).

## 4. Core loop

```
 8-second loop: hold one instrument ──► Hit on the beat, dodge ──► Loop ends: it becomes a take ──► New loop, new instrument
                  ▲                                                                                            │
                  └─────────── from loop 5: pick a track to overdub, protect takes from the magnet ◄───────────┘
```

| Beat | Length | What the player does | What the player feels |
|---|---|---|---|
| One beat | 0.5 seconds | Hits on time, holds position or dodges bullets | Focused |
| One loop | 8 seconds (16 beats) | Records one instrument, reads the boss's attacks, picks a track for the next loop | Calculating |
| One fight | 1–1.5 minutes | Builds the full band, keeps the takes alive, beats the boss, then hears their own song | Proud |

![The first four loops: from being alone with the drums to all four instruments.](img/vong-1-4_EN.jpg)

The first four loops follow a fixed order: drums, bass, guitar, flute. Each teaches exactly one new role while the roles already learned keep playing around the player.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| A wide timing window, and off-beat hits still have force | One button, one beat | Newcomers to rhythm can still play; the price is paid in the music |
| A target line and a closing ring around the character | One button, one beat | Timing is read where the eyes already are, watching for bullets |
| Takes repeat exactly | The past is your teammate | Where you stand now is tomorrow's formation |
| Four instruments, four roles | All three | One action, four ways to contribute to the fight and the song |
| Harmony | Fighting makes music | Rewards hitting on the same beat as your own takes |
| Overdubbing | The past is your teammate | The way to fix mistakes and replace lost takes |
| A magnet that destroys takes | Fighting makes music | The boss attacks what is most precious: what the player has recorded |
| The boss attacks on the beat and repeats its route | One button, one beat | You learn the boss the way you learn a song |
| The whole song plays back on victory | Fighting makes music | The reward is the very song the player made |

## 6. Systems

### 6.1 Hitting on the beat

The music runs at 120 beats per minute, with 0.5 seconds between beats.

| Result | Distance from the beat | Effect |
|---|---|---|
| **Perfect** | Within 65 milliseconds | Damage ×1.25, the beat has its sound |
| **Early, Late** | Within 150 milliseconds | Damage ×1, the beat has its sound |
| **Off beat** | Beyond 150 milliseconds | Damage ×0.35, the beat is silent |

The window is 0.3 seconds wide on every 0.5-second beat. An off-beat hit still does damage; the real price is in the music: the missed beat becomes a silence, and that silence comes back in every loop that follows.

### 6.2 Takes

At the end of each loop, everything the player has just done becomes a take:

- **It repeats exactly** the same path, positions and hits, loop after loop.
- **It really fights:** a take deals damage, raises shields and heals, just like the player.
- **Ordinary bullets can't hurt it.** Only the boss's magnet can destroy it (section 6.7).

Because a take can't adapt, every step both dodges what is in front of you and sets up the future.

### 6.3 Four instruments

| Instrument | Role | Damage | Range | Special effect |
|---|---|---|---|---|
| **Drums** | Close attack | 10 | 84 | The strongest, but you must stand in the danger zone |
| **Bass** | Protection | 3 | 92 | Raises a shield of radius 50 for 0.42 seconds, blocking bullets for everyone inside |
| **Guitar** | Long shot | 5 | Whole arena | Safe, and always hits wherever the boss is |
| **Flute** | Healing | 2 | Whole arena | Heals the player for 2 health on every beat hit |

*Distance units: the arena is a circle of radius 168, and the boss has a radius of 32.*

The four roles cover for each other. The drums need the bass for protection; the guitar and flute keep up the pace when the drums have to fall back. Shields and healing only come from hits on the beat, so a carelessly recorded bass take leaves gaps on exactly the beats it missed.

### 6.4 Harmony

When several instruments hit the boss on **the same beat**, each one from the second onwards adds 4 damage.

> **Example.** All four instruments hit on the same beat at the normal level: 10 + 3 + 5 + 2 = 20, plus harmony 3 × 4 = 12, for a total of **32**. Hitting on separate beats gives only 20.

To get harmony, players must hit the beats their takes also hit, and those takes must be standing close enough to the boss. From three instruments upwards, the arena lights up with coloured rays spreading from the boss.

### 6.5 Overdubbing

From the fifth loop, all four tracks are full. To keep recording, the player must overdub an old track, chosen by tapping it.

- During an overdub loop, the old take for that instrument disappears and the player plays in its place.
- If no track is chosen, the game picks a destroyed one first, then the instrument in hand.

Every overdub costs a full loop, so the question is always: which track is dragging the whole band down?

### 6.6 The boss: the Tape Eraser

The Tape Eraser is a loudspeaker cabinet with a magnet on its head. In real life a magnet can erase tape, so the boss attacks what is most precious to the player: what they have recorded. Every attack is tied to a fixed beat in the loop; after a few loops, players can predict what comes next.

![The boss's attack schedule within one 16-beat loop.](img/phach-boss_EN.png)

| Attack | Warning | Effect | Appears from | How to handle it |
|---|---|---|---|---|
| **Spread shot** | The speaker cone swells | 10 health per bullet. 5 bullets in the first loop, 1 more per loop, 12 at most | Second half of loop 1 | Slip through the gaps, use a shield |
| **Aimed shot** | The speaker's eyes follow the player | 10 health per bullet. 1 bullet, becoming a fan of 3 from loop 3 | Loop 1 | Move sideways |
| **Stomp** | A red zone spreads over 1 second | 18 health within a radius of 92 | Loop 2 | Leave the red zone |
| **Magnet** | A line of force links the boss to its target for 2 seconds | Destroys one take | Loop 5 | Section 6.7 |

The stomp's range (92) is larger than the drums' (84): a drummer always has to leave the strongest position at the end of the loop, so a good drum take is one that knows when to step back.

![The three main attacks: spread shot, stomp and magnet.](img/don-boss_EN.jpg)

| | Phase 1 | Phase 2 (boss below 55% health) |
|---|---|---|
| Position | Stands still in the centre | Changes place every bar, following the same route in every loop |
| Magnet | Every other loop | Every loop |
| Challenge | Building the band | Old drum and bass takes start to miss and must be re-recorded for the new route |

The phase 2 route repeats exactly, to keep the pillar "The past is your teammate": once players learn where the boss goes, a new take will hit in every loop that follows.

### 6.7 The magnet: an attack on memory

The magnet flies slowly towards one take. The player has three options:

| Option | Result |
|---|---|
| Cover the take with a bass shield | Blocked, nothing lost. A shield from a recorded bass take counts too |
| Block it with your own body | Blocked, at a cost of 15 health |
| Leave it | The take breaks; the music loses a layer until it is recorded again |

This is the only attack that isn't aimed at the player, and also the one that makes them run into danger.

## 7. Progression and difficulty

| Time | What happens | Emotion |
|---|---|---|
| Before the fight, 4 seconds | Practise hitting along to the woodblock, no danger yet | Settling in |
| 0–8 seconds | Alone with the drums | Curious |
| 8–16 seconds | The first take appears | Surprised |
| 16–32 seconds | All four instruments, the first harmony | Excited |
| From 32 seconds | The magnet targets a take | Worried, protective |
| Phase 2 | The boss moves, and the old formation drifts out of place | Tense, calculating |
| Boss defeated | The boss explodes, and the band plays the whole song again | Proud |

The player has 100 health and the boss has 2,900. Difficulty was checked with simulated players at four skill levels, 60 fights each:

| Skill level | Timing error | Win rate | Time to beat the boss | Health lost | Takes destroyed |
|---|---|---|---|---|---|
| Skilled | ±25 ms, misses 2% of beats | 60/60 | 57 seconds | 10 | 0.1 |
| Average | ±60 ms, misses 12% | 60/60 | 66 seconds | 28 | 0.3 |
| New player | ±100 ms, misses 25% | 60/60 | 88 seconds | 80 | 1.2 |
| New player who never dodges | ±100 ms, misses 25% | 21/60 | 86 seconds | 205 | 1.3 |

*Time and health lost are median values; health lost includes what the flute healed back. Takes destroyed is the average per fight.*

- **New players can still win**, but take about half as long again and struggle much more. The first boss needs to let players hear the complete song.
- **Dodging decides the outcome.** With the same timing but no dodging, only about a third of fights are won.
- **Harmony makes a big difference.** At the same average skill, removing the harmony bonus stretches the fight from 66 to 90 seconds.

## 8. Art and audio

### 8.1 Visual rules

A flat poster style: large areas of colour, little detail, a teal background, and one colour for each instrument. That colour follows the instrument everywhere: shirt, scarf, attack trail, tape track and the Hit button.

| Image | Meaning | Job in the gameplay |
|---|---|---|
| The arena is a reel of tape | The whole fight takes place on a recording | When the needle has gone once around the arena, one loop is over |
| The boss wears a magnet | The thing that can erase tape | Players can guess that the boss will go after their takes |
| The boss's mouth is a speaker cone | The boss lives on sound too | When the cone swells, bullets are coming |
| Scarves made of tape | Musicians carry their memories with them | The scarf streams as they run, which helps read movement |
| Takes in a single colour, paler than the real player | Memory is fainter than the present | The player stands out at once |
| Takes regain full colour on victory | Past and present in the same band | The reward at the end of the fight |

### 8.2 Visual effects (VFX)

The drums are a slash, the bass is a ring wave, the guitar is a vibrating string stretched to the boss, and the flute is a note floating upwards. The shape alone tells you which instrument just hit, even when all four attack together.

### 8.3 Music

| | |
|---|---|
| Tempo | 120 beats per minute, 4/4 |
| Length | A 4-bar loop, 8 seconds |
| Harmony | Am, F, C, G, one bar each |
| Layers | Drums, bass, guitar, flute, over a very light backing |

Each instrument is divided into 16 beats, and each beat that is hit gets its sound. The music for each beat is already written, so players decide only whether it sounds, not which note it is. As a result, with or without missing beats, the four instruments always fit together pleasantly.

- The drums keep time and build up in the last bar to announce the new loop.
- The bass forms the base, with a rhythm that changes from bar to bar.
- The guitar plays broken chords.
- The flute carries the melody in the highest register.

### 8.4 Sound effects (SFX)

- The boss is a wooden cabinet, so hits on it sound dry and low. Takes are magnetic tape: they appear with a rewinding sound and break with a snap of tape. Pitched sounds are chosen to match the key of the song.
- When a take breaks, the song loses a layer at once. On a loss, the whole song sags like a cassette player losing power. On a win, the boss vanishes and only the player's song remains.

## 9. Player guidance

The game has no separate tutorial; the fight itself teaches the rules:

| When | What the game does |
|---|---|
| 4 seconds before the fight | Players practise hitting along to the woodblock with no danger; the game measures speaker or headphone latency and compensates |
| Loop 1 | Alone with the drums, while the boss only fires aimed shots |
| Second 8 | Just as the player picks up the bass, they see a figure repeating every step and drum hit they made. That image explains the core rule completely. The loop is kept to 8 seconds so that this moment comes as early as possible |
| Loops 2–4 | Each loop adds exactly one instrument, in a fixed order |
| Loop 5 | The magnet appears just as the tracks fill up, introducing overdubbing |

## 10. Controls and UI

| Action | Touch | Keyboard |
|---|---|---|
| Move | Drag anywhere on the left side of the screen | WASD or arrow keys |
| Hit | Tap anywhere on the right side of the screen | Space or J |
| Pick a track to overdub | Tap the track | Keys 1–4 |

![The game screen on a phone.](img/man-hinh_EN.jpg)

**Showing when to hit.** To time a moment precisely, players need something that moves, a target that stays still and a signal on arrival. The closing coloured ring moves, the white line around the character is the target, and the line lighting up together with the Hit button is the signal. All of it sits around the character, because that is where players are looking to dodge bullets.

**Playable by ear.** A woodblock ticks every beat, with a higher tick on the first beat of each bar.

**Latency compensation.** Wireless speakers and headphones make sound arrive later than the picture. The game measures the offset during the 4 practice seconds and compensates; players can adjust it by hand on the pause screen.

## 11. Scope

| | Playable demo |
|---|---|
| Boss | 1 (the Tape Eraser), 2 phases |
| Instruments | 4: drums, bass, guitar, flute |
| Song | 1 loop of 8 seconds, 120 beats per minute |
| Languages | Vietnamese, English |
| Platform | Phone and desktop browsers |

Every new boss is a new song: its tempo, harmony and attacks all follow that song, while the rules for takes, harmony and overdubbing stay the same.

## 12. Glossary

| Term | Meaning |
|---|---|
| Beat | One tick, 0.5 seconds apart |
| Bar | 4 beats, 2 seconds |
| Loop | 16 beats, 8 seconds; each finished loop is a new take |
| Take | A figure that repeats exactly everything the player did in one loop |
| Track | Holds the take for one instrument; there are 4 |
| Harmony | Bonus damage when several instruments hit the boss on the same beat |
| Overdub | Recording a new take over an old track |
| Magnet | The boss's attack on takes |
