---
id: "webform"
slug: "webform"
number: "01"
title: "WebForm"
category: "Full-Stack / Infrastructure"
shortDescription: "A dedicated form backend and notification service for static websites, handling submissions, spam mitigation, and reliable email delivery."
description: "WebForm simplifies form handling for static Jamstack sites and single-page applications. Without spinning up a full backend for a landing page, developers can direct their POST requests to an endpoint that validates payloads, manages rate limits via Redis, persists submissions in PostgreSQL, and dispatches automated notifications."
featured: true
year: "2024"
role: "Full-Stack Architecture & Development"
status: "completed"
technologies:
  - "Next.js"
  - "Node.js"
  - "PostgreSQL"
  - "Redis"
  - "Docker"
  - "Vercel"
  - "Render"
images:
  - src: "/projects/webform/overview.svg"
    alt: "WebForm System Overview and Submission Pipeline"
    caption: "Architecture diagram showing ingestion pipeline, Redis rate limiter, and email queue."
  - src: "/projects/webform/dashboard.svg"
    alt: "WebForm Management Console & Analytics"
    caption: "Submission logging interface with webhook dispatch triggers."
links:
  github: "https://github.com/gowtz/webform"
caseStudy:
  problem: "Static site generators and modern Jamstack frameworks eliminate server maintenance, but collecting user submissions (contact forms, waitlists, surveys) still requires server-side validation, secrets management, and reliable SMTP dispatch. Developers are often forced to choose between heavy third-party SaaS with usage fees or managing ad-hoc serverless functions with cold starts."
  idea: "Build a lightweight, developer-first form service that provides drop-in endpoints, instant webhook triggers, customizable email templates, and robust protection against spam and DDoS without overhead."
  built: "A full-stack application composed of an API gateway handling incoming submissions, a Redis-backed queue for asynchronous email delivery, and a clean management dashboard built with Next.js and Tailwind CSS for inspecting submissions, configuring notification rules, and managing API keys."
  architecture: |
    1. Client POST request arrives with form payload and API key.
    2. Ingestion layer runs schema validation and Redis token-bucket rate limiting.
    3. Valid entries are persisted in PostgreSQL with encrypted payload storage.
    4. Background worker dequeues email notifications via BullMQ and dispatches them via SMTP.
    5. Webhooks trigger outbound events to user-configured endpoints.
  challenges:
    - "Ensuring zero dropped submissions under sudden traffic spikes using Redis queues."
    - "Preventing spam bot spamming without intrusive CAPTCHAs by using honeypots and rate limiting."
    - "Designing a secure multi-tenant database model where forms and API keys are isolated."
  results: "Delivered a resilient self-hostable service capable of processing hundreds of submissions per minute with sub-50ms ingestion latency and instant email notifications."
  sections:
    - title: "The Ingestion Pipeline"
      subtitle: "Decoupled validation and background delivery"
      content: "To prevent third-party SMTP delays from blocking the user's browser, WebForm immediately validates incoming payloads, stores them in PostgreSQL, and queues an asynchronous job in Redis. The client receives an immediate 200 OK response with a unique submission ID, while workers handle delivery in the background."
      codeSnippet:
        language: "typescript"
        filename: "api/submissions/route.ts"
        code: |
          export async function POST(req: Request) {
            const apiKey = req.headers.get("x-api-key");
            const isAllowed = await rateLimiter.check(apiKey);
            if (!isAllowed) return new Response("Rate limit exceeded", { status: 429 });

            const payload = await req.json();
            const submission = await db.submission.create({ data: { apiKey, payload } });
            await queue.add("send-notification", { submissionId: submission.id });

            return Response.json({ success: true, id: submission.id });
          }
    - title: "Security & Rate Limiting"
      subtitle: "Token-bucket throttling per endpoint"
      content: "Implemented sliding-window rate limiting in Redis with token-bucket algorithm per IP and API key. Included transparent honeypot validation to catch automated bot scripts before touching persistence layers."
---
