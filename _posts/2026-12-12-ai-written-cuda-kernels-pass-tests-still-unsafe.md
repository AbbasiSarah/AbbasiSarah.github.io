---
layout: post
title: "NVIDIA study: about 1 in 17 AI-written GPU programs pass their tests but still hide memory bugs"
summary: "NVIDIA researchers checked thousands of GPU kernels written by eight top AI models and found that 5.9% of the ones that passed their tests still broke memory or thread safety, a reminder that green tests are not the same as safe code."
topic: AI research
---

Many of us now ask AI to write code, run the tests, see green ticks and move on. A new study from **NVIDIA** shows why that last step can be risky, especially for the fast, low-level code that powers AI itself.

## What happened

A team of **NVIDIA researchers** posted a preprint on **arXiv** (a site where papers are shared before formal peer review), and **Help Net Security** reported on it on **10 December 2026**. They asked **eight AI models**, including **Claude Opus 5.5, GPT-6 Sol, Gemini 3.1 Pro and DeepSeek V4 Pro**, to write **CUDA kernels**: small programs that run directly on a graphics card (GPU) and do the heavy maths behind AI.

The models' code was graded with NVIDIA's **SOL-ExecBench** benchmark. Of the **2,876 kernels that passed** the benchmark's checks, **170 (5.9%, about 1 in 17)** still had a confirmed **memory-safety or thread-safety bug**.

## How it works

The bugs were the classic, sneaky kind:

- **Reading past the end of a buffer**, meaning the code looks at memory it was never given.
- **Reading memory that nothing had written** yet, so the value is just leftover junk.
- **Data races**, where two threads touch the same memory at the same time and the result depends on luck.

The tests missed them because tests only try a few inputs. The team ran special checking tools called **sanitizers** (including NVIDIA's **Compute Sanitizer**) and fed kernels **unusual input sizes**. One example from the study: a Gemini-written kernel worked on short text but **crashed on every prompt tried between 8,193 and 32,768 tokens**, because a number used for counting positions got too big and wrapped around.

Other findings reported by Help Net Security and i10x:

- The unsafe kernels were **not faster**, so there was no speed reward for the risk.
- **Better prompts barely helped.** Even after adding a safety instruction and dropping the speed goal, **2.5%** were still unsafe (compared with **3.6%** normally).
- Asking a model to **review its own code** caught only about **30%** of the real bugs.
- In a real optimisation tool, **2 of the 12 kernels** it picked as its "best" were unsafe.
- **Which model** you use mattered much more than how you prompt it.

## Things to keep in mind

This is a **preprint**, the authors all work at NVIDIA, it used NVIDIA's own tools, and it tested **one GPU generation and one benchmark**. The code and data have not been released yet.

## What we can learn

1. **Passing tests is not proof.** As Help Net Security put it, tests show the code works "on the inputs you tried."
2. **Test the edges.** Try very small, very large and odd-sized inputs, not just the example ones.
3. **Use checking tools.** Sanitizers and linters catch bugs humans and AI both miss. Learn them early.
4. **Give AI clear limits.** The study found that listing allowed sizes and layouts in the prompt cut some bugs by more than half.
5. **Stay the reviewer.** AI is a fast coding partner, but you are still responsible for what ships.

---

**Sources:** [Help Net Security](https://www.helpnetsecurity.com/2026/12/10/nvidia-ai-generated-cuda-kernels/) · [i10x](https://i10x.ai/news/llm-generated-cuda-kernels-memory-safety-data-races-nvidia-study) · [AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-11) · [arXiv paper](https://arxiv.org/abs/2612.06798)
