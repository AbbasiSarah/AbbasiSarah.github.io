---
layout: post
title: "Google releases MedGemma 2, a free medical AI model that can use tools and even run on a phone"
summary: "Google's new open MedGemma 2 models can look up patient records, work out clinical scores and cite guidelines, and the small version can run offline on a phone, but Google says they are building blocks for developers, not ready-made doctors."
topic: AI in health
---

Many AI health tools today only **answer questions**. But real clinical work is messier: a nurse or doctor needs to check a patient's record, calculate a risk score and follow hospital rules. This week, **Google** released a model built for exactly that kind of work.

## What happened

On **Thursday, 3 December 2026**, Google released **MedGemma 2**, an **open model** for health AI developers. "Open" here means anyone can download the model and run or adapt it on their own computers. It is built on **Gemma 4**, Google's general open model family, and comes in two sizes:

- **MedGemma 2 26B MoE:** it has **26 billion parameters**, but only **4 billion are active** for each token. This design is called **mixture-of-experts (MoE)**: only the parts of the model needed for a task switch on. Google says it needs about **58 GB of memory**, so it is aimed at hospital servers.
- **MedGemma 2 E4B:** a small "effective 4 billion" model. In a compressed version it needs only **about 4–5 GB**, so it can run **fully offline on phones, tablets and laptops**.

## How it works

The big change is **tool calling**, which means the AI can decide it needs more information and then use an outside tool to get it. According to Google Research, MedGemma 2 can:

1. **Notice missing information** and ask for it.
2. **Write database queries** (in SQL and FHIR, a common standard for health records) to pull data from authorized patient records.
3. **Write Python code** to calculate clinical scores, which developers run in a safe, separate "sandbox" first.
4. **Cite guidelines and medical papers**, so a clinician can check where an answer came from.

On Google's tests, the new models beat plain Gemma 4. For example, the small E4B model scored **56% higher (relative)** on a medical calculation test. Remember, these are **Google's own numbers**, not independent results.

## Why it matters

The first MedGemma, launched in 2025, has passed **10 million downloads** and **more than 1,000 adapted models**, Google says. Groups like **Jacaranda Health** in Tanzania and **AIIMS** in New Delhi have adapted MedGemma for maternal health messages and patient triage. A model that works **without internet** could help clinics with weak connections, which matters a lot in countries like ours.

## Things to keep in mind

Google is clear that MedGemma models are **"not intended to directly inform clinical diagnosis"** without proper testing. Outputs need checking by professionals, and the models are not meant for mental health uses. They are **starting points for developers**, not finished medical products.

## What we can learn

1. **Learn the words.** "Tool calling", "MoE" and "open model" are showing up everywhere in AI news now.
2. **Small models matter.** You don't always need a giant model; an offline 4B model can be the right fit for real-world problems.
3. **Health AI needs humans.** Good health tools keep a doctor or nurse in charge and show their sources.
4. **Try it yourself.** The models are on Hugging Face, so a student project like a guideline-citing study helper is now possible.

---

**Sources:** [Google Blog](https://blog.google/innovation-and-ai/technology/health/medgemma-2/) · [Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/) · [SiliconANGLE](https://siliconangle.com/2026/12/04/google-unveils-medgemma-2-to-power-ai-agents-in-healthcare/) · [Let's Data Science](https://letsdatascience.com/news/google-releases-medgemma-2-open-health-model-with-tool-calli-2b5c7d51)
