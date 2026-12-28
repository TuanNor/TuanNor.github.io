# Kịch Truyền Thanh (Live Radio Drama)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/kich-truyen-thanh](https://tuannor.github.io/kich-truyen-thanh/)

![Pressing the rooster by mistake: a giant chicken stands as witness in the middle of a wedding.](img/bia.jpg)

## 1. Summary

- **What it is:** a 2D puzzle game played with sound effects. You are the foley artist in a provincial radio studio, and the play is going out live. The screen doesn't show the stage; it shows the imagination of ông Bảy (old Mr. Bảy), who is listening to the radio on his porch. Whatever he hears appears in his mind.
- **What the player does:** the actors keep forgetting their lines and improvising wildly. You drop a sound into the right pause to pull the story back to the ending in the script.
- **Core challenge:** the same sound gives different results depending on the line and on what is already in the scene. Players must read the context before choosing a sound.
- **Playable demo:** 3 scenes, 12 props, about 5–6 minutes per run, in a desktop browser.
- **Target platform:** PC, single player. Made for Global Game Jam 2027.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Real-time puzzle, branching play |
| View | 2D: imagination on the upper half, the sound table on the lower half |
| Platform | PC (the playable demo runs in the browser) |
| Target audience | Game jam judges, who play many games in a row; people who like short puzzles that make them laugh |
| Session length | 5–6 minutes per run; 8–12 minutes when replaying to find other endings |
| Reference games | *Foley Boy*, *Foley Hands* (playing a foley artist); *Hear Say* in Jackbox Party Pack 11 (adding sounds to clips for fun) |

**Inspiration.** Games about foley artists ask players to match sounds to existing pictures. This one reverses the order: there is no picture yet, the sound comes first, and the picture follows. The setting is Vietnam in the early 1990s, at 8 in the evening, radio drama hour on the provincial station, in a cramped studio with a table covered in odds and ends.

### Player Fantasy

**With nothing but a bicycle bell, you turn the whole story in a new direction.** You wait nervously for the pause, press the "splash", and see the young man fall into the river; press the rooster by mistake and a giant chicken stands in the middle of the wedding, while ông Bảy slaps his thigh laughing.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Sound first, picture second** | Every change in the story is caused by a sound | If a feature adds a button beyond the 12 props, cut it |
| **One sound, many meanings** | The same sound gives different results depending on the line and the objects in the scene | If a new sound means exactly one thing everywhere, don't add it |
| **Getting it wrong is fun too** | A wrong press leads to a silly scene, not a harsh penalty | If a wrong ending isn't worth watching, rewrite it to be funny |

**Not in this game:** health bars; a countdown for the scene; pressing to a musical beat; players recording sounds with a microphone; full voice acting.

## 4. Core loop

```
 Read the original script ──► Wait for a pause ──► Press a prop ──► A new scene appears ──► No pauses left: star rating
             ▲                                                                                           │
             └─────────────────────── while pauses remain, wait for the next one ◄───────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| The original script | Reads 3 things the final scene must contain, such as "Two people on the bank", "The moon is out", "The scarf is returned" | Knows the goal |
| Pause | Listens to the actors and watches for the gold box | Tense |
| Press | Picks a prop while the gold box is open | Pressed to decide fast |
| See the result | Pencil lines draw the new scene, ông Bảy's expression changes, and the actors follow the new direction | "Aha", or a laugh |
| Star rating | The final scene is compared with the original script, one star per correct item | Wants to replay for another ending |

After scene 3, the next morning, ông Bảy retells the play to his grandchild. The game replays all three scenes as a 30–45 second fast-forward film that keeps only the presses and their results. That is what players want to show off, especially if they ruined everything on purpose.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| 12 sound props | Sound first, picture second | The player's only action |
| Contextual sound rules | One sound, many meanings | Makes players read the line before pressing |
| What has been imagined stays | One sound, many meanings | An earlier sound changes the meaning of a later one, creating chained solutions |
| Actors who improvise | Getting it wrong is fun too | A story that goes astray keeps running and never gets stuck |
| Ông Bảy and the wakefulness bar | Getting it wrong is fun too | Rewards pressing, even just for fun |
| Book of endings | Getting it wrong is fun too | Wrong endings have names and become something to collect |
| The retelling film at the end | Sound first, picture second | Lets players rewatch the story they made with their own hands |

## 6. Systems

### 6.1 Pauses

| Step | What happens |
|---|---|
| 1 | On reaching a cue, the actor clears their throat, a 1-second warning |
| 2 | A gold box appears on the dialogue strip and stays open for 2.5 seconds |
| 3 | The player presses a prop: the sound rings out, the prop shakes on the table, and the box closes at once |
| 4 | Imagination adds or changes something in the scene, drawn in pencil over 0.5 seconds |
| 5 | The next line depends on what has just happened |

- Within one gold box, only the first press counts.
- A press outside a gold box is only a preview in the headphones; the scene doesn't change.
- If the box closes without a press, the actor improvises, usually for the worse, and ông Bảy yawns.

### 6.2 Twelve props

| Prop | Sound | Base meaning in the imagination |
|---|---|---|
| Basin of water | "Splash" | Something falls into water |
| Sandbag | "Thud" | Something falls onto a hard surface |
| Spring | "Boing" | Something bounces very high |
| Crumpled cellophane | Heavy rain | It rains, the road is slippery, there are puddles |
| Rattling metal sheet | Thunder | Everyone jumps and takes cover; the sky darkens |
| Bamboo fan | Wind | Light things blow away, clouds clear |
| Rooster whistle | Rooster crow | Night becomes day |
| A bit-part actor barking | Dog bark | A dog runs into the scene and chases strangers |
| Two coconut shells | Galloping | A horse appears; whoever is running gets on it |
| Bicycle bell | Ding-a-ling | A bicycle appears |
| Rusty hinge | Creaking door | A door opens, even where there is no wall |
| The whole studio | Applause | A crowd appears; anyone sad cheers up |

### 6.3 Sounds in context

Every pause has a context: the verb in the line (fall, run, open, wait…) and the list of objects in the scene. The game checks in order: a result specific to that pause, then a general result for the sound and an object, and finally the base meaning. This way no sound can be pressed without something happening.

| Sound | Context | Result |
|---|---|---|
| "Splash" | The line says "jump down", and there is a river | The character falls into the river |
| "Splash" | There is a well and no river | Falls into the well |
| "Splash" | No water anywhere | A pond appears right underfoot |
| "Splash" | There is a puddle from the earlier rain | Slips into the puddle, soaking wet |
| "Boing" | Falling | Bounces back up over everyone's heads |
| Rooster crow | It is night, and there is a thief | Day breaks, and the thief freezes because everyone can see him |
| Rooster crow | It is already day | A giant chicken stands in the middle of the scene: useless, but funny |
| Galloping | The character is walking | The character rides a horse and arrives before the others |

### 6.4 What has been imagined stays

- Everything imagined stays until the end of the scene, up to 6 objects; beyond 6, the oldest fades. Objects that belong to the scene (river, moon, well, scarf, basket) don't count and never fade.
- This is the key to chained solutions: call the rain first to make a puddle, so that a later "splash" makes the thief slip.
- Useless things such as the giant chicken also stay, and may butt into the next line in a funny way.

### 6.5 Actors who improvise

- Fluffed lines are set in advance for each scene, not random, so that every scene can have a designed solution.
- The line after a pause has 2–4 versions depending on the result, plus a shared rescue line along the lines of "Er… well… let's just go with that!".
- When a funny ending breaks a condition for a later line (a character flies away, an object is lost), the play carries on with a rescue line, and the related item in the script loses its star. The scene ends early only when the main character disappears completely.
- Voices are cartoon-style mumbling, each character at their own pitch, with subtitles.

### 6.6 Ông Bảy and scoring

| Parameter | Value | Reason |
|---|---|---|
| Wakefulness bar | 100, reset at the start of each scene. Leaving a pause empty −35; a funny scene +10; following the script +5 | Encourages pressing, even just for fun |
| Falling asleep | When the bar reaches 0 on an empty pause and the pause just before it was also empty | Anyone who is trying never loses; pressing nothing at all puts him to sleep at the 3rd pause |
| Losing a scene | He falls asleep, the radio goes off, and the scene restarts | A mild loss with a quick retry (each scene is under 2 minutes) |
| "Don't press" pauses | In a few places the right answer is silence; staying silent there counts as +5, and he doesn't yawn | Teaches players that silence is a sound too |
| Stars | Each correct item out of the 3 in the script is 1 star | One look shows what's missing |
| Book of endings | Each scene has 4–6 named endings, such as "The Chicken's Wedding" | A reason to replay |

## 7. Progression and difficulty

Each scene teaches one more thing:

| Scene | What's new | Props | Length |
|---|---|---|---|
| 1 · A date at the river landing | One sound, many meanings | 6 props | 60–90 seconds |
| 2 · Chasing a thief at the night market | What has been imagined stays | 10 props | 90–120 seconds |
| 3 · The wedding | Rapid pauses, 6–8 seconds apart | All 12 props | 120 seconds |

### Scene 1 · A date at the river landing

Original script: Two people on the bank · The moon is out · The scarf is returned.

| Pause | The actor says | Correct solution | Funny outcome |
|---|---|---|---|
| 1 | Anh Tư: "Tonight I came to the landing by…" (forgets the line) | Bicycle bell or galloping | "Splash": he swims there, soaked like a rat; "boing": he drops from the sky |
| 2 | Chị Lan: "Oh, my scarf has slipped from my hand!" | Dog bark: a dog rushes out and grabs the scarf | "Splash": the scarf falls into the river |
| 3 | Anh Tư: "Let me jump down…" | If the scarf is in the river, "splash", and he dives for it; if the dog has it, "boing", and he leaps up the bank to catch the dog | "Thud": he lands on the stone bank with a bump on his head; "boing" with the scarf in the river: he flies all the way to the moon |
| 4 | Chị Lan: "What a lovely night…" | Don't press: the moon comes out | Scene 1 doesn't unlock the rooster, so that "the moon is out" can't be spoiled |

Pause 3 is the designed "aha" moment: the same line, "jump down", gives three completely different scenes with "splash", "thud" and "boing".

### Scene 2 · Chasing a thief at the night market

Original script: The thief is caught · The basket is returned to bà Năm · Nobody is hurt. Adds heavy rain, rooster crow, creaking door and thunder.

| Pause | The actor says | Correct solution | Funny outcome |
|---|---|---|---|
| 1 | Bà Năm: "Good heavens, he's snatched my basket!" | Heavy rain: slippery road, puddles | Thunder: the whole market hides under the stalls and nobody gives chase |
| 2 | Thief: "Ha, nobody can catch me!" | Dog bark or galloping: someone gives chase. Rooster crow: day breaks and the thief freezes | Ding-a-ling: the thief jumps on a bicycle, but the chain comes off |
| 3 | The thief runs through the puddles | "Splash": he slips in a puddle, thanks to the rain at pause 1 | Creaking door: a door in the middle of the road; the thief slips through and vanishes (the scene ends there) |
| 4 | Thief: "I'll hide in this house!" | The creaking door closes, leaving the thief stuck outside | Thunder: the thief ends up hiding with bà Năm |
| 5 | Bà Năm: "Where's my basket?" | Dog bark: the dog brings the basket back in its mouth | "Boing": the basket flies into the sky |

Pause 3 has its elegant solution only if the player called the rain at pause 1. Many miss it the first time and realise it the second.

### Scene 3 · The wedding

Original script: The bride and groom exchange rings · The guests applaud · It doesn't rain. The tipsy matchmaker reads everything wrong.

| Pause | The actor says | Correct solution | Funny outcome |
|---|---|---|---|
| 1 | Matchmaker: "Today the sky… the sky…" (hiccup) | Don't press, or wind: clear skies | Heavy rain or thunder: the guests scatter |
| 2 | Groom: "Where's the ring?" | Ding-a-ling: a boy cycles up with the ring | Galloping: the groom rides off to look for it, leaving the bride behind |
| 3 | The boy drops the ring near the well | "Boing": the ring bounces up into the bride's hand | "Splash": the ring falls into the well; "thud": it lands on the matchmaker's head |
| 4 | Matchmaker: "I invite both families…" (dozes off) | Applause: the guests clap and the matchmaker wakes up | Rooster crow: a giant chicken stands as witness in the middle of the wedding |
| 5 | Bride: "I do!" | Applause again, or don't press | Creaking door: the bride steps through a door in the middle of the yard and vanishes |

### Test results on the playable demo

Pressing the correct solution in scene 1 gives 3 stars. Pressing nothing at all puts ông Bảy to sleep exactly at the 3rd pause. The retelling film at the end keeps the presses correctly.

## 8. Art and audio

### 8.1 Visual rules

- Upper half (about 60% of the screen): ông Bảy's bubble of imagination, drawn in coloured pencil on paper, appearing stroke by stroke with each sound.
- Lower half: the sound table, drawn in more detail in the warm light of an incandescent bulb, with a wooden radio whose speaker vibrates with the sound.
- A sound adds something to the scene (a chicken, rain, a pond) instead of redrawing it; only key endings have pictures of their own.

### 8.2 Audio

| Layer | Content |
|---|---|
| Sound effects | Sound like the real objects on the table: a basin of water, coconut shells, with their natural tone |
| Voices | Cartoon-style mumbling, each character at their own pitch |
| Music | A radio-drama jingle in the style of a provincial station; soft backing on đàn tranh (zither), đàn bầu (monochord) and Vietnamese scalloped-fret guitar; it gets quieter at each pause |
| Ambience | The ceiling fan in the studio, the crackle of the radio at ông Bảy's house |

## 9. Player guidance

| When | What the game does |
|---|---|
| Scene 1 | Unlocks only 6 props whose pictures are easy to guess, so new players aren't overwhelmed |
| At all times | Hovering over a prop previews its sound quietly in the headphones; the audience doesn't hear it and the scene doesn't change |
| Before each pause | The actor clears their throat for 1 second, and the gold box shows clearly on the dialogue strip |
| Scene 1, pause 3 | One line gives three different scenes for three sounds, so players discover the context rule themselves |
| Scene 2 | The elegant solution at pause 3 depends on the sound pressed at pause 1, teaching the "stays" rule through a first failure |

## 10. Controls and UI

| Action | Mouse | Keyboard |
|---|---|---|
| Make a sound | Click a prop | Q W E R T Y / A S D F G H (printed on the corner of each prop) |
| Preview | Hover over a prop | – |
| Pick a scene | Click on the title screen | – |

| Screen area | Content |
|---|---|
| Top | Ông Bảy's bubble of imagination |
| Middle | The dialogue strip, running like subtitles, with a gold box at each cue |
| Bottom | The table with 12 props |
| Right corner | Ông Bảy in his rattan chair; his expression shows whether he is enjoying it, puzzled or sleepy |
| Left corner | The original script with the 3 required items |

The title screen offers scene selection, so judges can jump straight to the scene they want. The book of endings is saved between sessions.

## 11. Scope

| | Playable demo | Full jam version |
|---|---|---|
| Scenes | 3 | 3 |
| Props | 12 | 12, each sound with 2–3 recorded variations |
| Endings with their own picture | About 10 per scene | Same as the demo |
| Finale | A fast-forward retelling film | Adds ông Bảy's narration in subtitles for each part |
| Out of scope | Microphone recording, full voice acting, a 4th scene | Same as the demo |
| Platform | Desktop browser | PC, built in Unity, plus a web build |

## 12. Glossary

| Term | Meaning |
|---|---|
| Pause | A point where the actor waits for a sound; on screen, a gold box open for 2.5 seconds |
| Original script | 3 things the final scene must contain; each correct one is 1 star |
| Base meaning | A sound's default result when the context has nothing special |
| Object that stays | Something already imagined, which remains until the end of the scene |
| Rescue line | A shared line the actors use once the story has gone astray |
| Wakefulness bar | How awake ông Bảy is; at 0 he falls asleep and the radio goes off |
| Book of endings | Lists the names of the endings the player has seen |
