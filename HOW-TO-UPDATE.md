# How to update your SheCodesAI site (no coding needed)

Every change is made on github.com in this repository. After you click **Commit changes**,
the site updates by itself within 1-2 minutes.

## Write a new AI Trends post
1. Open the `_posts` folder and click **Add file → Create new file**.
2. Name it like this: `2026-11-20-my-post-title.md` (date first, then words joined by dashes).
3. Paste this at the top, then write your post below it:

```
---
layout: post
title: "Your post title"
summary: "One sentence that appears in the post list."
topic: AI news
---

Your text here. Use ## for a heading, **bold**, and [link text](https://...).
```
4. Click **Commit changes**.

## Add a newsletter issue
1. Open the `_newsletter` folder and click **Add file → Create new file**. Name it like `my-issue-title.md`.
2. Paste this at the top, then write the issue below it:

```
---
title: "Your subject line"
number: 2
date: 2027-01-01
summary: "Plus: three short topics from this issue."
---
```
3. Click **Commit changes**. The newest issue shows on the homepage by itself.

When you have a sign-up page, paste its link in `_config.yml` after `newsletter_url:` and a **Subscribe free** button appears.

## Turn on the Pay button for the guide
1. Copy the product link from Gumroad.
2. In `_config.yml`, paste it after `guide_url:` and check that `guide_price:` matches Gumroad.
3. Click **Commit changes**. The button appears on `/guide/`, with a link under each Learn ML post.

Never upload the guide files here. This repository is public, so anyone could read them for free.

## Add an Instagram Reel
1. On Instagram, open the reel → **...** → **Copy link**.
2. Open `_data/reels.yml`, click the pencil (Edit), and add a new line at the top of the list:
   `- https://www.instagram.com/reel/XXXXXXXXXXX/`
3. Click **Commit changes**.

## Add or edit a project
Open `_data/projects.yml`, click the pencil, copy one project block and change the words.

## Edit the ML Roadmap
Open `_data/roadmap.yml`, click the pencil, and edit the topics, resources or projects.
Keep the same spacing (indentation) as the lines around your change: YAML is picky about spaces.

## Add Code Quest challenges
Open `assets/js/quest-data.js`. Copy one challenge block `{ type: ..., q: ..., ... },` inside a world and edit it.
`answer` is the number of the correct option counting from 0 (options are shuffled automatically when played).
For "bug" challenges, `answer` is the line number counting from 0.

Badges and the certificate are drawn in `assets/js/quest-share.js`. The world names, badge names and icons come from `quest-data.js`, so changing them there updates the images too.

## Add your Fiverr or Upwork link
Open `_config.yml`, click the pencil, and paste your profile link between the quotes after `fiverr:` or `upwork:`.
A "Hire me on Fiverr/Upwork" button then appears on the Hire me page.

## Change your links (Instagram, LinkedIn, email)
Open `_config.yml`, click the pencil, and edit the addresses in quotes.

## Keep it secure
- Turn on two-factor authentication on GitHub (Settings → Password and authentication).
- Never paste passwords, API keys or private information into any file here: everything in this repository is public.
