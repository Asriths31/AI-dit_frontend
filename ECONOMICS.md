# ECONOMICS.md - Unit Economics

This document outlines the business model, unit cost, and monetization pathways for the spend audit platform.

## 1. Cost Structure
* **Hosting:** Client (Vercel) - Free/Pro ($20/mo), Server (Render/Fly) - $7/mo, Database (MongoDB Atlas) - Free tier/Shared cluster ($9/mo).
* **AI Summary Costs:** 
  * Anthropic Claude 3.5 Sonnet API: ~$0.015 per query (100-word response).
  * OpenAI GPT-4o-mini API: ~$0.002 per query.
  * *Cost Mitigation:* Rule-based local summary fallback reduces runtime API costs to zero when traffic spikes.

## 2. Monetization Funnel
* **Lead Capturing:** Free tier audit allows full summary calculation and dashboard viewing.
* **Pro Tier Upgrade (Startup Audit):** $99 one-time payment for premium PDF reports, ongoing slack/teams notifications when subscriptions change, and direct contract advice.
* **Enterprise Consulting (Credex Partnership):** Refer leads with >$2,000/mo AI spend to optimization partners (e.g., Credex consultation) for a 20% commission on the savings captured.
