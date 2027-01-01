---
layout: post
title: "Build an n8n deadline reminder that shows what is due this week, soonest first"
summary: "A new year means new deadlines. I built a free five-node n8n workflow that picks out the tasks due in the next 7 days, sorts them, and writes one tidy message, and show the real output."
topic: Automation
---

Happy new year! If your plan for 2027 is "stop missing deadlines", let's make a little helper for it. Today we will build an **n8n workflow** that looks at your list of deadlines, keeps only the ones due in the **next 7 days**, puts the closest first, and writes one short message you could send to yourself.

**n8n** is a free tool where you build automations by connecting boxes called **nodes**. Each node does one job and passes its results, called **items**, to the next node.

## What you will build

Five nodes in a line:

1. **Manual Trigger**: starts the workflow when you click the test button.
2. **Code**: holds your deadlines and works out how many days are left.
3. **Filter**: keeps only tasks due in 0 to 7 days.
4. **Sort**: puts the soonest task first.
5. **Code**: joins everything into one message.

## What you need

- **n8n Community Edition**, which is **free** and runs on your own computer. n8n's docs say to install **Node.js** (between 20.19 and 24.x), then run `npx n8n` in a terminal and open `http://localhost:5678`. I used **n8n 2.50.23** with Node.js 24.
- Or try **n8n Cloud**: the docs say new accounts get a **14-day free trial**. After that, the cheapest plan is listed at **€20 a month**, billed yearly.
- No API keys and no accounts with other apps.

## Steps

1. Create a new workflow and add a **Manual Trigger** node.

2. Add a **Code** node (JavaScript) and paste this. Change the tasks to your own, and write dates as `YYYY-MM-DD`:

   ```javascript
   // Your deadlines: change these to your own
   const deadlines = [
     { task: "Maths assignment", due: "2027-01-04" },
     { task: "Physics lab report", due: "2027-01-12" },
     { task: "English essay", due: "2027-01-06" },
     { task: "Old quiz", due: "2026-12-28" },
     { task: "Python project", due: "2027-01-02" },
   ];

   const today = new Date();
   today.setHours(0, 0, 0, 0);

   return deadlines.map(d => {
     const due = new Date(d.due + "T00:00:00");
     const daysLeft = Math.round((due - today) / 86400000);
     return { json: { task: d.task, due: d.due, daysLeft } };
   });
   ```

   `86400000` is the number of milliseconds in one day. Each task becomes one **item**, and n8n keeps an item's data under `json`.

3. Add a **Filter** node with two conditions, both set to **Number**:
   - `{% raw %}{{ $json.daysLeft }}{% endraw %}` **is greater than or equal to** `0` (this drops tasks that are already past)
   - `{% raw %}{{ $json.daysLeft }}{% endraw %}` **is less than or equal to** `7`

   Keep them joined with **AND**, so a task must pass both. Items that fail are simply left out.

4. Add a **Sort** node. Choose **Simple**, click **Add Field To Sort By**, type `daysLeft`, and keep **Ascending**.

5. Add a second **Code** node to build the message:

   ```javascript
   const lines = $input.all().map(
     item => `- ${item.json.task}: ${item.json.daysLeft} day(s) left (due ${item.json.due})`
   );

   return [{ json: { message: "Due this week:\n" + lines.join("\n") } }];
   ```

   `$input.all()` gives you **all the items** coming into this node.

6. Run it. I ran this exact workflow on **1 January 2027** with n8n's command line tool (not by clicking in the editor), and the final node returned:

   ```text
   Due this week:
   - Python project: 1 day(s) left (due 2027-01-02)
   - Maths assignment: 3 day(s) left (due 2027-01-04)
   - English essay: 5 day(s) left (due 2027-01-06)
   ```

   The old quiz was dropped because it is past, and the physics report (11 days away) was dropped because it is more than a week off. Your numbers will change with the date you run it.

## Make it run every morning

Swap the Manual Trigger for a **Schedule Trigger**, choose **Days**, and pick an hour. The docs say you must **save and publish** the workflow for it to run on schedule, and that self-hosted n8n uses **New York time** unless you set your own timezone in the workflow settings. I did not test the schedule step myself, so check it after the first morning.

## Try it yourself

- Add an email or Telegram node at the end to send the `message` to yourself.
- Change `7` to `3` for a "panic list".
- Move your deadlines into a Google Sheet so you never touch the code.

If you later connect apps, **keep your keys and passwords secret**. n8n's docs warn that exported workflow files include credential names and IDs, so clean them before sharing.

{% if site.agent_guide_url and site.agent_guide_url != "" %}Ready for something bigger? My step-by-step guide, [Build your first AI agent with n8n]({{ '/guide/n8n-ai-agent/' | relative_url }}), walks you through a full AI agent with a ready-made workflow.{% endif %}

---

**Sources:** my own test in n8n 2.50.23 · [n8n docs: Install with npm](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-npm) · [n8n docs: Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger) · [n8n docs: Sort](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.sort) · [n8n docs: Export and import](https://docs.n8n.io/build/manage-workflows/export-and-import) · [n8n pricing](https://n8n.io/pricing)
