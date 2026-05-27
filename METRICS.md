# METRICS.md - Metrics & Key Performance Indicators

This document identifies the telemetry signals and KPIs tracked to monitor audit conversions and system performance.

## 1. Product Engagement Metrics
* **Form Completion Rate (FCR):** Percentage of users who start step 1 of the spend audit form and complete step 2.
* **Audit Submission Volume:** Total audits run daily, weekly, and monthly.
* **Average Savings Discovered:** Average monthly and annual dollar savings computed by the audit engine.

## 2. Lead Capture Metrics
* **Lead Conversion Rate (LCR):** Percentage of completed audits that yield an email submission.
* **High-Savings Consult Trigger:** Leads showing >$500/mo savings who click the Credex CTA button.

## 3. Tech Stack Metrics
* **AI Summary Latency:** Response time for Claude/OpenAI summary generation vs the fallback static text service.
* **Cache Hits:** Ratio of public audit lookups fetched from memory/database vs recalculations.
* **API Rate Limit Hits:** Number of blocked bot requests on the audit submission route.
