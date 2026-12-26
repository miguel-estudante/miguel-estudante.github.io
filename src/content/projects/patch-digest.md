---
title: patch-digest
summary: Collects patch notes and picks out the changes to the champions I play.
cover: ./patch-digest-feed.png
order: 1
color: '#c0a18d'
ending: 'all [C]aught up'
stack: [TypeScript, Fastify, PostgreSQL, Vue]
---

League of Legends patch notes are long, and most of each one is about champions I never pick. patch-digest collects the notes, splits them by champion and puts the ones I play at the top.

![The patch-digest feed, with Kai'Sa's changes at the top of the latest League of Legends patch](./patch-digest-feed.png)

## How it works

A collector reads the official patch notes page and skips any post it already has. It parses each new post with Cheerio into one section per change, with the category and the champion it affects, and stores the sections in PostgreSQL.

A small Fastify API serves the posts to a Vue frontend. The feed shows which of my champions each patch touches. Opening a patch lists their changes first and the rest in the original order.

## Dealing with someone else's HTML

The notes are scraped, so the page can change without warning. The parsing lives in pure functions that I test against saved markup. Each run also records its last success or error per game, which makes a broken scraper easy to spot.

A post and its sections are saved in one transaction, so a failed run never leaves half a patch behind. The frontend sanitises the scraped HTML before showing it.

## Adding more games

League is the only game so far. Each game is an adapter with two functions, one that lists posts and one that splits a post into sections. The database, API and frontend already work with any game that has one.
