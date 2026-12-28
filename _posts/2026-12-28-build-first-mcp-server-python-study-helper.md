---
layout: post
title: "Build your first MCP server in Python: a tiny study helper for AI apps"
summary: "MCP lets AI apps like Claude use tools you write yourself. In about 25 lines of Python, I built a free study helper with two tools, tested it, and show the real output."
topic: AI tools
---

You keep hearing that AI agents "use tools". But how does a tool actually get into an AI app? One popular answer is **MCP**, and the best way to understand it is to build a small one yourself. Today we will, with free tools only.

## What is MCP?

**MCP (Model Context Protocol)** is an open standard that lets AI apps connect to outside tools and data. Think of it like a USB port: you write a tool once as an **MCP server** (a small program that offers tools), and any app that speaks MCP, called an **MCP client**, can use it.

## What you will build

A **Study Helper** server with two tools:

1. **days_until**: counts the days until your exam date.
2. **reading_time**: counts the words in a text and estimates how long it takes to read.

Then we will test it with a short Python script that plays the part of the AI app.

## What you need

- **Python 3.10 or newer** (that is what the package requires).
- The official **MCP Python SDK**, the `mcp` package. I used **version 2.3.0**. It is free and open source (MIT licence).
- No API key and no paid account.

## Steps

1. Install the SDK in a terminal:

   ```bash
   pip install "mcp[cli]"
   ```

   The `[cli]` part adds the `mcp` command, which we can use for testing later.

2. Create a file called `study_helper.py`:

   ```python
   from datetime import date

   from mcp.server import MCPServer

   mcp = MCPServer("Study Helper")


   @mcp.tool()
   def days_until(exam_date: str) -> int:
       """Count the days from today until a date written as YYYY-MM-DD."""
       return (date.fromisoformat(exam_date) - date.today()).days


   @mcp.tool()
   def reading_time(text: str) -> str:
       """Count the words in a text and estimate reading time at 200 words a minute."""
       words = len(text.split())
       minutes = max(1, round(words / 200))
       return f"{words} words, about {minutes} minute(s) to read"


   if __name__ == "__main__":
       mcp.run()
   ```

   The `@mcp.tool()` line turns a normal function into a tool. The **docstring** (the text in triple quotes) matters: the AI reads it to decide when to use the tool. The type hints (`str`, `int`) tell it what inputs to send.

3. Create a second file, `test_client.py`, in the same folder:

   ```python
   import asyncio

   from mcp import Client, StdioServerParameters


   async def main():
       server = StdioServerParameters(command="python", args=["study_helper.py"])
       async with Client(server) as client:
           tools = await client.list_tools()
           print("Tools:", [t.name for t in tools.tools])

           result = await client.call_tool("days_until", {"exam_date": "2027-03-01"})
           print("Days until exam:", result.structured_content)

           result = await client.call_tool("reading_time", {"text": "MCP lets AI apps use tools. " * 90})
           print("Reading time:", result.structured_content)


   asyncio.run(main())
   ```

   This starts your server in the background and talks to it through **stdio** (standard input and output), the same way a desktop AI app would.

4. Run it with `python test_client.py`. This is the real output I got on **28 December 2026**:

   ```text
   Tools: ['days_until', 'reading_time']
   Days until exam: {'result': 63}
   Reading time: {'result': '540 words, about 3 minute(s) to read'}
   ```

   Your day count will be different, because it depends on today's date.

5. **Optional: connect it to Claude Desktop.** The official MCP docs say to open Settings, go to the **Developer** tab and click **Edit Config**. Add your server to `claude_desktop_config.json` using the **full path** to your file:

   ```json
   {
     "mcpServers": {
       "study-helper": {
         "command": "python",
         "args": ["/full/path/to/study_helper.py"]
       }
     }
   }
   ```

   Then fully quit and reopen the app. I did **not** test this step myself, so check the docs if your setup differs (on a Mac the command may be `python3`).

## Try it yourself

- Add a third tool, for example one that turns a percentage into a grade.
- Run `mcp dev study_helper.py` to open the **MCP Inspector**, a web page where you can click your tools and see their answers.
- If a future tool needs an **API key**, keep it in an environment variable, never inside the code you share or upload to GitHub.
- Only connect MCP servers you wrote or trust. A server can run code on your computer.

---

**Sources:** my own test with mcp 2.3.0 on Python 3.13 · [MCP Python SDK README](https://github.com/modelcontextprotocol/python-sdk) · [MCP docs: Connect to local MCP servers](https://modelcontextprotocol.io/docs/develop/connect-local-servers) · [PyPI: mcp](https://pypi.org/project/mcp/)
