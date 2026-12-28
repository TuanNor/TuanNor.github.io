# Câu Mây (Cloud Fishing)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/cau-may](https://tuannor.github.io/cau-may/)

![Lantern Town at nightfall. Cá Ông the whale leaps out of the sea of clouds, carrying a small garden with a lamp on its back.](img/bia.jpg)

## 1. Summary

- **What it is:** a gentle 3D adventure that combines fishing with kite flying and call-and-response singing. You are a child in a basket boat on a sea of clouds, using your grandfather's flute kite as bait to catch creatures that live in the sky.
- **What the player does:** listens to a creature sing and glides the kite to sing back, plays tug of war with it, and lets the line go when it is about to jump. Between catches there are small tasks: catching dew, leading baby fish, lighting lamps for a village, joining stars.
- **Core challenge:** when to hold and when to let go. The whole game has only two actions, and each level asks that question in a different way.
- **Playable demo:** 24 levels in 8 skies, 16 rules, about 20 minutes, running in the browser.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Gentle adventure, fishing, rhythm |
| View | 3D, with the camera behind the boat, looking out over the sea of clouds |
| Platform | Browsers with WebGL 2, played with a finger, mouse, keyboard or gamepad |
| Target audience | All ages; people who like short games with a story and beautiful visuals; no gaming experience needed |
| Level length | 15 seconds to a minute and a half, including narration |
| Reference games | *Journey* (storytelling almost without words), *Spiritfarer* (saying goodbye gently), *Rhythm Heaven* (one action, many games) |

**Inspiration.** The flute kite over village rice fields, call-and-response singing, the basket boats of central Vietnam, the fishermen's worship of Cá Ông (Lord Whale), the carp that leapt the Vũ Môn gate, the display poles of the Mekong Delta's floating markets, the Thần Nông constellation, the Ô Thước bridge of magpies. The game gathers stories that Vietnamese children have been told by grown-ups and places them all under one sky.

### Player Fantasy

You are **the grandchild walking the road your grandfather once took**. Your hands hold the line he once held, and in each sky you understand one more thing he told you. At the end of the road, the hardest part isn't holding tight but daring to let go.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Two actions, many questions** | The whole game has only "bring the kite to the light" and "let the line go" | If a new rule needs another button, cut it |
| **See it and understand it** | Everything that matters is right there in the sky: the light, the white flash, the red line | If players must read to be able to play, redraw the signal |
| **Creatures are companions** | Once caught, they travel with the boat; they are never captured, sold or weighed | If a feature turns creatures into money or trophies, cut it |
| **Every rule is about holding and letting go** | Gameplay and story say the same thing | A rule that is fun but says nothing about holding or letting go doesn't belong in this game |

**Not in this game:** killing; money, shops or upgrades; a countdown for a whole level; or a loss that sends you back to the start.

## 4. Core loop

```
 Reach a sky ──► Grandpa's words ──► Rule card ──► Play the level ──► Flames fly to the lamp ──► Next
       ▲                             (first time)                                        │
       └───────── after three levels the sky changes, and new friends join the boat ◄────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Grandpa's words | Reads one short line in Grandpa's notebook | Someone is travelling with me |
| Rule card | Watches a few seconds of animation, taps to play | Knows at once what to do |
| Play the level | Brings the kite to the light, lets go on the white flash | Focused yet unhurried |
| Flames fly to the lamp | Receives one to three flames, and the creature swims a circle around the boat | Trusted |
| Next level | Goes on, replays, or opens the map | Wants to know what colour the next sky is |

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| The light is the same in every level | Two actions · See it and understand it | Learn it once, and every later rule feels familiar |
| Singing along | Creatures are companions | To get to know someone, you must listen first |
| Tug of war | Holding and letting go | Pull just enough and the fish tires; pull too hard and the line snaps |
| Let go on the white flash | Holding and letting go | Turns "letting go" into something you can feel in your hand |
| Sixteen rules, one picture card each | Two actions | The hand does what it always did, the mind gets a new question |
| The boat's lamp grows brighter | See it and understand it | Progress is part of the scene, with no need for a bar |
| Friends travel with the boat | Creatures are companions | The reward is more friends, not more points |
| Three levels of help | See it and understand it | People new to games can still finish the story |
| An ending where you must let go yourself | Holding and letting go | The whole game's question is answered by the player's own hand |

## 6. Systems

### 6.1 Two actions

**Moving the kite.** On a phone, put a finger anywhere and drag; the kite follows the direction of the hand, so the finger never covers it. On a computer the kite follows the pointer without holding a button.

**Letting go.** Lift your finger, click the mouse or press Space.

**The light.** Whether it is a glowing note of a song, the back of a fish, an unlit lamp or the next star, the place where the kite should go is always drawn the same way: a ring of light, a dot in the middle, and a row of small dots leading there from the kite while it is still far away. Close by, the kite is gently drawn to the centre, so shaky or slow hands can still play.

### 6.2 Sixteen rules

Each rule is just another way of asking "where is the light, and do I hold or let go".

![The sixteen rules of the game.](img/muoi-sau-luat_EN.jpg)

| # | Rule | What the player does | Level | What it says about holding and letting go |
|---|---|---|---|---|
| 1 | **Follow** | Bring the kite to the glowing dot and fly along with the creature's song | 1 | To call someone, you must first listen to them |
| 2 | **Tug of war** | Keep the kite in the light behind the fish until it tires | 2 | Holding means both pulling and giving way |
| 3 | **Catch** | Touch each glowing drop with the kite before it falls into the clouds | 4 | Some things reach your hand if you simply wait |
| 4 | **Lead the shoal** | Fly slowly so the whole shoal can keep up | 5 | Slow down, because someone is following you |
| 5 | **Let go** | Let the line go on the white flash, hold again when it falls back | 7 | Let go at the right time and the line doesn't snap |
| 6 | **Let go on the beat** | Let go when the ring of light closes on the beat of the music | 8 | Holding and letting go in turn become a dance |
| 7 | **Remember the flight** | Watch the glowing dot fly once, then repeat it after it has gone out | 10 | When someone is gone, what they taught stays in your hands |
| 8 | **Mirror** | Fly symmetrically with the crane | 11 | When two dance together, neither pulls the other |
| 9 | **Gusts** | Pull against the wind and keep the kite in the light | 13 | Standing firm isn't standing still, it's knowing how to come back |
| 10 | **Lightning columns** | Fly out of the red column before the lightning strikes | 14 | Danger usually gives a warning, if you are willing to look |
| 11 | **Share the flame** | Take fire from the boat's lamp to light others, three flames at a time | 16 | Giving without shining any less |
| 12 | **Steer the boat** | Drag left and right to guide the boat through rings of light | 17 | Follow the lights of those who went before |
| 13 | **Join the stars** | Fly to the twinkling star, and the kite line joins them up | 19 | Things far apart can still be connected |
| 14 | **Remember the order** | Four stars twinkle in turn and go out; join them in the same order | 20 | Remember the order just as Grandpa pointed it out |
| 15 | **Build the bridge** | Lead a slow flock of crows; two settle at every star | 21 | Building a bridge so that others can meet |
| 16 | **Stillness** | Bring the kite into the ring of light, then stop dragging | 22 | Sometimes doing nothing is doing something |

### 6.3 Singing along

A creature sings a phrase of three to six notes. The glowing dot draws the song as a flight path: high notes fly high, low notes fly low, so players can see the melody.

1. The creature sings, and the glowing dot flies the phrase once. Follow closely from this first time and you don't have to sing it again.
2. If you can't keep up, it is then your turn: the dot returns to the start of the phrase and waits.
3. The dot moves faster or slower depending on how near the kite is, so nobody gets left behind.
4. Stray too often and the creature repeats the phrase once or twice, then lets you through anyway.

The score of a phrase is 60% for flying close and 40% for flying smoothly.

**Grandpa's lullaby.** The four lines of the lullaby are hidden in the songs of the anchovies (level 1), the silver-bearded carp (level 3), the flying fish (level 7) and the manta ray (level 9). In level 23, Cá Ông sings all four lines in a row, and players realise that their hands have known the song for quite some time.

### 6.4 Tug of war

![Two moments of a catch.](img/giu-va-buong_EN.jpg)

- The light always lies opposite to the direction the fish is swimming. While the kite is inside it, the white arc around the fish fills up, and once full the fish is tired.
- The dashed ring is the limit of the line. Beyond it the line turns red and shakes; stay outside too long and one strand snaps. The line has three strands.
- When all three snap, the fish swims off a little way and then returns, and the tug of war starts again right there.

| Creature | How it swims | What the player must watch |
|---|---|---|
| Cloud carp | In circles | The light circles too, and your hand must follow |
| Silver-bearded carp | Slowly, in wide circles, with a sudden rush now and then | A long fight, keep a steady hand |
| Betta fish | Turns round about every three seconds | The light changes sides, and so must your hand |
| Wind flying fish | Low, jumping every few seconds | Watch for the white flash to let go |
| Evening manta ray | Heavy, dives below the clouds | When you can't see the fish, watch the light |
| Old Turtle | Very slow, very strong | The longest fight, no need to hurry |
| Dragon | Fast, jumps, brings lightning and wind | Use everything you have learnt |

### 6.5 Letting go

Before every jump, the creature flashes white and a ring of light closes in around it. When the ring has closed, it jumps. Let go during that time and the creature tires a little more; hold on tight and one strand snaps.

At the easiest level, time slows down on the white flash, so players have about two seconds to notice. At the hardest, they have 0.95 seconds.

The level **Skipping Rope** sets this action to music: 14 jumps land exactly on the beats of a 76 BPM track. The game follows the music's own clock, so the drum, the ring of light and the fish always match.

### 6.6 Three flames and the lamp

| Flame | Condition |
|---|---|
| First | Finish the level |
| Second | Score 60% or more in the level |
| Third | Score 82% or more without snapping a strand |

There are 72 flames in the whole game. They fly into the lamp hanging at the bow of the boat: the more flames, the brighter it shines and the further it lights up the clouds. Players can tell how far they have come just by looking at the lamp.

### 6.7 Travelling companions

Creatures you have met travel with the boat. The anchovies always stay, together with the four newest friends, so that the sky always has company without becoming cluttered. When a level starts, they move away to make room.

### 6.8 Three levels of help

| | Relaxed (default) | Balanced | Challenge |
|---|---|---|---|
| The kite is drawn to the light | Strongly | Moderately | Very lightly |
| The light in a tug of war | One and a half times as wide | A quarter wider | Original size |
| The white flash | About 2 seconds, with time slowed | About 1.4 seconds | 0.95 seconds |
| Dragging too fast while leading the shoal | The kite slows by itself so the shoal keeps up | Slows a little | Fly as fast as you like, and the shoal falls behind |
| The line | Never snaps completely | Can snap completely | Can snap completely |

The level can be changed at any time in the pause menu. In addition, on the first two levels the game quietly helps a little more after each stumble and a little less when players do well. No level is called "easy", and every level shows the whole story.

## 7. Progression and difficulty

Eight skies with three levels each: two teach two new things, and the third combines them. Only one rule is learnt at a time.

![Eight skies.](img/tam-vung-troi_EN.jpg)

| # | Level | Sky | New rule | What the player does | Role | Seconds | Flames, Relaxed | Flames, Challenge |
|---|---|---|---|---|---|---|---|---|
| 1 | Silver anchovies | Cloud Wharf | **Follow** | Follow the glowing dot through three short phrases | Teach | 10 | 3.0 | 2.5 |
| 2 | Cloud carp | Cloud Wharf | **Tug of war** | Sing a phrase, then tug with a fish that likes to circle | Teach | 10 | 3.0 | 1.0 |
| 3 | Silver-bearded carp | Cloud Wharf | – | Three longer phrases and a heavier fish | Combine | 22 | 3.0 | 2.0 |
| 4 | Dew on the leaves | Lotus Lagoon | **Catch** | Catch 14 falling dewdrops | Teach | 17 | 3.0 | 2.1 |
| 5 | The baby shoal | Lotus Lagoon | **Lead the shoal** | Lead 12 baby fish through 9 lights | Teach | 12 | 3.0 | 3.0 |
| 6 | Betta fish | Lotus Lagoon | – | Sing two phrases, then tug with a fish that keeps turning round | Combine | 15 | 3.0 | 1.0 |
| 7 | Wind flying fish | Sky Terraces | **Let go** | Tug of war, letting go on the white flash | Teach | 11 | 2.8 | 1.3 |
| 8 | Skipping Rope | Sky Terraces | **Let go on the beat** | Let go for 14 jumps on the beat of the music | Teach | 35 | 2.1 | 2.1 |
| 9 | Evening manta ray | Sky Terraces | – | A heavy fish that dives deep under the clouds before it jumps | Combine | 18 | 2.7 | 1.7 |
| 10 | A voice in the mist | Misty Bay | **Remember the flight** | Three phrases, with the glowing dot gone on your turn | Teach | 10 | 3.0 | 1.9 |
| 11 | Dance with the crane | Misty Bay | **Mirror** | The crane flies on the left, the kite mirrors it on the right | Teach | 14 | 3.0 | 2.5 |
| 12 | Old Turtle | Misty Bay | – | Remember two phrases, then tug with Old Turtle | Combine | 19 | 3.0 | 2.0 |
| 13 | Anchoring the kite | Storm Gate | **Gusts** | Keep the kite in three lights among the gusts | Teach | 15 | 3.0 | 2.9 |
| 14 | Catching sky fire | Storm Gate | **Lightning columns** | Catch 15 sparks of sky fire and avoid the lightning | Teach | 22 | 2.8 | 2.0 |
| 15 | Vũ Môn | Storm Gate | – | Sing, tug, let go, dodge lightning; the carp becomes a dragon mid-fight | Combine | 20 | 2.3 | 1.0 |
| 16 | Sharing the flame | Lantern Town | **Share the flame** | Take fire from the boat's lamp and light 8 lamps | Teach | 6 | 3.0 | 3.0 |
| 17 | The lantern procession | Lantern Town | **Steer the boat** | Steer through 13 rings of light between moored boats | Teach | 27 | 3.0 | 3.0 |
| 18 | The whole town lights up | Lantern Town | – | Light 15 lamps hanging on drifting boats | Combine | 9 | 3.0 | 3.0 |
| 19 | The Dipper | Silver River | **Join the stars** | Join 7 stars into a dipper | Teach | 5 | 3.0 | 3.0 |
| 20 | Thần Nông | Silver River | **Remember the order** | Stars twinkle four at a time; remember and join them in order | Teach | 14 | 3.0 | 2.8 |
| 21 | The Ô Thước bridge | Silver River | **Build the bridge** | Lead 16 crows to build a bridge across nine stars | Combine | 8 | 3.0 | 3.0 |
| 22 | Lantern jellyfish | Moonlit Night | **Stillness** | Bring the kite into the ring of light and hold perfectly still | Teach | 10 | 3.0 | 3.0 |
| 23 | The lullaby | Moonlit Night | – | Sing all four lines of Grandpa's lullaby | Combine | 16 | 3.0 | 2.0 |
| 24 | The stone forest | Moonlit Night | – | Cá Ông tows the boat through the stone forest, then dives | Ending | 27 | 3.0 | 2.1 |

*The figures come from the test-play program (see Verifying the difficulty). The Seconds column is the length of play when it acts as someone of ordinary skill, not counting narration. The two Flames columns are the average number of flames when it acts as a new player, at the easiest and hardest levels.*

### The pace of the journey

Difficulty rises and falls like breathing: it peaks at Vũ Môn (level 15), then Lantern Town and the Silver River let players rest their hands, do warm little tasks and look at the sky, before Moonlit Night closes the story.

| Sky | Intensity (1–10) | Main emotion |
|---|---|---|
| Cloud Wharf | 2 → 4 | Curiosity, getting acquainted |
| Lotus Lagoon | 2 → 4 | Unhurried |
| Sky Terraces | 5 → 6 | Excitement |
| Misty Bay | 3 → 5 | Quiet, a little wistful |
| Storm Gate | 6 → 10 | Tense, then overwhelmed when the fish becomes a dragon |
| Lantern Town | 3 → 5 | Warm, lively |
| Silver River | 3 → 5 | Wonder |
| Moonlit Night | 1 → 9 | Longing, then relief |

### Verifying the difficulty

A program test-played all 24 levels with four different kinds of hands: reactions from 0.1 to 0.45 seconds, from very precise to shaky, forgetful or late to let go. Each level was tried at three levels of help, on both horizontal and vertical screens, 34,560 runs in total. The table below shows the average total of flames over the whole game.

| Level | Skilled | Ordinary | New player | Very clumsy | Chance of having to start the catch again in the hardest level |
|---|---|---|---|---|---|
| Relaxed | 72 / 72 | 71 / 72 | 70 / 72 | 66 / 72 | 0% |
| Balanced | 72 / 72 | 71 / 72 | 68 / 72 | 62 / 72 | 6% |
| Challenge | 70 / 72 | 65 / 72 | 54 / 72 | 45 / 72 | 23% |

- No run got stuck along the way, and every kind of hand cleared every level.
- On Relaxed, even very clumsy players never had to start a catch again.
- On Challenge, the gap between skilled and clumsy hands widens considerably, so people who want to test themselves still have room to improve.

Another bot played in one go from the title screen to the end of the story right in the browser, in both horizontal and vertical layouts.

## 8. Story

**In one sentence.** Grandpa was the last cloud fisher in the village. One moonlit night he flew his kite and went away and hasn't come back. This morning the kite drifted back to the wharf by itself, its line still warm, and his grandchild takes the boat to look for him.

**The question of the story.** When you love someone, do you hold on to them, or let them go?

**What really happened.** Grandpa has died. Fishermen believe that Cá Ông rescues people in trouble at sea; here, it carries him on the last stretch of his journey. The game never says so outright. Adults will understand at once from the words "went away and hasn't come back"; children may simply see a trip to find Grandpa on the back of a whale. Both readings are right.

### Eight things Grandpa said

| Sky | What is learnt | One of Grandpa's lines |
|---|---|---|
| Cloud Wharf | Listening | "If you want to call someone, listen to them sing first." |
| Lotus Lagoon | Waiting | "Every drop that falls will reach your hand. Wait for it." |
| Sky Terraces | Letting go | "When it jumps, let go. Don't be sorry." |
| Misty Bay | Remembering | "When the mist comes down, close your eyes and listen." |
| Storm Gate | Holding | "When the wind pushes, stand firm." |
| Lantern Town | Sharing | "Share your fire, and your own lamp gets no darker." |
| Silver River | Connecting | "The stars are so far apart. Join them up and they make a picture." |
| Moonlit Night | Stillness | "In the dark, standing still is also a way of calling." |

Grandpa's words are always advice on fishing, never advice on life. Players hear the second meaning for themselves.

### The ending

In the last level, Cá Ông takes the line in its mouth and tows the boat through the stone forest, then dives. The line goes rigid, the bow dips, the colours of the sky fade. For 23 levels, holding the line has been the thing to do; now the words from level 7 reappear: "When it jumps, let go. Don't be sorry."

The game doesn't end it for you. Players must lift their own hand, exactly as they have done dozens of times with the flying fish. When the line leaves the hand, the kite's flute falls silent and Cá Ông leaps up level with the moon, carrying on its back a garden with a lamp and someone sitting there fishing. The kite flies after it, towards Grandpa.

![Left: the floating town lit up after level 18. Right: the line in the ending.](img/pho-den-va-doan-ket_EN.jpg)

## 9. Art and audio

### 9.1 Visual rules

- **Gold is where to go.** Every light shares the same colour and shape.
- **The white flash is only for creatures about to jump.** See the flash, let go, no exceptions.
- **Bright red means too much:** the line is too tight, you are flying too fast, lightning is about to strike here.
- **The red kite and the yellow lamp** stand out against every sky, because those are the two things players must always be able to find.
- **The child has their back turned,** so players look at what the child is looking at and bring their own feelings to it.

### 9.2 The intent of each sky

| Sky | Colours | Scenery | Intent |
|---|---|---|---|
| **Cloud Wharf** | Violet and peach pink at dawn | Rocky mountains with pagodas, peach blossom | The start of a journey: it's still early, and everything lies ahead |
| **Lotus Lagoon** | Mint green, with a lotus-pink horizon | Lotus leaves and flowers rising above the clouds | Slow down. Nothing is chasing you |
| **Sky Terraces** | The orange and red of late sun | Terraced fields in the flooding season | The happiest place, and also where the day is ending: the first lesson in letting go |
| **Misty Bay** | Silver and blue, with only near things visible | Cliffs blurred by mist | When the eyes can't see, memory must do the work |
| **Storm Gate** | Dark moss green, rain, lightning | The stone gate of Vũ Môn | The hardest place, and the place where a small fish becomes a dragon |
| **Lantern Town** | Purple pink just after dark | Stilt houses on rafts, moored boats, star lanterns on display poles | Someone is waiting for you. The only sky with lit-up homes |
| **Silver River** | A moonless night with the Milky Way across it | A vast starry sky, islands far in the distance | Small beneath the sky, but not lonely |
| **Moonlit Night** | Deep blue, a full moon | A calm sea of clouds, glowing jellyfish | Back to the very night Grandpa left |

### 9.3 Creatures

![Eight of the game's creatures.](img/con-vat_EN.jpg)

Each one comes from a real animal or a real folk tale, plus exactly one strange thing: the manta ray carries a starry sky on its back, Old Turtle carries a little tower with its lamp still lit, and Cá Ông carries Grandpa's whole garden.

### 9.4 Visual effects

| Effect | When | Purpose |
|---|---|---|
| A gold ring with a glowing dot and guiding dots | Everywhere the kite should go | The common signal of the whole game |
| A closing white ring | A creature is about to jump | A countdown without numbers |
| Streaks of wind | 0.8 seconds before a gust | Shows the wind direction in time to pull back |
| A red column in the clouds | 1.4 to 1.8 seconds before lightning strikes | Shows the place to avoid |
| The kite line changes colour and shakes | The line is just right or too tight | Reports a mistake on the very thing players are looking at |
| Clouds part and close again | The boat, kite or creatures pass by | Shows that the sea of clouds is real and can be touched |
| Fireworks | Lantern Town is fully lit | A reward for the whole village, not just the player |

### 9.5 Music and audio

- **Two-layer music.** Each track has a calm layer that always plays and an urgent one that enters only during tugs of war, gusts or steering. The eight skies use four tracks, with two more for the ending. The arrangements combine đàn tranh (zither), đàn nguyệt (moon lute), đàn bầu (monochord) and flute with strings and harp.
- **One instrument per species.** The anchovies are a glockenspiel, the carp a đàn tranh, the flying fish and betta a đàn nguyệt, the crane and manta ray a clarinet, Old Turtle a cello, Cá Ông a choir. The player always answers on the flute.
- **The kite can sing.** The kite's flute rises in pitch with the tension of the line, so even with closed eyes you know whether you are pulling hard or gently.
- **Pentatonic scale.** Every note players produce, from catching dew to joining stars, lies on a pentatonic scale, so even imprecise play sounds pleasant.
- **Silence.** When players let go of the line in the ending, the music and the kite's flute stop completely for about three seconds. It is the loudest sound in the game.
- **Audio sources.** The piano is the Salamander Grand Piano by Alexander Holm (CC BY 3.0). Other instruments come from VCSL and VSCO 2 CE by Versilian Studios, and from BBC Symphony Orchestra and LABS by Spitfire Audio. Wind, rain and thunder come from BigSoundBank and Kenney.

## 10. Player guidance

The game teaches by doing, one thing at a time, and prompts always match what the player is holding: a finger, a mouse, a keyboard or a gamepad.

| When | What the game does |
|---|---|
| Opening | Four lines of story, then you launch the kite yourself and practise bringing it to three lights |
| First time meeting a rule | A rule card appears in the middle of the screen with an animation and one line. Nothing starts until you tap, so nobody is swept along before they understand |
| During play | The card shrinks to the bottom edge. Do it right a few times and it puts itself away |
| Lost for a few seconds | One short line of advice appears |
| Forgot how to play | The How to Play page can be opened from the title screen and the pause menu, with animations for the two actions and every rule met so far |
| Stuck in a level | A "Skip this level" button in the pause menu |

## 11. Controls and UI

| Action | Finger | Mouse | Keyboard | Gamepad |
|---|---|---|---|---|
| Move the kite | Drag anywhere | Move the mouse, no button held | Arrow keys or WASD | Left stick |
| Let go | Lift your finger | Click | Space | Press any button |
| Steer the boat | Drag left or right | Move the mouse left or right | Left, right | Left stick |
| Pause | Button in the right corner | Button in the right corner | Esc | – |

![On a phone: a rule card, during play, a finished level, the map.](img/giao-dien.jpg)

- **During play,** the screen shows only the creature's name, the strands left and a line of counting. Everything else is in the scene.
- **The map** lays out eight bands of sky, each with three levels and the flames earned. Anyone who wants to look ahead can unlock all levels.
- **The pause menu** has the level of help, hand sensitivity, sound, graphics quality, restart and skip.
- The game pauses by itself when you switch tabs, lowers graphics quality on slow devices, and saves progress in the browser.

## 12. Scope

| | Playable demo |
|---|---|
| Skies | 8 |
| Levels | 24 |
| Rules | 16 |
| Creatures with a role in a level | 13 |
| Flames | 72 |
| Levels of help | 3 |
| Music | 6 tracks |
| Extra mode | Free kite flying with any sky you like, after finishing the story |
| Language | Vietnamese |
| Platform | Desktop and phone browsers |

## 13. Glossary

| Term | Meaning |
|---|---|
| The light | The place where the kite should go, always drawn as a gold ring |
| White flash | When a creature glows white, a sign that it is about to jump |
| Letting go | Loosening the kite line for a moment so that it doesn't snap |
| Strand | The kite line is braided from three strands; one snaps each time you pull too hard |
| Flame | The score of a level, from one to three; makes the boat's lamp brighter |
| Sky | A stage of three levels with its own colours and its own lesson |
| Rule card | A card with an animation, shown the first time a rule appears |
| Cá Ông (Lord Whale) | The fishermen's name for the whale, which they believe rescues people at sea |
| Display pole (cây bẹo) | A pole at the floating markets of the Mekong Delta on which sellers hang their goods so customers can see them from afar |
| Vũ Môn | A water gate in an old tale; the carp that leaps over it becomes a dragon |
| The Ô Thước bridge | A bridge formed by crows and magpies so that Ngưu Lang and Chức Nữ, the separated lovers, can meet once a year |
