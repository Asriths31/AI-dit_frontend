# Technical Interview Guide: AI-dit

This document serves as a comprehensive playbook to explain the **AI-dit** architecture, technology stack, endpoint contract designs, and engineering tradeoffs during a technical interview.

---

## 1. Project Pitch (The "Elevator Pitch")
> **"AI-dit is a production-grade, SaaS-style Spend Audit platform designed for modern engineering teams and startups to optimize their AI tooling expenditures.** 
> 
> Startups are experiencing significant subscription bloat across developer seats (Cursor, Copilot), chat interfaces (ChatGPT Plus, Claude Pro), and high-volume background APIs. AI-dit audits these configurations in under 2 minutes—completely credential-free—by processing seat sizes, plans, and workloads through a deterministic Virtual CFO engine. It outputs concrete annual saving estimates, dynamic comparison charts, lead capture options, and an AI-generated optimization brief."

---

## 2. System Architecture & Tech Stack

```mermaid
graph TD
    subgraph Frontend (React SPA)
        Zustand[Zustand Client Store] -->|Persists form states| Form[Multi-step Audit Form]
        Query[TanStack Query] -->|Syncs API state| Form
        UI[TailwindCSS / Lucide Icons] -->|Renders UI| Dashboard[Premium Results Dashboard]
        Charts[Custom SVG Charts] -->|Cost comparisons| Dashboard
    end

    subgraph Backend (Express REST API)
        Router[Express Router] -->|API Routes| API[Controllers: Audit & Lead]
        SEO[SEO Pre-renderer Middleware] -->|Intercepts /share/:slug| HTML[Index.html Injector]
        Engine[Deterministic Audit Engine] -->|Calculates Cost Reductions| API
        AI[AI Audit Brief Service] -->|Claude/GPT Completions| API
    end

    subgraph Data Store (Mongoose / MongoDB)
        Repo[Mongoose Repositories] -->|Database Available| DB[(MongoDB Atlas)]
        Repo -->|Database Offline| Mem[(In-Memory Cache Fallback)]
    end

    Form -->|POST /api/audits| Router
    Dashboard -->|GET /api/audits/:slug| Router
    Dashboard -->|POST /api/leads| Router
    SEO -->|Reads compiled HTML| ClientDist[Client Dist Folder]
```

### Core Technologies & Their Purpose

| Tool / Library | Layer | Purpose / Why it was chosen |
|:---|:---|:---|
| **React + Vite** | Frontend | Lightning-fast developer iteration, hot module replacement, and optimal compilation sizes for a single-page app (SPA). |
| **TypeScript** | Fullstack | Enforces strict type boundaries between frontend state and backend API payloads, minimizing runtime errors. |
| **TailwindCSS** | Frontend | Standardizes visual design using modern layout controls. Allowed implementation of a premium, clean light-themed UI (Stripe/Linear aesthetic) with fine borders and soft shadows. |
| **Zustand** | Frontend | Chosen for **client-side UI state persistence**. Multi-step forms persist state across browser refreshes via Zustand's `persist` middleware. |
| **TanStack Query** | Frontend | Handles **server state management** (caching, mutation tracking, and request deduplication). Separates server cache from Zustand's client UI state. |
| **Framer Motion** | Frontend | Powers smooth transitions between form wizard steps and card loads without causing layout shifts. |
| **Node.js + Express** | Backend | High-performance, event-driven REST API server. Perfect for serving static assets and API requests concurrently in a single process. |
| **Mongoose & MongoDB** | Backend | Schemaless document storage. Perfect for saving dynamic, user-specific array sets of tools and audit results. |
| **Winston** | Backend | Production-grade logger that formats server outputs with consistent timestamps and severity levels (info, warn, error). |

---

## 3. High-Value Architecture Decisions to Highlight

### 1. In-Memory Resiliency Fallback (Demo-Ready Mode)
* **Interview Point**: *"I designed the backend to be completely resilient to database outages."*
* **Explanation**: In standard setups, if MongoDB goes offline, the server crashes. To avoid this, our database connector times out in 3 seconds in development/demo mode, logs a warning, and switches to **In-Memory fallback mode**. Mongoose models are bypassed, and repositories route all read/write traffic through memory Maps. The app remains 100% functional, which is ideal for zero-friction client demonstrations.

### 2. Static Asset Pre-rendering for SEO
* **Interview Point**: *"I solved the OpenGraph SEO problem inherent to Client-Side Rendered (CSR) SPAs without needing Next.js SSR."*
* **Explanation**: Since standard React SPAs serve a single empty `index.html`, social platforms scraping shared audit links see only a generic title. To solve this, a custom Express middleware interceptor (`/share/:slug`) reads the compiled `index.html` file, pulls audit details (savings, team size) from the repository, dynamically replaces or injects the appropriate meta tags, and streams the finished HTML.

### 3. Separation of Concerns in Calculations (Dual Engine)
* **Interview Point**: *"We eliminate LLM hallucinations on mathematical metrics by splitting execution into a deterministic calculations engine and a summary narrative engine."*
* **Explanation**: The audit calculations (savings sum, percentages, vendor comparison charts) are computed deterministically using standard math rules. The LLM (Claude or GPT-4o-mini) is invoked *only* to write a 100-word executive summary narrative. If API limits are hit, the server seamlessly falls back to a deterministic rule-based template summary.

### 4. Spam Mitigation (Silent Honeypot)
* **Interview Point**: *"Implemented frictionless security instead of annoying CAPTCHAs."*
* **Explanation**: Lead collection uses an invisible input field named `website`. Legitimate users don't see it, so it remains empty. Automated bots fill it. If filled, the server intercepts the payload, logs a warning, and returns a dummy `201 Success` response. The bot is fooled into stopping, while database bloat is completely avoided.

---

## 4. API Endpoints Contract

### 1. `POST /api/audits` (Submit Audit)
* **Purpose**: Analyzes team inputs, executes deterministic calculation rules, fetches AI executive brief, and saves report.
* **Payload**:
  ```json
  {
    "teamSize": 10,
    "primaryUseCase": "Coding",
    "tools": [
      { "toolName": "Cursor", "plan": "Business", "monthlySpend": 400, "seats": 10 },
      { "toolName": "Copilot", "plan": "Business", "monthlySpend": 190, "seats": 10 }
    ]
  }
  ```
* **Response**: Returns full audit record including a generated `slug` for sharing, calculation metrics, recommendations list, and vendor comparison breakdowns.

### 2. `GET /api/audits/:slug` (Get Report Details)
* **Purpose**: Fetches saved audit metrics for displaying on the Results Dashboard.
* **Response**: Returns the saved audit document.

### 3. `POST /api/leads` (Lead Capture)
* **Purpose**: Captures emails for PDF delivery/sales updates, checking for spam honeypots and triggers mock transactional mail.
* **Payload**:
  ```json
  {
    "email": "cto@startup.com",
    "companyName": "TechCorp",
    "auditId": "6a0ff34e9284cf2429b9...",
    "website": "" 
  }
  ```

---

## 5. Mock Interview Q&A

### Q1: Why did you choose Zustand instead of Redux Toolkit?
> *"Redux Toolkit is great for massive, nested enterprise state trees, but it introduces boilerplate. Zustand provides a hook-based API with zero boilerplate. Since the only client state we need to persist across routes is the multi-step form wizard, Zustand with its built-in `persist` middleware was the ideal lightweight choice. For server state (fetching/caching audit details), we used TanStack Query, keeping our client store lightweight and clean."*

### Q2: How did you implement charts without heavy dependencies like Recharts or Chart.js?
> *"To maintain a fast page load speed and keep the package bundle size small (SFE guidelines), I avoided heavy external charting libraries. Instead, I designed dynamic, inline SVGs directly inside the React components. The bars adjust their heights reactively using basic CSS transitions based on computed values, keeping our bundles lean while looking premium."*

### Q3: How do you handle sensitive data when sharing reports publicly?
> *"We decoupled privacy from public-safe sharing. When a user shares a report, only the mathematical aggregates (total spend, savings, recommendations, and vendor lists) are retrieved from the database using the unique, non-guessable `slug`. Highly sensitive user inputs like email addresses or company lead entries are stored on a separate `Lead` collection, completely detached from the public-safe `/share/:slug` page query."*
