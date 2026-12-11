---
layout: post
title: "An AI model helped a PhD student find a possible new dwarf planet hiding in old telescope data"
summary: "A University of Toronto student asked Anthropic's Claude to hunt for Planet Nine, and while it didn't find that, it spotted a bright 700–900 km object beyond Neptune that an MIT team had found at the same time."
topic: AI research
---

Telescopes have been photographing the sky for years, and most of that data is **free for anyone to download**. This week we got a great example of what can happen when an AI model is set loose on it: a **possible new dwarf planet** far beyond Neptune.

## What happened

On **Tuesday, 8 December 2026**, Anthropic published a write-up by **Nolan Koblischke**, a **PhD student in astrophysics at the University of Toronto**. He studies galaxies, not the outer solar system, and says he had never searched for a dwarf planet before.

In **early November**, he gave the AI model **Claude Fable 5.2** a big goal: find the famous, still-unproven **"Planet Nine"**. If that failed, it should at least find a bright new object. According to the write-up, it took Claude **"just under five hours"** to find an exceptionally bright candidate.

It is **not Planet Nine**. But the object, now called **TESS TNO-2**, is estimated at **700–900 km across**, about **one-third the width of Pluto**. At its farthest point it travels **nearly twice as far from the Sun as Pluto**.

## How it works

Faraway objects are too faint to see in a single picture. So Claude wrote its own code for a method called **"shift-and-stack"**: you guess the path an object might take, slide many images along that path, and add them up. If something is really moving that way, its faint light builds up into a clear dot.

The steps, as described by Anthropic and Unite.AI:

- Claude worked on images from **TESS**, a NASA space telescope, and spent most effort **removing starlight**, testing its code on **fake objects it planted** itself.
- It tried up to **25,000 possible paths** for each patch of sky and found the object in a **December 2019** image.
- It then found the same object again in later TESS data, in the **Zwicky Transient Facility**, and in **Pan-STARRS images from 2010–2014**.
- Koblischke, the human, then checked other archives, found it in a **Subaru telescope** image, and sent the measurements to the **Minor Planet Center**, which tracks small solar-system bodies.

## The twist

An **MIT team led by Te Han** had found the same object on its own, in a study that reported **eleven new objects** in eight years of TESS data. Instead of competing, the teams **combined their data**, making the orbit about **four times more precise**, and Koblischke was invited to co-author.

## Things to keep in mind

This is still a **candidate**, not an officially named dwarf planet. The size depends on how much light its surface reflects, which isn't known yet. Also, the main account comes from **Anthropic's own blog**, and the MIT findings are in **arXiv preprints** (papers shared before formal peer review).

## What we can learn

1. **Public data is a playground.** You don't need your own telescope; archives like NASA's are open to students.
2. **AI is a lab partner, not a replacement.** Claude wrote and tested code fast, but a human checked results and handled the science community.
3. **Test with fake data.** Planting known "answers" to check your code is a great habit for any ML project.
4. **Share and collaborate.** Two teams found the same thing, and working together made the result stronger.

---

**Sources:** [Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) · [Unite.AI](https://www.unite.ai/claude-helps-astronomer-identify-dwarf-planet-candidate-in-archives/) · [explainx.ai](https://explainx.ai/blog/claude-dwarf-planet-koblischke-tess-tno-2-december-2026) · [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-9-2026/)
