# Khoá Kéo (Zipper)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/khoa-keo](https://tuannor.github.io/khoa-keo/)

![Six of the twenty-four zippers: the night, the tent, the shark, the singing cats, the crocodile's mouth, the apple.](img/khoa-1.jpg)

## 1. Summary

- **What it is:** a tactile toy with an element of discovery. Twenty-four zippers, each hiding two stories; how you pull decides which one you get.
- **What the player does:** grabs the slider and pulls. Pull on reflex and the first story comes out; listen to the complaint of whoever is inside, pull more kindly or more cleverly, and the same zipper opens on a second story.
- **Core challenge:** the whole game has a single action that everyone has done thousands of times. Its depth comes from one question: what if you pull the same zipper another way?
- **Playable demo:** 24 zippers and 1 hidden zipper, 48 stories, a zipper book; runs in desktop and phone browsers. This document reveals what is inside the zippers, including the last one and the hidden one.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Tactile toy, discovery |
| View | 2D, each zipper a paper-cut scene in three layers |
| Platform | Desktop and phone browsers; mouse, finger, wheel or keyboard |
| Target audience | All ages, including people who have never played a game |
| Session length | A few seconds to a few dozen seconds per zipper. The first pass fits in one sitting; finding all 48 stories takes much longer |
| Reference games | *Little Inferno*, *Unpacking* (the feel of handling familiar objects), tactile toy apps on phones |

**Inspiration.** A closed zipper always sparks a child's curiosity, and a smooth zipper always feels satisfying. The game keeps that familiar action as it is and puts a small story inside each zipper.

### Player Fantasy

There is no character. **The hand on the screen is yours.** The feeling to aim for is the satisfaction of a smooth zipper plus a child's curiosity about something that is closed.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **The hand understands before the head** | Each zipper's rule must be felt through the pull | If a rule can only be understood by reading, redo it; the hint line only confirms |
| **One action, many meanings** | No new inputs | Pulling slowly, stopping, opening a crack and closing it, tapping: each must be something people really do with a zipper |
| **The punchline is the clue** | The line spoken when a zipper opens is funny and also points to the second way of pulling | If a line only gets a laugh and suggests nothing, rewrite it |
| **No punishment** | Do it wrong and the zipper reacts, then you keep pulling | If a feature adds points, a timer or losing, cut it |

**Not in this game:** points, timers, a losing screen, menus between zippers, any input other than pulling.

## 4. Core loop

```
 Look at the zipper ──► Grab and pull ──► It resists, change your pull ──► It opens, someone speaks ──► Pull another way, or Next
          ▲                                                                                                         │
          └─────────────────── the next zipper opens by itself; the transition is a zipper too ◄────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Look | Sees a familiar object, a line of zipper teeth and a short hint | Curious |
| Grab and pull | The first centimetres reveal this zipper's temperament | Satisfied |
| Resistance | The zipper jams, slips, runs away or fights back; the hand has to adapt | Surprised |
| Open | The object pops open to show what is inside, with a line or two of dialogue | Laughing |
| Choose | "Pull another way" to retry at once, or "Next" | Wants to know the second story |

If the player chooses nothing, the next zipper opens by itself, so the whole set can be played through without a menu in the way.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| A slider with weight that follows the teeth | The hand understands before the head | The pull conveys each zipper's temperament |
| The sound of the teeth, light vibration | The hand understands before the head | Players hear and feel how fast they are pulling |
| Two stories in one zipper | One action, many meanings | The first time you learn the feel, the second time you learn the character of what's inside |
| A complaint when the zipper opens | The punchline is the clue | Both a reward and a hint to the second way of pulling |
| A zipper book with question-mark slots | No punishment | An empty slot is an untold story, not a failure |
| Hints in stages | No punishment | Players never get completely stuck |
| The hidden Glove zipper | One action, many meanings | Rewards the curious with the very hand that pulls the zippers |

## 6. Systems

### 6.1 Two stories in one zipper

Pulling on reflex gives the first story, usually someone who has been disturbed. They complain. Listen closely to that line, pull a different way, and the same zipper opens on another story.

![The top row shows first stories; the bottom row shows the second stories of the same zippers.](img/khoa-2.jpg)

The banana is the model example:

1. The player pulls in one go. Someone inside the peel shouts: "I'm getting changed in here!"
2. The player tries again: opens a crack, sees someone, zips it back up, and waits before opening.
3. This time the person inside has a suit on: "All right, come in."

Both layers use the same action, so nobody has to read another rule, while anyone who likes to dig has twenty-four small puzzles to solve.

### 6.2 The second ways of pulling

| Way of pulling | Zippers that use it |
|---|---|
| **Stop in the right place** and wait | The tent, Life jacket, The river, Peeling the apple, The zipper on the back |
| **Open a crack, then close it** | The banana, The suitcase home, The box on top of the wardrobe, The time zipper |
| **Pull very gently and slowly** | The night, The shark, Cats singing at night |
| **Pull very fast** | Power cut, Fried ice cream |
| **Just enough force** | The ice rink |
| **Let go** | A raincoat on the road |
| **Do it wrong on purpose** | The crocodile's mouth, The snail goes first |
| **Repeat several times** | Trousers after Tết, The park toilet |
| **Share it across the pockets** | The backpack with many pockets |
| **Touch what has just come out** | A zipper in a zipper, The dozing constellation, The Earth |

When the player finds the second way partway through, the slider flashes with a small chime. On zippers that require waiting, a circle fills around the slider so players know they are waiting in the right place and the game hasn't frozen.

### 6.3 A zipper with weight

The slider isn't glued to the cursor but pulled along by it, with weight and a very small lag.

| Element | How it's done | What the player feels |
|---|---|---|
| Following the teeth | The slider moves to the point on the curve nearest the hand | It still runs when the pull is slightly off; no precise tracing needed |
| Weight | The slider catches up with the hand in a softly easing way | The zipper has mass and doesn't jerk |
| Smoothness | The hand's path is computed 240 times per second, more often than the frame rate | Even with a fast hand, the slider follows the exact path that was drawn |
| Tooth sounds | Each tooth passing the slider is one "click", rising in pitch with speed | You can hear how fast you are pulling |
| Feedback | The hand closes when it grabs; the phone vibrates lightly with the teeth | You know for sure you are holding the zipper |

### 6.4 The zipper book

![The zipper book: two slots per zipper; an empty slot is an untold story.](img/khoa-3.jpg)

The zipper book can be opened at any time and opens by itself after the last zipper. Each zipper has two picture slots. An empty slot doesn't say "failed", it shows a question mark, so the book shows players what is left to be curious about. Tapping a zipper in the book goes straight to it, and returns to the book afterwards. The book is saved on the player's device.

Hints come in stages, so there is always something to do next:

1. The line spoken when the zipper opens, for those who like to guess.
2. A hint line in the book, shown only after the first story has been seen.
3. An on-screen gauge for zippers that need a gentle or slow pull, shown only from the second attempt.

### 6.5 Two endings

**The twenty-fourth zipper, the Earth.** The Earth opens, and inside is mung bean filling. At that very moment another zipper runs across the sky, opening from the other side. A giant eye looks in: "Huh? There's someone in here." For twenty-three zippers, the player was the nosy one opening other people's things for a look; the last one puts them in the place of the characters who were seen. The eye chooses the most polite thing to do: "Never mind, I'll zip it up. Let them play." And anyone who has learned that every zipper has a second way will grab the zipper in the sky and pull it back. The giant gives up: "Huh, is this zipper stuck?"

**The twenty-fifth zipper, the Glove.** The hidden zipper unlocks once twelve second stories have been found, which is half of them. It sits right on the hand that has been pulling zippers since the start. Inside, a cat is at the controls: "I've been doing the pulling this whole time." The cat asks to swap shifts, and from then on the player's cursor is a cat's paw. Setting the bar at half is deliberate: the biggest reward is for the curious, not only for those determined to find everything.

## 7. Progression and difficulty

The zippers fall into five groups by feel. Their order in the game doesn't follow the groups: two zippers in a row always call for a different pull.

### The story follows your hand

| Zipper and feel | First story | Second story |
|---|---|---|
| **1. The banana.** A smooth pull, getting to know the game | Someone is getting changed | Open a crack and close it politely: they come out in a suit and invite you in |
| **9. A zipper in a zipper.** Seven nested layers | An ant: "What are you looking at?" | The ant has a zipper on its belly too. Tap it: inside is the elephant from the start |
| **11. Cats singing at night.** The cats sing as far as you pull | A neighbour throws a flip-flop | Pull slowly like a lullaby: the neighbour throws a fish |
| **12. The time zipper.** Pull back and forth, and the years follow | It takes sixty years for the apple to fall on his head | Wait until the apple is ripe, then rewind: he works it out while still young |
| **14. The backpack with many pockets.** Five short zippers | The key is always in the last pocket | Leave all five half open, so every pocket is the last: "That's cheating…" |
| **19. The dozing constellation.** Each star you pass is a note | A cat made of stars, still asleep | Stroke it with your hand: it purrs |

### Zippers that fight back

| Zipper and feel | First story | Second story |
|---|---|---|
| **2. The night.** Let go and the night zips itself back up | The sun rises at three in the morning and the whole street complains | Pull slowly: a gentle dawn, and the neighbours greet each other |
| **4. Life jacket.** The zipper bites the fabric and only lets go if you back up | Zipped so high that the penguin can't see where it's going | Stop at the neck: "Perfect fit!" |
| **7. The park toilet.** Someone inside is holding it shut | A ghost is reading the newspaper | Knock three times: "Coming, coming!" |
| **8. The river.** Zip up the river, and things fly out | Crocodile: "Huh? Where's the river?" | Leave a stretch open: the ducks can still cross and the crocodile still has a pond |
| **13. The suitcase home.** Two sliders; let go and it bursts open | You forgot to pack the toothbrush | Let the suitcase burst open again: the toothbrush gets in, but the bus ticket falls out |
| **22. The box on top of the wardrobe.** Rusty, it has to be jiggled | A biscuit tin full of sewing supplies | Close it and open it again: real biscuits |

### Timing it right

| Zipper and feel | First story | Second story |
|---|---|---|
| **5. Trousers after Tết.** Pull on the in-breath, it slackens on the out-breath | The button flies off and breaks a vase | Pull up and down three times like exercise: the trousers are roomy |
| **15. The crocodile's mouth.** Let go when it is about to snap | A bird dentist is at work | Let it snap at you three times: the bad tooth falls out |
| **17. A raincoat on the road.** You can only pull with the wind behind you | The sun comes out as soon as it's on | Let go and wait: the rain stops, no raincoat needed |
| **18. The snail goes first.** Don't touch it | The snail comes first | Nudge it a few times: the snail climbs onto the slider for a ride and you both come first |

### Just enough

| Zipper and feel | First story | Second story |
|---|---|---|
| **3. The tent.** Pull gently or the bear wakes up | The bear cub is brushing its teeth | Stop and wait: teeth brushed, the cub offers you a toasted marshmallow |
| **10. The ice rink.** Flick hard and let go | The penguin slides right onto the target | Flick with just enough force to stop by the fish's shadow: it sits down to fish |
| **16. Fried ice cream.** Pulling fast heats it up | "Close the door! It's cold!" | Open it while the crust is hot: the ice cream melts, and it's still good to drink |
| **21. The zipper on the back.** Inch it along in short pulls | The first time in thirty years that someone has zipped up the ghost lady | Stop and wait: she reaches back and does the rest herself |

### Following a difficult path

| Zipper and feel | First story | Second story |
|---|---|---|
| **6. The shark.** Your hand has to chase the fish | Three cats in a shark costume, out fishing | Pull gently: they catch a flip-flop |
| **20. Peeling the apple.** A long spiral | The worm loses its home to the peeling | Leave a piece: it becomes a window |
| **23. Power cut.** You see only a circle of light | A surprise birthday party | You came too early and nobody is ready |
| **24. The Earth.** Pull all the way round | Section 6.5 | Section 6.5 |

A few details link the zippers together: the flip-flop the neighbour throws at the cats is the one the shark catches, and the guests at the party in Power cut are characters from earlier zippers.

### Verifying the difficulty

A program pulled each zipper in many different ways:

| Question | Result |
|---|---|
| Are the two stories clearly separate? | All 24 zippers open in two ways. Pulling by the rules gives the first story on 23 of them; only on Power cut does a hasty pull give the "too early" story, as intended |
| Are there zippers you can't get through by pulling at random? | Three: Life jacket, Peeling the apple, The box on top of the wardrobe. These force the hand to change its approach, and no two of them are next to each other in the set |
| Do all the control methods work? | Wheel and keyboard both open all 24 zippers. Touch was tested on phone screens in portrait and landscape |

This ratio is deliberate. Khoá Kéo is a toy before it is a puzzle: the first pass is made so that everyone can finish it, and the depth lies in the second pass, for those who want to linger.

## 8. Art and audio

### 8.1 Visual rules

- A paper-cut theatre style: compact shapes with bright edges and drop shadows, like stacked sheets of paper, recognisable within a second.
- Each zipper has its own setting in three layers, far, middle and near; the background drifts gently with the cursor to create depth. The background colour changes completely between neighbouring zippers, so every transition brings a new mood.
- The zipper itself is always drawn carefully, like a real object: metal teeth that catch the light, stitched fabric, a red pull tab. Anything else can be paper, but the zipper has to be a zipper. The red of the pull tab stays the same throughout, so the eye always finds where to grab.

### 8.2 Audio

- The audio is built around the sound of the zipper teeth. Every other sound (a snoring bear, a gust of wind, singing cats) is both an effect and a cue for the hand.
- When a zipper is fully open, the picture holds for a very short moment before it bursts open, giving the opening some weight.
- Characters speak in cheerful babble, and the meaning is in the speech bubbles.

### 8.3 Smoothness

A tactile toy loses its point if the picture lags behind the hand, so smoothness is part of the design:

- Static parts (setting, object, slider, hand) are pre-rendered and pasted back each frame; the machine recomputes only what really moves.
- The next scene is prepared while the character is speaking, so the transition doesn't stutter.
- Three quality levels adjust automatically: a slow machine loses shadows and dust particles first, never the responsiveness of the hand.
- The whole game is a single web page and loads no images or sounds from outside.

## 9. Player guidance

| When | What the game does |
|---|---|
| The first zipper | Completely smooth and opens on a joke, a promise that pulling always pays off |
| The player hasn't moved yet | A spark runs along the teeth, showing the direction to pull without words |
| Every zipper | One hint line, written like a remark from someone standing next to you: "If it jams, back up a little." |
| From the first zipper | The "Pull another way" button appears; players know there is a second story from the first minute, while the joke is still fresh |
| At all times | Two small dots in the corner show how many of this zipper's stories have been seen |
| From the start of the game | Any zipper can be chosen from the list, except the hidden one |

## 10. Controls and UI

In a one-action game, that action has to be so easy that you don't notice it.

| Action | Mouse or touch | Keyboard or wheel |
|---|---|---|
| Grab the slider | Press and hold anywhere on the screen to take hold; on a phone, your finger never covers what you are pulling | – |
| Pull without holding | Click the slider, then move the mouse; click again to let go | – |
| Pull | Move the mouse or drag a finger | Scroll the wheel or trackpad; or arrow keys, Space. On zippers that need a gentle pull, the wheel slows itself down |
| Fullscreen | Button on the top bar; phones rotate to landscape if the device allows it | – |

A single compact row of buttons sits at the top: zipper book, fullscreen, sound.

## 11. Scope

| | Playable demo |
|---|---|
| Zippers | 24 zippers and 1 hidden zipper |
| Stories | 48, two per zipper |
| Second ways of pulling | 10 kinds |
| Saved progress | The zipper book is saved on the player's device |
| Platform | Desktop and phone browsers |

## 12. Glossary

| Term | Meaning |
|---|---|
| First story | What opens when you pull on reflex |
| Second story | What opens when you change your pull, following the hint in the dialogue |
| Second way of pulling | A different pull: stop, open and close, go slowly, let go… |
| Slider | The part with the red pull tab that the player grabs |
| Zipper book | Holds two picture slots for each zipper; an empty slot is a question mark |
| Hidden zipper | The Glove, unlocked by finding 12 second stories |
