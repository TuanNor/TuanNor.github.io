# Chụp Ảnh Cả Họ (The Big Family Photo)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/chup-anh-ca-ho](https://tuannor.github.io/chup-anh-ca-ho/)

![Tết in the front yard: shout "Grandpa, your eldest grandson is home!" and then "Who wants candy?" so the whole family looks at the camera.](img/bia.jpg)

## 1. Summary

- **What it is:** a real-time 2D puzzle game seen through a camera viewfinder. You are taking the photo at a big family gathering, and you need just one shot with everyone in frame, eyes open, looking at the lens.
- **What the player does:** picks a call ("Everyone, look here!", "Who wants candy?"…) to make one group turn back, then presses the shutter at the exact moment everything lines up.
- **Core challenge:** every call that turns one person back makes another look away. The old camera fires 1 second after the press, and the roll holds only 5 shots.
- **Playable demo:** 3 occasions, with 6 people, then 11 people and a dog, then 20 people; 90 seconds at most per occasion, runs in a desktop browser.
- **Target platform:** PC, single player. Made for Global Game Jam 2027.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Real-time puzzle, crowd control |
| View | 2D front view through a viewfinder, with frame lines and tick marks |
| Platform | PC (the playable demo runs in the browser) |
| Target audience | Game jam judges; anyone who has taken or stood in a big family photo |
| Session length | 3 occasions, 90 seconds at most each; 2–10 minutes in total depending on retries |
| Reference games | *SUPER CAMERA MAN* (GMTK Jam 2023, playing the camera operator); photography games such as *Pokémon Snap* (timing the shutter) |

**Inspiration.** Whenever a Vietnamese family gathers, at Tết (Lunar New Year), weddings or longevity celebrations, there is always a ten-minute group photo: one person blinks, another checks their phone, the kids run off. Crowd-control games usually let you drag individuals around. Here you only have your voice, and it reaches everyone, so every choice helps and hurts.

### Player Fantasy

**Twenty human beings, and you catch the one second when all of them look at the lens.** You shout "Who wants candy?" to bring the kids running back, wait for Cô Ba to finish fixing her hair, then yell "Grandpa, your eldest grandson is home!" and press just as he opens his eyes.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Your voice is the tool** | Players affect the crowd only through calls | If a feature lets players drag or move people with the mouse, cut it |
| **Everyone has their own rhythm** | You win by understanding each person's rhythm and personality, not by quick hands | If a feature adds randomness to the rhythm, cut it |
| **Bad photos are precious too** | Failure produces a funny photo worth keeping | If a failed shot leaves nothing worth seeing, add a caption or a comic detail |

**Not in this game:** dragging people into position; zoom or focus; randomness in the characters' rhythms; any penalty for a failed shot beyond the film it uses.

## 4. Core loop

```
 Family gets into place ──► Read each rhythm ──► Pick a call ──► Press the shutter (1 s delay) ──► Photo: failures circled in red
            ▲                                                                                                    │
            └───────────────────────── film left: learn from the bad photo, call again ◄─────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Read the rhythm | Watches who is looking away, who is about to blink, who is about to run out of frame | Focused |
| Call | Picks a call; people who respond to it turn back after 0.5 seconds, those it bothers look away | Calculating |
| Press the shutter | Predicts when everyone will line up and presses 1 second early | Tense |
| See the photo | The photo shows for 2 seconds, with failures circled in red and the reason given | "Aha", or a laugh |
| Call again | Changes the order of the calls | Getting close |

A photo in which 100% of people pass ends the occasion at once. When film or patience runs out, the best photo is kept and rated; with 4 or more people failing, the occasion is replayed. Every bad photo goes into the album.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| 6 calls, each with a side effect | Your voice is the tool | Every choice helps and hurts |
| A fixed rhythm for each person | Everyone has their own rhythm | Predictable to anyone who pays attention |
| 1-second shutter delay | Everyone has their own rhythm | Forces players to predict, not react |
| A 5-shot roll of film | Everyone has their own rhythm | Every press deserves thought |
| Red circles with the reason for failure | Bad photos are precious too | Failure teaches exactly what to fix |
| Album at the end | Bad photos are precious too | Bad photos become memories to flip through |

## 6. Systems

### 6.1 Six calls

| Call | Who turns back (for how long) | Side effect |
|---|---|---|
| "Everyone, look here!" | All adults (2 seconds) | Kids don't listen; repeated use halves its effect |
| "Who wants candy?" | Kids run back to the front (4 seconds) | Mothers turn to tell them "stand still!" (look away for 2 seconds) |
| "Smile, everyone!" | Adults smile at the camera (2.5 seconds) | Grandpa smiles until his eyes close, which counts as eyes shut |
| "Grandpa, your eldest grandson is home!" | Grandpa wakes with eyes wide open (5 seconds) | Grandma turns to the gate to look for the boy (looks away for 3 seconds) |
| "Cô Ba, you look gorgeous!" | Cô Ba (Aunt Ba) looks at the camera and poses (3 seconds) | She then fixes her hair for 3 seconds; from occasion 2, Aunt Năm turns to glare at her |
| "Look, the dog!" | The dog runs to the middle and sits facing the camera | Everyone looks at the dog for 1.5 seconds, then goes back to their habits (doesn't count as looking at the camera) |

- Each call greys out for 3 seconds after use, so one call can't be spammed; the others stay available.
- Each occasion always has exactly 6 calls. Occasions 2 and 3 replace "Smile, everyone!" with a call of their own.
- People who respond to a call take 0.5 seconds to turn to the camera, counted as part of the call's duration. For example, if "Everyone, look here!" is called at second 3, adults look at the camera from second 3.5 to second 5.
- If someone is affected by two conflicting calls, the latest one counts.

### 6.2 Each person's rhythm

| Parameter | Value | Reason |
|---|---|---|
| Blinking | Each person has a fixed cycle of 2.5–4 seconds, eyes shut for 0.3 seconds, with a 0.3-second drooping warning | Predictable to anyone who pays attention |
| While responding to a call | No blinking and no habits until the call's duration ends | Winning comes from the order of calls, not luck |
| Personal habit | Every adult has a habit on a cycle: checking the phone, waving a fan, holding a baby | Gives each a memorable rhythm |
| Kids | Run out of frame after 5 seconds without a call | Pressure to call "candy" at the right time |
| When a call ends | Back to the old habit within 0.5 seconds | The window when everyone lines up is short but visible |

### 6.3 Camera and scoring

| Parameter | Value |
|---|---|
| Shutter delay | 1.0 second, with a "3-2-1" count on screen |
| While viewing a photo | For the 2 seconds the photo is shown, every clock stops: patience, rhythms and call durations |
| Roll of film | 5 shots per occasion |
| Patience | 90 seconds. With 15 seconds left, everyone moans "This is taking forever!" and habit cycles shorten by 30% |
| A person who passes | In frame, looking at the camera, eyes open. Slightly outside the frame (up to 10% of the body) still counts as in frame; for people at the back, only the face needs to be visible |
| Stars by number of failures | 0 people: 3 stars · 1 person: 2 stars · 2–3 people: 1 star · 4 or more: replay the occasion |

### 6.4 Bad photos and captions

- Each bad photo generates a caption from the most prominent reason it failed: "Grandpa grins his eyes shut for the 3rd time", "Everyone looks at the dog", "Cô Ba fixes her hair".
- The album keeps the best photo and the funniest bad one (the one with the most reasons for failure) from each occasion.
- If an occasion gets a 100% photo on the very first shot, the album page uses a pre-drawn "behind the scenes" picture.

## 7. Progression and difficulty

| Occasion | People | What's new |
|---|---|---|
| 1 · Tết in the front yard | 6 | Calls, blinking, side effects |
| 2 · Anh Hai's wedding | 11 people and Mực the dog | The dog, the bride and groom, a matchmaker who blocks the face behind him |
| 3 · Great-grandpa's 100th birthday | 20, across four generations | Great-grandpa dozing off, crying babies, a correct sequence of 5–6 calls |

### Occasion 1 · Tết in the front yard

| Person | Habit | Responds to | Bothered by |
|---|---|---|---|
| Grandpa | Half asleep, nods off every 6 seconds | "Your eldest grandson is home!" | "Smile!" (grins his eyes shut) |
| Grandma | Chews betel, blinks every 4 seconds | "Everyone, look here!" | "Your eldest grandson is home!" (turns to the gate) |
| Dad | Checks his phone every 5 seconds | "Everyone, look here!" | – |
| Mum | Straightens the boy's shirt, blinks every 3 seconds | "Smile!" | "Who wants candy?" (turns to talk to the boy) |
| Little brother | Runs out of frame after 5 seconds | "Who wants candy?" | – |
| Cô Ba | Fixes her hair every 7 seconds | "Cô Ba, you look gorgeous!" | – |

**Sample solution:** at second 0 call "Your eldest grandson is home!" (Grandpa's eyes are open until second 5, Grandma faces the gate until second 3) → at second 1 call "Who wants candy?" (the boy stands in front until second 5, Mum turns to him until second 3) → at second 3 call "Everyone, look here!" and press the shutter right away → the photo is taken at second 4: everyone has turned back to the camera, and since each is responding to a call that suits them, nobody blinks. All 6 people pass.

On a first attempt, players usually call everyone and then Grandpa, so Grandma is always looking away when the photo is taken. Seeing the bad photo, they realise Grandpa has to be called first. That is the "aha" moment of occasion 1.

### Occasion 2 · Anh Hai's wedding

- Brings back the 6 people from occasion 1 in wedding clothes, plus the bride, the groom, the matchmaker, Aunt Năm, cousin Út and Mực the dog.
- The new call that replaces "Smile, everyone!": **"Bride and groom, look at each other!"**. They look at each other and then smile at the camera for 3 seconds, but while they do, the whole family turns to tease them (look away for 2 seconds).
- Mực wanders around the frame; "Look, the dog!" makes him sit in the middle facing the camera.
- The matchmaker raises a toast every 6 seconds; while the glass is up, it hides the face of the person behind him.

### Occasion 3 · Great-grandpa's 100th birthday

- Four generations: great-grandpa, grandparents, parents with aunts and uncles, and the children. Brings back people from occasions 1–2 and adds great-grandpa, two babies, three small children and three relatives from far away (Uncle Tư, Aunt Sáu, Uncle Bảy).
- The new call that replaces "Smile, everyone!": **"Long life to Great-grandpa!"**. The whole family cheers together, and great-grandpa opens his eyes with a toothless smile for 4 seconds, but the two babies are startled and cry (look away for 2 seconds).
- The babies cry on an 8-second cycle. "Who wants candy?" has no effect on them; only their parents can soothe them, and must look away for 2 seconds to do it.
- The correct sequence is 5–6 calls long. This occasion shows how deep a simple set of rules can go.

### Test results on the playable demo

The sample solution for occasion 1 gives a photo with 6/6 people passing and 3 stars. The headcounts are correct at 6, 11 plus the dog, and 20; each occasion has exactly 6 calls. The same sequence of calls and presses always produces the same photo.

## 8. Art and audio

### 8.1 Visual rules

- The viewfinder has tick marks; people looking at the camera have a faint green outline, people looking away a grey one.
- Finished photos have old film colours and a white border, like prints from a photo shop.
- Each person has 3 states (looking at the camera, looking away, eyes shut) and one action of their own. Clothes and hairstyles differ so that 20 people can still be told apart.
- The shutter fires a bright white flash.

### 8.2 The intent of each occasion

| Occasion | Backdrop | Intent |
|---|---|---|
| Tết in the front yard | Front yard, apricot and peach blossom | A small, familiar family, where the rules are learned |
| Anh Hai's wedding | Wedding marquee, the "double happiness" character | Two families who don't know each other yet, bigger and louder |
| Great-grandpa's 100th birthday | Living room, the "longevity" character | Four generations in one frame; this is the photo that will hang on the wall |

### 8.3 Audio

| Layer | Content |
|---|---|
| Calls | Short shouted lines |
| Camera | The shutter of an old film camera, and the film winding on after each shot |
| Ambience | Chatter, children laughing, a dog barking |
| Music | Acoustic (guitar, đàn tranh zither), speeding up as patience runs low |

## 9. Player guidance

| When | What the game does |
|---|---|
| Occasion 1 | Only 6 people with slow rhythms, giving time to read each one |
| After each shot | Failures are circled in red with the reason ("eyes shut", "looking at the dog") |
| Hovering over a call | The people who will react glow faintly, once the player has seen that reaction |
| Pressing G | Turns on hints: a green ring over each person shows how long they will keep looking at the camera |

## 10. Controls and UI

| Action | Mouse | Keyboard |
|---|---|---|
| Pick a call | Click the call button | 1–6 |
| Press the shutter | Right mouse button | Space |
| Toggle hints | – | G |

| Screen area | Content |
|---|---|
| Centre | The viewfinder with the whole family |
| Bottom | 6 calls as buttons with icons (candy, dog, heart…) |
| Left corner | Roll of film: shots remaining |
| Right corner | The 90-second patience bar |

Badges earned are saved between sessions.

## 11. Scope

| | Playable demo | Full jam version |
|---|---|---|
| Occasions | 3 | 3 |
| Calls | 6 per occasion, 8 different ones | Same as the demo, each with 2 voices (male, female) chosen at the start |
| Album | Best photo and bad photo from each occasion | Page by page; the last page is the birthday photo in a frame on the wall; 3 stars on all three occasions unlocks a photo where you set the timer and run in to join them |
| Out of scope | Dragging people, zoom, focus, multiplayer | Same as the demo |
| Platform | Desktop browser | PC, built in Unity, plus a web build |

## 12. Glossary

| Term | Meaning |
|---|---|
| Call | A line the photographer shouts to make a group look at the camera |
| Side effect | A call making other people look away |
| Rhythm | Each person's fixed cycle: blinking and a personal habit |
| Pass | Being in frame, looking at the camera, eyes open when the photo is taken |
| Patience | The family's 90-second clock; when it runs out, everyone leaves |
| Shot | One press of the shutter; each occasion has 5 |
| Album | Keeps the best photo and the funniest bad photo from each occasion |
