# RẮC! The Monster Spine Clinic

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/rac-nan-xuong](https://tuannor.github.io/rac-nan-xuong/)

![A tiny chiropractor fires a massage gun at the back of Ms. Silent, a porcelain snake swallowing a lump of anger.](img/bia.jpg)

## 1. Summary

- **What it is:** a boss-fighting shooter in which nobody dies. Monsters pour into the city because their backs hurt, and you are the chiropractor.
- **What the player does:** softens each joint on the boss's back with a massage gun, then jumps up and stomps so that the whole chain of joints goes RẮC (CRACK).
- **Core challenge:** stomp now to be safe, or hold out for one more joint? A softened joint left too long goes cold and stiffens again.
- **Playable demo:** 6 patients with 3 phases each, a finale, and a replay mode called Night Shift.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Shooter, boss fights only |
| View | Cartoon 3D, with the camera looking down at an angle |
| Target audience | People who like fast action and want satisfaction in the first minute; playable during a break |
| Session length | About 2–3 minutes per patient |
| Reference games | *Shadow of the Colossus* (the boss is the level), *Furi* (bosses only, no minor enemies), chiropractic videos online (the wait, then the relief) |

**Inspiration.** Anyone who has watched a chiropractic video knows the feeling: silence, waiting, then a "crack" that makes even the viewer's back feel lighter. Shooters usually reward players with an explosion. RẮC! replaces the explosion with the sound of a bone slipping into place.

### Player Fantasy

**You are tiny, facing a gigantic roaring monster, and you are the only one who understands where it hurts.** You press the right spot, wait for the right moment, stomp once, and the monster breathes out.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Build up, then release** | Everything in the fight builds towards one RẮC | If a feature doesn't make the RẮC come sooner, last longer or get harder, cut it |
| **Read it by colour** | Red hurts, yellow can be stomped, green is healed | If you must read words to know what to do, redo the visuals |
| **Care, don't kill** | The more you heal, the gentler the monster gets | If a joke makes the patient look hateful, cut it |

**Not in this game:** gore, the word "kill", grinding, ads or purchases.

## 4. Core loop

```
 Shoot red joints ──► Joints ripen ──► Wait or stomp? ──► RẮC the chain ──► Boss goes limp
      ▲                                   │                                  │
      │                   wait too long: they go cold and stiffen            │
      └──────────────────── keep shooting while the boss is limp ◄───────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Shoot | Gets in close, keeps the gun on a red joint, dodges attacks | Busy hands, scanning eyes |
| Ripen | The joint turns yellow, with a ring counting down until it goes cold | Something saved up |
| Hold out | Shoots a neighbouring joint while the first one cools | Greedy and tense |
| RẮC | Jumps up and stomps; joints crack one after another | Release |
| Boss goes limp | Shoots freely for a few seconds | Relieved, ready to start again |

### The three phases of each patient

| Phase | What the player does | Pace |
|---|---|---|
| 1 | Heals half the spine and learns the patient's own twist | Fun, curious |
| 2 | Heals the other half while attacks get denser | Tense |
| 3 | The original pain returns and every joint turns red at once. Ripe joints no longer go cold; ripen them all, then stomp exactly once for the whole skeleton | Slower, sincere |

Phase 3 is when the patient stops bracing and says what they have been carrying. On a loss, you restart from the beginning of the current phase with full hearts.

![A 7-joint RẮC: the yellow joints show up on X-ray film and crack one after another, then a beat of silence before the final crack.](img/rac.jpg)

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| The health bar is the boss's real skeleton | Read it by colour | One look at the monster tells you how much work is left |
| Ripe joints cool down | Build up, then release | Holding out is only exciting if it has a price |
| RẮC spreads along the chain | Build up, then release | Getting greedy for one more joint pays off far better |
| A healed joint loses its attack | Care, don't kill | It strikes where it hurts; when the pain is gone, it stops |
| Every patient has a twist | Build up, then release | One rule, six ways of making it hard |
| Former patients come back to help | Care, don't kill | Those who were healed now heal others |
| Prescriptions | Build up, then release | Each one changes a rule of the joint chain |

## 6. Systems

### 6.1 Joints

| State | How to recognise it | Shoot it | Stomp it |
|---|---|---|---|
| Stiff | A red, lumpy bump | Softens gradually | Can't be stomped yet |
| Ripe | A round yellow cushion with a countdown ring | Warms up again | RẮC |
| Healed | Flat and green | Shots pass through | A RẮC can travel through it |
| Not yet its turn | Grey, belongs to a later phase | Shots bounce off | Blocks a RẮC |

- A ripe joint on its own goes completely cold in about 16 seconds. Once cold, it is half stiff again.
- Two ripe joints side by side keep each other warm, so building an unbroken chain beats shooting here and there.
- A stiff joint next to a ripe one is warmed too and softens 60% faster.
- The more joints are ripe, the harder the boss thrashes.

### 6.2 The RẮC

Stomp on a ripe joint and the RẮC runs through every ripe joint connected to it. Stiff joints block the way; healed joints let it pass.

> **Time the boss stays limp = 0.8 + 0.7 × joints in the chain** (seconds, up to 5.5)

| Chain | Boss | Hearts restored |
|---|---|---|
| 1 joint | Unaffected; an attack in progress continues | 0 |
| 2–4 joints | Attack interrupted, limp for 2.2–3.6 seconds | 1 |
| 5 joints or more | Attack interrupted, limp for 4.3–5.5 seconds | 2 |

**Example.** The player has three ripe joints, and the fourth is almost soft. Stomp now: the boss is limp for 2.9 seconds and one heart is restored. Push on for the fourth joint, then the fifth: limp for 4.3 seconds and two hearts. If the first joint goes cold along the way, the chain breaks and you must soften half a joint again.

While the boss is limp, stiff joints soften 1.8 times as fast. One long RẮC paves the way for the next, and stomping joints one at a time never earns this breathing space.

### 6.3 The player

| Item | Value |
|---|---|
| Hearts | 5 |
| Run | 8 m/s |
| Dash | 7.2 m, no hearts lost while dashing, recharges in 0.8 seconds |
| Massage gun | 9 shots per second; one and a half times as strong up close, about two-thirds at maximum range |
| Stomp | Leap to a ripe joint within 10 m; no hearts lost in the air |

The gun is strongest up close, exactly where it is most dangerous. Players are always pulled back towards the boss.

### 6.4 Pain Lumps

When a stiff joint has softened to a certain point, it squeezes out a handful of Pain Lumps. They gather into groups, and popping one pops the whole group.

| Type | What it does | How to deal with it |
|---|---|---|
| Ordinary Pain Lump | Chases the player | Lure them into a group, then shoot |
| Clinger | Clings to a ripe joint and cools it fast | Shoot it, or run over it |
| Spitter | Stands back and spits pellets of pain | Close in and corner it |
| Burster | Swells up and explodes | Lure it to explode beside the boss's back and soften a joint |

Popped Pain Lumps leave drops of oil. Each drop makes the remedy recharge 0.4 seconds faster.

### 6.5 Remedies

The player brings one remedy to each patient. Fire Cupping is available from the start; each of the first four patients gives you another.

| Remedy | Effect | When to use it |
|---|---|---|
| Fire Cupping | Seven cups suck in Pain Lumps, then pop off "pop pop pop", softening joints too | Surrounded |
| Medicated Patches | Five patches find joints on their own: stiff ones soften, ripe ones don't cool | To keep a long chain |
| Acupuncture | Needles pierce every joint in their path; two needles in place link up with lightning | The boss's body lies straight |
| Green Medicated Oil | Sprays for three seconds at close range, dissolving bullets and warming a whole patch of back | You need to get close through a bullet storm |
| Hot Stones | Three stones bounce from joint to joint, hotter with every bounce | Joints are close together |

### 6.6 Prescriptions

After each patient, the player picks one of three prescriptions, for a total of five by the last patient.

| Prescription | Which rule it changes |
|---|---|
| Tiger Balm | A joint that has just ripened stays fully warm for 8 seconds |
| Warm Blanket | Three connected ripe joints stop cooling |
| Clear Meridians | A RẮC jumps over one stiff joint in the middle and heals it too |
| Iron Glove | A stomp forces one stiff joint at the edge of the chain to ripen |
| Aftershock | After a RẮC, all remaining stiff joints soften a little |
| Medicinal Wine | Chains of 2 or more joints give 1 extra heart, with up to 2 above the maximum |
| Moxibustion | A Pain Lump popped near a stiff joint softens it |
| Hot Oil | Picking up an oil drop rewarms ripe joints |
| Double Vibrating Head | Shots bounce on to the next stiff joint |
| Honeycomb Sandals | Dash through a joint and it softens a lot |
| Iced Tea | Narrowly dodge an attack to fire one and a half times as fast for 4 seconds |
| Back Brace | On a narrow dodge, the brace blocks the next hit, then rests for 12 seconds |
| Double Dose | The remedy can be used twice in a row |
| Bitter Medicine | The remedy is twice as strong, but only oil drops recharge it |

Prescriptions work well in pairs. For example, Moxibustion goes with Hot Oil: popping Pain Lumps both softens stiff joints and keeps ripe ones warm, so the biggest nuisance in the fight becomes something players go looking for.

### 6.7 Scoring

Patients write a review of 1 to 5 stars. Points reward craft: long chains, speed, few hearts lost, many Pain Lumps popped. Choosing a lower difficulty costs no points. For 5 stars you must heal the patient in one go, without falling.

## 7. Progression and difficulty

### 7.1 Six patients

The rules never change from start to finish. Each patient makes the same question, "hold out or stomp", hard in their own way.

| # | Patient | Joints | Twist | What they carry |
|---|---|---|---|---|
| 1 | **Mr. Deadline (Anh Tám)**, an office lizard | 7 | In phase 2, new work falls onto joints that have just healed; tear it up in time and it goes away | The whole office's work, because he says yes to everyone |
| 2 | **Miss Hundred Legs (Cô Trăm Chân)**, a delivery centipede | 14 | Never stops running, but always stops properly at a red light. Shoot the traffic light to change it | The whole city's parcels |
| 3 | **Mother Bống (Mẹ Bống)**, a scorpion carrying her babies | 9 | Her children crowd in to warm their hands, cooling the joints. Run past them to lure them back to the cradle | Twelve children |
| 4 | **Old Boulder (Bác Đá Tảng)**, a stone porter | 10 | Joints wrapped in stone. Lure him into rolling into a wall and the stone falls off | Somebody else's half-built house |
| 5 | **Ms. Silent (Chị Im Lặng)**, a porcelain snake | 16 | A lump of anger runs through her belly, stiffening joints as it passes. RẮC right behind it to push it out of her mouth | Words she has never said |
| 6 | **Grandpa Turtle (Cụ Rùa)** | 18 | Fought on top of his shell, in the middle of a town; the ground shifts by itself. The five former patients arrive one by one to help | An entire town |

![Six patients, from left to right and top to bottom: Mr. Deadline, Miss Hundred Legs, Mother Bống, Old Boulder, Ms. Silent, Grandpa Turtle.](img/sau-benh-nhan.jpg)

### 7.2 Attacks that tell a story

Each patient's attacks come from their own life, so players understand them while dodging.

| Patient | Some typical attacks | How to dodge |
|---|---|---|
| Mr. Deadline | Slamming the Enter key, a rain of emails, dumping files | Stand in the gaps between envelopes |
| Miss Hundred Legs | Throwing parcels, running a yellow light, coiling tight | Step sideways out of the lane, or dash through her body |
| Mother Bống | Throwing a sandal (it flies out and comes back), sewing, "Order!" | Avoid the sandal's return path |
| Old Boulder | Stomping the ground, throwing rocks, rolling | Stand by a wall and let him crash into it |
| Ms. Silent | "I'm fine.", "Whatever you like.", and a "Fine." that cuts off all sound | Choose the left or right gap |
| Grandpa Turtle | Cracking ground, twisting, heartbeats | Move through the gaps in the heartbeat |

Every attack is announced by body language, a red zone on the floor and a sound. When a joint heals, the attack from that spot disappears: heal Mr. Deadline's tail and he stops lashing it. After a heavy attack there is always a moment when the boss drops its guard so the player can shoot.

### 7.3 The finale

After Grandpa Turtle is healed, it is the turn of the player's own back. The chiropractor lies face down on the examination table, as big as a boss. The player controls Mr. Deadline with the old massage gun, while the other five patients stand around and help shoot. There are no attacks to dodge here, only 12 joints and worries such as "just this one more patient, then I'll rest".

### 7.4 Difficulty and replay mode

| Setting | Hearts | Boss attacks | Warning time | Joints |
|---|---|---|---|---|
| Gentle Hands | 7 | 15% slower | 30% longer | 15% softer |
| Medium Hands | 5 | Standard | Standard | Standard |
| Heavy Hands | 4 | 18% faster | 15% shorter | 15% stiffer |

After two losses in a row, the game offers an assistant (2 extra hearts). **Night Shift** opens after the finale: pick any patient again, with a randomly drawn fun rule such as Triple-Barrelled Gun, Hasty Joints or Long Legs.

### 7.5 Test results on the playable demo

The figures below come from machine play, 60 full runs through all six patients at Medium Hands; they are simulated, not from real players. The "beginner" bot reacts slowly and dodges late, while the "practised" bot plays reasonably well.

| Patient | Beginner clears first time | Practised clears first time | Median time, beginner and practised |
|---|---|---|---|
| 1. Mr. Deadline | 97% | 100% | 117 · 95 seconds |
| 2. Miss Hundred Legs | 98% | 100% | 128 · 107 seconds |
| 3. Mother Bống | 88% | 100% | 126 · 107 seconds |
| 4. Old Boulder | 82% | 100% | 141 · 113 seconds |
| 5. Ms. Silent | 90% | 98% | 141 · 113 seconds |
| 6. Grandpa Turtle | 62% | 98% | 153 · 122 seconds |

The table shows two things: almost everyone clears the first patient, and the last one is a real exam; and all 60 beginner runs still reached the end of the game, because a loss only costs the current phase.

## 8. Art and audio

### 8.1 Visual rules

| Colour | Its only meaning |
|---|---|
| Red | Painful joints and danger zones |
| Yellow | Can be stomped |
| Jade green | Healed, hearts restored |
| Bluish white on black | X-ray film, only during a RẮC |

- These colours are never used for decoration.
- Joint states also differ in **shape**: lumpy, round and pulsing, perfectly flat. People who have trouble telling colours apart can still play.
- Monsters have thick outlines and a silhouette recognisable even when shrunk: a stack of files, a safety helmet, a brood of children, a house, a lump of anger, a town.
- The interface is made of clinic objects: a handwritten patient chart, X-ray film as the health bar, medicated patches as buttons.

### 8.2 The intent of each place

Each arena is where that patient's burden was born. The game doesn't explain this in words.

| Place | What the player sees | Intent |
|---|---|---|
| A desk at 2 a.m. | A keyboard as big as a wall, a sticky note reading "revision 12" | Mr. Deadline lives inside his work, so work is the whole world |
| A crossroads on a rainy night | Traffic lanes, traffic lights, puddles | The only thing that lets her stop is a red light |
| A nursery at night | Alphabet blocks, a cradle, a night light | Mother is the biggest one in the room and has no place of her own |
| A building site at noon | Hot sand, a sign reading "Expected completion: soon" | He has built houses all his life, and the one on his back isn't his |
| A dinner table | A neatly laid tablecloth, dishes untouched | The meal goes cold while nobody says anything |
| The town on the turtle's shell | Tiled roofs, a pond, townsfolk in conical hats | The whole town lives in peace because someone underneath doesn't complain |
| The clinic in the morning | Pale green bed sheets, early sun | Those who heal others have backs too |

During a RẮC, the X-ray film also reveals an object hidden inside each patient, like the nest of chicks in Old Boulder or the words "EM MỆT" (I'M TIRED) in Ms. Silent.

### 8.3 Visual effects (VFX)

Intensity climbs a ladder. Only the RẮC may use the strongest effects.

| Effect | When | Purpose |
|---|---|---|
| Skin dents, ripples, warms from red to yellow | A shot hits a joint | Shows how soft the joint is without numbers |
| A glowing yellow ring | A joint is ripe | Says "ready to stomp" |
| X-ray film spreading along the chain | RẮC | Every joint is a reward of its own |
| A beat of total darkness before the last crack | RẮC of 4 joints or more | Silence makes the crack louder |
| Film colours invert, and the word RẮC stretches with the number of joints | The last crack of a long chain | A moment worth showing off |

### 8.4 Music

Fourteen tracks, two for each boss. Phase 3 usually brings back the earlier melody, slower and gentler: the same patient, only no longer bracing.

| Place | Phases 1–2 | Phase 3 |
|---|---|---|
| Mr. Deadline | Office funk-rock with typing for drums | A weary electric piano at 5 a.m. |
| Miss Hundred Legs | Surf rock meets ska, with đàn tranh (zither) | Brushed jazz after the rain |
| Mother Bống | A dance in 7/8 built from the lullaby "À ơi" | The lullaby sung in full: đàn bầu (monochord) and music box |
| Old Boulder | Heavy rock with stone chimes and work chants | A solo flute answered by chicks |
| Ms. Silent | Tango with flamenco, every phrase cut short | A đàn bầu speaks the line "Em ổn mà" (I'm fine) following its Vietnamese tones |
| Grandpa Turtle | Orchestral rock, waddling in 5/4 | A choir swelling and sinking like breath |
| Clinic, finale | A cheeky bossa with marimba and đàn bầu | The same tune in the morning, with the six patients answering in turn |

### 8.5 Sound effects (SFX)

| Group | Sound |
|---|---|
| RẮC | Each joint is a hollow wooden knock with a marimba note, climbing in the key of the current track. You can hear how long the chain is |
| Silence | From 3 joints, the music sinks and cuts out before the last crack, then crashes back in right on the downbeat |
| Attack warning | A wooden temple block speeds up, ending exactly as the attack lands |
| Monster voices | Mumbles that rise and fall with the tones of the sentence being spoken |

## 9. Player guidance

The game teaches by doing, one thing at a time. Once the player does it, the prompt switches itself off.

| When | What the game does |
|---|---|
| Start of patient 1 | Only two tail joints hurt, already half softened. Mr. Deadline has his back turned, typing, and attacks nobody |
| First ripe joint | "It's ripe, stomp!" |
| After the first RẮC | Only now does Mr. Deadline turn around. Attacks come one at a time with longer warnings |
| The player builds a chain of 2 | The fight runs at full pace |
| First encounter with each patient's twist | One line of advice at the very moment it happens |
| Shooting repeatedly at a joint whose turn hasn't come | One line pointing elsewhere |
| On a loss | Shows which attack hit the most and how to dodge it |

## 10. Controls and UI

| Action | Desktop | Phone |
|---|---|---|
| Run | WASD or arrow keys | Drag the left thumb |
| Shoot | Aim with the mouse, hold the left button | Aims and fires automatically |
| RẮC | Right mouse button, F or E | Big button on the right |
| Dash | Space or Shift | Small button |
| Remedy | Q or R | Small button |

The game also accepts a gamepad. On phones it plays both upright and sideways, and the camera always leaves room so that fingers don't cover the character.

![On a phone: the waiting room, the patient chart, a fight, and the patient's review.](img/dien-thoai.jpg)

The boss's health bar is the strip of film along the top edge: one look shows which joints are red, which are yellow and which are cooling. Only one line of text appears at a time, and it always stays clear of the joint being aimed at.

## 11. Scope

| Item | Playable demo |
|---|---|
| Fights | 6 patients × 3 phases, one finale |
| Building a kit | 5 remedies, 14 prescriptions |
| Replay | Night Shift with 9 fun rules, 3 difficulty settings |
| Music | 14 tracks |
| Language | Vietnamese |
| Platform | Desktop and phone browsers |

### The ending

The twelve joints in the chiropractor's back crack all at once. The clinic falls silent, the screen slowly darkens, and a hunched spine appears and gradually straightens. Then the game asks the person holding the device: *"And you? Come on, sit up straight."*

Over six patients, players learn that anyone who snaps at others is carrying something, usually for somebody else. The final question turns that lesson towards them.

## 12. Glossary

| Term | Meaning |
|---|---|
| Ripe joint | A joint that has been softened: yellow, ready to stomp |
| Chain | Ripe joints connected to each other, healed together by one stomp |
| RẮC | The stomp that heals the whole chain; the Vietnamese word for "crack" |
| Limp | When the boss lies still after a RẮC of two or more joints |
| Pain Lump | Pain squeezed out of a joint, now a small monster |
| Oil drop | Left behind by a popped Pain Lump; helps the remedy recharge faster |
| Remedy | A secondary weapon, one per patient |
| Prescription | An upgrade chosen after each patient |
| Narrow dodge | Dashing out of the spot just before an attack sweeps through it |
