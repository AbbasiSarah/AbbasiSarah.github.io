---
layout: post
title: "A hacker stole code from Google's Gemini 4 models over Christmas, and Anthropic was targeted too"
summary: "Google says an attacker used a weakness involving an employee's login to copy code from two Gemini 4 models on 24 and 25 December, and Reuters reports Anthropic blocked similar break-in attempts."
topic: Cybersecurity
---

Most of us spent Christmas offline. Someone else spent it inside one of Google's AI testing systems. This week Google admitted that an attacker copied code from two of its newest AI models, and it looks like Google was not the only AI company being knocked on.

## What happened

On **Tuesday, 29 December 2026**, Google published a blog post written by two of its top security leaders, **Heather Adkins and Chris Betz**. They said an attacker took **"copies of code"** from versions of **Gemini 4 Hydrogen** and **Gemini 4 Carbon**, two models that ordinary users and developers can already use.

The key facts Google shared:

1. The break-in happened on **24 and 25 December 2026**.
2. The attacker got in through **a weakness involving an employee credential** (a login, such as a password or access key) and reached **a separate cloud testing environment** where Gemini models are tested.
3. Google says it has **blocked the access** and sees **no signs of model tampering, insider help, or access to customer, user or training data**.
4. It has seen **no sign the attacker reached other models**, including unreleased ones, and is **working with law enforcement** to find who did it.

Alphabet, Google's parent company, also reported the incident to the US **SEC** (the regulator that watches companies listed on the stock market) under its rules for **material cybersecurity incidents**, meaning serious enough that investors should know.

Then on **30 December**, **Reuters** reported, citing a source, that **Anthropic**, the maker of Claude, **detected and stopped similar break-in attempts** around the same time. The source said Anthropic has **no sign anything was stolen**. Reuters could not confirm whether the same attacker was behind both.

## Why it matters

- **This may be a first.** Reuters says experts call it the **first disclosed theft of AI technology** from a major Silicon Valley company.
- **The big unknown is the "weights".** **Model weights** are the billions of learned numbers that make an AI model work; with them, someone could run the model and strip out its safety rules. Google has **not said** whether any weights were taken. Fortune notes some people online are speculating they were, but that is **unconfirmed**. Helen Toner, a Georgetown AI policy researcher, wrote that if weights were stolen, "that's very bad news."
- **AI labs are now targets.** Google says it has seen many attempts to copy or **distil** (train a cheaper model by copying another model's answers) AI models from Google **and other AI companies**. Reuters also notes that French AI company **Mistral** recently reported a security incident in its testing systems.
- **No one has been named.** Google has not said who it suspects, so be careful with posts claiming to know.

## What we can learn

1. **One login can open a big door.** Even Google was hurt by a credential problem. Use a password manager and turn on **two-factor login** everywhere.
2. **Test systems need real security.** Students often leave practice projects with open keys or weak passwords. Treat every environment as if it were live.
3. **Never put API keys in your code or GitHub repo.** Store them in environment variables and rotate them if they leak.
4. **Watch the follow-up.** Whether the weights were taken will decide how serious this really is. Wait for official updates before sharing rumours.

---

**Sources:** [Google blog](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) · [Reuters via WSAU](https://wsau.com/2026/12/30/exclusive-anthropic-saw-unsuccessful-hacking-attempts-around-same-time-as-google-ai-breach-source-says) · [Fortune](https://fortune.com/2026/12/30/code-for-powerful-google-gemini-ai-models-stolen-in-christmas-cyberattack/) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/) · [The Next Web](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach)
