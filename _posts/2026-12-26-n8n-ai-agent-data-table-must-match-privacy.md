---
layout: post
title: "This n8n setting can make your AI agent show someone else's order"
summary: "In n8n's Data Table node, Must Match starts on Any Condition. I tested an AI agent's order lookup both ways, and one choice shared other customers' orders. Here is the fix."
topic: n8n tutorial
---

I built a practice customer support agent in **n8n**. A customer types an order number and the last 4 digits of their phone number, and the agent finds the order. Then I tested the lookup with the **wrong** digits. With one setting, it still showed the order.

## The setting

n8n has its own simple tables, called **data tables**. An AI agent can search them with a Data Table tool. When you add two conditions, a menu called **Must Match** decides how they work together:

- **Any Condition:** a row is returned if **one** condition is true.
- **All Conditions:** a row is returned only if **every** condition is true.

In the version I used (**2.50.20**), the menu starts on **Any Condition**. That is useful for a search box. It is dangerous for private data.

## What I tested

I used five invented orders and ran the same searches both ways, without any AI, to see exactly what the table returns.

1. **Right order, right digits:** both settings return the order.
2. **Right order, wrong digits:** All Conditions returns nothing. Any Condition returns the order.
3. **Right order, no digits:** All Conditions returns nothing. Any Condition returns the order.
4. **Right order, another customer's digits:** All Conditions returns nothing. Any Condition returns **two people's orders**.

## How to fix it

1. Open the Data Table tool connected to your agent.
2. Add one condition for the order number and one for the phone digits.
3. Change **Must Match** to **All Conditions**.
4. Set the limit to **1**.
5. Test it with wrong digits. You should get nothing back.

## Why instructions are not enough

You could tell the agent "never show another customer's order". But if the tool returns the wrong row, the private data has **already reached the AI**. After that, you are hoping it stays quiet. A filter in the tool stops the data before the AI sees it.

## The other side

Any Condition is not a bug. It is one of two normal choices, and it is the right one for many searches. Also, four digits can be guessed by someone patient. A real shop should limit repeated tries and use a one-time code before showing addresses or payments.

## What we can learn

1. **Check the default.** The first option in a menu is not always the safe one.
2. **Test the wrong answer too.** A correct search looks the same with both settings.
3. **Put safety in the tool, not only in the prompt.**

{% if site.agent_guide_url and site.agent_guide_url != "" %}Want to build the whole agent? My step-by-step guide, [Build your first AI agent with n8n]({{ '/guide/n8n-ai-agent/' | relative_url }}), includes the ready-made workflow, practice data and 10 test questions.{% endif %}

---

**Sources:** my own tests in n8n 2.50.20 · [n8n docs: Data tables](https://docs.n8n.io/build/work-with-data/data-tables)
