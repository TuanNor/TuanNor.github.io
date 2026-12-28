# Cười Lên Nào! (Say Cheese!)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/cuoi-len-nao](https://tuannor.github.io/cuoi-len-nao/)

![Stacking a human tower before the countdown ends, and the photo you get.](img/man-choi.jpg)

## 1. Summary

- **What it is:** a physics comedy puzzle. You are the photographer: grab, drag and toss the whole family into frame, then press the shutter exactly once.
- **What the player does:** reads two to six requests from the family, arranges everyone by hand, keeps order while they all try to wander off, then takes the shot.
- **Core challenge:** requests often contradict each other, nobody stays still for long, and the points for a neat photo can't be earned together with the points for a chaotic one.
- **Playable demo:** 24 photos, 13 characters, 5 locations and an endless Walk-ins mode; about 30 seconds per photo; runs in the browser.
- **Target platform:** phone, portrait, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Physics comedy puzzle |
| View | 2D side view, as if through a camera viewfinder |
| Platform | Phone in portrait, played in the browser; mouse on desktop |
| Target audience | People who like funny games and sharing moments with friends |
| Session length | About 30 seconds per photo; 24 photos plus an endless mode |
| Reference games | *Party Freezer* (game jam, posing a group of kids for a photo), *Human: Fall Flat* (funny physics characters) |

**Inspiration.** Everyone has lived through a family photo: one person insists on the middle, another refuses to stand near somebody, and the baby crawls away. The game keeps that situation as it is, and simply lets the photographer lift people off the ground.

### Player Fantasy

**Laughing because everything collapses just as the flash goes off**, and proud when the next attempt keeps the whole family still for one full second.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Checkable by eye** | One look tells you whether a request is met | If a request can only be judged by reading a number, cut it |
| **Nobody stays put** | Every character has a habit that breaks the order | A new character must have a habit you recognise at once |
| **One press of the shutter** | The photo is the only result | If a feature allows a retake midway, cut it |
| **Neat or chaotic** | Two different routes to a high score | A new bonus must lean fully to one side |

**Not in this game:** several shots within one photo; requests that can't be met (every photo has at least one valid arrangement).

## 4. Core loop

```
 Hear the requests ──► Grab, drag, toss ──► Keep order ──► Shutter: 3, 2, 1 ──► Photo prints, goes in the album
         ▲                                                                                     │
         └───────────────────── next photo, new location and new people ◄──────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Hear the requests | The top corner lists two to six of them, such as Dì Ba (Auntie Ba): "Keep me away from him!" | Curious |
| Arrange | Grabs someone and drags or tosses them; a light tap makes that person stand still for four seconds | Busy |
| Keep order | Grandpa dozes off and topples over, Baby Bo crawls out of frame, Mực the dog runs through and knocks people about | Chaotic, amused |
| Press the shutter | Three, two, one; things can still be fixed during the count | Tense |
| Get the photo | The photo prints with a caption | Laughing |

Each request has a tick that lights up the moment it is met, so the player always knows what is missing.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| 11 request types, with ticks that light up at once | Checkable by eye | Players always know what is missing |
| Physics-based grabbing, dragging and tossing | Nobody stays put | Things fall apart in a natural way |
| Tap to hold someone still for four seconds | Nobody stays put | A tool for keeping order, with a limit |
| A personal habit for each of 13 characters | Nobody stays put | Everyone causes trouble in their own way |
| Three-second countdown | One press of the shutter | There is still time for a fix, if you are quick |
| Neat bonuses and chaos bonuses | Neat or chaotic | A reason to reshoot the same photo |
| Photo album with captions | One press of the shutter | The reward is a photo worth showing off |

## 6. Systems

### 6.1 Requests

There are 11 types of request, all checkable by eye.

| Group | Examples | What makes it hard |
|---|---|---|
| Distance | Stand close, stand apart | People keep walking around |
| Position | Middle, far left, far right | People bump into each other in a crowd |
| Pose | Upright, lying down, upside down | You have to grab the right part: lift the feet and the head points down |
| Height | In the air, tallest, standing on someone's head | You have to time it |

Requests are at their most interesting when two people want opposite things. Dì Ba's ex always follows her around, while she insists on standing far from him. The player has to use a third person as a barrier.

### 6.2 Bonuses: neat or chaotic

| Moment (each type counts for two people at most) | Points |
|---|---|
| Someone in the air | 15 per person |
| Stacked on top of each other | 20 per person |
| Upside down | 20 per person |
| Packed like sardines | 15 |
| Everyone neat and tidy | 25 |
| All requests met in the first half of the time | 20 |

Points for neatness and points for chaos can't be earned together. On the same photo, a careful player and a mischievous one have two different routes to a high score.

### 6.3 Characters and locations

Thirteen characters, each with one habit that is easy to recognise. Five locations: living room, wedding, beach, classroom, and the front yard at Tết (Lunar New Year). Dì Ba's ex turns up in places he wasn't invited to, from a wedding to a yearbook photo, until photo 21, where the two are asked to stand close together.

### 6.4 Walk-ins mode

After the first photo, the player unlocks an endless mode: people and requests are picked at random, it gets harder over time, and three failed photos end the run. Before showing a photo, the game searches for an arrangement that meets every request; combinations with no solution found are thrown away.

## 7. Progression and difficulty

Twenty-four photos move through five locations. The number of people in frame and the number of requests both rise, from two requests in the first photos to six in crowded ones such as photos 17 and 24. The small story of Dì Ba and her ex runs throughout and closes at photo 21.

### Verification

| Check | Result |
|---|---|
| Photos with at least one geometrically valid arrangement | 24/24 |
| Doing nothing and still meeting every request (24 photos, 6 tries each) | 1 in 144 tries, on the first photo |
| Longest time to generate a random photo | Under 0.1 seconds |

## 8. Art and audio

### 8.1 Visual rules

- Characters have big heads and short limbs, so their expressions read even in mid-air.
- Backgrounds are bright and flat so the characters stand out.
- The printed photo is the main reward, so it appears large in the middle of the screen before the stars are shown.

### 8.2 The intent of each location

| Location | Mood |
|---|---|
| Living room | A familiar family photo, where the rules are learned |
| Wedding | Crowded, with conflicting requests |
| Beach | Wide open, with plenty of room to fly |
| Classroom | A yearbook photo in neat rows |
| Front yard at Tết | The whole family in one frame |

## 9. Player guidance

| When | What the game does |
|---|---|
| First photo | Few people and few requests, to learn grabbing, dragging and tap-to-hold |
| At all times | A tick lights up as soon as a request is met |
| When the shutter is pressed | A three-second count, during which things can still be fixed |
| After each photo | The photo and its caption show what worked and what fell apart |

## 10. Controls and UI

| Action | Finger or mouse |
|---|---|
| Grab and drag | Hold a person and drag; the part you grab is the part that lifts |
| Toss | Drag fast and release |
| Hold still | Light tap: that person stands still for four seconds |
| Take the photo | The CHỤP (Shoot) button; when time runs out the camera counts three, two, one and fires by itself |

On screen: the request list with ticks in the top corner, the photo's timer, the CHỤP button.

## 11. Scope

| | Playable demo |
|---|---|
| Photos | 24 |
| Characters | 13 |
| Locations | 5 |
| Requests | 11 types |
| Extra mode | Walk-ins (endless) |
| Platform | Browser, portrait phone and desktop; physics uses the open-source library Matter.js |

## 12. Glossary

| Term | Meaning |
|---|---|
| Request | What someone in the photo wants: stand away from someone, stand in the middle, be upside down… |
| Tap to hold | A light tap that makes someone stand still for four seconds |
| Toss | Drag fast and release to throw someone |
| Bonus | Points for surprising moments beyond the requests |
| Walk-ins | The endless mode, with random people and requests |
| Album | Where finished photos are kept with their captions |
