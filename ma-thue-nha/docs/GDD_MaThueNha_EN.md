# Ma Thuê Nhà (The Ghost Pays Rent)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/ma-thue-nha](https://tuannor.github.io/ma-thue-nha/)

![The tenant's mother sees the ghost on a video call and takes it for her future daughter-in-law.](img/ma-1.jpg)

## 1. Summary

- **What it is:** a role-reversal horror comedy. You are the ghost of a rented room and want the tenants gone, but none of them is afraid of ghosts.
- **What the player does:** clicks objects in the room to make mischief, reads the tenant's reactions to find what they really fear, then plays the right trick while someone else is looking into the room.
- **Core challenge:** everyday fears (the electricity bill, losing wifi, family) are stronger than ghosts, and the right moment matters more than the right trick.
- **Playable demo:** 6 tenants, 12 tricks, 57 disasters to find, up to nearly 3 minutes per night, runs in the browser. This document reveals the ending in section 6.6.
- **Target platform:** desktop and phone browsers, single player.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Role-reversal horror comedy, rule discovery and timing |
| View | 2D, a rented room seen from the front |
| Platform | Browser, played with mouse or touch |
| Target audience | Vietnamese players who have lived in rented rooms and like short games and situation comedy |
| Session length | 6 tenants, up to 175 seconds per night |
| Reference games | *Ghost Master* (a ghost scaring the living), *Papers, Please* (a new person each day with their own rules) |

**Inspiration.** Horror games usually ask "how do I survive the night?". This one stands on the other side and asks something different: what is the living person in front of you really afraid of?

### Player Fantasy

You are not a scary ghost. You are **a ghost with thirty years on the job who does everything by the book and still gets ignored.** The feeling to aim for is the moment it clicks: "Oh, so *this* is what scares them!"

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Everyday fear beats ghosts** | Tricks that touch the electricity bill, wifi or family work better than creepy ones | If a new trick is only scary in a horror-film way and doesn't touch real life, it goes to the back of the queue |
| **Timing beats the trick** | The same trick gives completely different results when the tenant is alone and when someone is watching | If a feature rewards fast or frequent clicking, cut it |
| **A wrong guess must be funny too** | Every trick has its own line for every tenant | If a failed attempt has no joke and no clue, write more dialogue |
| **Each tenant overturns the last lesson** | What drove the last one out often makes the next one want to stay | If a new tenant can be beaten the old way, change their rule |

**Not in this game:** gore, jump scares aimed at the player, speed scoring, a separate tutorial.

## 4. Core loop

```
 Landlady brings a tenant ──► Mess with the room ──► Read the reaction ──► Wait for someone to look in ──► Disaster
             ▲                                                                                                │
             └───── "Ready to move out" bar full: tenant leaves, new one arrives; dawn first: try again ◄─────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Tenant arrives | Hears three lines that introduce their personality, with the first clue hidden inside | Curious |
| Mischief | Clicks objects in the room; each trick costs one ghost flame | Experimental |
| Read the reaction | Watches the line, the face and the "Ready to move out" bar | "Aha", or a laugh |
| Wait for an opening | Creates or waits for a moment when someone else looks into the room | Tense |
| Disaster | The right trick at the right time: a short comic scene, and the bar jumps | Thrilled |

If the bar fills before dawn, the tenant moves out. If dawn comes first, the tenant happily renews the lease.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| Two groups of tricks: ghostly and everyday | Everyday fear beats ghosts | Players must move away from the usual way of scaring |
| Ghost flames and object cooldowns | Timing beats the trick | Players can't just click everything in the room |
| Disasters when someone looks in | Timing beats the trick | One well-timed trick is worth several on a lone tenant |
| A unique line for every trick and tenant | A wrong guess must be funny too | A failed attempt still gives a joke and a clue |
| Each tenant's own rule | Each tenant overturns the last lesson | No single strategy beats everyone |
| The Ghost's Notebook | A wrong guess must be funny too | Rewards seeing every story, not speed |

## 6. Systems

### 6.1 Twelve tricks

| Group | Tricks |
|---|---|
| **Ghostly** (5) | Creak the door open, appear in the mirror, make the walls bleed, weep outside the window, reach out from under the bed |
| **Everyday** (7) | Flip the calendar to the first of the month, spin the electricity meter, set the tap dripping, raid the fridge, unplug the wifi, ring the phone, bang on the wall |

Any object that can be clicked shows its trick's name on hover, so players never have to guess where to click. What they have to guess is the tenant's reaction.

### 6.2 Ghost flames

The ghost holds up to 3 flames, each relighting after 2.7 seconds. The same object must rest 3.5 seconds before it can be used again.

Three flames are just enough for a short combo, such as ringing the phone, waiting for the caller to look, then appearing in the mirror. Flames return fast enough that there is always something to do, but not fast enough to click everything in the room.

### 6.3 Scaring in private and in front of others

| When the trick is played | Effect |
|---|---|
| Tenant alone, trick hits a fear | The bar rises a few percent, about 6% at most |
| Tenant alone, trick misses | The bar drops |
| Repeating the same trick | The next use has only 60% of the previous effect |
| **Someone else is looking**, right trick | Disaster: the camera zooms in, a title card slams down, a short exchange plays, and the bar jumps 15–23% at once |

Each disaster gives full value only once, so players have to look for the next one, and more of the comedy gets seen.

| Who is looking | The ghost's trick | Disaster |
|---|---|---|
| Mum on a video call | Appears in the mirror | **Meet the daughter-in-law**: "A ghost is fine, as long as she'll marry you!" |
| The boss calls | Walls bleed | **Eighty red pages**: the boss likes the background and wants every slide changed |
| The landlady visits | Spins the meter | **New electricity rate**: from now on, seven thousand dong per kWh |
| During a livestream | Rings the phone | **The whole family is watching**: mum tells him to put some trousers on |

### 6.4 The Ghost's Notebook

The game has 57 disasters. The notebook records the ones found for each tenant. The star rating at the end of a level depends on the notebook, not on speed: 60% and up earns 2 stars, 80% and up earns 3 stars. Players are encouraged to replay to see more stories, not to click faster.

### 6.5 Six tenants

| Tenant | Fears | Special rule |
|---|---|---|
| **Tí**, a seventh-year student | The electricity bill, losing wifi, losing food | Two ghostly tricks in a row and he starts a livestream to make money from the ghost |
| **Miss Hạnh**, an accountant | Odd amounts, books that don't balance | Records every loss; after three different ones she calls in the landlady to settle up |
| **Master Bảy**, a fake exorcist | Genuinely afraid of ghosts | But if his clients see a ghost, he becomes famous |
| **Khoa and My**, newlyweds | Arguments | Ghosts only make them hold each other tighter; you have to stir up trouble so they blame each other |
| **Long**, a ghost hunter | Losing viewers | With the camera on, a ghost is gold; with it off, he is just a coward |
| **Old Mrs. Bền**, eighty-four | Being sent to a nursing home | A complete reversal: keep her there with good deeds |

### 6.6 The story

The first five tenants tell a running joke: the ghost drives someone out, then receives the rent bill itself. The landlady isn't afraid of ghosts; she just sees one more person who owes rent.

The sixth tenant gives the story a different meaning. When old Mrs. Bền hears the room is haunted, she is glad: "It's nice to have company." Her son wants to take her away. Every trick changes its name and its meaning: bleeding walls become painted flowers, weeping becomes a lullaby, raiding the fridge becomes setting out dinner.

![The last level: the ghost paints flowers on the wall for old Mrs. Bền.](img/ma-2.jpg)

Once she is able to stay, the ghost hears the question nobody has asked it in thirty years: "Have you eaten yet, dear?" The game opens with "This room is MINE" and closes with sharing that room with someone.

## 7. Progression and difficulty

The order of the six tenants is a chain of lessons, each one overturning the last:

| Tenant | What it teaches |
|---|---|
| Tí | The base rule: ghosts do nothing, the electricity bill is what's scary |
| Miss Hạnh | Calling in the landlady on purpose |
| Master Bảy | Reverses the base rule: someone who really is afraid of ghosts |
| Khoa and My | Players must create the moments when someone is watching |
| Long | Mixes both through a camera that switches on and off |
| Old Mrs. Bền | Reuses the same actions for the opposite purpose |

### Balancing the difficulty

Difficulty was measured with an automated test player, 40 nights of each play style per tenant. The goal: understanding the rules always wins, and sticking to a single approach never does.

| Tenant | Random clicks | Ghostly tricks only | Everyday tricks only | Understands the rules |
|---|---|---|---|---|
| Tí | 23% | 0% | 0% | 100%, about 81 seconds |
| Miss Hạnh | 15% | 0% | 0% | 100%, about 82 seconds |
| Master Bảy | 28% | 0% | 0% | 100%, about 70 seconds |
| Khoa and My | 38% | 0% | 0% | 100%, about 78 seconds |
| Long | 28% | 0% | 0% | 100%, about 68 seconds |
| Old Mrs. Bền | 30% | 0% | 0% | 100%, about 60 seconds |

The two 0% columns show that winning takes both groups of tricks and good timing. A night lasts 175 seconds, more than twice what is needed once the rules are understood, so new players have plenty of room for trial and error.

## 8. Art and audio

### 8.1 Visual rules

- A paper-cut theatre: characters are layers of paper with bright edges and drop shadows.
- The room has patterned cement tiles, plaster peeling off the brick, and the ghost's tally marks scratched on the wall.
- The ghost stands out through light, not gore: the jade glow is reserved for the ghost and the objects it can touch.

### 8.2 The intent of each tenant

Each tenant changes the wall colour and the furniture, so one look tells you which level you are in. In Mrs. Bền's level alone, the glow on objects turns from jade to warm gold: the same objects, touched by the ghost with a different intent.

### 8.3 Audio

The sound is on the side of everyday life: the spinning meter, the dripping tap, the landlady's calculator. Characters babble along with the exact syllables and tones of their lines, each at their own pitch.

## 9. Player guidance

| When | What the game does |
|---|---|
| First tenant | No separate tutorial; Tí is unmoved by ghostly tricks, which is enough to make players change direction |
| First hit or miss | The ghost says it out loud: "Huh… he's not scared of me?" |
| First time someone looks in | The ghost mentions once that this is the best moment for mischief |
| On losing | The game checks what the player hasn't tried and says exactly that, such as never having rung the phone |
| At all times | Hovering over an object shows the trick's name |

## 10. Controls and UI

| Action | Mouse | Touch |
|---|---|---|
| See a trick's name | Hover over the object | – |
| Play a trick | Click the object | Tap the object |

On screen: three ghost flames, the "Ready to move out" bar, the clock until dawn, and the tenant's line and expression. The Ghost's Notebook can be opened on the tenant select screen and at the end of each night, and is saved between sessions.

## 11. Scope

| | Playable demo |
|---|---|
| Tenants | 6 |
| Tricks | 12 (5 ghostly, 7 everyday) |
| Disasters | 57 |
| People looking in | Mum's video call, the boss's call, the landlady, the livestream, and situations specific to each tenant |
| Platform | Desktop and phone browsers |

## 12. Glossary

| Term | Meaning |
|---|---|
| Trick | Something the ghost does with an object in the room |
| Ghost flame | What the ghost spends on tricks; 3 at most |
| "Ready to move out" bar | If it fills before dawn, the tenant leaves |
| Onlooker | Someone outside who can see into the room: through a call, a livestream or a knock on the door |
| Disaster | The comic scene that plays when the right trick happens in front of an onlooker |
| Ghost's Notebook | Records the disasters found; decides the star rating |
