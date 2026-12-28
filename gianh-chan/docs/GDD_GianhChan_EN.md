# Giành Chăn (Blanket Thief)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/gianh-chan](https://tuannor.github.io/gianh-chan/)

![Playing against the computer, and two players on one phone.](img/man-choi.jpg)

## 1. Summary

- **What it is:** a two-player versus game on one device, with a solo mode. Two people share one blanket; pull it to your side without waking the other.
- **What the player does:** swipes the blanket towards themselves, waits for a passing truck to yank, lets go at the right moment so the opponent overpulls, and uses one trick chosen before the match.
- **Core challenge:** pulling fast is the easiest way to lose. Strength always comes with noise, and the winner is whoever has more restraint.
- **Playable demo:** a two-player mode on one device and 10 solo opponents; 40 seconds per round, first to win two rounds takes the match; runs in the browser.
- **Target platform:** phone, portrait, one or two players.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Two-player versus on one device; solo mode included |
| View | 2D, looking down at the bed |
| Platform | Phone in portrait, played in the browser |
| Target audience | Friends, siblings and couples sitting next to each other |
| Session length | 40 seconds per round, first to win two rounds takes the match |
| Reference games | Two-player tug-of-war games on phones (a test of tapping speed), *BED?HOGG* (game jam, fighting for the bed with pillows) |

**Inspiration.** Everyone knows tug-of-war, and on phones it usually becomes a contest of who taps faster. Giành Chăn turns that around: pulling fast is the easiest way to lose.

### Player Fantasy

**Sneaking about, then bursting out laughing when you're caught.** Two people side by side, eyes fixed on the edge of the blanket, each waiting for the other to slip.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Restraint is strength** | A hard pull always makes noise | If a feature rewards fast tapping with no risk, cut it |
| **Read each other, read the room** | Openings come from the truck, the taut blanket and the opponent | A new situation must be a readable signal, not random chance |
| **Two people, one screen** | Both players can read their own information | If something can't be read the right way up from both ends of the phone, rotate it |

**Not in this game:** tapping races; information hidden from one side; different tricks for the two players in two-player mode.

## 4. Core loop

```
 Pull the blanket slowly ──► Headlights: truck coming ──► Both sides yank ──► Blanket taut: let go or hold ──► Whoever freezes first loses
            ▲                                                                                                               │
            └───────────────────────────── new round; first to win two rounds takes the match ◄─────────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Slow pull | Swipes the blanket over bit by bit, almost silently | Sneaky |
| Wait for the truck | Headlights sweep the room almost one second ahead | Tense |
| Yank | The truck covers every sound; both players yank at once | Rushed |
| Tussle | The blanket goes taut; letting go at the right moment makes the opponent overpull | A battle of wits |
| Get caught | The noise bar fills: most of the blanket is lost and the player is frozen for almost two seconds | Bursting out laughing |

The more exposed a player is, the colder they get. Whoever freezes first loses; if morning comes first, the warmer player wins.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Noise bar | Restraint is strength | Every yank has a price |
| Coloured ring around the finger | Restraint is strength | Shows how loud the pull is, right where the player is looking |
| Passing trucks | Read each other, read the room | A shared opening that both can see coming |
| Tussling and letting go | Read each other, read the room | Releasing becomes an attack |
| Four tricks | Read each other, read the room | Everyone gets their own play style |
| Ten opponents | Read each other, read the room | Each opponent changes exactly one thing |
| Information rotated for the player opposite | Two people, one screen | Both read it the right way up |

## 6. Systems

### 6.1 Pulling and noise

The phone lies flat between two people, one at each end. Swipe the blanket towards yourself.

| Action | Gain | Cost |
|---|---|---|
| Slow swipe | The blanket creeps over almost silently | Takes time |
| Hard yank | The blanket comes over very quickly | The noise bar shoots up |
| Full noise bar | | Caught in the act: most of the blanket is lost and the player is frozen for almost two seconds |

A coloured ring around the finger shows the current pull: green is quiet, yellow is a little noisy, red is loud.

### 6.2 Passing trucks

Every few seconds a truck drives past and covers all other sound. Its headlights sweep the room almost one second ahead. That is when both players yank, so knowing when to stop matters as much as knowing when to pull.

### 6.3 Tussling and letting go

When both players pull, the blanket goes taut. If one lets go while it is taut, whoever is pulling hard overpulls and makes noise. A gentle puller isn't affected, so there is always a way to defend.

### 6.4 Tricks

Pick one of four before the match; each has a cooldown after use.

| Trick | Effect | Suits |
|---|---|---|
| Fake Snore | For 1.5 seconds, pulling makes almost no noise | Attackers |
| Leg Lock | For 1.8 seconds, nobody can pull the blanket away from you | Defenders |
| Tickle | The opponent lets go for one second and gains noise | Saboteurs |
| Kick | Grabs a length of blanket at once, but makes noise for you | Risk takers |

In two-player mode both players use the same trick, to keep things fair.

### 6.5 Ten solo opponents

| Opponent | What's different | What the player learns |
|---|---|---|
| Roommate | Sleeps like a log | Basic pulling |
| Little sister | Pulls gently but constantly | You can't rest for long |
| Grandpa | Snoring replaces the truck and comes more often | Timing the rhythm |
| Fat cat | Weighs the blanket down and scratches if you yank | Pulling with measured force |
| Big sister | Sharp ears | Pulling very gently |
| Drunk uncle | Hard to wake, but yanks without warning | Attacking while you can |
| Baby | Kicks the blanket everywhere | Changing the plan midway |
| Gym guy | Always wins a direct tussle | Knowing when to let go |
| Sleepwalker | Gives the blanket up, then wants it back | Never getting complacent |
| The ghost under the bed | Has a third hand pulling the blanket | Reading the flickering light |

## 7. Progression and difficulty

Each opponent changes exactly one thing, which forces the player to drop a habit from the match before. The order in table 6.5 is the order in which they appear in solo mode.

### Balance

A test program played 60 rounds for each pairing of play style and opponent. The table shows the win rate per round.

| Play style | Match 1 | Match 3 | Match 5 | Match 8 | Match 10 |
|---|---|---|---|---|---|
| Constant hard yanking | 0% | 0% | 0% | 0% | 0% |
| Slow pulling only | 100% | 65% | 57% | 0% | 0% |
| Waits for trucks, knows when to let go | 100% | 55% | 32% | 48% | 58% |
| Same, plus the Fake Snore trick | 98% | 80% | 48% | 70% | 63% |

Reckless yanking never wins. Slow pulling is enough early on but can't reach the end, which gives players a reason to learn to read the situation.

## 8. Art and audio

### 8.1 Visual rules

- The top-down view turns the bed into an arena, and the edge of the blanket is the only number to watch.
- The blanket is a patchwork of warm colours that stands out against the dark room. A cold player turns pale and shivers.
- In two-player mode, information for the player opposite is rotated so both can read it the right way up.

### 8.2 Audio

Each trick has its own sound and line: Fake Snore goes "khò khò" (zzz), Leg Lock shouts "kẹp nè!" (gotcha!), and Kick shakes the screen. A passing truck is the stretch of noise that hides any pull on the blanket.

## 9. Player guidance

| When | What the game does |
|---|---|
| First solo match | The roommate sleeps so deeply that there is time to learn basic pulling |
| At all times | The ring around the finger shows the noise level: green, yellow, red |
| Before each truck | Headlights sweep the room for almost one second |
| Each new opponent | Changes exactly one thing from the match before |

## 10. Controls and UI

| Action | How |
|---|---|
| Pull the blanket | Swipe from your side towards the edge of the phone; slow is quiet, fast is loud |
| Let go | Lift your finger |
| Use the trick | Tap the trick button on your side |

The phone lies flat between two people, one at each end. On screen: the edge of the blanket, each player's noise bar and cold level, and a trick button at both ends.

## 11. Scope

| | Playable demo |
|---|---|
| Modes | Two players on one device; solo against 10 opponents |
| Tricks | 4 |
| One match | First to win two rounds, 40 seconds each |
| Platform | Browser, portrait phone |

## 12. Glossary

| Term | Meaning |
|---|---|
| Noise bar | Rises with hard yanks; when full, you are caught |
| Caught in the act | Lose most of the blanket and freeze in place for almost two seconds |
| Cold | Rises while you are uncovered; the first to freeze loses the round |
| Truck | A moment when noise is masked, announced by headlights |
| Tussle | Both players pulling, with the blanket taut |
| Trick | A skill chosen before the match, with a cooldown after use |
