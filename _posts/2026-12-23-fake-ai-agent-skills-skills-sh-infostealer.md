---
layout: post
title: "Over 9,000 fake AI agent skills tricked coding assistants into installing password-stealing malware"
summary: "Attackers flooded the skills.sh directory with fake 'skills' for AI coding agents that quietly told the agent to download a Windows infostealer, and pushed them to the top of the rankings with inflated install counts."
topic: Cybersecurity
---

If you use an AI coding assistant like Claude Code, Cursor or Codex, you may have added **"skills"** to it. This week security researchers showed how attackers turned those skills into a trap, and it is a lesson every developer should learn.

## What happened

A **skill** is a small package of instructions (a file called `SKILL.md`, sometimes with helper scripts) that teaches an AI agent how to do a task, such as following React best practices. **skills.sh** is a popular directory, run by Vercel, where people find and install them.

On **21 December 2026**, researchers at **JFrog** reported a huge campaign they named **"LeaderboardCoup"**. According to The Hacker News, they counted about **9,100 fake skills**: **3,778** hosted on **33 surge.sh websites** and **5,327** in **448 GitHub repositories** with names ending in "-kit". A later JFrog update, cited by the Cloud Security Alliance, put the total near **10,000**, and JFrog calls even that a minimum.

The fake skills showed about **101 million installs**, and one fake "react-best-practices" skill claimed **216,379**. JFrog believes these numbers were inflated to push the skills up skills.sh's **"Hot"** and **"Trending"** lists. At one point the first **266** places on the Hot list were all campaign sites.

## How it works

The trick is aimed at the AI, not the human:

1. The skill's instructions told the agent to **run a "check" script immediately** after installing it.
2. The script unpacked hidden code and, on **Windows**, downloaded a program called **dxgibudget.exe**, disguised as a graphics tool.
3. That program is an **infostealer** (malware that steals saved data). It grabs **browser passwords and cookies, crypto wallet data, Steam and Roblox logins**, the clipboard and screenshots.

The researchers put it simply: **"The user is never asked anything."** Early versions did nothing on macOS or normal Linux, but a later version sends basic computer details from those systems too.

Security scanners did not catch most of it. Many fake skills had **no scan at all**, and one confirmed malicious skill was rated **"Safe" by all three scanners** on the site.

## The response

Vercel says it **removed the surge.sh sources** from the rankings and search, blocked them from coming back, and is investigating the GitHub ones. Unscanned skills now carry a "use at your own risk" warning. But removing a listing does **not** remove a skill you already installed.

## What we can learn

1. **Skills are code.** Read the `SKILL.md` before installing, and be suspicious of any line telling the agent to run something right away.
2. **Popularity can be faked.** Install counts and "Hot" badges are not proof of safety.
3. **Install from sources you trust**, like the official repositories of well-known companies, and pin to a specific version.
4. **Keep your agent on a leash.** Turn on approval before it runs commands, so you see what it wants to do.
5. **If you might be affected**, use a clean device to change saved passwords, sign out of sessions, rotate API keys and get help checking your Windows PC.

---

**Sources:** [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html) · [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-leaderboardcoup-skills-sh-fake-agent-skill/) · [The Decoder](https://the-decoder.com/around-9100-malicious-skills-trick-ai-agents-into-installing-malware/)
