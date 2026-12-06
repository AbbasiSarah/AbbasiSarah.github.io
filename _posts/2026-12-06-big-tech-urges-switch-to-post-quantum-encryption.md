---
layout: post
title: "Eight tech giants, including OpenAI, Anthropic and Google, urge everyone to switch to quantum-safe encryption"
summary: "After AI models found new weaknesses in encryption math, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle backed a US government call to move to post-quantum cryptography as soon as possible."
topic: Cybersecurity
---

Every time you log in, pay online or send a message, **encryption** scrambles your data so only the right person can read it. That protection rests on math problems that are very hard to solve. This week, some of the biggest AI companies in the world said it is time to upgrade that math, and soon.

## What happened

On **Wednesday, 2 December 2026**, **eight companies** published a rare joint statement: **Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle**. They said they strongly support **US government guidance** asking organizations to move to the **post-quantum cryptography (PQC)** standards from **NIST**, the US standards agency, and to **speed up the move as soon as possible**.

**Post-quantum cryptography** means new encryption methods designed to stay safe even against future **quantum computers**, which could break today's common methods like **RSA**.

The same day, the **NSA** said leading AI companies had disclosed **"recent discoveries that impact the security"** of some encryption in use today. According to AP, this followed Anthropic's announcement that its models found a **new theoretical method** for attacking encryption math. Anthropic says it **can't be used for real attacks today**. OfficeChai reports that the work targets **ML-KEM and ML-DSA**, NIST's main new standards, but only works on key sizes **far larger than anyone actually uses**.

## Why it matters

Officials were careful to say there is **no emergency**. A joint statement from the NSA, CISA and the White House cyber office said these AI advances **do not yet pose an immediate, widespread threat**. The UK government also said there is no imminent risk to everyday encryption.

So why the rush? Two reasons:

- **"Harvest now, decrypt later."** The NSA warned that attackers are **already collecting encrypted data** to unlock once they have the tools.
- **AI is speeding up research.** A University of Surrey expert told AP that progress may be moving faster than expected.

Cloudflare CEO **Matthew Prince** put it simply: **"Do not ignore this. Do not underestimate it."**

Governments already have goals: US and UK officials want quantum-safe encryption **by the start of 2031**, and the EU aims to protect high-risk systems **by the end of 2030**. OfficeChai reports that **Google and Cloudflare** have moved their own targets to **2029**.

## What we can learn

1. **Your data is not broken today.** Keep using HTTPS, strong passwords and two-factor login as normal.
2. **Learn the new names.** **ML-KEM** (for sharing secret keys) and **ML-DSA** (for digital signatures) will soon be as common as RSA in security courses and job interviews.
3. **Build "crypto agility".** In your projects, don't hard-code one encryption method everywhere. Use well-maintained libraries so you can swap algorithms later.
4. **AI cuts both ways.** The same tools that write code can now find weak spots in math, which makes careful, responsible disclosure more important than ever.

---

**Sources:** [AP via WFSB](https://www.wfsb.com/2026/12/03/tech-companies-back-us-call-upgrade-encryption-systems-cybersecurity-fears-mount/?outputType=amp) · [OpenAI](https://openai.com/index/joint-statement-post-quantum-cryptography/) · [OfficeChai](https://officechai.com/ai/anthropic-openai-google-microsoft-apple-amazon-cloudflare-and-oracle-back-us-government-call-to-accelerate-post-quantum-cryptography-migration/)
