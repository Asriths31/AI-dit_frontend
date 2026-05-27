# PRICING_DATA.md - AI Tool Pricing Models

This document lists the baseline pricing rates used by the Audit Engine to calculate optimizations and savings.

## 1. Coding Assistants

### Cursor
* **Pro Plan:** $20 / seat / month (Individual power users)
* **Business Plan:** $40 / seat / month (Teams requiring admin controls)
* *Rule:* Teams > 5 members using Cursor Pro should review if they need SSO/Security (Business). If not, stay on Pro. If they are on Business and under 5 seats, recommend downgrade to Pro to save $20/seat/month.

### GitHub Copilot
* **Individual:** $10 / seat / month
* **Business:** $19 / seat / month
* **Enterprise:** $39 / seat / month
* *Rule:* If on Enterprise and not using custom models or fine-tuning, recommend downgrade to Business ($20/seat monthly savings).

### Windsurf
* **Pro:** $15 / seat / month
* **Teams:** $30 / seat / month
* *Rule:* Standard coding assistant alternative. Compare Cursor Pro ($20) with Windsurf Pro ($15) for potential 25% savings.

---

## 2. Interactive LLM Chats

### Claude (Anthropic)
* **Pro:** $20 / seat / month
* **Team:** $25 / seat / month (Minimum 5 seats)
* *Rule:* If team size is >= 5 and they are buying individual Claude Pro accounts, recommend switching to Claude Team for shared billing, projects, and administrative management.

### ChatGPT (OpenAI)
* **Plus:** $20 / seat / month
* **Team:** $25 / seat / month (Minimum 2 seats, billed annually or $30 monthly)
* **Enterprise:** ~$60 / seat / month (Custom contract, typical minimum 150 seats)
* *Rule:* If client has < 150 seats but paying ChatGPT Enterprise rates, flag it and recommend transition to ChatGPT Team.

---

## 3. API Usage (OpenAI / Anthropic / Gemini)

Estimated average monthly usage per developer if using API keys in custom coding plugins or internally:
* **OpenAI API (GPT-4o):** $30 / user / month average
* **Anthropic API (Claude 3.5 Sonnet):** $35 / user / month average
* **Gemini API (Gemini 1.5 Pro/Flash):** $15 / user / month average (highly cost-effective for high volume)
* *Alternative vendor suggestion:* If primary use-case is research or high-volume data analysis and they use Claude API, recommend testing Gemini 1.5 Flash for up to 60%+ savings on token costs.
