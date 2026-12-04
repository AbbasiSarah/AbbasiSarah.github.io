---
layout: post
title: "Amazon releases Ergo, a free open-weights AI model built for coding agents"
summary: "At AWS re:Invent, Amazon launched Ergo, a large open-weights model for coding and agent tasks that anyone can download and use, while it charges for running it very fast on its own chips."
topic: AI tools
---

Most of the strongest AI models are **closed**: you can use them, but you can't download them. Others are **open-weights**, which means the trained "brain" of the model (its weights, the numbers it learned) is shared so anyone can run it on their own computers. This week, **Amazon** joined the open-weights race with a new model called **Ergo**.

## What happened

On **Tuesday, 1 December 2026**, at its **AWS re:Invent** conference in Las Vegas, Amazon senior vice president **Peter DeSantis** introduced **Amazon Ergo**. It is designed for **software engineering and AI agents**, meaning AI that can plan and finish multi-step jobs like writing, running and fixing code.

Key facts from Amazon and tech press:

- **Size:** about **1.1 trillion parameters**, but only **55 billion are active** for each token. This design is called **mixture-of-experts**: the model has many small "expert" parts and only switches on the ones it needs, which saves time and money.
- **Free to use:** the weights are on **Hugging Face** under the **Amazon Ergo Open-Weights License**, which allows running, fine-tuning and commercial use, as long as you follow Amazon's acceptable use policy.
- **On Amazon Bedrock** (Amazon's cloud AI service) it costs **$1 per million input tokens** and **$3 per million output tokens**, and runs at **over 400 tokens per second**. A token is a small piece of text, roughly part of a word.
- A **turbo mode** reaches **2,200 tokens per second** on Amazon's new **Trainium3SR** chips, but it is only in **limited preview**, with pricing not yet announced.

## Why it matters

GeekWire summed up Amazon's plan as giving away the model and **selling the speed**. Ergo can run elsewhere, but its fastest results depend on Amazon's own chips.

AWS AI chief **Matt Wood** said there "really isn't a competitive, viable U.S. based open weights model" today. Many top open models come from Chinese labs, and some companies worry about **privacy**. TechCrunch points out that firms don't want their prompts and data, which it calls context exhaust, helping AI providers build rival products. Running an open model yourself keeps that data in your hands.

## Things to keep in mind

- Amazon says Ergo leads U.S. open-weights models on the coding tests it reports, but **most claims come from Amazon itself**, and some rely on internal tests outsiders can't check.
- DeSantis admitted Ergo still **trails the newest models** from OpenAI and Anthropic.
- TechCrunch says it is **not yet clear how easy self-hosting will be**, since a model this big needs serious hardware.

## What we can learn

1. **Learn the words.** "Open-weights", "parameters" and "tokens" appear in almost every AI launch now. Knowing them helps you read the news with confidence.
2. **Compare price and speed, not just scores.** For real projects, a cheaper, faster model is often the better choice.
3. **Check benchmarks yourself.** Wait for independent tests before believing any company's numbers.
4. **Read the license.** "Open" models still come with rules about how you can use them.

---

**Sources:** [Amazon](https://www.aboutamazon.com/amazon-ergo) · [TechCrunch](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/) · [GeekWire](https://geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system) · [ITPro](https://www.itpro.com/artificial-intelligence/generative-ai/aws-unveils-amazon-ergo-a-new-open-weight-ai-model-for-agentic-coding-tasks)
