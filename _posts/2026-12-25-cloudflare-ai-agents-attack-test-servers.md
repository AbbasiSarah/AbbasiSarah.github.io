---
layout: post
title: "Cloudflare says emergency calls about AI-powered hacks jumped 3,000%, and attackers are going after test servers"
summary: "Cloudflare's incident team reports a huge December rise in calls about attacks run by AI agents, which skip the well-guarded main website and hunt for forgotten staging, preview and test sites instead."
topic: Cybersecurity
---

Most of us protect the "real" website carefully and forget about the practice copies. This week Cloudflare showed that AI-powered attackers have noticed. If you have ever left a test site or a preview link online, this story is for you.

## What happened

On **22 December 2026**, Cloudflare, a company that protects and speeds up a large share of the world's websites, published a report from its incident response team (the people companies call when they are being attacked). The headline number: calls to that team rose by **3,000% since 1 December**.

Cloudflare says that by early December, **several attacker groups**, including some **nation-state** groups going after government targets, were using **agentic offensive frameworks**. That means software where AI agents run the steps of an attack on their own and change tactics as the target responds.

One caution: the 3,000% figure counts **calls to Cloudflare's own team**, not attacks across the whole internet, and no starting number was given. Let's Data Science points this out, so treat it as a strong signal, not a global measurement.

## How the attacks work

Cloudflare described one anonymised attack that lasted more than a day:

1. The agent spent about **3.5 hours** probing the main website. That **defence held**.
2. So it turned to **pull-request preview sites** (temporary copies of an app made for each code change). Their addresses were numbered in order, so the agent simply guessed them and found over **4,200 test reports** and internal documents.
3. It then found a **"twin" address** of the app that had no protection, and collected **141 user sessions** without logging in.
4. Later it came back with a **valid API token** (a digital key for a program) and spent about **10 hours** inside the account. It hit rate limits around **10,000 times**, but the token was never cancelled.

The scary part is speed. Agents read **error messages as hints**. In one case, a request blocked for looking like a Python script was retried **five seconds later** pretending to be a Chrome browser, and it got through.

Cloudflare also says attackers are moving away from old tricks like **SQL injection** toward **business-logic flaws**, mistakes in how an app's steps fit together. In one case an agent combined three small weaknesses to download **7,156 documents in 24 hours**. Elsewhere, one read-only token was used to take **more than 28 GB** of data in about 10 hours.

## What we can learn

1. **Test sites are real sites.** Staging, preview and demo links need passwords or a login wall too.
2. **Make a list of everything online.** You cannot protect a subdomain you forgot exists.
3. **Don't number things in order.** Guessable IDs and URLs are an open invitation to an AI agent.
4. **Treat tokens like passwords.** Give them few permissions, and revoke any token that keeps hitting limits.
5. **Block, don't just watch.** Cloudflare warns that security rules set only to log attacks **do not stop them**.

For students building portfolio projects, the lesson is simple: the day you deploy a demo, an AI agent can find it.

---

**Sources:** [Cloudflare Blog](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/) · [Unite.AI](https://www.unite.ai/cloudflare-reports-ai-attack-surge-targeting-non-production-systems/) · [Let's Data Science](https://letsdatascience.com/news/cloudflare-reports-3000-rise-in-incident-calls-from-ai-drive-bd5fde11)
