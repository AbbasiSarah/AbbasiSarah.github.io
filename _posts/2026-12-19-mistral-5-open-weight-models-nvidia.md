---
layout: post
title: "Mistral releases Mistral 5 Flash and Nano, free-to-download AI models built with Nvidia"
summary: "French AI company Mistral has shared two new open-weight models that you can download, and an independent test ranks the bigger one as the strongest open model made outside China."
topic: AI research
---

Most famous chatbots are "closed": you can use them, but you can't download them or look inside. **Open-weight** models are different. The company publishes the model's *weights*, the billions of numbers it learned during training, so anyone can download and run it. This week, the French company **Mistral AI** added two new models to that list.

## What happened

On **17 December 2026**, Mistral posted **Mistral 5 Flash** and **Mistral 5 Nano** on **Hugging Face**, a popular website for sharing AI models. Both are labelled **previews**, so Mistral says improvements are still coming.

According to Artificial Analysis, an independent group that tests AI models:

- **Flash** scored **40** on its Intelligence Index, ranking **3rd among open-weight models** and **first among those made outside China**.
- **Nano** scored **36**, ranking 5th. Mistral's previous big model, **Large 4**, scored just **26**.

Mistral says these are its first models **pretrained together with Nvidia**, the chip company. Nvidia's computers did the main training, and Mistral did the final tuning. Mistral nicknames the pair the **"NemoChonks"**.

## How it works

Both models use a design called **mixture of experts (MoE)**. Think of a big team of specialists where only a few work on each word. Flash has **422 billion** parameters in total but uses only about **24 billion** at a time. Nano has **95 billion**, with about **7 billion** active. This makes them faster and cheaper to run than their full size suggests.

Other key facts:

- They can read **text and images** and reply in text.
- They have a **1-million-token context window**, so they can take in very long documents at once.
- Through Mistral's API, Nano costs **$0.105 per million input tokens** and Flash **$0.21**.
- Nano fits on **one high-end Nvidia GPU** (an H100). Flash needs several.

## Things to keep in mind

"Open" doesn't always mean "free for everyone". The models use Mistral's own **modified MIT licence**. Students and small teams can use them, but companies earning over **$1 billion a year**, or businesses selling the model as a hosted service, need a separate licence.

Testers also found weak spots. Flash is **behind DeepSeek's open model at agent-style coding** and uses many tokens per task. MarkTechPost reports it also makes things up more often than **Amazon's Ergo**, which we covered earlier this month.

## What we can learn

1. **Open models are catching up.** A strong model you can study and run yourself is great for learning how AI really works.
2. **Always read the licence.** Before you build a product on a model, check who is allowed to use it and how.
3. **Benchmarks are a starting point.** A high score doesn't mean a model is best for *your* task, so test it on your own examples.
4. **You can practise without a supercomputer.** Try a small open model on Hugging Face or a cheap API to learn prompting and fine-tuning.

---

**Sources:** [Artificial Analysis](https://artificialanalysis.ai/articles/mistral-5-flash-and-nano) · [MarkTechPost](https://www.marktechpost.com/2026/12/18/mistral-5-flash-nano-open-weight-moe/) · [ITdaily](https://itdaily.com/news/software/mistral-5-nano-flash-open-models/) · [MLQ.ai](https://mlq.ai/news/mistral-releases-open-weight-mistral-5-flash-and-nano-with-1m-token-context/)
