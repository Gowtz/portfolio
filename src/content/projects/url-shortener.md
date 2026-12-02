---
id: "url-shortener"
slug: "url-shortener"
number: "02"
title: "URL Shortener"
category: "Backend & Systems"
shortDescription: "A high-throughput URL shortening service built with TypeScript, Redis caching, base62 encoding, and strict rate limiting."
description: "A production-grade URL redirection service engineered for sub-millisecond lookups. Combines distributed Redis key-value caching with persistent storage, structured OpenAPI documentation, and containerized deployment."
featured: true
year: "2024"
role: "Backend Engineering & API Design"
status: "completed"
technologies:
  - "TypeScript"
  - "Node.js"
  - "Redis"
  - "Docker"
  - "Swagger"
  - "Express.js"
images:
  - src: "/projects/url-shortener/architecture.svg"
    alt: "URL Shortener Cache & Redirection Pipeline"
    caption: "Sub-millisecond redirect path via Redis with fallback to persistent disk."
links:
  github: "https://github.com/gowtz/url-shortener"
caseStudy:
  problem: "High-volume redirection services often suffer from database latency during viral link spikes. A naive database query per 301/302 redirect quickly overwhelms relational connection pools and causes latency degradation."
  idea: "Engineer a lean, cache-first URL redirection microservice utilizing Base62 collision-free ID hashing, in-memory caching via Redis, and comprehensive OpenAPI telemetry."
  built: "A TypeScript backend service that hashes auto-incrementing 64-bit IDs into compact 7-character Base62 slugs. Read requests are served directly from Redis with LRU cache eviction and asynchronous click-stream analytics counting."
  architecture: |
    • Client GET /{shortCode} → In-memory Redis lookup (< 2ms).
    • Cache miss → Relational query, populate Redis with TTL, return 302 redirect.
    • Asynchronous click tracking buffer flushed in batches to reduce I/O overhead.
    • Containerized with Docker and documented using Swagger OpenAPI 3.0.
  challenges:
    - "Handling concurrent writes and preventing hash collisions without performance penalties."
    - "Decoupling telemetry writes (click counter, referrers, user agents) from redirect latency."
  results: "Achieved sub-5ms median redirect response times under load tests, containerized ready for horizontal scaling."
---
