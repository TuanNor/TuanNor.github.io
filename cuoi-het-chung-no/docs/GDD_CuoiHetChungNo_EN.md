# Cưới Hết Chúng Nó (Marry Them All)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/cuoi-het-chung-no](https://tuannor.github.io/cuoi-het-chung-no/)

![Mối, apprentice of Ông Tơ, pulls the red thread through a whole crowd of lonely monsters under a full moon.](img/bia.jpg)

## 1. Summary

- **What it is:** an action RPG in which the weapon is a needle and the spool of red thread belonging to Ông Tơ (the old matchmaker god). The monsters are singles; defeating them means marrying them off to each other.
- **What the player does:** drags a line through the crowd to thread them, then lets go. Everything on the thread is yanked to one spot, crashes together and pairs up.
- **Core challenge:** who do you thread first, who comes next, and where do you let go? Two neighbours on the thread are a couple, and each kind of couple gives a different result.
- **Playable demo:** 12 stages in 3 chapters, 3 bosses, one endless stage, with full levelling and equipment.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Action RPG |
| View | 2D, looking down at an angle |
| Target audience | People who like fighting crowds and want satisfaction in the first minute; playable in short stages on a phone |
| Stage length | About 2–3 minutes |
| Reference games | *Fruit Ninja* (one swipe is satisfying in itself), *Hades* (go home after the fight, and bosses have stories of their own) |

**Inspiration.** Every Vietnamese person knows the story of Ông Tơ, Bà Nguyệt (the Lady of the Moon) and the red thread that binds couples. Older relatives still check whether two birth signs match or clash before a wedding. The game turns exactly these two things into combat rules: the red thread is the weapon, the five elements are how you pair them up, and a village wedding is the mood.

### Player Fantasy

**You are the best matchmaker in the world, and your way of matchmaking is to smash the whole village together.** You drag a line, the thread pulls tight, you let go, WHAM, the Double Happiness stamp slams down and envelopes fly everywhere.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Drag and let go, that's all** | One gesture does everything, from ordinary monsters to bosses | If a feature needs a new gesture to use it, cut it |
| **Threading order is tactics** | With the same crowd, different lines give different results | If players don't need to think harder about their line, the feature isn't good enough yet |
| **Anything can be married** | Monsters, stone mortars, enemy shots and even bosses can be threaded | If an object on the field has nothing to do with the thread, cut it |
| **Laugh first, care later** | Behind every joke is a real sadness | If a joke mocks looks, jobs or gender, cut it |

**Not in this game:** gore, death, ads, real-money purchases, or an elements table that must be memorised before you can play.

## 4. Core loop

```
 Read the crowd ──► Drag to thread them ──► Pick where to let go ──► WHAM, couples
      ▲                  │                                          │
      │         time slows down, thread runs low                    │
      └──── dodge while the thread refills ◄── health, thread, envelopes ◄┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Read | Looks for a line of monsters and something heavy nearby | Itching to start |
| Drag | Pulls the needle through them one by one; each stretch of thread changes colour with the kind of couple | Calculating, greedy for one more |
| Let go | Picks open ground, a mortar, a well, thorns or the boss | Holds their breath for a beat |
| WHAM | Watches them all fly in, explode and pair up | Release |
| Dodge | Dashes out of the way while the thread refills | Tense, then itching again |

![First three frames: the needle threading, with a number beside its tip counting everything caught. Last frame: letting go, and they all crash together.](img/keo-chi.jpg)

### The loop outside combat

After a stage, the player tears open wedding envelopes for coins and items, returns to Xóm Ế (Singles' Hamlet) to shop, learn knacks and hear the neighbours' stories, then sets off for the next stage.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Time slows while dragging | Drag and let go | Even slow hands have time to pick a line, especially on a small screen |
| Thread changes colour as you go | Threading order is tactics | It only counts as a choice if you can see the result beforehand |
| Five places to let go | Threading order is tactics | Every pull asks two questions: whom to thread, where to let go |
| Enemy shots can be threaded | Anything can be married | The enemy's attack becomes yours |
| The Marriage Register | Laugh first, care later | Each new couple is a joke, so players try odd pairings on their own |
| Wedding envelopes | Drag and let go | Rewards are collected with a swipe too |
| Xóm Ế gradually lights up | Laugh first, care later | One look at the hamlet shows how many people you have helped |

## 6. Systems

### 6.1 Pulling the thread

- **Drag:** the needle follows the hand exactly, threading everything it touches in the order it touches it. While dragging, time runs at only three tenths of its speed.
- **Let go:** everything on the thread is yanked to the exact spot where you release.
- **Quick tap:** tap a point without dragging and the needle flies straight there.
- **The spool is limited.** The longer the drag, the more it uses, and the needle stops when the thread runs out. The thread refills by itself when you aren't dragging.

| Let go on | Result |
|---|---|
| Open ground | They all crash together, and anyone nearby is knocked away too |
| A heavy object (Stone Mortar, Stone Attendant, Bronze Pot) | The smash hurts one and a half times as much |
| Thorny bamboo | The smash hurts twice as much |
| The mouth of a well | Light monsters drop in with a splash |
| A boss | The whole chain becomes a hammer that strikes the boss |

> **Smash damage = Smash Power × (1 + 0.2 × (things on the thread − 1)) × release spot multiplier**

The object at the release spot also counts as one thing on the thread, except for wells and thorns.

### 6.2 Three kinds of couple

Each monster and each object carries one of the five elements: Metal, Wood, Water, Fire, Earth. Two neighbours on the thread become a couple.

| Kind of couple | Pairs | Thread colour | Result |
|---|---|---|---|
| **Matching** | Wood–Fire, Fire–Earth, Earth–Metal, Metal–Water, Water–Wood | Gold, with hearts | Restores 5 health; from the second matching couple in the same pull, 3 |
| **Clashing** | Wood–Earth, Earth–Water, Water–Fire, Fire–Metal, Metal–Wood | Bright red, with sparks | An explosion worth 125% of Smash Power |
| **Same element** | Identical | White | Returns 16% of the spool |

Beginners only need to remember: **gold is a gain, red is an explosion**. The game is playable without knowing the five elements; once you do, every line becomes a calculated sentence.

**Example.** A level 1 player with Smash Power 20 faces one Ma Da (a drowned spirit; Water, 84 health), four Ma Trơi (will-o'-the-wisps; Fire, 46 health) and a stone mortar (Earth).

| Approach | Smash | Couples | Result |
|---|---|---|---|
| Thread the four Ma Trơi, let go on the ground | 20 × 1.6 = 32 | 3 same-element | Nobody falls, 48% of the thread returned |
| Thread the Ma Da, then the four Ma Trơi, let go on the mortar | 20 × 2 × 1.5 = 60 | 1 clashing, 3 same, 1 matching | The smash takes out all four Ma Trơi; the explosion of 25 finishes the Ma Da; 5 health restored, 48% of the thread returned |

Still one gesture, the only differences being one more at the head of the chain and where you let go.

### 6.3 Mối, the player character

| Item | Value |
|---|---|
| Health | 100 at level 1, +9 per level |
| Smash Power | 20 at level 1, +2.4 per level |
| Dash | Lasts 0.2 seconds, untouchable for 0.3 seconds, 0.9-second wait |
| Auto-dodge | When no movement is pressed, Mối avoids monsters automatically. On by default on phones for one-handed play |
| Damage cap | Outside boss fights, on Medium, no hit takes more than 26% of health |

The damage cap keeps crowded fights fair: one hit is a warning, and only four hits mean defeat.

### 6.4 Mass Wedding

The big move, available when its bar is charged to 100. The needle flies by itself through every monster on screen and gives one yank, 2.6 times as strong as an ordinary smash.

| Action | Charge gained |
|---|---|
| One monster paired up | 5 |
| One matching couple | 7 |
| One clashing couple | 4 |

Matching couples charge the most, so players always have to choose between an explosion now and the big move to come.

### 6.5 Six spells

Two can be carried at a time, swapped at the Blind Fortune-Teller's house.

| Spell | Unlocked after | Effect | How it helps the pull |
|---|---|---|---|
| Wedding Firecrackers | 1-2 | A string of firecrackers goes off towards the thickest crowd and ignites straw | Clears a path |
| The Feast | 1-4 | Monsters gather to eat for about 3 seconds | Bunches the crowd up for a single line |
| Procession Drums | 2-2 | Three drum rolls push back and stun | Buys time to choose a line |
| The Shared Wedding Cup | 2-4 | Restores 28% health, and nearby monsters are drunk for 3.5 seconds | Lets you stand firm in a crowd |
| Change of Element | 3-1 | Turns the monsters around you into a chain of clashes | One circle sets off a chain of explosions |
| The Bridal Palanquin | 3-2 | A palanquin charges across the field, knocking everything away | Breaks an encirclement |

### 6.6 Ten kinds of lonely monster

When people lose their red thread, their loneliness swells into a monster. Each kind asks a question about your line.

| Monster | Element | The question for the player |
|---|---|---|
| **Ma Trơi** (will-o'-the-wisp) | Fire | They move in swarms: how many can one line catch? |
| **Tipsy Lantern** | Fire | Spits fire from afar: thread the flame and send it back? |
| **Ma Da** (drowned spirit) | Water | Reaches out to drag you in: dodge, or thread it first? |
| **Litigious Toad** | Water | The needle misses while it's in the air: time it for the landing |
| **Banana Tree Ghost** | Wood | Rooted and can't be pulled: smash others into it |
| **Straw Scarecrow** | Wood | Poses as an object, then charges: can you spot it? |
| **Scissor Soldier** | Metal | Open scissors cut your thread: go round behind it |
| **Bronze Pot** | Metal | Thick-skinned but heavy: turn it into a hammer |
| **Stone Attendant** | Earth | Slow but painful: the best hammer on the field |
| **Piggy Bank** | Earth | Runs off with the money: is it worth chasing? |

![Ten kinds of lonely monster, two for each element.](img/quai_EN.jpg)

From chapter 3 there are three types of stronger monster, each a wrong way of loving: **Hard to Please** wears armour, so you have to ask twice, **Fickle** pairs up and then splits in two, and **Obsessed** lunges one and a half times as fast.

### 6.7 Objects on the field

| Object | Element | Effect |
|---|---|---|
| Stone mortar | Earth | A ready-made hammer |
| Water jar | Water | Breaks and slows the whole area |
| Roll of firecrackers | Fire | A big explosion |
| Bronze bell | Metal | One ring stuns the whole area |
| Haystack | Wood | Spreads fire when lit |
| Village well | None | Swallows light monsters |
| Thorny bamboo | None | A release spot that hurts twice as much |

### 6.8 Levels and knacks

There are 20 levels. Each gives one affinity point for learning knacks.

> **Experience needed for the next level = 40 × level^1.45** (level 1: 40 · level 5: 413 · level 10: 1,127)

Clearing a stage for the first time gives just enough levels for the next one, so there is no need to replay old stages.

| Branch | Leans towards | Which rule the last node changes |
|---|---|---|
| **Needle** | Harder smashes, a bigger needle tip | After the smash, they all bounce out and are pulled back for a second one |
| **Thread** | Longer drags, faster refill, faster movement | Anyone standing close to the thread is yanked along too |
| **Affinity** | Stronger couples, a faster big move | A clashing explosion sets off another in a monster nearby |

Each branch has 5 nodes: the first four raise stats, with three ranks each; the last has only one rank. The first reset is free.

### 6.9 Equipment

There are 32 items spread evenly over four slots: Needle, Thread, Robe, Charm. Each can be forged through 5 ranks, with +8% stats per rank.

| Tier | Price | Role |
|---|---|---|
| Common | 45–55 coins | You feel stronger right after the first stage |
| Silver | 180–200 coins | Starts leaning towards a playstyle |
| Gold | 600–640 coins | Begins to have effects of its own |
| Heaven-Spun | 1,800–1,900 coins | Changes the rules of the pull |

| Heaven-Spun item | Which rule it changes | The playstyle it opens |
|---|---|---|
| Paired Needle | Adds a second needle flying alongside | One line threads two rows |
| Faithful Needle | Threading exactly one monster hurts three times as much | Go against the whole game: choose just one |
| Fuse-Spun Thread | Firecrackers go off along the line just drawn | Draw long lines through the crowd |
| Fire-near-Straw Thread | The line burns for 2 more seconds | Draw fences of fire |
| Mandarin Duck Robe | Each matching couple gives one layer of shield | Match couples to stand firm |
| Wedding Crasher's Robe | Dash through monsters while dragging and they are threaded too | Fight up close |
| Thunder God's Charm | Same-element couples shoot lightning | Gather a big crowd of one kind |
| Unsent Love Letter | Much stronger below 30% health | Play dangerously |

### 6.10 Envelopes and the Marriage Register

**Envelopes.** Money and items come in wedding envelopes. At the end of a stage, the player swipes to tear them open one by one, each with the guest's name and a wish. A group of close friends writes: *"So now there's exactly one of us left single."*

**The Marriage Register.** The ten kinds can form 55 couples, including couples of the same kind. The first time a couple marries, the register gains a wedding notice and Mối gains 1 health forever.

| Couples | Reward |
|---|---|
| 10 | Thread 5% longer, 80 coins |
| 20 | Smash Power +4%, 1 affinity point |
| 30 | Mass Wedding charges 10% faster, one item of Gold tier or higher |
| 40 | Health +6%, 1 affinity point |
| 55 | Smashes 8% stronger, one Heaven-Spun item |

A few weddings from the register: Scarecrow marries Scarecrow is *Silence Means Yes*; Lantern marries Scarecrow is *Fire near Straw* (a Vietnamese saying about attraction); Ma Trơi marries Ma Da is *Boiling Water, Burning Fire*.

### 6.11 Xóm Ế (Singles' Hamlet)

The resting place between stages. The more couples you make, the more lights and flowers the hamlet puts up.

| Resident | How they help | Personality |
|---|---|---|
| The Tea Seller | Sells equipment | Hard of hearing, mixes up everything she hears |
| The Goldsmith | Forges equipment | Criticises everybody else's work |
| The Blind Fortune-Teller | Knacks, spells, how to read matches and clashes | Always half right |
| Ông Tơ | Gives out jobs, tells stories | Puts everything off "until tomorrow" |

Bosses who have been set free move into the hamlet as well. There are 18 odd jobs to take on, most of them an excuse for players to try a new kind of pull.

![Xóm Ế on arrival and once people have moved in; the knacks screen; the Marriage Register.](img/xom.jpg)

## 7. Progression and difficulty

### 7.1 Twelve stages

Ordinary stages have five sections with the same rhythm: **teach, test, add a twist, peak, then breathe**. Each stage is also a picture that says one thing about love.

| Stage | Name | What's new | What the stage wants to say |
|---|---|---|---|
| 1-1 | The Road to the Hamlet | Dragging, letting go, stone mortar | Sharing a road without ever looking at each other |
| 1-2 | The Banana Grove behind the Communal House | Matching couples, wells | Wait too long and you take root |
| 1-3 | The Ferry with No Passengers | Flying monsters, shots, water jars | Somebody has to cross the river first |
| 1-4 | **The Ferryman** | Boss | Loving a voice isn't yet loving a person |
| 2-1 | Khèn Hill (after the Hmong reed pipe) | Monsters posing as objects, thorns | Sulk in silence and you turn into a scarecrow |
| 2-2 | The Market of Old Flames | Thread-cutting monsters, firecrackers | Meeting an ex, you have to go round to reconnect |
| 2-3 | The Flooded Terraces | Rising water, bells | Wait for the anger to recede before you talk |
| 2-4 | **The Two Jilted Grooms** | Double boss | They have argued so long they forgot why |
| 3-1 | The Rope Ladder to Heaven | Three types of stronger monster | Hard to please, fickle, obsessed: three ways love goes wrong |
| 3-2 | The Store of Half-Cut Thread | Spools to pick up, scissor traps | You can go on thanks to what others left behind |
| 3-3 | The Empty Bridal Chamber | Every kind of monster | All the guests are here, only two people are missing |
| 3-4 | **Bà Nguyệt** | Final boss | She arranges love for the whole world, and nobody arranges it for her |

Finishing the story opens **The All-Night Wedding**, an endless stage where monsters grow in number and strength.

Each stage has three stars: marry off everyone in the stage; one pull with 5 things or more (for bosses, stun them at least 2 times); take no more than 5 hits (for bosses, 8).

### 7.2 Three bosses

Bosses are too heavy to pull. Players thread minions, objects and even the boss's own shots, then let go on the boss. Enough hits and the boss is stunned, and only then can the boss be threaded and slammed.

| Boss | Phase 1 | Phase 2 | Phase 3 |
|---|---|---|---|
| **The Ferryman**, from the tale of Trương Chi: a beautiful singer scorned for being ugly | Swings the oar, sings slow-flying notes that can be threaded | The water rises, waves sweep in, the boat charges across the field | The boat sinks and only a jade cup remains. In the dark, thread two notes of the same colour to answer the song |
| **The Two Jilted Grooms**, Sơn Tinh and Thủy Tinh (the lords of Mountain and Water): fighting for four thousand years | Taking turns, one throws rocks and the other raises the water | Both at once. Slam one's attack into the other | Tied back to back by the red thread, rolling around and still arguing |
| **Bà Nguyệt**, who ties everyone's thread yet has none on her own wrist | Giant scissors cut the player's thread | Cuts the field itself into strips | She lets go of the scissors. The spool no longer refills |

![Three bosses: The Ferryman, The Two Jilted Grooms, Bà Nguyệt.](img/ba-trum.jpg)

The first two phases escalate the same question. Phase 3 completely changes how you play, and the music with it, because that is when the boss stops fighting and tells the truth.

### 7.3 Difficulty

| Setting | Ordinary monster health | Boss health | Monster damage |
|---|---|---|---|
| Easy | 85% | 80% | 60% |
| Medium | 100% | 100% | 100% |
| Hard | 120% | 120% | 135% |

With each stage level, ordinary monsters gain 27% health and 30% damage relative to their base. After two losses in a row on a stage, the game offers to switch to Easy with no loss of rewards.

### 7.4 Test results on the playable demo

The figures below come from machine play at Medium, with average skill and common equipment at the right level; they are simulated, not from real players. Health lost is the total over the stage, including health restored and lost again, so it can exceed 100%.

| Stage | Wins | Time | Total health lost | Lowest health |
|---|---|---|---|---|
| 1-1 | 8/8 | 98 seconds | 13% | 91% |
| 1-2 | 8/8 | 115 seconds | 35% | 76% |
| 1-3 | 8/8 | 121 seconds | 69% | 53% |
| 2-1 | 8/8 | 129 seconds | 16% | 84% |
| 2-2 | 8/8 | 119 seconds | 54% | 63% |
| 2-3 | 8/8 | 138 seconds | 112% | 49% |
| 3-1 | 8/8 | 148 seconds | 142% | 52% |
| 3-2 | 8/8 | 146 seconds | 121% | 44% |
| 3-3 | 8/8 | 150 seconds | 88% | 60% |
| The Ferryman | 14/14 | 133 seconds | 38% | Not measured |
| The Two Jilted Grooms | 16/16 | 147 seconds | 16% | Not measured |
| Bà Nguyệt | 16/16 | 153 seconds | 21% | Not measured |

The table shows two things: the first stage of each chapter is light and then the pressure builds, except that chapter 3 keeps it up from the start; and bosses are currently easier than ordinary stages for the machine, because it dodges more steadily than people do.

## 8. Art and audio

### 8.1 Style

Folk woodblock prints: thick, slightly shaky charcoal outlines, flat areas of colour, ink printed a little off the lines, wood grain on điệp paper (a shell-coated folk print paper). The whole world is a scroll, and the paper unrolls wherever Mối goes.

| Colour | Its only meaning |
|---|---|
| Bright red | The player's thread and the Double Happiness stamp |
| Hatched indigo with a black border | An area about to be hit |
| Gold | A gain: matching couples, envelopes, good items |

- Red belongs to the player, so danger zones use indigo, unlike the habit of many games.
- Kinds of couple also differ in **shape**: hearts, sparks, circles. People who have trouble telling colours apart can still play.
- Each monster has a silhouette recognisable at once when filled in black and shrunk to phone size.
- Human characters have big heads and compact bodies, about 3 to 4 heads tall, sharing one skeleton so that limbs always read clearly.

### 8.2 Three chapters, three palettes

| Chapter | Setting | Main colours | Intent |
|---|---|---|---|
| The Lonely Wharf | A riverside wharf at sunset | Indigo, orange | Beautiful but empty: there are boats and benches, but no passengers |
| The Market of Old Loves | A mountain market in morning mist | Green, yellow, brocade | Crowded and lively, yet every house has its back to the others |
| The Moon Palace | A moonlit courtyard | Charcoal black, shell white | Almost drained of colour, so the red thread is the only warm thing left |

### 8.3 Visual effects (VFX)

| Effect | When | Purpose |
|---|---|---|
| The thread tightens and quivers | Just before the yank | A held breath makes the smash heavier |
| Freeze frame, screen shake | On the smash, stronger with more things on the thread | Thread one more and you feel it in your hand |
| A Double Happiness stamp on the field | Each monster paired up | A field full of red stamps is a scoreboard without numbers |
| A tiny couple flying off hand in hand | A monster is paired up | A reminder that nobody dies |

Players can reduce screen shake in Settings.

### 8.4 Music

Eleven tracks. A short phrase named *Tơ Hồng* (Red Thread) runs through the whole game and is sung differently in each place.

| Place | Phases 1–2 or the whole stage | Phase 3 |
|---|---|---|
| Xóm Ế | A village wedding band in the afternoon, still half asleep | No phases |
| The Lonely Wharf | Trip-hop meets boatmen's songs, bamboo flute and đàn bầu (monochord) | No phases |
| The Market of Old Loves | Folksy funk rock with khèn and Hmong flute | No phases |
| The Moon Palace | Đàn tranh (zither), violin, ca trù clappers | No phases |
| The Ferryman | Rock meets river songs | Only a voice singing in a cup of water |
| The Two Jilted Grooms | Symphonic rock meets gongs: the mountain stomps on the beat, the water runs off it | A village wedding horn fleeing for its life |
| Bà Nguyệt | A dark waltz meets electronic rock with scissors keeping time; the Tơ Hồng phrase is cut off before its last note every time | The đàn tranh holds the first half of the phrase and the đàn nhị (two-string fiddle) the second, joined in full only at the end |
| Ending | The Tơ Hồng phrase returned whole | No phases |

### 8.5 Sound effects (SFX)

| Group | Sound |
|---|---|
| Threading | Each new thing caught is a higher note on a pentatonic scale, so dragging a line plays a melody |
| Letting go | The string quivers, then one big drum hit |
| Clashing explosions | Several in a row climb in pitch |
| Bells, pots, wells | True to the material, so you can hear what you let go on |

## 9. Player guidance

The game teaches with a hand that demonstrates right on the field. It teaches only one thing at a time, exactly when it comes up, and once the player does it the prompt switches itself off and never returns.

| When | What the game does |
|---|---|
| The first crowd | A hand demonstrates dragging through the whole row: "Now let go!" |
| The first couple of each kind | "Gold thread: restores health", "Bright red thread: big explosion", "White thread: gives thread back" |
| The first time a hit is about to land | Time slows right down and an arrow points at the Dash button |
| First mortar, well or thorns | Points out where to let go |
| The first time a Scissor Soldier opens its scissors | "The scissors are open: go round behind" |
| First boss stun | "Stunned! Thread the boss!" |

During fights the **Ward Loudspeaker** flies along with Mối, acting as both wedding MC and coach in very short lines.

## 10. Controls and UI

| Action | Desktop | Phone |
|---|---|---|
| Move | WASD or arrow keys | Drag the left thumb |
| Pull the thread | Hold the left mouse button and drag, release to yank | Drag the right thumb through monsters, release to yank |
| Dash | Space or right mouse button | Dash button |
| Two spells | Q, E | Two small buttons |
| Mass Wedding | R | Round button, lit when full |
| Pause | Esc | Button in the corner |

On phones it plays both upright and sideways. The thread bar is a real spool in the corner of the screen that shrinks as you drag. The shop always compares the item you are viewing with the one you are wearing, in green and red numbers. To switch devices, copy the save code to the other one and continue.

![On a phone: the title screen, a fight, tearing envelopes, the tea stall, choosing a stage.](img/dien-thoai.jpg)

## 11. Scope

| Item | Playable demo |
|---|---|
| Stages | 12 stages in 3 chapters, one endless stage |
| Bosses | 3 bosses with 3 phases each |
| Monsters and objects | 10 kinds, 3 types of stronger monster, 7 objects |
| Character building | 20 levels, 15 knacks, 6 spells, 32 items |
| Side content | 18 odd jobs, 55 couples in the Marriage Register |
| Music | 11 tracks |
| Language | Vietnamese |
| Platform | Desktop and phone browsers |

### The ending

The spool that Mối has used throughout the game is Mối's own share of love. In Bà Nguyệt's final phase the spool no longer refills, and the last pull joins Ông Tơ and Bà Nguyệt.

The thread shows a single word: **clashing**. The whole game has taught players that a clash explodes, so they let go and wait for an explosion. Nothing explodes. The two of them stand side by side. Whether people match or clash turns out to depend on whether they are willing to put up with each other.

All that is left of Mối's spool is a short piece tied to a finger, its other end running off the edge of the picture: *"The other end is in the hand of whoever has been pulling it all this time. Hello, you."*

## 12. Glossary

| Term | Meaning |
|---|---|
| Thread (verb) | The needle passes through something and it sticks to the thread |
| Pull | One drag and release |
| Couple | Two neighbours on the thread |
| Element | One of the five elements: Metal, Wood, Water, Fire, Earth |
| Matching, clashing | Two elements that feed each other, two that oppose each other |
| Smash Power | The base stat behind all damage |
| Mass Wedding | The big move that threads every monster on screen |
| Heaven-Spun | The highest tier of equipment, in which every item changes a rule |
| Affinity point | Used to learn knacks |
| Stunned | When a boss collapses and can itself be threaded |
