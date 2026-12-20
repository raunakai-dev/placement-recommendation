# AI Placement Recommendation System

A full-stack, real-time AI-powered placement recommendation platform that scrapes live job listings from multiple sources, parses uploaded resumes, analyzes skill gaps, generates personalized learning roadmaps, and matches candidates to real job application links.

Built and maintained by **Raunak Rai** ([@raunakai-dev](https://github.com/raunakai-dev)).

---

## Project Structure

```text
placement-recommendation/
├── backend/    # Node.js, Express, TypeScript, Prisma (PostgreSQL), Better Auth, LangChain, Live Job Scrapers
└── frontend/   # React 19, TypeScript, Vite, Tailwind CSS, TanStack Router & Query
```

---

## Key Features

- **Authentication:** Email/password, Google OAuth, and GitHub OAuth powered by Better Auth, plus OTP password reset via Resend.
- **Resume Parsing & Analysis:** Upload PDF resumes for structured extraction, ATS scoring, readability, keyword match, and improvement suggestions.
- **AI Multi-Agent Pipeline:** Dedicated agents for job scraping, matching, skill-gap detection, resume analysis, learning roadmaps, and notifications.
- **Real-Time Job Aggregation:** Live collectors for Remotive, Arbeitnow, Dev.to, Greenhouse, Lever, RemoteOK, and We Work Remotely with deduplication and direct application redirects.
- **Dashboard & Career Insights:** Interactive job filtering, match scores, skill-gap breakdown, market insights, roadmaps, and an AI career chatbot.

---

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/raunakai-dev/placement-recommendation.git
cd placement-recommendation
```

### 2. Backend setup

```bash
cd backend
pnpm install
cp .env.example .env   # Fill in your own PostgreSQL, Auth, AI, OAuth, and Email keys
pnpm prisma generate
pnpm prisma db push
pnpm run dev
```

Or run PostgreSQL (and the backend) via Docker:

```bash
cd backend
docker compose up -d db
```

### 3. Frontend setup

```bash
cd frontend
pnpm install
cp .env.example .env   # Set VITE_API_BASE_URL (default: http://localhost:5000)
pnpm dev
```

Open `http://localhost:5173` in your browser.

---

## Author

- **Raunak Rai** — [github.com/raunakai-dev](https://github.com/raunakai-dev)
