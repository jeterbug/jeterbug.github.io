---
title: "What building a browser game with AI taught me about shipping in small steps"
description: "I built a first-person fantasy game that runs in the browser, with an AI coding partner. Here's what a month of near-daily updates taught me about shipping."
---

My day job is project management: planning work, keeping it moving and getting it shipped. This fall I wanted to see what happens when I apply that same discipline to something I've never built before. So I started making a video game.

It's a first-person dark-fantasy game that runs right in the browser. You pick a hero, fight through rooms of monsters with guns, a blade and spells, choose a power-up after each room, and work your way to a boss. No download needed, though you can install it like an app if you want.

I built it with an AI coding partner. I'm not a game developer, so the AI writes most of the code. My part is deciding what the game should be, testing every build and deciding what changes next. That turned out to be a very familiar job.

## From first build to playable in under two weeks

The first saved build is from November 13. It was rough, but it ran. By November 22, the first playtest build was live on this website for other people to try.

That gap is the whole point. Instead of planning the full game up front, I got something playable as early as possible and let real play sessions tell me what to fix next.

## Shipping almost every day

Between November 22 and November 30, the game got updates on seven different days, with more than 70 individual changes. Some were big: a new heavy enemy, a three-phase boss fight, controller support, a shared leaderboard. Most were small: walking about 16% slower so rooms feel less cramped, making one enemy's boulder throw hit 20% softer, fixing a stutter when the first portal opens.

The small ones mattered just as much. A game feels good because of hundreds of little adjustments, and you only find them by playing.

## What carried over from project management

**Keep a public changelog.** Every update goes on a patch notes page, grouped by day and written for players, not developers. It keeps me honest about what actually shipped, and it gives players a reason to come back.

**Let data back up your gut.** The game collects anonymous playtest stats (players can turn this off in settings). When something feels too hard or too easy, I can check whether the numbers agree before I change it.

**Small batches beat big launches.** One change at a time is easier to test, easier to explain and easier to undo. When an update made things worse, rolling it back was simple.

**Keep the original around.** The very first build is still playable from inside the game's settings. It's a good reminder of how far small steps can take you.

## What AI changes, and what it doesn't

The AI made it possible for one person with a day job to build a 3D game in their spare time. It writes code fast, and it can take a request like "make the boss attack from the air in his last phase" and turn it into something I can play and judge the same day.

What it doesn't do is decide what makes the game fun. That still takes someone playing every build, noticing what feels off and choosing what to work on next. In other words, it still takes a project manager.
