# Placement Recommendation — Backend

REST API for the AI-Powered Placement Recommendation System, built with Node.js, Express, TypeScript, Prisma (PostgreSQL), Better Auth, and LangChain.

Author: **Raunak Rai** ([@raunakai-dev](https://github.com/raunakai-dev))

## Setup

```bash
pnpm install
cp .env.example .env
pnpm prisma generate
pnpm prisma db push
pnpm run dev
```

See [`.env.example`](./.env.example) for all required and optional environment variables.

## Live Job Collectors

The backend aggregates real-time listings from:
- Remotive
- Arbeitnow
- Dev.to
- Greenhouse
- Lever
- RemoteOK
- We Work Remotely
