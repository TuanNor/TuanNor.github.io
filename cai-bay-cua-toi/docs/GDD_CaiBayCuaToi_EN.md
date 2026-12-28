# Cái Bẫy Của Tôi (My Trap)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/cai-bay-cua-toi](https://tuannor.github.io/cai-bay-cua-toi/)

![Each level is a livestream on a laptop: ProGamer in the bottom corner, the chat on the right.](img/livestream.jpg)

## 1. Summary

- **What it is:** a trap-setting puzzle combined with a 2D platformer. You set troll traps for a streamer who learns from his mistakes; when he runs out of lives, you swap roles and have to run through his traps.
- **What the player does:** in the first half of each level, sets traps for each screen and watches ProGamer run; in the second half, runs through 5 screens he has set up.
- **Core challenge:** ProGamer avoids everything he knows and learns every type of trap that has killed him. The player's question is always: what does he believe right now?
- **Playable demo:** 15 levels with 5 screens each; 18 trap types; 12 opponent skills; 15 music tracks; runs in the browser.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Trap-setting puzzle, 2D platformer |
| View | 2D side view; the whole level sits inside a laptop screen that is livestreaming |
| Platform | Web browser, mouse and keyboard; touch controls for phones |
| Target audience | People who enjoy watching streamers get trolled and inventing traps of their own |
| Session length | 15 levels, 5 screens for each half |
| Reference games | *Level Devil*, *Trap Adventure* (unpredictable troll traps), *NowLoading Forever* (being trolled and still laughing) |

**Inspiration.** In most troll games the player is the victim and the trap just sits there. Here the player lays the traps, and the victim observes, remembers and takes revenge.

### Player Fantasy

In the first half, you are **delighted to have fooled someone far too sure of himself**. In the second half, you burst out laughing because you walked into a trap yourself. The two feelings need each other: the crueller you are in the first half, the more you feel it in the second.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Fool a mind that thinks** | The opponent really plans routes and really learns | If a trap wins only because he is stupid, fix him instead of adding traps |
| **Every trap can be read from its picture** | Each trap has a rule that fits in one sentence | If a trap needs a long explanation, cut it; depth must come from combinations |
| **Cruel but fair** | When the player runs, every screen has a way through once all its traps are known | Players may be angry at being fooled, never at something impossible |
| **The story is the map** | Each scene in the tale produces exactly one obstacle | If an obstacle isn't tied to the story, cut it |

**Not in this game:** editing traps after ProGamer has started running; impossible screens in the revenge round; bonus points for repeating the same trick forever.

## 4. Core loop

```
 Set traps for the screen ──► Lock it, watch him run ──► He dies, learns, runs again ──► Out of health: swap roles ──► Run through his traps
             ▲                                                                                                                   │
             └─────────────────────────── level up: unlock a trap, pick an upgrade card, next level ◄────────────────────────────┘
```

| Step | You are | What happens | What the player feels |
|---|---|---|---|
| Set traps | The level maker | You set traps for the current screen, then send ProGamer running. From that moment the screen is locked | Calculating, eager |
| Watch him run | The audience | If he hits a trap he loses 1 health, learns that trap type and runs the same screen again. If he gets through, you set traps for the next one | Delighted or annoyed |
| Swap roles | The victim | When ProGamer runs out of health, you swap. You have 5 health to get through 5 screens he has set up | Surprised, laughing |
| Level up | The level maker | You unlock a new trap type and pick 1 of 3 upgrade cards. ProGamer also gains a skill or health | Wants to try the new toys |

There are two ways to lose. If ProGamer clears all 5 screens, you set traps again from the start of the level. If you run out of health in the second half, you replay only the second half.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| ProGamer plans routes and learns traps | Fool a mind that thinks | Every trap is a bet on what he believes |
| Screens lock after a run | Fool a mind that thinks | No random trial and error; you have to plan ahead |
| Memory across levels | Fool a mind that thinks | Forces players to rotate through the whole trap collection |
| Skills with a weak spot | Fool a mind that thinks | Each new skill is a new puzzle |
| 18 traps with one-sentence rules | Every trap can be read from its picture | Depth from combinations |
| Revenge trap chains circled in red | Cruel but fair | Every death buys a piece of useful information |
| Smashing a trap when the way is blocked | Cruel but fair | Players can place anything, but blocking the way becomes a wasted move |
| Each level borrows a story | The story is the map | Recognise the story and you can guess the rule |
| Livestream frame and chat | Every trap can be read from its picture | Hints live inside the game world |

## 6. Systems

### 6.1 Locked screens and number of traps

**Why screens lock after a run.** If traps could be edited after each of his deaths, the best strategy would be random trial and error. Locking turns every placement into a bet: you must work out what he will learn from his first death and which way he will go the second time.

**Why the number of traps equals his health.** Each screen allows exactly as many traps as ProGamer has health in that level, from 3 to 6. A tougher opponent gives you more toys, so later levels get wider, not just harder.

### 6.2 ProGamer: how he thinks

ProGamer plans the whole route from where he stands to the flag, choosing between walking and several kinds of jump, and avoids everything he knows. Only what he doesn't know can kill him.

| Situation | How ProGamer handles it |
|---|---|
| A visible trap | Included in his route and avoided |
| A hidden trap, or one that looks harmless | Not suspected, unless he has a skill that detects that type |
| A trap type that has killed him | Remembered for the whole level, recognised everywhere, and avoided in a way specific to that type |
| Several traps contributed to one death | Learns every trap that contributed in the last 2.5 seconds, not just the one that finished him |
| The way is completely blocked | Smashes exactly one trap to open it, then runs on |

Players could simply be forbidden from blocking the way, but a ban would interrupt them right in the middle of scheming. Letting him smash a trap means players can still place whatever they want, while blocking the way becomes a waste of traps instead of a sure win.

### 6.3 Memory across levels

From level 5, ProGamer carries memories of the trap types that killed him most recently. At the start of each level, the game states which traps he remembers.

| Level | 1–4 | 5–6 | 7–8 | 9–11 | 12–13 | 14–15 |
|---|---|---|---|---|---|---|
| Trap types already remembered | 0 | 1 | 2 | 3 | 4 | 5 |

This rule stops players from relying on one strong set of traps forever. They have to rotate through the whole collection, and a trap that hasn't been used for a while becomes deadly again.

### 6.4 Skills and weak spots

Every skill is strong in one place and exposed in another. The chat reminds players about the weak spot.

| Skill (level introduced) | Effect | Weak spot to exploit |
|---|---|---|
| Dash (1) | Once per life, dashes 4 tiles along the ground when out of options | A hidden trap where the dash ends |
| Hawk Eye (2) | Sees hidden ground traps within 2 tiles ahead | Doesn't work while jumping, and never looks at the ceiling |
| One-Time Immortal (3) | The first trap in the level costs no health | Break it with a cheap trap |
| Careful (4) | Stops to scan 6 tiles before each jump | The very moment he stands scanning: quicksand, falling rock |
| Flip-Flop Throw (5) | Throws a flip-flop at the landing spot to test for traps | A double floor only cracks when the flip-flop hits it |
| Double Jump (6) | Jumps higher and further when the landing isn't safe | Flying high makes ceiling traps easier to hit |
| Phoenix Revival (7) | Upgrade of One-Time Immortal: revives on the spot | Once per level |
| Glide (8) | Floats slowly, up to 6 tiles | A long time in the air: falling rock, collapsing ceiling |
| Third Eye (9) | Upgrade of Hawk Eye: sees 3 tiles, even in the air | Still never looks at the ceiling |
| Shadow Clones (10) | Upgrade of Flip-Flop Throw: 3 clones per life run ahead to scout | Make him waste clones on harmless spots |
| Time Rewind (11) | On death, rewinds 2 seconds and learns that trap at once | Once per level |
| Teleport (12) | Upgrade of Dash: reappears 4 tiles away, passing even tall traps | The distance is always 4 tiles, so the arrival point is predictable |

### 6.5 Eighteen trap types

Traps fall into 5 groups. Each group exploits one kind of trust, with its own colour and mark on the selection panel.

| Group | What it exploits | Traps |
|---|---|---|
| Blockers | He sees them and will certainly avoid them, so they force him to jump where you want | Spikes, Chasing Spikes |
| Underground | He trusts that empty ground is safe | Collapsing Floor, Double Floor, Quicksand, Gravity Flip |
| Overhead | He never looks up | Hammer, Falling Rock, Invisible Block, Collapsing Ceiling, Dragon Head |
| Disguised | He trusts things that look useful | Fake Flag, Traitor Spring, Slippery Ice, Portal |
| Bait | Rarely kill on their own, but lead him to another trap | Mirage Pit, Record Ghost, Binding Vines |

Each trap has only one short rule, but link one trap's rule to another's and you have a new trap:

| Combination | Why it works |
|---|---|
| Traitor Spring + Quicksand right behind it | The spring throws him back exactly 2 tiles, and the 2-tile-wide quicksand is right where he lands |
| Mirage Pit + Collapsing Floor 2 tiles away | He jumps over a pit that isn't there and lands on the collapsing floor |
| Binding Vines + Falling Rock | He is held for 0.6 seconds right under the rock |
| Record Ghost + a hidden trap 2 tiles away | Busy copying the record's jumps, he forgets to look for traps |
| Collapsing Ceiling above a pit | The low ceiling blocks his jump; he hits his head and falls in |

Players can display the route ProGamer intends to take before locking the screen. This information is public because the puzzle is in bending that route, not in guessing blindly.

### 6.6 Swapping roles: the revenge round

![The revenge round: traps already triggered are circled in red pen and numbered so the player can avoid them next time.](img/tra-thu.jpg)

ProGamer doesn't scatter traps at random. For each screen he predicts which way the player will go and lays a chain of hidden traps: 2 traps in levels 1–3, 3 traps from level 4.

1. The first trap is on the route you take when you know nothing.
2. The second trap is on the route you choose once you know the first.
3. The last trap is his signature move, on the route you choose once you know the earlier ones: Swapped Keys (left and right trade places for 3 seconds) or Blackout (the screen goes dark for 1.5 seconds).

The earlier traps preferably use the same hidden types you used in the level, so you get back what you sent. This arrangement creates the familiar comic rhythm of troll games: just as you feel smug about dodging the first one, you hit the next.

Triggered traps stay circled in red for the whole revenge round, and traps stay in the same place between attempts. Once the whole chain is known, every screen always has at least one way through.

### 6.7 Progression and rewards

| System | Role |
|---|---|
| Traps unlocked by level | Each level from 2 to 14 unlocks one trap type. The fixed schedule guarantees that players always have what they need to win the next level |
| Upgrade cards | After each level, pick 1 of 3 cards: more trap slots, more hammers, an early trap unlock, more health, or a new skill for the second half |
| Troll points | The score for the trap-setting role: 40 points for a kill with a new trap, only 10 for repeating an old trick. The score praises creativity |
| Skill points | Earned by dodging traps in the second half and spent on Light Feet, Thick Skin, Dash and Trap Sight |

## 7. Progression and difficulty

### Level design principles

- Each level is a story, and its 5 screens are 5 consecutive scenes.
- Except for the opening scene of level 1, each scene has one natural trap taken from the plot. ProGamer knows the rules of nearly all of these, so he can avoid them; they are there to constrain his route, and players add their own traps at the constrained spots.
- Screen 5 is the boss screen, bringing together the ideas taught in the level.
- Each level carries a hidden message, shown on entering and on completing it.

![Four scenes: The Rising Water, The Fire-Breathing Iron Horse, The Flaming Mountains, The Eagle's Cave.](img/bon-canh.jpg)

### Example: level 1, Jack and the Beanstalk

Level 1 uses a story everyone knows, so players only have to learn the rules, not the setting.

| Screen | Natural trap | What the player learns |
|---|---|---|
| 1. Jack's garden | None | Placing traps, seeing him avoid visible ones, noticing where he lands after a pit |
| 2. The sprouting beanstalk | A sharp sprout occupies the usual landing spot | Changing the landing spot changes where to put the trap |
| 3. Above the clouds | Lightning flicks on and off in rhythm | The place where he waits is also a place for a trap |
| 4. The giant's table | A giant finger sweeps back and forth | Time the rhythm, then put a trap right behind it |
| 5. The escape, cutting the beanstalk | A giant bean rolls the opposite way | The boss screen: a wide pit, a rolling object and everything learned so far |

### Fifteen levels

| Level | Story | Health | New trap | Hidden message |
|---|---|---|---|---|
| 1 | Jack and the Beanstalk | 3 | 5 basic traps | Climb on what belongs to others and sooner or later you will have to run back down |
| 2 | Thạch Sanh (the orphan hero) | 3 | Invisible Block | Smooth talkers steal credit from good people: something that looks sacred can also be a trap |
| 3 | Sơn Tinh, Thủy Tinh (the Mountain Lord and the Water Lord) | 3 | Traitor Spring | You win not by being the strongest but by arriving at the right time |
| 4 | The Star Fruit Tree | 4 | Chasing Spikes | Where there is most gold, there is most danger |
| 5 | The Three Little Pigs | 4 | Slippery Ice | A house built in a hurry falls in a hurry |
| 6 | Little Red Riding Hood | 4 | Collapsing Ceiling | Shortcuts and sweet words are the wolf's traps |
| 7 | Tấm Cám (the Vietnamese Cinderella) | 4 | Quicksand | The most beautiful things are often used as bait |
| 8 | Ali Baba and the Forty Thieves | 5 | Double Floor | Knowing the magic words to open the door doesn't mean you know the way out |
| 9 | Thánh Gióng (the giant boy hero) | 5 | Dragon Head | True strength grows from the rice of a whole village |
| 10 | Mị Châu, Trọng Thủy (the betrayed citadel) | 5 | Binding Vines | Trust the wrong person and you lose the whole citadel |
| 11 | Alice in Wonderland | 5 | Mirage Pit | What looks like a pit may be solid ground: don't trust your eyes |
| 12 | The Haunted Castle | 6 | Record Ghost | The house remembers everyone who ever lost in it |
| 13 | Journey to the West | 6 | Portal | The more transformations there are, the clearer your head must be |
| 14 | The Upside-Down Dream | 6 | Gravity Flip | Fall asleep on a victory and you wake up in a nightmare |
| 15 | The Dragon Tower | 6 | Set complete | Every trap you ever laid comes back to test you |

The five basic traps in level 1 are Spikes, Collapsing Floor, Hammer, Falling Rock and Fake Flag. Twelve levels are based on existing tales; The Haunted Castle, The Upside-Down Dream and The Dragon Tower are original.

### The natural traps of 75 scenes

| Level | Screen 1 | Screen 2 | Screen 3 | Screen 4 | Screen 5 |
|---|---|---|---|---|---|
| 1 | None | Sharp bean sprout | Lightning in the clouds | Giant finger tapping the table | Rolling giant bean |
| 2 | Banyan roots that bind the feet | Fake shrine door | Sideways ogre fire | Stalactites in the eagle's cave | Waves of the water palace |
| 3 | Bronze drum | Nine-tusked elephant ramming rocks | Nine-spurred rooster grabbing feet | Rising water | Mountains springing up |
| 4 | Ripe star fruit falling | Wind from the giant bird's wings | Spouting sea water | Gold and jewels | A torn three-span bag |
| 5 | Straw house floor | Rotten wooden roof | The wolf's breath | Floating brick | Fire under a boiling pot |
| 6 | False signpost | Growing brambles | A pretty flower | Fake door of grandma's house | The wolf's sweeping tail |
| 7 | Pond mud | Water from the well | The embroidered slipper | The golden oriole flying across | Falling thị fruit (golden persimmon) |
| 8 | Desert quicksand | The Open Sesame stone door | Gold coins | Swords of the forty thieves | A cargo-carrying flying carpet |
| 9 | Rice-pounding pestle | A hanging basket of rice | Fire from the iron horse | Bamboo swinging down | Wind rising to the sky |
| 10 | Gate of Cổ Loa citadel | Arrows from the magic crossbow | Goose feathers marking the way | The bamboo bridge of the escape | Sea waves of the Golden Turtle |
| 11 | Fake rabbit hole | Floating potion bottle | Swinging teapot | The Cheshire Cat's grin | Rolling chess ball |
| 12 | Falling iron bars | Ghost in the painting | Spirit flying across | Ghostly candlelight | The tower bell |
| 13 | Springy peach branch | The Flaming Mountains | Silk of the Spider Demons | The somersault cloud | Sharp ice on the Heaven-Reaching River |
| 14 | Clock pendulum | Teleporting door | Upside-down street | Melting clock | Ringing alarm clock |
| 15 | Magic gate | Gravity circle | Ghost of a past player | Rotten hanging planks | Dragon breath |

### Verifying the design

A troll game is only fun if it is fair, so the promises of fairness are tested with bots running on the game's own rules.

| Promise | How it's tested | Result |
|---|---|---|
| If there is a way, ProGamer never dies unfairly | Random placement of traps he already knows | 2,569 screens with a way through: he avoided everything in all 2,569 |
| A blocked way doesn't get him stuck | Screens blocked completely | 374 screens: he smashed a trap and got through all 374 |
| Revenge chains predict the right route | Compare each trap with the player's predicted route | 375 screens, 1,050 traps: all on the route |
| The revenge round can always be cleared | Random placement of revenge traps | 4,500 screens: every one had a way through |
| Every level can be won | A bot plays the trap setter using only unlocked traps | Won all 15 levels |

The bot also shows that difficulty rises as intended: in the first two levels a single screen is enough to beat ProGamer, while from level 12 the bot only just manages the kills it needs.

## 8. Art and audio

### 8.1 Visual rules

- The whole game is thin black ink on paper, like doodles in the margin of a notebook. Characters are stick figures, traps have black outlines with white insides, and colour is only a pale watercolour wash that changes with each story.
- Red is reserved for the warning pen, so red on the paper always means danger.
- The entire level sits inside a laptop screen that is broadcasting, with ProGamer's webcam and the chat. The frame turns every death into a joke with an audience.

### 8.2 Music

Each level has its own track, based on where its story comes from: English folk for Jack, Vietnamese material for Thạch Sanh and Tấm Cám, Middle Eastern scales for Ali Baba, symphonic rock for The Dragon Tower.

## 9. Player guidance

| When | What the game does |
|---|---|
| First time something new appears | A hand-drawn note shows up at the right moment: placing traps, rhythm traps, swapping roles. Notes can be reviewed with the Guide button |
| Before a rhythm trap turns on | 0.45 seconds ahead: a red pen circle around the danger zone, an exclamation mark, a countdown ring and a warning sound. While active: a dashed red frame |
| Throughout the level | The chat comments on what happens; the MOD always tells the truth and points out the opponent's weak spots, so hints live in the game world instead of a dialogue box |
| When choosing a trap | Each trap has one line on its effect and one tip, sorted into 5 groups |
| Start of each level from level 5 | The game states which traps ProGamer remembers |

## 10. Controls and UI

| Action | Mouse | Keyboard |
|---|---|---|
| Choose and place a trap | Left click | – |
| Remove a trap | Right click | – |
| Drop a hammer | – | Space |
| Run (revenge round) | – | Arrow keys or A, D |
| Jump | – | Space, W or up arrow |
| Dash | – | Shift |
| Trap sight | – | E |

Phones have touch controls for both halves. Progress saves automatically after each level, and a level select screen allows replays.

## 11. Scope

| | Playable demo |
|---|---|
| Levels | 15, with 5 screens for each half |
| Traps | 18 types in 5 groups |
| ProGamer's skills | 12 |
| Music | 15 tracks, one per level |
| Platform | Desktop and phone browsers |

## 12. Glossary

| Term | Meaning |
|---|---|
| ProGamer | The rival streamer, who plans routes and learns traps |
| Screen | One screen within a level; each level has 5 |
| Locked screen | Once ProGamer starts running, the traps on that screen can't be edited |
| Natural trap | An obstacle taken from the story, already present on the screen |
| Role swap | The second half of a level, when the player runs through ProGamer's traps |
| Revenge round | Another name for the second half |
| Weak spot | The weakness that comes with each of ProGamer's skills |
| Troll points | The score for the trap-setting role, which rewards new traps over old tricks |
