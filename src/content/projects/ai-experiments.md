---
id: "ai-experiments"
slug: "ai-experiments"
number: "05"
title: "AI Experiments & Local LLMs"
category: "AI & Experimentation"
shortDescription: "A collection of experiments exploring local LLM inference, autonomous agents, prompt architecture, and generative intelligence."
description: "Hands-on investigations into practical AI engineering: running quantized open-source models (Llama 3, Mistral, DeepSeek) locally via Ollama, experimenting with structured function calling, vector similarity search, and autonomous agent loops."
featured: true
year: "2024"
role: "AI Prototyping & Exploration"
status: "experiment"
technologies:
  - "Ollama"
  - "Python"
  - "LLMs"
  - "Local AI"
  - "Vector Embeddings"
  - "FastAPI"
images:
  - src: "/projects/ai-experiments/agent-loop.svg"
    alt: "Local LLM Agentic Reasoning and Tool Calling Flow"
    caption: "Local inference loop with tool execution and context window pruning."
links:
  github: "https://github.com/gowtz/ai-experiments"
caseStudy:
  problem: "Cloud-hosted LLM APIs introduce latency, recurring cost, privacy concerns, and unpredictable model drift. Building local, privacy-preserving AI systems requires understanding model quantization, memory limits, and efficient tool calling on consumer hardware."
  idea: "Explore how local inference engines like Ollama can be harnessed to power zero-latency developer tooling, offline code analysis, and agentic workflows."
  built: "A suite of modular prototypes including: a local terminal AI assistant with filesystem tools, a markdown knowledge-base semantic search tool using local embeddings, and an autonomous coding scratchpad that executes code in a sandbox."
  architecture: |
    • Inference Layer: Ollama running 4-bit and 8-bit quantized models.
    • Orchestration: Python async pipeline handling context window management and token streaming.
    • Tool Execution: Schema-validated JSON function calling with sandbox boundaries.
  challenges:
    - "Keeping response latency low under constrained VRAM limits."
    - "Guiding smaller local models (7B/8B parameters) to adhere strictly to JSON tool schemas without hallucinations."
  results: "Built reliable local tooling capable of offline execution with zero API subscription costs."
---
