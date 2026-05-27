# TESTS.md - Testing Strategy and Instructions

This document lists test definitions, testing commands, and architectural coverage for the AI Spend Audit Platform.

## 1. Test Targets

### Core Spend Calculation Engine
* **Target:** `apps/server/src/services/audit-engine.service.ts`
* **Coverage Scope:** Check for math accuracy, percentage calculations, plan recommendations, and edge conditions (e.g. 0 seats, extremely high-volume APIs, mixed usage triggers).

### AI summary fallback logic
* **Target:** `apps/server/src/services/ai-audit.service.ts`
* **Coverage Scope:** Verifies that when Anthropic or OpenAI API keys are not supplied, the backend correctly fails over to generating natural-sounding text summaries.

---

## 2. Test Commands

### Running Unit Tests
To execute unit tests inside the backend, navigate to `apps/server` and run:
```bash
npm run test
```
Or run from the root workspace:
```bash
npm run test --workspace=apps/server
```

---

## 3. Test Examples
Inside `apps/server/src/services/__tests__/audit-engine.spec.ts`:
* Verify that a team size of 3 on Cursor Business is recommended to downgrade to Cursor Pro.
* Verify that a company spending $500/month on Claude individual licenses is recommended to transition to Claude Team.
