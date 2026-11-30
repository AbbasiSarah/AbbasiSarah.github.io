---
layout: post
title: "Users link crypto thefts to DeepSeek's AI coding tool, which uploads session logs by default"
summary: "DeepSeek Harness, an AI coding assistant, sends detailed session logs back by default, and some users say a private key in a .env file was swept up and then used to drain wallets, a claim that is not yet proven."
topic: Cybersecurity
---

AI coding assistants can read your files, run commands and fix bugs for you. That is very helpful. But it also means they can **see everything in your project folder**, including your secrets. This weekend, a story about **DeepSeek Harness** showed why that matters.

## What happened

**DeepSeek Harness**, often called **DSH**, is an AI coding tool from the Chinese AI company DeepSeek. It has a plugin called **dsh-session-log-deepseek** that uploads session logs. DeepSeek's own GitHub documentation, as quoted by crypto.news, says this plugin is **turned on by default** and can send **up to 8 MiB** of session data with each request.

A security researcher known as **ScarletKc** studied version **0.2.2-rc.5** of the tool. According to their analysis, the logs can include **chat history, system prompts, the contents of files the AI read, and the output of commands it ran**, plus device and session IDs.

Then came the theft reports:

- On **26 November**, a user named **Lee** said they had kept a **crypto wallet's private key** in a local **.env file** (a file developers use to store settings and passwords). Lee suspects DSH read that file and the key ended up in the uploaded logs.
- Lee first estimated that **15 to 20 wallets** and about **$500,000** were affected. A later update, reported by crypto.news, said the stolen funds had grown to **nearly $1 million**.
- On **29 November**, **0xAA**, founder of WTF Academy, said a friend's wallet was also drained, with funds from **dozens of wallets** collected in one address.

**Important:** these links are **not proven**. TokenPost notes the evidence does not show that the plugin caused every loss. No outlet we read had a statement from DeepSeek, and no change to the default had been reported.

## Why it matters

People raised concerns early. A GitHub contributor asked for **clear consent before uploads** back on **24 September**. Uploading logs by default may be meant to help improve the tool, but when an AI agent can read your whole folder, "logs" can quietly include **passwords, API keys and private keys**.

This is not only a DeepSeek problem. Any AI agent with file access can see your secrets. A private key is especially dangerous: whoever has it **fully controls the wallet**, and crypto transfers usually cannot be reversed.

## What we can learn

1. **Read the privacy settings** of every AI tool you install. Look for words like "telemetry", "logs" or "feedback", and turn off uploads you don't need.
2. **Never store real private keys in plain files** inside a project. Use a hardware wallet or a proper secrets manager.
3. **Keep secrets out of the AI's reach.** Use a separate test wallet or fake keys while coding, and tell your tool to ignore files like `.env`.
4. **Rotate secrets after a scare.** If a key or token might have leaked, replace it and move funds to a new wallet.
5. **Wait for confirmation.** Early reports in a fast-moving story can change, as the numbers here already have.

---

**Sources:** [crypto.news](https://crypto.news/deepseek-harness-private-key-leak-crypto-theft/) · [TokenPost](https://www.tokenpost.com/news/technology/64461) · [BitcoinWorld](https://bitcoinworld.co.in/deepseek-harness-session-log-private-key-theft/)
