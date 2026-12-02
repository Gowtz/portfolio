---
slug: "local-llms-practical-engineering"
title: "Practical Local LLMs: Running Quantized Weights, Tool Calling, and Offline Agents"
excerpt: "Beyond API wrappers: how to run quantized open weights locally with Ollama, manage context window degradation, and execute structured tool calls reliably."
publishedAt: "2024-08-30"
readingTime: "7 min read"
category: "Artificial Intelligence"
tags:
  - "AI"
  - "Local LLMs"
  - "Ollama"
  - "Python"
  - "Tool Calling"
featured: false
draft: false
---

### The Shift to Local Weights

Cloud-hosted LLM APIs provided the initial breakthrough for generative AI, but in production, they introduce significant tradeoffs: recurring token costs, rate limits, latency variability, and privacy exposure when dealing with proprietary codebase analysis.

With modern 4-bit and 8-bit quantization techniques (GGUF, AWQ), running 8B and 14B parameter models like Llama 3 and Mistral locally on unified memory or modest GPUs has become genuinely practical.

---

### Establishing the Local Loop

Using Ollama as an inference backend abstracts model weights behind an OpenAI-compatible REST API. Here is the minimal execution pipeline for tool-calling agent loops in Python:

```python
import httpx
import json

async def run_local_inference(prompt: str, tools: list):
    payload = {
        "model": "llama3:latest",
        "messages": [
            {"role": "system", "content": "You are a systems assistant with access to local filesystem tools."},
            {"role": "user", "content": prompt}
        ],
        "tools": tools,
        "stream": False,
        "options": {"temperature": 0.2}
    }
    
    async with httpx.AsyncClient() as client:
        res = await client.post("http://localhost:11434/api/chat", json=payload, timeout=60.0)
        return res.json()
```

---

### Reliable Structured Tool Calling

The biggest hurdle with smaller models is JSON compliance. Unlike 70B+ parameter models, an 8B model can occasionally hallucinate extra punctuation or drift from strict JSON schemas.

The solution is two-fold:
1. **Grammar-constrained decoding**: Enforcing that the model tokenizer can only emit valid JSON tokens matching the Pydantic schema.
2. **Context Window Pruning**: Preventing accumulated tool conversation history from degrading the model's instruction following.

Local AI is not just a novelty—it is the foundation for resilient, private, always-available developer tooling.
