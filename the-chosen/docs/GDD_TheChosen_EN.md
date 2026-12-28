# The Chosen for your life

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/the-chosen](https://tuannor.github.io/the-chosen/)

![The cradle on the hill, the image that opens the game: a human life starts out small in a wide world where the wind is rising.](img/bia.jpg)

## 1. Summary

- **What it is:** a narrative game that simulates one whole human life in a European-style fantasy world. You are born somewhere you didn't choose, live through one event after another, grow old, die, then are born again in the very world your last life left behind.
- **What the player does:** reads a scene, chooses how to act, spends free turns on training, travelling and visiting loved ones, and fights turn-based battles.
- **Core challenge:** fate strikes exactly at the thing you hold tightest. When that moment comes, can you let go, and who is still beside you?
- **Playable demo:** a life of about 40 minutes, with as many lives in a row as you like, running in desktop and phone browsers.
- **Target platform:** web and mobile, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Life simulation, choice-based narrative, turn-based combat |
| View | Full-screen oil paintings, with the character telling the story in the first person |
| Platform | Desktop and phone browsers, playable offline after the first launch |
| Target audience | People who enjoy reading, like choices with consequences, and want a complete story in one evening |
| What a life contains | 18 major events, 31 free turns, about 16 battles, one main quest, one year of fire and storm, one secret |
| Reference games | *1 in 8 Billion* (random birth, a different fate each life), *Vạn Kiếp Tu Tiên* (a cultivation game: map, training, many lives) |

### Player Fantasy

You are **someone who gets to live again and again without remembering who you are**. Childhood is warm and funny. Adulthood startles you, because something long forgotten is knocking at the door. The end falls quiet, as you look back along the whole thread of your life and see clearly which knot pulled which.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **The world remembers what you do** | A choice is paid back with a scene or a person, not a line of points | If a feature leaves no trace later on, it goes to the back of the queue or gets cut |
| **No choice is the right one** | Every choice gives something and takes something away | If one path is always better than the others, give it a price |
| **The people beside you matter more than power** | The ending counts who is still there, not how many battles were won | The greater the power, the harder it must be to keep people |
| **A life closes, the world doesn't** | The next life takes place in the world the last one left behind | The next life must be able to see what the last one did |

**Not in this game:** a good-and-evil meter shown to players, a "you chose wrong" message, a best ending, or a lecture on what the story means.

## 4. Core loop

![Three loops: free turns feed the story, the story shapes the ending, and the ending changes the world of the next life.](img/sodo_EN.png)

| Step | What the player does | What the player feels |
|---|---|---|
| Birth | Sees fate draw a country, race, family background and amount of mana | Curious, sometimes a little sorry |
| Free time | Divides a few turns between training, working, travelling, visiting people and exploring | Torn: another sword session, or a day back home with mother |
| Major event | Reads a scene and picks one of about four ways to act | Unsure of being right |
| Battle | Reads the opponent's intent, then chooses to guard or attack | Tense, but aware of why they won or lost |
| Ending | Reads the closing words and reviews which deed led to which | Falls quiet |
| Next life | Is born somewhere else and comes across their own grave | Wants to know about the unfinished business |

The five stages of a life, with a pace that builds towards the middle and then thins out to leave room for silence at the end:

| Stage | Age (Human) | Events | Free turns | Battles | What matters |
|---|---|---|---|---|---|
| Childhood | 0–12 | 3 | 4 | 2 | Everything is bigger than you |
| Adolescence | 13–17 | 4 | 6 | 4 | The awakening ceremony, choosing a profession, first love |
| Adulthood | 18–35 | 6 | 10 | 5 | Travelling all five countries, the main quest calls your name |
| Middle age | 36–55 | 4 | 8 | 4 | Fate strikes at what you hold tightest |
| Final years | 56–72 | 1 | 3 | 1 | Looking back, seeing who is still here |

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Old events return (143 scenes) | The world remembers | Something done at nine comes back at sixteen |
| The red thread along the bottom of the screen | The world remembers | Shows cause and effect instead of explaining it |
| Four ways to act in every event | No right choice | Kind, cruel, look away, ask for help: every path has a price |
| Fortunes meant for someone else | No right choice | If you know in advance, do you have the right to take it first? |
| Two axes that decide the ending | The people beside you | Asks "can you let go" and "who is left" instead of "how strong are you" |
| Power brings long life | The people beside you | Outliving those you love is the reward, and also the price |
| Graves, objects and rumours of past lives | The world doesn't close | Wherever the next life goes, it may meet itself |

## 6. Systems

### 6.1 Choices and six traits

Each event usually offers four ways to act. The names of these four types never appear on screen, so players choose a deed, not a label.

| Type | Usually leads to | In the event "The broken heirloom vase" |
|---|---|---|
| Do the kind thing | Lose first, gain later | Own up |
| Do the cruel thing | Gain at once, leave someone who remembers | Blame somebody else |
| Look away | Lose nothing today | Take the beating in silence, without explaining |
| Ask for help | An easy way out, but a debt of gratitude | Ask a family member to speak up for you |

![At five, the first event that demands a choice: one broken vase is enough to teach that how you act matters more than what happened.](img/binh.jpg)

Choices build up into six traits. At the end of adulthood the strongest one is locked in, and in middle age fate sends exactly the event that will test it.

| Strongest trait | The event fate sends |
|---|---|
| Pride | The person you despise most comes to power |
| Sincerity | The person you trust most lies |
| Cunning | The greatest scheme of your life |
| Might | A threat you can't face alone |
| Optimism | Everything seems to be fine |
| Devotion to loved ones | Someone close falls ill |

### 6.2 Endings

The ending comes from two questions. **Hold tight or let go:** each time you insist on your trait, the thread pulls tighter; forgiving, apologising and accepting help loosen it. **Who is still beside you:** having three or more kinds of close people left (parents, friends, a teacher, a loved one, children...) counts as having people beside you.

| | People beside you | Few people beside you |
|---|---|---|
| **Hold tight** | **Bitter** ending: you keep what you believe in, and those who stay pay the price with you | **Sad** ending: you lose exactly the thing you were holding |
| **Able to let go** | **Gentle** ending: you don't defeat fate, but you aren't alone | **Quiet** ending: you leave lightly, and few people know |

> **6 traits × 4 kinds of ending × 2 narrations (leaning good, leaning cruel) = 48 endings**

Look away from more than a third of all events and life also drifts towards the quiet ending. After the closing words, a section called *Sow and Reap* connects each deed of youth to what it gave back in old age, so players are surprised without finding it unreasonable.

![Four of the 24 ending paintings. None of them shows a person: the chair, the sword and the lamp speak for whoever lived there.](img/ket4.jpg)

### 6.3 Character, professions and stats

Players don't choose who they are. The game draws a birthplace, a race (Human, Elf, Dwarf, Beastfolk, Demonkin, Half-blood), a family background (nobles, merchants, commoners, outcasts), an amount of mana and one of six elements. You may be reborn up to three times, but accepting the very first life earns a bonus point for the next one.

| Stat | Used for |
|---|---|
| Strength | Damage of attacks and aura skills |
| Vitality | Health and amount of aura |
| Intellect | Spell damage and amount of mana |
| Willpower | Resisting spells and attacks on the mind |
| Dexterity | Counterattacks while guarding, easier retreats |
| Communication, Wealth, Status, Reputation | Who will listen, who will help, which doors open |

There are 12 professions with three ranks each, along with guilds, training partners and work of their own. The main quest always needs exactly the character's profession: a healer treats an army throughout a four-day march, a fighter teaches recruits how to fall and get back up. Choosing a profession means choosing how you will be present in history.

### 6.4 The awakening ceremony and weapons

At the start of adolescence, everyone goes through an awakening ceremony, different in each country. Outcasts aren't allowed in, so they hold their own in the rain behind the temple wall. The ceremony reveals four things: element, aptitude, best stat and two weapon types that suit your hand. Then it offers a choice of one weapon out of three.

![The awakening: your gift is revealed first, and only then do you choose a weapon.](img/le.jpg)

> **11 weapon types × 10 mastery ranks × 6 elements = 660 skill combinations**, built from 165 named skills

- Fighting and training the right stat raise mastery. Each rank unlocks one skill.
- Skills absorb the character's element: Fire burns, Water weakens the opponent, Wind and Earth reduce damage taken, Light restores health, Darkness drains it.
- Switching weapon type switches the whole skill set, while mastery already earned is kept.
- Weapons come from the ceremony, from your profession, from the market, from fallen opponents and from the graves of past lives. At the third forging, the smith asks for its name.
- The **Combat Power** number sums everything up and compares it with people of the same age, shown right after every battle and training session.

### 6.5 Ten levels of power

Every profession can be trained in one of three ways: **aura** (mana led into the body), **magic circles** (mana arranged around the heart), or **body tempering** for people who can't feel mana.

| Level | Title | What others see |
|---|---|---|
| 1–6 | The three ranks of the profession | A faint glowing edge on the weapon; later, a sneeze that raises the wind across a whole region |
| 7 | Legend | You enter a tavern, and before you say a word everyone is on their knees |
| 8 | Peerless | A cut that leaves no mark on the coat, yet the other person sits down and weeps |
| 9 | Demigod | Cut your finger and light flows out, and you no longer age |
| 10 | God | You see everyone's threads across the sky, and none of them is tied to you any more |

The stronger you are, the slower you age: aura level 5 adds 21% to your lifespan, level 8 adds 45%. Mages have the Year-Keeping Spell, and each success costs them one memory. The market sells alchemical potions, each of which works only once in a lifetime. In exchange, there will be a morning when the one you love searches and searches and can't find a single grey hair on your head.

### 6.6 Fortunes and the two roads to godhood

| Aptitude | Chance | Levelling speed | Fortune shares needed to become a god |
|---|---|---|---|
| Ordinary | 30% | −30% | 5 |
| Bright | 36% | −15% | 4 |
| Uncommon | 21% | 0 | 3 |
| Very rare | 10% | +25% | 2 |
| Once in a century | 3% | +60% | 1 |

Someone gifted and hard-working who meets a little luck can become a god within a single life. An ordinary person needs about five lives, and what they rely on is **the memory of the soul**.

In ten places around the world, a fortune opens every 28 to 45 years: all the bells of the capital fall silent at once, the tide goes out as far as the horizon, an abandoned furnace lights itself. Someone else is always there already, and by rights that fortune is theirs.

![Four of the ten fortunes. Every painting already contains an object belonging to the person who should have received it.](img/van_may.jpg)

| How you act | What you gain | Later on |
|---|---|---|
| Take it first | Two fortune shares | The one who came a step too late turns up at your door and asks why you knew to arrive at exactly the right time |
| Share it | One fortune share, one friend | Nobody gets the whole of it |
| Give it up | Reputation, one friend | Your next life finds your name carved in the rock, with a share set aside |

The soul remembers which place will open again and in which year, so the next life can be standing there before even the person who should have received it.

### 6.7 Combat

At the start of each round, the opponent shows their intent along with its damage. Every button states how much you will deal and take, so when you lose, you know why.

| The opponent signals | What to consider |
|---|---|
| About to attack | Trade blows or save strength? |
| About to strike hard | Guard against it and the opponent is always exposed next round |
| Guarding | Attacks do little, so recover your strength |
| Exposed | The time for your strongest skill |
| About to cast a spell, or attack the mind | Armour doesn't help, only Willpower does |

Players have four buttons: Attack, Guard, Skill (six skills equipped) and Flee. Losing a story battle leaves you with a wound, and three wounds mean death. Defeat has its own narration too: lose to the drunk outside the tavern and you fly over a table, but afterwards the whole tavern stands up.

![The opponent signals an attack: every number needed for the decision is already on screen.](img/tran.jpg)

### 6.8 The year of fire and storm

Every life has one year in which the whole world shakes, and the character must make up to ten choices in a row: the war for the Ash Throne, the campaign against the dragon Vaskorn, or forty nights on the Ash Wall. You can march, follow the field hospital or stay on the home front, because small people have a year of fire and storm of their own. Those who earn merit receive a nickname and a four-line song, which in old age they will hear a young person sing by the fire.

![On the Black Slope, in the middle of the dragon campaign: the row of marks under the event's name shows how far you have come.](img/baolua.jpg)

### 6.9 Traces of past lives

When a life closes, the world drifts on for another 20 to 50 years before the player is born again.

| What remains | How the next life meets it |
|---|---|
| Grave | Lies exactly where the last life ended. Light a candle to recall a fragment of the old life, or dig it up for an inheritance |
| Objects | Sturdy ones survive, fragile ones rot over the years |
| Glints in the paintings | Traces hidden in a region's painting, seen only by looking closely |
| Open questions | Every life closes with something strange, and the next one carries that question in search of an answer |
| History | Whether the bridge was held or lost, whether the Wall stands or cracks: it all stays |

![The second life standing before the grave of the first.](img/mo.jpg)

## 7. Progression and difficulty

### A sample chain: the broken vase

| Age | Event | What happens |
|---|---|---|
| 7 | The broken heirloom vase | Isolde owns up and is punished |
| 16 | The second vase | Another precious object breaks in the house. She says it wasn't her, and nobody asks a second time |
| 25 | Falsely accused | Someone speaks up: she has never known how to lie, not even as a child. She tells the truth for twenty days without changing a word |
| 43 | A patch of sun the size of a hand | The real culprit confesses everything before dying. She folds up the letter of apology and wedges it under a table leg |

Owning up at seven is repaid with trust, and then that trust is tested. The chain spans 36 years yet takes up only four short scenes.

### The road to godhood across lives

An automated player ran 800 worlds with 12 lives each, training hard in every life:

| Life number | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Chance of becoming a god in that life | 4% | 14% | 18% | 26% | 26% | 32% |

| Aptitude | Becoming a god in the very first life |
|---|---|
| Once in a century | 41% |
| Very rare | 19% |
| The other three ranks | 0 to 1% |

**How to read the two tables.** A genius has a real chance in the very first life. An ordinary person has almost none, but each life learns of a few more places with fortunes, so the road keeps getting shorter. Overall, the first ascent to godhood comes after an average of 4.7 lives.

## 8. Art and audio

### 8.1 Visual rules

The whole game is made of **oil paintings** in the style of 19th-century landscapes. Oil suits a story that is being remembered, because it keeps the feeling of a memory rather than the details of the present.

- **One palette per country.** Open a scene and you know where you are.
- **The brightest spot tells the story.** The eye goes straight to the object that matters, like the broken vase or the pair of shoes.
- **Brushstrokes follow form.** Water runs across, walls run down, clothes follow their folds; strokes never cross each other.
- **Ending paintings show no people.** They have gone, and only the place where they lived remains.
- **The map is drawn in ink on parchment.** It is an object in the world, not a window onto it.

### 8.2 The intent of the five countries

| Country | Colours | Life revolves around |
|---|---|---|
| **Elvar** | Ripe-wheat gold, rust-red roofs, grey-blue sky | Fields, lords and oaths. War is always one bridge away |
| **Silver Tower** | Silver white, ice blue, pale violet | The academy and its exams. Everyone is ranked, even children |
| **Solenne** | Ochre, bone white, candlelight | Faith in the Mother of Light, and the book recording who confessed to what |
| **Varo** | Brick red, copper green, soot black | Debt. IOUs pass from parent to child |
| **Ashland** | Charcoal black, ash grey, ember red | Lost names and those who keep them |

![Six regions: Salt Harbour, Tower City, the Holy City, Contract Street, the Ash Fields, the Pit of Ten Thousand. The colours tell you which country you are in.](img/vung5.jpg)

### 8.3 Monsters are the pain of a region

| Monster | Country | Story |
|---|---|---|
| The scarecrow that walks the fields | Elvar | Sewn from the coats of soldiers who never came home, still reaping though only stubble is left |
| The student who swallowed a lamp | Silver Tower | Failed the exam and swallowed the school's lamp |
| The crawling bell | Solenne | Left behind when the temple closed, now crawling home on its own |
| The contract demon | Varo | Made of IOUs, bows politely and points to the blank space waiting for a signature |
| The crow that reads names | Ashland | Reads each name on the pile of gravestones, then tilts its head and looks at you |

![Four of the 22 kinds of monster: the scarecrow, the mirror-antlered deer, the abandoned temple bell, the demon made of IOUs.](img/quai.jpg)

### 8.4 Music

| When | Instruments | Feeling |
|---|---|---|
| Title screen, everyday life | Piano, harp, cello, violin | A life being retold |
| Infancy | Flute, clarinet, harp, celesta | Small, curious |
| Setting out, coming of age | Violin, oboe, plucked strings | A long road ahead |
| Dark events | Harpsichord, organ, low flute, bass clarinet | Something is wrong |
| Battle | Plucked strings, timpani, French horn | Tense, decisive |
| The last time | Piano, cello, celesta | Closing, without sentimentality |

## 9. Player guidance

The first life is the lesson itself, with no separate tutorial:

| When | What the game does |
|---|---|
| Infancy | Three short scenes teach choosing while there is nothing to lose |
| Age five | The broken vase teaches that how you act has consequences |
| Free turns in childhood | Activities are named to suit the age: running around, helping at home, practising, travelling with grown-ups |
| First battle | An animal from the neighbourhood, with each hint shown exactly once, when it is needed |
| Adolescence | The awakening ceremony opens up weapons, levels of power, professions and guilds, each at its proper age |
| Second life | A "Remembered from a past life" note points to the nearest fortune and how old you will be when it opens |

## 10. Controls and UI

| Action | Desktop | Phone |
|---|---|---|
| Choose how to act | Mouse click, or keys 1–5 | Tap |
| Attack, guard, use skills | Buttons, or keys 1–5 | Four buttons close to the thumb |
| Breakthrough | Click when the bright ring matches the faint one | Tap |
| View the character | A panel beside the story, collapsible | Character button at the top of the screen |

The story sits on the left over a gradually darkening background, the painting opens out on the right, and the thread runs along the bottom. The life in progress is saved automatically after every step.

![A stretch of free time: quests at the top, everyday activities below, with the number of turns left always visible.](img/ranh.jpg)

![On a phone: an event, a battle, and the bell calling the year of fire and storm.](img/dt.jpg)

## 11. Scope

| Item | Playable demo |
|---|---|
| Story | 153 events, 654 choices, 143 scenes of old events returning, 48 endings |
| Quests | 5 main quests, 39 side jobs, 14 secrets, 3 years of fire and storm |
| World | 5 countries, 21 regions, 19 guilds, 10 fortunes |
| Character | 6 races, 12 professions, 11 weapon types, 10 levels of power |
| Battles | 61 story battles, 22 kinds of monster |
| Paintings and music | 385 paintings, 6 music tracks |
| Language | Vietnamese |
| Platform | Desktop and phone browsers |

## 12. Glossary

| Term | Meaning |
|---|---|
| Life | One run from infancy to death |
| Free turn | A gap between two major events; each turn is one activity |
| The thread | The red line along the bottom of the screen; each knot is one event |
| Hold tight, let go | The first axis that decides the ending |
| Year of fire and storm | The year when the whole world shakes and many choices come in a row |
| Aptitude | Your level of talent, revealed at the awakening ceremony |
| Fortune | A great opportunity that opens in cycles in ten places, usually meant for someone else |
| Combat Power | One number that sums up damage, health, armour and skills, for comparison with people of the same age |
| Bloodline | The special blood of the non-Human races, which awakens according to how you live |
