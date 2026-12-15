# Passion Project blog: Field Kit

This repository is the development diary for my passion project at Devine (Howest), course "Passion Project Creative Development", 2026–27. It is an Astro site, published on GitHub Pages at https://mievens.github.io/PassionProject/.

I'm Margot Lievens (Mievens). Portfolio: https://mievens.github.io/Portfolio/

## How to work with me (always follow these rules)

**Never commit.** I do all Git work myself. Do not run `git commit`, `git push`, `git merge`, `git rebase`, `git reset`, `git stash`, create or switch branches, or open pull requests, not even when it seems handy. You may only use Git to read, such as `git status`, `git diff` and `git log`. When something is ready to commit, tell me and suggest a commit message, and I'll commit it myself.

**Explain everything you do.** This project is for school and I have to understand and document my own work.

- Before you change something, say in a few sentences what you're going to do and why.
- After you change something, list which files you changed and what changed in each, in plain language.
- When you use something I may not know yet (an Astro feature, a config option, a command), explain briefly what it does.

**Ask my permission first for big changes.** Stop and wait for my yes before you:

- install, update or remove packages
- change `astro.config`, `package.json` or the GitHub Actions workflow
- delete, rename or move files or folders
- change the structure of the site or the design
- change more than a few files at once
- run commands that build, deploy or change things outside the project

Small fixes in one file can be done directly, but still explain them. When in doubt, ask.

## The project

Field Kit (working title) is a wearable naturalist's kit: a cyberdeck with a camera and a watch that work together.

- The cyberdeck (Raspberry Pi 5 + camera) photographs plants, insects and small animals. An image model (BioCLIP 2) runs locally and identifies the species without internet.
- The watch (ESP32-S3 with macro camera and colour sensor) captures close-ups of colours, textures and patterns.
- Every find becomes a specimen card: photo, species, colour, texture, place, date.
- The watch docks into the cyberdeck to charge and send its captures.
- The finds grow into a personal visual archive (my own collected Pinterest) used for visual experiments.

## What the blog must do (from the course briefing)

- A daily development diary. Each post covers, where relevant: resources consulted, feedback received, technologies investigated and benchmarks, difficulties and where I'm stuck, plan for the next step.
- A separate page with the research question: the customer, the core project statement (max 1000 characters) and the deliverables.
- Everything is public on GitHub from the start.

## Site structure

- `/` home: project title, one-line research question, latest posts, (later) showcase video, contact and links.
- `/blog` all posts, newest first, numbered (#01, #02, …) with date.
- `/blog/[slug]` a post, with previous/next links.
- `/research-question` customer, core project statement, deliverables.
- `/planning` milestones per week (can link to the GitHub project board).
- `/notes` sketches, schemes and scans (image grid).
- `/technical-overview` hardware list, wiring, software architecture, data format of the specimen card.

## Content

- Use Astro content collections. Blog posts are Markdown or MDX in `src/content/blog/`.
- File names: `YYYY-MM-DD-short-title.md`.
- Frontmatter for posts:

```yaml
---
number: 1
title: "From forty tabs to one cyberdeck"
description: "One sentence summary."
pubDate: 2026-12-14
heroImage: ""        # optional
tags: ["concept"]    # e.g. concept, hardware, ai, watch, cyberdeck, web, feedback
---
```

- The research question page content lives in `src/content/pages/research-question.md`.
- Posts and pages are written in English.

## Design

The look is based on Field Notes notebooks: a dark cloth-like cover, bright yellow bold titles and thin cream line drawings. The same style is used in my pitch slides.

Colours:

- Charcoal `#2C2B29` (main background)
- Yellow `#F2C230` (titles, small labels, links)
- Cream `#ECE4D1` (body text and drawings)
- Use a yellow page with charcoal text only for a single big moment, such as the research question

Font (Google Fonts): Jost only.

- Titles: Jost 700, uppercase, letter-spacing about 0.05em, yellow
- Small labels, dates and post numbers: Jost 600, small, yellow
- Body text: Jost 400, cream

Drawings:

- Thin line drawings in cream with hatching for shadows, never thick lines. I make or provide them myself; the slide drawings are in `public/drawings/`.
- A subtle paper grain in the background is welcome. Keep it faint so text stays readable.
- No shadows, no rounded "app" cards, no gradients. Separate things with a thin cream line.
- Readable first: comfortable line length, works on mobile.
- No heavy JavaScript. Images optimized with Astro's image component.

## Technical rules

- Use the current Astro version and check the official docs for the current content collection API before writing it.
- Deploy with the official Astro GitHub Pages workflow (`withastro/action`). Set `site: 'https://mievens.github.io'` and `base: '/PassionProject'` in `astro.config`, and make every internal link and asset path respect the base.
- Keep components small and readable. I will extend this blog myself every day.
- Work in small steps. After each step, suggest a clear commit message so I can commit it myself.
