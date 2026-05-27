# ARCHITECTURE.md - System Design & Architecture

This document describes the architectural layout of the AI Spend Audit Platform.

## System Overview

```mermaid
graph TD
    Client[React SPA - client] -->|Submit Audit / Email| API[Express API Server - server]
    Client -->|Local Calculation| EngineFE[Client Audit Engine]
    API -->|Save & Calculate| EngineBE[Server Audit Engine]
    API -->|Fetch AI Summary| AIService[Anthropic/OpenAI API]
    API -->|Store Data| DB[(MongoDB Atlas)]
    Share[Public Guest] -->|Request /share/:id| SEO[Backend SEO Pre-renderer]
    SEO -->|Injects OG Tags| ServedHTML[index.html with SEO Meta]
```

## Core Modules

### 1. Unified Audit Engine (`pricing.constants.ts` & `audit-engine.service.ts`)
Calculations are written in modular TypeScript. The client loads the same constants and engine rules to calculate savings instantly in the browser. 
Rules include:
* **Plan Upgrades/Downgrades:** Recommending a switch from individual Pro seats to Team plans once a team size threshold is crossed.
* **Alternative Recommendations:** Recommending Windsurf or Copilot over Cursor, or Gemini Pro over Claude API depending on the primary use-case.
* **API Optimization:** Identifying savings by using tier discounts or switching high-volume requests to cheaper models (e.g. GPT-4o-mini).

### 2. Lead Capture & Security
* **Honeypot protection:** A hidden field (`website`) is added to forms. If filled, the request is flagged as bot and rejected.
* **Rate Limiting:** IP-based rate limits protect `/api/audits` and `/api/leads` endpoints.

### 3. SEO Pre-rendering for Public Shares
Since Vite is a Client-Side Rendered (CSR) app, sharing a link directly to social media would fail to render rich meta tags (OpenGraph/Twitter).
To solve this:
1. The Express server intercepts HTTP requests to `/share/:slug`.
2. It fetches the corresponding audit from MongoDB.
3. It loads the built `index.html` from the client's `dist/` directory.
4. It replaces placeholders (like default title and description) with dynamic meta tags matching the company's savings (e.g., "We found $12,400/yr in AI savings for Acme Corp").
5. It returns the modified HTML to the client/bot.

### 4. AI Optimization Summary & Fallback
To generate a premium 100-word optimization summary:
* The server calls OpenAI or Anthropic using a system prompt stored in `docs/PROMPTS.md`.
* If keys are missing, or the call fails (rate limits, network failure), the engine falls back to a deterministic template generator that constructs a natural-language description using the audit output variables.
