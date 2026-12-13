---
layout: post
title: "OpenAI finally shares how much electricity and water one ChatGPT question uses"
summary: "A new OpenAI report says a typical ChatGPT question uses about 0.33 watt-hours of electricity and a sesame-seed-sized drop of cooling water, but heavy coding and agent tasks use many times more."
topic: AI industry
---

"Is AI bad for the planet?" is one of the most common questions I hear from students. Until now, most answers were guesses. This week, **OpenAI published its own numbers** for how much electricity and water a single ChatGPT question uses.

## What happened

On **9 December 2026**, OpenAI released a report called **"Inference Water and Energy Use."** *Inference* means running a trained model to answer you, as opposed to *training* it in the first place. The study looked at **ChatGPT and Codex** questions (text, images and audio) sampled in **July 2026**.

The headline numbers for one question, as reported by Interesting Engineering, Good Morning America and Smart Water Magazine:

- **Typical (median) question: 0.33 Wh of electricity.** That's roughly **15 seconds of watching TV**.
- **Average question: 2.9 Wh**, nearly **nine times** the typical one.
- **Cooling water at the data centre: 0.002 mL** for a typical question, about the size of a **sesame seed**. The average is **0.97 mL**.
- **Water used to generate the electricity** (at power plants, US sites only): about **0.91 mL** typical and **11 mL** average.

OpenAI also said that between **March and July 2026**, average electricity per question **fell 27%** and average on-site water **fell about 49%**, mostly thanks to **software improvements**.

## Why the average is so much bigger

A **median** is the middle value: half of questions use less, half use more. An **average** gets pulled up by a few huge jobs. Short chats are cheap, but **long coding tasks, web searches, images and AI agents** working through many steps use far more. As OpenAI put it, as reported by GMA: "If you're overhauling code, you're going to use far more resources."

## Things to keep in mind

This is a useful first step, but it is **not the full picture**:

- It covered only about **a quarter of OpenAI's computing capacity**, for **one month**.
- It **leaves out training**, building data centres and making chips.
- It doesn't show how any data centre affects **a local community's water or power**, because OpenAI rents much of its capacity.
- OpenAI did **not** share company-wide totals, and outside experts did not get the raw data.

Researcher **Shaolei Ren** of UC Riverside called the efficiency gain impressive, but warned about the **Jevons paradox**: when something gets cheaper, people often use so much more of it that total use still goes up.

## What we can learn

1. **Median vs average matters.** One number can tell very different stories. Always ask which one you are seeing.
2. **Your prompts have a cost.** A quick question is tiny, but running long agent jobs again and again adds up. Use the right-sized tool.
3. **Software efficiency is green work.** Most of the savings came from better code, which is a real job developers can do.
4. **Read the limits section.** What a report leaves out is often as important as what it includes.

---

**Sources:** [Interesting Engineering](https://interestingengineering.com/ai-robotics/openai-chatgpt-energy-data-center-water-consumption) · [Good Morning America](https://www.goodmorningamerica.com/news/story/energy-water-chatgpt-answer-openai-depends-heavily-request-138820788) · [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/openai-says-generating-the-power-for-a-chatgpt-query-at-us-data-centres-used-a-median-of-0-91-millilitres-of-water-and-an-average-of-11) · [Let's Data Science](https://letsdatascience.com/news/openai-publishes-per-query-chatgpt-and-codex-energy-and-wate-24687bf9)
