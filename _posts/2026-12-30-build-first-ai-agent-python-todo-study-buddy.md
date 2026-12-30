---
layout: post
title: "Build your first AI agent in Python: a to-do list study buddy you can test for free"
summary: "With Pydantic AI, I built a tiny AI agent that adds and lists your study tasks, tested it without any API key, and show the real output plus how to connect a free Gemini model."
topic: AI agents
---

An **AI agent** is simply an AI model that can decide to use tools you give it. Instead of only answering with text, it can say "I should call `add_task` now", run your code, and then reply. Today we will build a very small one, and test it without paying anything.

## What you will build

A **study buddy agent** with two tools:

1. **add_task**: adds a task to your to-do list.
2. **list_tasks**: shows everything on the list.

We will use **Pydantic AI**, a free, open-source Python framework for building agents. I used **version 2.85.0**.

## What you need

- **Python 3.11 or newer** (that is what this version of the package requires).
- For testing: **no API key and no account**.
- For the real AI step: a free **Gemini API key** from Google AI Studio.

## Steps

1. Install the package with Google support:

   ```bash
   pip install "pydantic-ai-slim[google]"
   ```

   The `[google]` part matters. When I left it out, Python stopped with an error asking me to install `google-genai`.

2. Create a file called `todo_agent.py`:

   ```python
   from pydantic_ai import Agent

   tasks: list[str] = []

   agent = Agent(
       "google:gemini-3.1-flash-lite",
       defer_model_check=True,
       instructions="You are a friendly study buddy. Use your tools to manage the user's to-do list.",
   )


   @agent.tool_plain
   def add_task(task: str) -> str:
       """Add one task to the to-do list."""
       tasks.append(task)
       return f"Added: {task}"


   @agent.tool_plain
   def list_tasks() -> list[str]:
       """Show every task on the to-do list."""
       return tasks


   if __name__ == "__main__":
       result = agent.run_sync("Add 'revise chapter 3' to my list, then show my list.")
       print(result.output)
   ```

   - `@agent.tool_plain` turns a normal function into a tool. ("Plain" means the tool does not need extra information about the agent's run.)
   - The **docstring** (text in triple quotes) becomes the tool's description. The AI reads it to decide when to use the tool, so write it clearly.
   - `defer_model_check=True` lets the file load before an API key is set. Without it, my test below failed with a "Set the `GOOGLE_API_KEY`" error.

3. Test it **without an API key**. Create `test_agent.py` in the same folder:

   ```python
   from pydantic_ai.models.test import TestModel

   from todo_agent import agent, tasks

   with agent.override(model=TestModel()):
       result = agent.run_sync("Add 'revise chapter 3' to my list, then show my list.")

   print("Final answer:", result.output)
   print("Tasks saved:", tasks)
   ```

   **TestModel** is a fake model with no AI inside. The official docs say it calls **all** the agent's tools by default, using made-up inputs. That is perfect for checking your tools are wired up correctly.

4. Run `python test_agent.py`. This is the real output I got on **30 December 2026**:

   ```text
   Final answer: {"add_task":"Added: a","list_tasks":["a"]}
   Tasks saved: ['a']
   ```

   Both tools ran. The task is just `a` because TestModel invents simple inputs; it does not understand your sentence. Pydantic AI also printed a welcome banner first; you can hide it by setting `PYDANTIC_AI_NO_BANNER=1`.

5. **Connect a real model.** Create a key in Google AI Studio, then set it in your terminal (Mac/Linux: `export GOOGLE_API_KEY="your-key"`; Windows PowerShell: `$env:GOOGLE_API_KEY="your-key"`). Run `python todo_agent.py`. Now Gemini reads your request and should pick the right tools with the real task. I did **not** run this step myself, because I had no key in my test setup, so your answer will be in the model's own words.

## Free limits and safety

- Google's pricing page lists **gemini-3.1-flash-lite** as **free of charge** on the free tier. Limits are set per project; check yours in AI Studio. Daily limits reset at **midnight Pacific time**.
- On the free tier, Google says your content **is used to improve its products**. Do not send private information.
- **Keep your API key secret.** Never paste it into code you share or push to GitHub.

## Try it yourself

- Add a `done_task` tool that removes a task from the list.
- Save tasks to a text file so they survive after the program stops.
- Change the `instructions` to give your buddy a personality.

---

**Sources:** my own test with pydantic-ai-slim 2.85.0 on Python 3.13 · [Pydantic AI: Function tools](https://pydantic.dev/docs/ai/tools-toolsets/tools/) · [Pydantic AI: Testing](https://pydantic.dev/docs/ai/guides/testing/) · [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) · [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
