---
layout: post
title: "Anthropic releases Claude Opus 5.6 and Sonnet 5.6, with better coding, 3D builds and stricter safeguards"
summary: "Anthropic's new Claude models arrive at the same price as before and can design 3D objects, but some research requests now get passed to older models on purpose."
topic: AI tools
---

New AI models come out almost every week now, but this one matters to a lot of students and developers. On **Monday, 21 December 2026**, Anthropic released two new versions of its Claude chatbot: **Claude Opus 5.6** and **Claude Sonnet 5.6**. They are smarter, the prices did not change, and they come with a new idea about safety that is worth understanding.

## What happened

Anthropic makes two main sizes of Claude. **Opus** is the biggest and most capable. **Sonnet** is a lighter model built for fast, high-volume work.

According to MacRumors and GSM Global News:

- **Sonnet 5.6** is now the **default model for free users**. Paid plans get both models.
- Developers can use them through Anthropic's **API** (a way for your own code to talk to the model) and on **Amazon Web Services, Google Cloud and Microsoft Foundry**.
- Prices stay the same as the 5.5 models: **Opus 5.6 costs $4 per million input tokens and $20 per million output tokens**, and **Sonnet 5.6 costs $2 and $10**. A *token* is a small piece of text, roughly part of a word.
- From **21 December to 3 January**, many paid plans get **up to double the usual usage limits**.

## What's new

Anthropic says Opus 5.6 is better at **coding, checking its own work, reading dense charts and documents, and building websites**. GSM Global News reports it scored **65** on the Artificial Analysis Intelligence Index, a popular test that combines many benchmarks, with Sonnet 5.6 scoring **59**. Most other benchmark numbers come from Anthropic itself, so wait for independent testers before treating them as final.

The fun new feature is **Claude 3D Builds**. You describe an object in words, and Claude designs a **3D model** you can refine and export, for example to send to a 3D printer.

## The safety twist

Here is the unusual part. For a few sensitive research areas, the new models will **pass your request to an older model** instead of answering themselves. You see a notice when this happens.

- On **Opus 5.6**, questions about **training new AI models from scratch** (things like pretraining data, tokenizers and model architectures) go to **Opus 5.5**. Anthropic estimates this affects **fewer than 0.1% of sessions**, and says normal coding, fine-tuning and classic machine learning are not targeted.
- Some **biology** and **cryptography** research is also redirected, and writing hacking exploits is still blocked.

Constellation Research says Anthropic held back Opus 5.6's general release to strengthen its biology protections. Anthropic admits some useful work will get caught too, writing: **"We would rather start too strict."**

## What we can learn

1. **Try the free model.** If you are learning to code, Sonnet 5.6 is now what free users get by default.
2. **Same price, more power.** Costs per task keep falling, which makes AI projects cheaper for students.
3. **Smarter AI comes with more rules.** Expect companies to limit what their strongest models help with.
4. **Check the claims.** Company benchmarks are a starting point. Test the model on your own work.

---

**Sources:** [MacRumors](https://www.macrumors.com/2026/12/21/anthropic-claude-opus-5-6/) · [Constellation Research](https://www.constellationr.com/insights/news/anthropic-launches-claude-opus-56-claude-sonnet-56) · [GSM Global News](https://gsmglobalnews.com/article/d20261221-claude56launch1.html)
