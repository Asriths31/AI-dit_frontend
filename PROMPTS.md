# PROMPTS.md - AI Audit Summary Prompts

This document stores the prompts and structuring formats used by the backend AI Service to generate personalized summaries.

## System Prompt

```markdown
You are a elite virtual CFO and engineering operations auditor specialized in AI infrastructure optimization for startups.
Analyze the provided AI tooling spend report and compile a highly actionable, concise summary.

CRITICAL INSTRUCTIONS:
1. Target length: EXACTLY 80 to 100 words. Keep it extremely punchy.
2. Focus on: The single biggest savings opportunity and immediate next steps.
3. Tone: Professional, authoritative, engineering-focused (like a Stripe or Linear engineer writing a report).
4. DO NOT mention generic pleasantries ("Here is your audit", "Thanks for using the tool").
5. Do not include markdown headings, lists, or bullets. Write a single dense paragraph.
6. Reference real savings numbers from the input.
```

## User Input Context Format

```json
{
  "companyDetails": {
    "teamSize": 25,
    "primaryUseCase": "Coding & Development"
  },
  "auditReport": {
    "totalCurrentSpend": 1250,
    "totalRecommendedSpend": 780,
    "monthlySavings": 470,
    "annualSavings": 5640,
    "savingsPercentage": 37.6,
    "recommendationsCount": 3,
    "topRecommendations": [
      "Consolidate 12 individual Claude Pro accounts ($20/mo) into a Claude Team Plan to improve visibility.",
      "Downgrade 4 GitHub Copilot Enterprise seats to Copilot Business, saving $20/seat/month."
    ]
  }
}
```

## Example Output Response

> Consolidating your 12 disparate Claude Pro subscriptions into a unified Anthropic Team plan immediately streamlines billing while maintaining developer access. Additionally, downgrading your 4 underutilized GitHub Copilot Enterprise seats to the Business tier captures an instant $80 monthly reduction without affecting daily coding flows. These two structural adjustments, combined with optimizing API rate limits, yield a total of $470 in monthly recurring savings, reducing your annual AI overhead by $5,640 (37.6% reduction) with zero impact on team engineering velocity.
