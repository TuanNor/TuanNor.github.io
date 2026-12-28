# Kẻ Mang Án: The Crown Tower

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/ke-mang-an](https://tuannor.github.io/ke-mang-an/)

Damage and balance sheet (in Vietnamese): [Bang_Tinh_Ke_Mang_An.xlsx](https://tuannor.github.io/ke-mang-an/docs/Bang_Tinh_Ke_Mang_An.xlsx)

![Kẻ Mang Án (the one who carries the sentence) parries Emperor Aurelian's sceptre in the Throne Hall.](img/bia.jpg)

## 1. Summary

- **What it is:** a 2D side-scrolling action RPG. A man whose name has been erased by the whole world travels through the domains of the seven Great Sins to find it again; after each boss fight, he must choose to Spare or Kill.
- **What the player does:** reads four types of attack signal in order to parry, dodge, leave the area or break free; carries a pair of weapons and swaps between them mid-fight; explores each seamless region to decide whether to hunt down the courtiers or go straight to the boss room.
- **Core challenge:** the first weapon applies an element to the enemy, and the second one detonates it. The question when building a character is "which two go together", not "which one is strongest".
- **Playable demo:** the complete region 1, the Crown Tower, along with the Penance Terrace, 14 weapons, 7 mini bosses, the boss Aurelian and one secret fight; runs in the browser. The story's major turning points are kept secret.
- **Target platform:** PC, keyboard and mouse, gamepad; single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | 2D side-scrolling action RPG, with each region a seamless map |
| View | 2D side view |
| Platform | PC (the playable demo runs in the browser; keyboard and mouse, gamepad, touch) |
| Target audience | People who like hard but fair boss fights and trying out many weapon pairings |
| Designed scale | 7 regions and a final one, 14 weapons in 7 elements, 49 mini bosses, 8 endings |
| Reference games | *Hollow Knight* (seamless regions), *Blasphemous* (a dark religious world, sin), *Phantom Blade Zero* and *Dead Cells* (swapping weapons mid-fight) |

**Inspiration.** Swapping weapons is the heart of combat, and the choice after each boss is the heart of the story. Both answer one question: what kind of person does the player want to become once they hold the power to judge?

### Player Fantasy

You are **an intruder in the palace of a fallen king**. You win because you can read your opponent, not because your stats are higher. And when you have won, you aren't sure you have the right to judge the one kneeling in front of you.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Master the fight** | Win by understanding the opponent and striking at the right time | Every boss can be beaten by reading attacks, parrying and dodging. Stats only make the fight more forgiving |
| **Make your own style** | Everyone pairs weapons in their own way | Every weapon has at least 4 partners that create a reaction. No skill node merely adds damage |
| **Choose and bear the consequences** | Great rewards always have a price | The price must be visible before the choice |

**Not in this game:** critical hit chance; skill nodes that only add damage; enemies that resist a single element; a completely clean moral choice.

## 4. Core loop

```
 Combat: read attacks ──► Area: mini boss, Relics ──► Region: hunt courtiers or go for the boss ──► Spare or Kill
        ▲                                                                                          │
        └─────────────── next region, one more piece of the truth about the lost name ◄────────────┘
```

![The loop of one combat beat](img/vong-choi_EN.png)

| Scale | Length | What the player does | What the player feels |
|---|---|---|---|
| Combat | 10 to 30 seconds | Reads attacks, answers, counterattacks, spends Wrath | Focused, thrilled by a clean parry |
| Area | 10 to 20 minutes | Finds the way, beats mini bosses, picks up Relics, awakens Lesser Bells | Curious |
| Region | A few hours | Decides whether to hunt every courtier or go straight to the boss room, then chooses to Spare or Kill | Weighing things up, troubled |
| Whole game | Seven regions in a fixed order | Gathers pieces of the truth about the lost name, on the way to one of 8 endings | Wants to know who they are |

The order of regions is fixed because the story plants its clues in sequence. Freedom lies within each region: players choose which way to go, whom to skip and when to come back.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Four attack signals | Master the fight | Turn every enemy attack into a question with an answer |
| The Poise bar | Master the fight | Rewards those who dare to stand and parry |
| Seven elements, ten reactions | Make your own style | Gives players a reason to swap weapons mid-fight |
| Wrath shared between healing and Ults | Make your own style, Choose and bear | Every full Wrath bar is a choice |
| Shade of Guilt | Choose and bear the consequences | Falling leaves behind something you must come back and face |
| Spare or Kill | Choose and bear the consequences | Players answer the story's question with their own hands |
| Skipped courtiers return | Choose and bear the consequences | You can take a shortcut, but the boss room will be more crowded |

## 6. Systems

### 6.1 Reading attacks

Every enemy attack belongs to one of four types. Each has **its own colour, shape and sound**, so players can tell them apart even if they can't see colours clearly or have the sound off.

![Four attack signals, from left to right: can be parried, must be dodged, leave the area, grab](img/bon-tin-hieu.jpg)

| Signal | Meaning | How to answer |
|---|---|---|
| White-gold diamond | An attack that can be parried | Parry at the right time: the enemy loses a lot of Poise, and the player gains 12 Wrath |
| Red exclamation mark | An attack that can't be parried | Dash or jump over it |
| Blue frame | An attack on an area of the floor | Leave the lit area |
| Green ring | A grab | Dash to break free |

The circle around the signal fills over the warning time, showing when the attack will come. These four colours are reserved: backgrounds and costumes only use more muted versions, so the signals always stand out most on screen.

### 6.2 Game feel

The game is hard because of the opponents, not because of the buttons. All the figures below lean towards forgiving the player.

| Action | Value | Purpose |
|---|---|---|
| Input buffer | 0.16 seconds | Pressing a beat early still attacks, no input is swallowed |
| Coyote time after leaving a ledge | 0.1 seconds | No unfair falls when running close to an edge |
| Jump height | 44 px on a light tap, 110 px when held | Every jump can be adjusted |
| Dash | 0.18 seconds, invulnerable throughout | Can cut an attack short to escape |
| Parry | 0.25-second window, 0.6-second recovery | Wide enough to learn, narrow enough to prevent mashing |
| From press to hit | About 0.12 seconds with the sword | The player's attack is always faster than an enemy's announced one |

### 6.3 The Poise bar

Mini bosses and bosses have a Poise bar below their health bar. Attacks wear Poise down, and one successful parry removes 60 points. With no Poise left, the enemy is stunned and takes extra damage for a few seconds.

| | Region 1 mini bosses | Aurelian |
|---|---|---|
| Maximum Poise | 240 | 600, and 720 in phase two |
| Parries needed to break it, if only parrying | 4 | 10 |
| Stun when Poise runs out | 4 seconds, damage taken ×1.5 | 3 seconds, damage taken ×1.3 |
| Poise can't be broken again for | 10 seconds | 15 seconds |

The Poise bar makes good defence a form of attack. Those who dodge a lot can still win; those who dare to parry win faster.

### 6.4 Wrath: one source, two ways to spend it

Wrath rises when you land hits, parry and narrowly dodge. It has two uses:

- **Penance:** costs 30 Wrath, hold the button for 0.8 seconds, restores 25% health. Get hit in the middle and the Wrath is lost. In a mini boss or boss fight, Penance can only be used 3 times.
- **Ult:** costs 100 Wrath, the strongest attack of the weapon in hand.

Players must always weigh safety now against a bigger advantage later. The Holy Water Flask has 2 charges, refilled when resting, as a fallback for those who haven't built up Wrath yet. The limit of 3 means a boss fight can always be lost: healing buys more time to learn the attacks, but can't replace dodging them.

### 6.5 Carry two, swap mid-fight

Players carry a pair of weapons and can swap between them at any time. Each has two skills, one Ult and one signature mechanic that opens at level 5. Swapping after landing at least 3 hits gives 4 Wrath, 15 Energy and 3 seconds of 20% extra damage, plus an effect of the weapon just drawn. Each weapon waits 7 seconds before giving this reward again, so swapping constantly without attacking gains nothing.

| Element | Weapon | Signature mechanic |
|---|---|---|
| Holy | Pilgrim's Sword | Marks the target; 3 hits from another weapon make it explode |
| Holy | Cross Shield | Parry to store force, then return it in one counterblow |
| Fire | Wayfarer's Spear | Throw the spear to pin the target, making it take more damage |
| Fire | Axe of the Endless Vault | Builds points with each hit, then releases them all in one blow |
| Lightning | Sceptre of the Throne | Stronger with each status effect on the target |
| Lightning | Cathedral Longbow | 5 arrows on a marked target make the bell toll |
| Dark | Daggers of Contempt | Knives stay lodged in the enemy, then are ripped out in one explosion |
| Dark | Void Blade | Borrows the status of the weapon used just before it |
| Poison | Chef's Chain Hook | Pull enemies to build Hunger, lash the chain to release it |
| Poison | Banquet Snare | Each trap that catches someone makes the next one stronger |
| Blood | Rose Whip Sword | At 100 bleed points, the roses bloom |
| Blood | Executioner's Blade | The longer you go without being hit, the heavier the finisher |
| Ice | Shattered Mirror Twin Blades | The other weapon's skills create mirror shards to use |
| Ice | Lullaby Needles | Put to sleep then backstab, or let another weapon do the waking |

### 6.6 The first weapon applies, the second detonates

![Triggering Purifying Flame on the Flawless Guard](img/phan-ung.jpg)

1. Each hit gradually fills the element icon beside the enemy's health bar, taking about 8 seconds of continuous attacks. Each weapon has its own ring, so swapping doesn't lose what has been built up.
2. Once full, the enemy is afflicted by the element for 8 seconds and suffers its own effect; Ice, for example, slows them.
3. During that time, a **skill** from a weapon of a different element that hits the enemy triggers a reaction, if the two elements go together.

Basic attacks don't trigger reactions, so players always choose the moment of the explosion. When the other weapon is ready to detonate, the element icon blinks.

![Ten elemental reactions, with arrows from the element applied first to the one that triggers it](img/phan-ung-he_EN.png)

| Reaction | Result | When to use it |
|---|---|---|
| Thaw | The greatest burst damage on a single target | The boss is stunned |
| Thermal Shock | Small damage, stuns | You need to interrupt an attack |
| Toxic Gas Explosion | Explodes over the surrounding area | Surrounded |
| Infection | Damage spread over 5 seconds | Dodging while dealing damage |
| Blood Clot | Roots the target | Keeping your distance |
| Judgement Thunder | Removes 60 more Poise | Poise is about to break |
| Conduction | Spreads to the 2 nearest enemies | Monsters move in groups |
| Revelation | Adds 10 Wrath | You need healing or an Ult |
| Bloodthirst | Extends the weapon swap effect | You have momentum |
| Purifying Flame | The target keeps taking extra damage | Opening a burst of attacks |

The order matters: Ice then Fire deals heavy damage, while Fire then Ice stuns. Two weapons of the same element have no reaction but build it up 30% faster.

### 6.7 How damage is calculated

> **Damage of a hit = Base damage × Stats × Weapon level × Situation × Buff**

| Component | How it is calculated | Example |
|---|---|---|
| Base damage | Different for each weapon, table below | Pilgrim's Sword: 9 |
| Stats | 70% from the main stat, 30% from the secondary one; the more points, the less each extra one adds | Main 11, secondary 9: ×1.31 |
| Weapon level | +1% per level | Level 5: ×1.04 |
| Situation | Broken Poise ×1.3 on bosses and ×1.5 on mini bosses, hitting an exposed boss ×1.3, a skill meeting the right status | Descending Holy Sword on a marked target: 340% instead of 240% |
| Buff | Just swapped weapons: ×1.2 for 3 seconds | |

There are no random numbers and no critical hits, so players can always predict their own damage.

| Weapon | Base damage | Hits/second | Damage/second | Range | Why it is set this way |
|---|---|---|---|---|---|
| Pilgrim's Sword | 9 | 1.6 | 14.4 | 2 m | A strong signature mechanic, so lighter basic attacks |
| Wayfarer's Spear | 11.5 | 1.4 | 16.1 | 3 m | The baseline, with more reach than the sword |
| Cross Shield | 11 | 1.5 | 16.5 | 1.6 m | Slow but steady, with big damage after a parry |
| Sceptre of the Throne | 24 | 0.7 | 16.8 | 2.4 m | The heaviest hits, the fastest at wearing down Poise |
| Axe of the Endless Vault | 16.5 | 1.0 | 16.5 | 2.2 m | Basic attacks build points for one release |
| Rose Whip Sword | 7.5 | 1.8 | 13.5 | 3.2 m | Long range and constant blooms, so light hits |
| Shattered Mirror Twin Blades | 7 | 2.4 | 16.8 | 1.5 m | Close and fast |
| Chef's Chain Hook | 13 | 1.3 | 16.9 | 3.5 m | The longest reach among melee weapons |
| Executioner's Blade | 9 | 1.4 | 12.6 | 2.2 m | A very heavy finisher, so the lightest basic attacks |
| Lullaby Needles | 6.5 | 3.0 | 19.5 | 1.2 m | You must stand close, so it is compensated the most |
| Void Blade | 9.5 | 1.6 | 15.2 | 2.2 m | Grows with the weapon it is paired with |
| Cathedral Longbow | 8.5 | 1.4 | 11.9 | 16 m | Long range, safe |
| Daggers of Contempt | 6.5 | 2.0 | 13.0 | 10 m | Long range, lodge the knives then rip them out |
| Banquet Snare | 8.5 | 1.0 | 8.5 | 1.4 m | Weak basic attacks, plus traps worth 11 damage |

The common baseline is 16 damage per second. Weapons depart from it to make up for their signature mechanic and how dangerous they are to use. The measure of balance is **the whole weapon pair in a boss fight**, not basic attacks alone.

### 6.8 Keeping the balance

- One reaction deals at most 2% of a boss's health or 5% of a mini boss's, and can only be repeated on the same target after 8 seconds.
- Weapon pairs with reactions get an average of 4.6% of their total damage from elements, and at most 10.1%. The weapon and the person holding it still matter most.
- An explosion from a signature mechanic deals at most 3% of a boss's health each time.
- No enemy resists a single element, so no weapon pair is ruled out before the fight begins.

### 6.9 Character progression

| System | What it gives players | Principle |
|---|---|---|
| Seven stats | Base strength, bought with gold | No critical hit chance. Rewards come from situations: broken Poise, marks, backstabs |
| Weapon levels | Gradually open up the signature mechanic | Levelling makes a weapon more interesting, not just stronger |
| Skill tree | Double dash, double jump, faster healing | Only survival and movement, no added damage |
| Relics | Small benefits with a piece of the story | A limit on how many you carry forces a choice |
| Engraved Marks | Open side paths with a weapon you own | No need to equip it again, so exploring doesn't interrupt your style |

Each stat is tied to a region and tested by it. For example, the region of Pride tests how well you take hits, while the region of Envy turns the statuses you inflict back on you.

### 6.10 Falling

When you fall, you wake at the nearest Lesser Bell. A **Shade of Guilt** remains where you fell, holding all the gold you were carrying. Each fall also adds one level of Regional Guilt, reducing maximum health by 4% and stacking up to 5 levels. Defeat the Shade to get the gold back and remove one level.

The penalty is heavy enough to make players careful, but there is always a way out. Gold deposited at a Lesser Bell is never lost. The Shade of anyone who fell in a boss room stands at the door, so nobody has to fight it mid-battle.

### 6.11 Spare or Kill

| | Spare | Kill |
|---|---|---|
| What you receive | A Blessing: leaning towards defence and support | A Seizure: about 15% stronger |
| The price | Weaker; some of those spared will return in another form | Adds 2 to Total Guilt, pushing the story towards the dark endings |

Besides the seven bosses, each region has one mini boss who seals themselves away mid-fight. There the question is to Spare or Destroy. The total of 14 choices, together with the decision in the final battle, leads to 8 endings.

No choice is completely clean. Those who want to burn away all sin and those who want to seize it both advise you to Kill, for two opposite reasons.

## 7. Progression and difficulty

### The world and its eight regions

The three realms of angels, demons and humans have collapsed into one. A plague is erasing the name of every living being: whoever loses their name loses their face, then their very self. On the Penance Terrace, a bell reads out the names of the dead every hour to keep the plague from climbing the hill. The bell can read everyone's name, except that of a man who has just woken at its foot.

The seven Great Sins were once seven guardians of the seven virtues. Each region shows how one virtue went wrong.

![The main colours of the central resting place and the eight regions](img/dai-mau_EN.png)

| Region | Sin and boss | What this region wants to say |
|---|---|---|
| 1. The Crown Tower | Pride, Aurelian | Perfection is when nobody is allowed to move |
| 2. The Vault of Contracts | Greed, Mammon | When everything has a price, people sell even their names |
| 3. The Forbidden Garden | Lust, Seraphine | Keeping the one you love is also a way of killing them |
| 4. The City of Mirrors | Envy, Invidia | Look at other people's lives too long and you forget your own face |
| 5. The Banquet Slaughterhouse | Gluttony, Gulaar | Swallowing to keep isn't keeping |
| 6. The Battlefield of Blood Feuds | Wrath, Kharon | Nobody remembers why they are fighting |
| 7. The Slumbering Graveyard | Sloth, Somnus | Sleep is also a way of running away |
| 8. The Core of the Void | Chaos | What you are hunting is the part of you left behind |

The colours go from cold and bright in region 1 down to dark and hot in region 5, then drain away until almost no colour is left in the last one.

### Region 1: The Crown Tower

On the night the three realms merged, Emperor Aurelian ordered the gates locked and kept only those who were "worthy". Seven years later, the whole court still stands motionless in perfect poses. Outside the gate, the knocking has never stopped.

#### Map

![Diagram of Region 1](img/ban-do-khu-1_EN.png)

**The main path** is short, clear and requires no special weapon. New players can always reach the boss room. Every branch is voluntary and pays off with weapons, Relics or an easier boss room.

| How mini bosses are placed | In region 1 | The feeling it creates |
|---|---|---|
| Blocking the way | Flawless Guard, Tax Collector | A required test: parry, then dodge |
| Patrolling | Envoy of Contempt, Proud Songstress | Being hunted. Whether to fight or avoid them is up to the player |
| Hidden rooms | Perfectionist Painter, Statue Carver | A reward for people who notice details |
| Self-sealing | Hungry Steward | The fight stops halfway to ask a question |

![The Court Painter's Studio, a hidden room behind the portrait with a missing corner](img/hoa-su.jpg)

**An example of a hidden room.** In a corridor hangs a portrait of the emperor, its gold frame missing a corner. Two petrified courtiers nearby both face the picture. The missing corner lies in the store of confiscated goods, described as "confiscated because the painter submitted an incomplete work". Fit the corner into the frame, and the portrait swings open as a door to that very painter's studio. The puzzle, the clue and the character all tell one story: someone who couldn't bear the unfinished has locked himself behind an unfinished picture.

#### Those you skip will return

Three courtiers hold three pieces of the Broken Crown, the divine artefact that counters Aurelian. In front of the boss room stand three candles, and each one still burning is a piece the player doesn't have yet.

- Skip the **Envoy of Contempt**: he comes to help Aurelian in phase two.
- Skip the **Perfectionist Painter**: he kneels at the edge of the arena and feeds Aurelian strength, so the boss creates three clones instead of two. Knock him down and the link is cut.
- Collect all three pieces: basic attacks go through Aurelian's shield, and each of his openings lasts 1.5 seconds longer.

This way the difficulty of the boss fight is decided by players themselves through how they explore, and the three candles announce it before they walk in.

#### Traps are part of the palace

Region 1 has floor spikes, walls that shoot arrows, pendulum blades, collapsing floors, alarm bell strings and statues with a gaze. Every trap gives at least half a second's warning or is visible beforehand. Traps affect monsters too, so players can push enemies into the very traps meant for them.

### Boss fight: Aurelian, Emperor of the Throne

![Aurelian seated on the throne in phase two, with cracks in his crown and the wall behind him](img/phase2.jpg)

**The idea.** Aurelian allows nobody to stand level with him. After each big attack, he pauses for 3 seconds to show off. Pride is his weapon, and also his opening. Those who rush in will lose; those who know how to wait will win.

| Attack | Signal | Answer |
|---|---|---|
| Three Strokes of the Sceptre | White-gold | Parry all three beats; the last one is slower, to test your patience |
| Majestic Step | Blue | Step back out of the shockwave area |
| Straight Verdict | Red | Jump over the beam, or hide behind a pillar |
| Kneel | Blue | Leave the ring of light before you are slowed |
| Halo of Vanity | White-gold | The real one is brighter and more solid than the clones |
| Absolute Throne *(phase two)* | Red | The shield blocks basic attacks; use skills to break through |
| Purge of the Flawed *(phase two)* | Blue | The entire floor is swept, and only the tile lit in gold is safe |

**Phase two** begins at half health. The crown cracks, the halo behind his head breaks, and fractures spread across the wall. He attacks faster and uses two new moves. The more control he loses, the tighter he clings to the throne. However strong the blow, it always stops exactly at the half-health mark, so nobody misses the second half of the fight.

**After the fight,** he kneels. If spared, he takes off his crown and opens with his own hands the gate that has been locked for seven years, and the player sees the gate really open on the map. If killed, the player picks up the crown and sees their own reflection in it. Outside the gate, the knocking still hasn't stopped.

### Verifying the balance

Balance was checked with two tests using simulated players. Each simulated player has a certain probability of answering correctly when an enemy attacks. All the data is in the [Excel sheet](https://tuannor.github.io/ke-mang-an/docs/Bang_Tinh_Ke_Mang_An.xlsx) (in Vietnamese).

#### Test 1: region 1 in the playable demo

Fighting Aurelian in the playable demo itself, with the same stats and the same Sword and Spear pair, 40 fights per row.

| Rate of correct answers to attacks | Beats Aurelian | Average time of a win | Health left on a win |
|---|---|---|---|
| 20% | 0% | None | None |
| 40% | 5% | 84 seconds | 21% |
| 50% | 15% | 86 seconds | 33% |
| 60% | 47% | 88 seconds | 51% |
| 80% | 97% | 95 seconds | 63% |

- **Skill decides the result.** With unchanged stats, the ability to read attacks alone takes the win rate from 0% to 97%. This is the test of the first pillar.
- **Mini bosses are practice, not a wall.** At 40%, simulated players win 90% to 100% of mini boss fights, each taking about 18 to 27 seconds.
- **Any weapon can clear the whole region.** All 14 weapons can defeat Aurelian.

#### Test 2: 88 weapon pairs against every boss

A simplified model of combat, using the exact formulas and skills of the design document, had all 88 valid weapon pairs fight each boss hundreds of times.

| Boss | Health | Damage per hit | Time to defeat (good player) | New player wins | Good player wins |
|---|---|---|---|---|---|
| Aurelian | 2,200 | 22 | 102 seconds | 47% | 100% |
| Mammon | 2,600 | 24 | 110 seconds | 33% | 100% |
| Seraphine | 2,800 | 28 | 97 seconds | 73% | 100% |
| Invidia | 3,200 | 33 | 100 seconds | 66% | 100% |
| Gulaar | 4,000 | 42 | 105 seconds | 80% | 100% |
| Kharon | 3,800 | 38 | 89 seconds | 68% | 100% |
| Somnus | 4,400 | 50 | 103 seconds | 95% | 100% |
| Chaos | 6,000 | 40 | 143 seconds | 34% | 100% |

The "new player" dodges 68% of attacks, the "good player" 82%. Somnus is the easiest to dodge because he attacks more slowly than anyone else in the game; in exchange, each of his hits hurts the most.

![Difficulty of each boss by dodge rate](img/do-kho-trum_EN.png)

![How much faster or slower each weapon pair beats bosses than the median pair](img/can-bang-88-cap_EN.png)

- **86 of the 88 pairs are within 15%** of the median pair. The fastest is 18% quicker, the slowest 14% behind, and no pair is unable to win.
- **Swapping weapons really pays.** Using both deals 12% to 20% more damage than sticking with the stronger one, and the more skilled the player, the greater the benefit.
- **No single source of damage dominates.** Basic attacks 31%, skills 39%, Ults 15%, signature mechanics 13%, and the rest from elements.

Simulated players can measure relative difficulty, but not the excitement or frustration of real people.

## 8. Art and audio

### 8.1 Visual rules

![The Penance Terrace at the foot of the Bell of Names](img/dai.jpg)

The world must be so beautiful that it is a pity, because everything ugly here was once a virtue.

- **Order of priority:** readable attacks, then guidance, then emotion, and only then storytelling.
- **Every stained-glass window shows the same king.** Players understand that the whole tower worships one man without a line of dialogue.
- **Enemies are petrified people.** When hurt they crack open with golden light, and when they fall they shatter into marble, gold leaf and stained glass, exactly the materials the palace is built from.
- **Each element has its own shape:** fire rises, ice falls, blood drips, poison bubbles. The shape alone identifies the element, without relying on colour.

![The Frozen Banquet Hall, where the feast stopped seven years ago](img/tiec.jpg)

### 8.2 Audio

Every sound is built from the material of the object: stone is dry and short, steel is bright and rings, glass breaks into many tiny grains. A successful parry has the clearest ring in the game, because it is the moment most worth rewarding. The four attack signals are four completely different sounds. Reverb changes with the room: open in the courtyard, deep in the hall.

## 9. Player guidance

| When | What the game does |
|---|---|
| Every enemy attack | One of four signals, each with its own colour, shape and sound; the circle around it fills until the attack comes |
| The first mini bosses in the way | The Flawless Guard teaches parrying, the Tax Collector teaches dodging |
| When the other weapon is ready to detonate | The element icon on the enemy blinks |
| In front of the boss room | Three candles show how many pieces of the Broken Crown are still missing, meaning how hard the boss fight will be |
| The main path | Short, clear, no special weapon needed; new players can always reach the boss room |

## 10. Controls and UI

The game is hard because of the opponents, not because of the buttons. Players use keyboard and mouse, a gamepad, or touch in the web version; the game feel figures are in section 6.2.

On screen: the health bar, the Wrath bar, two slots for the weapons carried, Holy Water Flask charges, and the Penance uses left in a major fight; strong enemies also have a Poise bar and two icons for the elements being built up.

## 11. Scope

| | Playable demo | Full game design |
|---|---|---|
| Map | The complete region 1 and the Penance Terrace, 12 rooms | 7 regions and a final one |
| Weapons | 14. All can be borrowed from the start | 14 |
| Elements and reactions | Complete | 7 elements, 10 reactions |
| Mini bosses and bosses | 7 mini bosses, Aurelian, and one secret fight | 49 mini bosses, 8 bosses |
| Skill tree | 9 representative nodes | 53 nodes |
| Endings | Two for region 1: Spare or Kill | 8 |
| Audio | Sound effects | Sound effects and separate music for each region and boss |

## 12. Glossary

| Term | Meaning |
|---|---|
| **Poise** | How firmly mini bosses and bosses stand. At zero they are stunned |
| **Wrath** | Energy built up in combat, used to heal or unleash an Ult |
| **Element** | A weapon's attribute: Holy, Fire, Lightning, Dark, Poison, Blood, Ice |
| **Reaction** | The effect that explodes when two matching elements meet on one target |
| **Ult** | The strongest attack of each weapon |
| **Regional Guilt, Total Guilt** | The burden added when you fall, and the overall burden that influences the ending |
| **Shade of Guilt** | The shade left where the player fell, holding the gold they were carrying |
| **Lesser Bell** | A place to rest, heal, deposit gold and upgrade |
| **Engraved Mark** | A mark on a wall that opens a path with a weapon the player owns |
| **Relic** | An object from a mini boss that gives a small benefit and tells a piece of the story |
