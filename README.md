# AI-dit - AI Spend Audit Platform

AI-dit is a production-grade, highly-aesthetic SaaS spend audit platform for startups and engineering teams. It analyzes subscriptions, seats, and API rates for Cursor, Claude, ChatGPT, GitHub Copilot, Anthropic API, OpenAI API, Gemini, and Windsurf to reveal overspending, redundant tooling, and actionable recommendations.

## Tech Stack
* **Frontend:** React, Vite, TypeScript, TailwindCSS, Zustand (client state/form persistence), TanStack Query (server state), Lucide Icons, Framer Motion
* **Backend:** Node.js, Express, TypeScript, MongoDB (Mongoose), Winston Logger, Helmet, Compression, Express Rate Limit
* **Tooling:** ESLint, Prettier, Vitest (tests)

---

## Directory Structure
```
├── apps/
│   ├── client/           # React App (Vite)
│   └── server/           # Express API Server (TypeScript)
├── docs/                 # Documentation (prompts, pricing data, plans)
│   ├── ARCHITECTURE.md
│   ├── CLAUDE.md
│   └── ...
└── package.json          # Root Monorepo configuration (npm workspaces)
```

---

## Setup & Running

### 1. Prerequisites
* Node.js v18 or later
* MongoDB Instance (local database or MongoDB Atlas connection string)

### 2. Installation
Install all dependencies for both client and server from the root directory:
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in `apps/server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-spend-audit
NODE_ENV=development

# Optional AI Integration (OpenAI or Anthropic keys)
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key
```

### 4. Running the Application Locally
To launch both client and server concurrently in development mode, run:
```bash
npm run dev
```

The applications will boot at:
* **Frontend:** [http://localhost:5173](http://localhost:5173)
* **Backend:** [http://localhost:5000](http://localhost:5000)
