---
title: Inner Square Chess
summary: Master chess endgames.
role: Creator & Maintainer / Open Source
date: 2026-09-25
stack: [Elixir, Phoenix, PostgreSQL]
cover: ./images/innersquare-cover.png
coverAlt: Placeholder preview of the Inner Square endgame trainer.
url: https://innersquare.app/
repo: https://github.com/therealowenrees/chess-endgame-trainer
featured: true
draft: false
---

**Inner Square Chess** - a tool to drill chess endgames

## Built With

Elixir | Phoenix | PostgreSQL

## The Brief

There are plenty of chess tactics websites out there. ChessTempo allows you to do 2 endgame puzzles per day on their free tier. What I wanted to build was an endgame focused puzzle platform that gives a lot away for free.

I built the vast majority of this idea at least one year before I considered a public release. With the improvements made to AI assisted coding, I was able to push forward with an initial release quickly, and stack up a number of features to release later.

## Method

For this application I set myself the challenge of learning the Phoenix Framework. Utilising Elixir and the underlying BEAM VM and Erlang tooling, I was able to implement a swathe of engineering features with little to no external dependencies being pulled in.

There are a lot of engineering techniques in this application, worthy of their own writeup one day. For now I will go over the main points.

- [Lichess.org](https://lichess.org) make their puzzle sets available, allowing me to populate the website with roughtly 13000 puzzles after filtering for piece counts of 7 or fewer, so that they fit within current tablebase.
- [Lichess's API API tablebase endpoint](http://tablebase.lichess.ovh/standard) gives all the relevant tablebase data for a FEN string, up to 7 pieces.
- Users to Inner Square Chess will be rate limited if the Lichess API is hammered by too many requests from my app. To mitigate this I host 3/4/5 piece tablebases on my server (<1 GB), using the tablebase enpoint to query anything beyond that to save on ~17TB of storage costs
- An ETS table is used as a LFU cache for Lichess queries, halving the frequency count every week to eventually evict FEN strings that may have had a burst of popularity but are no longer popular.
- Users and puzzles have ratings based on Glicko ratings. Puzzles start with a rating of 1500 and will eventually have a correct rating after sufficient attempts have been made.

## Moving forward

I have a lot of features planned for this application, including some that will be premium only. This will include advanced heuristics, analysis of your games, deeper insights.

Eventually this application will extend beyond endgames and fill in the training gaps that other chess websites lack.
