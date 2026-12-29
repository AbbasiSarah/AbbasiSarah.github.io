---
layout: post
title: "Google stops Gemini from helping break encryption, the third big AI lab to do so"
summary: "Google DeepMind added safeguards so its newest Gemini models refuse to help crack widely used encryption, making it the third big AI lab this month to draw that line."
topic: Cybersecurity
---

Every time you log in to your bank, send a WhatsApp message or buy something online, **encryption** keeps your data private. Encryption means scrambling information so only the right person can unscramble it. This month, the biggest AI labs decided their models are getting too good at the maths behind it, and Google is the latest to put up a fence.

## What happened

On **Sunday, 27 December 2026**, **Google DeepMind** said it had started rolling out new safeguards on its latest models, **Gemini Carbon and Neon**. The models will now refuse requests that try to:

1. **Break widely used encryption schemes**, the kind that protect the internet today.
2. **Weaken the maths that encryption relies on**, called "hardness assumptions" (problems believed to be too hard for any computer to solve quickly).
3. Make progress on certain deep computer-science questions in ways that **could affect encryption**.

Google said it made the change **after discussions with defenders and the US government**. In its own words, AI is "rapidly accelerating the risk of breaking widely used cryptography."

Google is not alone. **Anthropic** banned similar uses of Claude on **8 December**, and **OpenAI** followed on **17 December**. Both companies said their researchers had **separately found weaknesses** while testing unreleased models, but that these posed **no immediate threat to the public**.

## What is still allowed

This is not a ban on learning about security. Google says Gemini will keep supporting:

- **Defensive security work**, like security reviews and protecting software with cryptographic libraries.
- **Moving code to post-quantum cryptography** (new encryption designed to survive future quantum computers).
- **Studying cryptography** from textbooks, and creating and checking maths proofs.

Google admits some normal requests may be **refused by mistake** and says it is working to reduce these "false positives".

## Why it matters

- **AI is now strong enough to worry the people who guard our data.** Three rival labs agreeing on the same limit within three weeks is unusual.
- **Quantum computers raise the stakes.** Google pointed to concerns that AI could help design faster quantum programs. The Hacker News reports that deadlines for switching to post-quantum encryption are being pulled forward, to **as early as 2027**.
- **Some details are still unclear.** Digital Trends noticed that a preview of Google's usage policy dated **5 January** did not yet mention cryptography, and Google has not said what happens to people who break the rule. Some researchers also worry these limits could block honest defensive testing.

## What we can learn

1. **Your AI assistant has a rulebook.** If a security or maths request gets refused, check the company's usage policy before assuming the tool is broken.
2. **Learn post-quantum basics now.** If you want a career in cybersecurity, understanding the new NIST post-quantum standards is a skill employers will need soon.
3. **Do not panic about your passwords.** The companies say there is no immediate, widespread threat. Keep using strong passwords and two-factor login.
4. **Responsible AI is a team effort.** When labs find a risky ability, sharing it with defenders before releasing it is a pattern worth copying.

---

**Sources:** [The Hacker News](https://thehackernews.com/2026/12/google-bans-use-of-gemini-to-crack.html) · [Digital Trends](https://www.digitaltrends.com/computing/google-banned-its-ai-from-cracking-codes/) · [Yahoo Finance](https://finance.yahoo.com/technology/article/google-follows-anthropic-in-blocking-ai-from-breaking-widely-used-cryptography-141222884.html)
