# Luật Hoạt Hình (Cartoon Rules)

**Game Design Document** · December 2026

Author: Tuấn (TuanNor), Game Designer

Playable demo: [tuannor.github.io/luat-hoat-hinh](https://tuannor.github.io/luat-hoat-hinh/)

![The guard standing in mid-air above the broken bridge, because he hasn't looked down yet.](img/bia.jpg)

## 1. Summary

- **What it is:** a third-person 3D mischief game in the spirit of Goat Simulator, except that the world runs on cartoon rules instead of physics. You are a naughty kid, and the neighbourhood guard can never quite catch you.
- **What the player does:** paints tunnels and holes on walls and on the ground, leads the guard through traps, then points at just the right moment so that he looks down and falls.
- **Core challenge:** every rule follows from one sentence, "what you don't know can't get you". Players must work out who knows what, themselves included.
- **Playable demo:** one neighbourhood, 8 pranks, about 10–15 minutes, runs in a desktop browser.
- **Target platform:** PC, single player. Made for Global Game Jam 2027.

## 2. Introduction

| Item | Details |
|---|---|
| Genre | Free-form mischief, puzzles built on non-physical rules |
| View | 3D, third person; the camera is what the character sees |
| Platform | PC (the playable demo runs in the browser) |
| Target audience | Game jam judges, who play each game for 3–5 minutes; people who like funny games with strange rules |
| Session length | 10–15 minutes for all 8 pranks |
| Reference games | *Goat Simulator* (a prank list in a small open world), *Superliminal* and *Viewfinder* (point of view changes the world) |

**Inspiration.** There are many physics games and very few "non-physics" ones, because players have no ready intuition for a world that ignores physics. Cartoon rules are the exception: everyone has known them since childhood. A character who runs off a cliff keeps floating until they look down; paint a tunnel on a rock face and the pursuer runs straight through it, while the painter smacks into it. The game gathers those familiar gags into one consistent set of rules.

### Player Fantasy

You **beat the guard with the rules of cartoons themselves**. You step off the edge of a roof and keep standing, holding the camera level so it doesn't dip; you paint a tunnel on a wall and watch him charge through; and now and then you run headfirst into your own painting.

## 3. Design pillars

| Pillar | What it means | Test for any new feature |
|---|---|---|
| **Eyes are the law** | What you see or don't see decides the world | Every prank must need deliberate use of the camera |
| **Who knows what** | Knowing or not knowing splits the world into two camps; you and the guard follow the same rules | The player can explain why he got through and they couldn't |
| **Failing is funny too** | Mistakes aren't punished; they add another scene to laugh at | If a failure annoys players without making them laugh, fix it |

**Not in this game:** pushing or throwing physics; health or death; a countdown for the level; freehand drawing with the mouse (only ready-made stencils).

## 4. Core loop

```
 Pick a prank ──► Find a spot for the trap ──► Paint while he isn't looking ──► Taunt him into chasing ──► Point ──► He falls, prank ticked off
       ▲                                                                                                                         │
       └────────────────────────────────────────── pick the next prank, in any order ◄───────────────────────────────────────────┘
```

| Step | What the player does | What the player feels |
|---|---|---|
| Pick a prank | Reads the list of 8 pranks and looks around for a good spot | Curious |
| Set the trap | Paints while the guard's back is turned, or picks an existing gap | Tense, afraid of being seen |
| Taunt | Taunts the guard into a chase and leads him through the trap with the camera level | Nervous and laughing |
| Point | Points down while he is floating | Thrilled |
| Tick it off | He goes splat, climbs back up, and the prank is ticked off | Ready for the next one |

There is no game over: when you are caught, the guard carries you by the collar back to the top of the street, which costs about 8 seconds.

## 5. Features and pillars

| Feature | Pillar served | Why |
|---|---|---|
| If you don't look down, you don't fall | Eyes are the law | The camera becomes a tool, not just a view |
| Pointing | Eyes are the law | Makes someone else look down, turning the rule on an opponent |
| Paintings are real to those who don't know | Who knows what | One painting gives two people two results |
| Forgetting after 10 seconds | Who knows what | Players can turn themselves into "someone who doesn't know" |
| The guard follows the same rules as you | Who knows what | You win by understanding what he knows, not because he is stupid |
| Nobody dies, no game over | Failing is funny too | Falling, crashing and being caught are all just gags |
| A list of 8 pranks | All three | Each prank teaches or bends a rule, so no separate tutorial is needed |

## 6. Systems

### 6.1 Rule 1: If you don't look down, you don't fall

If you stand over a gap and don't see it, you don't fall. The character falls when there is a gap underfoot **and** the point 1 m below the feet is inside the frame and not hidden by anything.

| Parameter | Value |
|---|---|
| Camera | Fixed 3 m behind, 1.5 m above the feet, 60° vertical field of view |
| Pitch | Level or tilted down to about 10°, the point below the feet isn't visible; maximum tilt is 25°, so players can still look down on purpose |
| Pause before falling | 0.5 seconds: the character looks down, eyes widen, a "boing" plays. Tilt the camera back up in time and you don't fall |
| Warning | While you stand over a gap, a red eye appears at the bottom centre of the screen |
| Walking on air | Same speed as on the ground, jumping allowed |

The camera position is locked because this is the most important rule: players must be able to predict exactly when they will "see" what's under their feet. The half-second pause and the red eye exist because an unfair fall caused by a slip of the hand is the quickest way to annoy a player.

### 6.2 Rule 2: Paintings are real to those who don't know

| Who | What the painting is to them |
|---|---|
| **Those who know**: the painter, and anyone who saw it being painted | Just paint: they crash into the tunnel, and stand on the hole as on normal ground |
| **Those who don't know** | The real thing: they run through the tunnel and come out on the other side of the wall; the hole is a real gap |

A painted hole also follows rule 1: someone who doesn't know and walks over it without looking down floats above it, and falls only when pointed at or when they look down themselves.

| Parameter | Value |
|---|---|
| Stencils | Tunnel (only on thin walls with open space behind), hole (on the ground). A door is used only in the final scene |
| Painting time | 1.5 seconds. Anyone who sees at least 1 of the painting's 5 points (4 corners and the centre) at any moment in those 1.5 seconds "knows" |
| Paint cans | 3 cans, 1 per painting, refilled at the paint shop. 3 paintings at most at a time; painting a 4th makes the oldest fade |
| Limits | A stencil can't be placed where someone is standing |

### 6.3 Rule 3: Forgetting after 10 seconds

If you don't see a painting for 10 seconds in a row, you forget that it's a painting and become "someone who doesn't know". Looking at it again partway resets the clock to 0.

| Parameter | Value |
|---|---|
| "Not seeing it", for you | The painting is out of frame, or all 5 of its points are hidden by other objects |
| "Not seeing it", for the guard | The painting is outside his 90° vision cone, 15 m long, or fully hidden |
| After forgetting | The painting is real to that person until they see it being painted again. If you are standing on your own hole when you forget, it becomes a real gap, under rule 1 |
| Display | Each painting has an icon in the left corner with a 10-second ring; on forgetting, the icon turns yellow with a "click" |

Forgetting is invisible, so players need to see the clock to plan around it.

### 6.4 Rule 4: Nobody dies

| Situation | What happens |
|---|---|
| Falling | You hit the ground, flat as a pancake for 1.5 seconds, then dust yourself off and get up. Every drop in the neighbourhood is shallow and lands on the path below |
| Crashing into a painting | You bounce back 1 m, with stars circling your head for 1 second |
| Being caught | The guard carries you by the collar to the top of the street, about 8 seconds |

### 6.5 The guard

| State | Behaviour |
|---|---|
| Patrol | Follows a fixed route at 3 m/s with a 90° vision cone, 15 m long |
| Chase | When he sees mischief or is taunted: 6 m/s. You run at 6.5 m/s, so there is always a way out |
| Lost you | After 5 seconds without seeing you, he scratches his head for 2 seconds and goes back on patrol. Time spent stuck in a trap doesn't count towards those 5 seconds |
| Floating | Under rule 1, he keeps chasing through the air if he hasn't looked down. After standing still for 4 seconds he looks down by himself. If he finishes scratching his head while floating, he looks down before patrolling again |
| Catch | On contact he carries you to the top of the street |

| Pointing | Value |
|---|---|
| Condition | The guard is within 12 m and looking at you |
| Effect | He looks where you point for 2 seconds |
| Cooldown | 3 seconds; can be used while running (0.3-second animation) |

### 6.6 When the four rules meet

| Situation | Result |
|---|---|
| Paint a tunnel while his back is turned, then taunt him into chasing | He runs straight through; if you follow, you hit the wall |
| Paint a tunnel, stay out of sight for 10 seconds, come back | You have forgotten, so you can go through |
| He is floating above the broken bridge and you point | He pauses for 0.5 seconds, then falls into the canal |
| He sees you painting a hole | To him the hole is just paint, and he walks over it as normal |
| He is chasing, falls into the canal and climbs out | The chase continues; it doesn't count as losing you |

## 7. Progression and difficulty

The neighbourhood has four areas, each teaching one rule:

| Area | Content | Rule |
|---|---|---|
| Top of the street | Starting point, paint shop, a long white wall (with an alley behind it) | Painting and forgetting |
| Market street | Stalls, awnings, the guard's patrol route | Trapping the guard |
| The canal | An 8 m wide canal, an old bridge broken in the middle (a 6 m gap), a path along the bottom; the way back up is never more than 15 m from where you land | Walking on air |
| Rooftops and water tower | Roofs 3–6 m apart, the water tower as the highest point in the neighbourhood | Walking on air between roofs |

### Eight pranks

| # | Prank | Requirement | Rule | Expected solution |
|---|---|---|---|---|
| 1 | Walking on air | Cross the canal over the broken bridge | 1 | Keep the camera level. On a first try, many players will look down and fall |
| 2 | Look down, sir | Make him fall into the canal | 1 + pointing | Lead him over the broken bridge, then point from the other side |
| 3 | Headfirst | Crash into your own painting | 2 | Completes itself the first time you run into a tunnel you painted |
| 4 | Whose tunnel? | He runs through a tunnel you painted | 2 | Paint while his back is turned, then taunt him into chasing through it |
| 5 | Forgot already | Go through your own tunnel | 3 | Paint, run around behind the houses for 10 seconds, come back |
| 6 | The hole by the market | He falls into a hole you painted | 2 + pointing | Paint a hole on his route; he floats above it, and falls when you point |
| 7 | Shortcut | Reach the water tower in 30 seconds | 1 | Walk on air between the roofs; the tower is at least 100 m of walking from the start |
| 8 | Combo | He falls for 3 traps in one chase | All 4 | Tunnel, then the broken bridge and pointing, then a hole and pointing |

Pranks are ordered from easy to hard but never locked; players who find their own order feel smarter for it.

### The first 10 minutes

| Minute | Beat | Intensity (1–10) |
|---|---|---|
| 0–1 | Stepping out onto the broken bridge, surprised to be standing | 6 |
| 1–2 | Tilting the camera down, falling, laughing | 8 |
| 2–4 | Pointing for the first time and making him fall | 9 |
| 4–5 | Crashing into your own painting | 7 |
| 5–7 | Understanding how forgetting works, going through your own tunnel | 9 |
| 7–8 | Painting a hole by the market and pointing to make him fall | 8 |
| 8–10 | Leading him through several traps in a row | 10 |

### The final scene

After all 8 pranks the guard sits down, out of breath, and bursts out laughing. He asks for the paint, paints a door on a wall and invites you through. For the 1.5 seconds it takes him, the camera turns away by itself and the player can't turn it back, so you don't see him paint: to you it is a real door. The two of you walk through together. All game long you fooled him with rule 2; at the end he uses the very same rule to open a door for you.

### Test results on the playable demo

The rules were checked automatically: tilting to 9° doesn't cause a fall, 11° does; floating mid-canal and looking down causes a pause and then a fall to the path below; the guard floats above a painted hole and falls when pointed at; the painter crashes into the painting while he passes through; after 9.3 seconds out of sight you still remember, after 10.2 seconds you have forgotten and can go through.

## 8. Art and audio

### 8.1 Visual rules

- A Vietnamese neighbourhood drawn like a classic cartoon: a market street, a canal, tiled roofs, lanterns, trees, a water tower.
- Simple low-poly shapes, flat colours with black outlines, soft shadows.
- Characters have rubber-hose limbs; every fall and crash is exaggerated.

### 8.2 Audio

| Event | Sound |
|---|---|
| Pause before a fall | A rising xylophone |
| Falling | A slide whistle going down |
| Crashing into a painting | A drum "bonk" |
| Forgetting a painting | A soft "click" |
| Music | Brass, xylophone and plucked double bass, accenting movement like an old cartoon; speeds up during a chase |

## 9. Player guidance

The game has no separate tutorial. The prank list does that job:

| When | What the game does |
|---|---|
| On entering the game | The list of 8 pranks appears in the right corner; prank 1 is right next to the broken bridge |
| First time standing over a gap | The red eye appears, with a hint to keep the camera level |
| First crash into your own painting | Shows the line "You know that's a painting!" and points to the forgetting clock |
| Near a spot where a prank can be done | A short contextual hint at the bottom of the screen |
| Holding the right mouse button | The stencil appears faintly where it will be painted, so players can see its position first |

## 10. Controls and UI

| Action | Mouse | Keyboard |
|---|---|---|
| Move, jump | – | WASD, Space |
| Turn the camera | Move the mouse | – |
| Paint | Hold right button to show the stencil, left click to paint | 1/2 to switch stencils |
| Taunt the guard | – | Q |
| Point down | – | E |

On screen: the prank list (right corner), painting icons with forgetting rings (left corner), the number of paint cans, and the red eye while you stand over a gap.

## 11. Scope

| | Playable demo | Full jam version |
|---|---|---|
| Neighbourhood | 1 map, 4 areas | Unchanged |
| Pranks | 8 | 8 |
| Stencils | Tunnel, hole; a door in the final scene | Adds a bridge, and the door for players to use |
| Effects | Basic squash and stretch | Full squash-and-stretch animation for every fall and crash |
| Out of scope | Freehand drawing, multiple pursuers, multiple neighbourhoods, two players | Same as the demo |
| Platform | Desktop browser | PC, built in Unity |

## 12. Glossary

| Term | Meaning |
|---|---|
| Someone who knows | The painter, or anyone who saw the painting being made; to them it is just paint |
| Someone who doesn't know | Someone who never saw it being painted, or who has forgotten; to them the painting is real |
| Gap | A place with no ground underfoot: the broken bridge, the space between two roofs, a painted hole |
| Floating | Standing or walking over a gap without having looked down |
| Pause | The half second between seeing the gap and falling; look up in time and you don't fall |
| Pointing | The action that makes the guard look where you point for 2 seconds |
| Forgetting clock | The 10-second ring around each painting's icon |
| Prank | One entry in the list of 8 things to do |
