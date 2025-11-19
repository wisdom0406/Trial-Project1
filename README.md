# Monorepo Starter

This repository is a Turborepo-driven monorepo designed to host multiple applications and services that make up our video processing platform. It provides shared tooling, consistent TypeScript modeling, and developer experience aligned across backend, web, mobile, and worker services.

## Architecture Overview

```
.
├── apps
│   ├── backend          # Node.js/Express (API + job orchestrator)
│   ├── web              # React/Next.js frontend
│   └── mobile           # React Native app (Expo-ready)
├── services
│   └── video-worker     # Python worker for video rendering/transcoding
├── packages
│   └── shared           # Shared TypeScript types/models/utility helpers
├── docker-compose.yml   # Postgres + Redis + MinIO for local development
├── turbo.json           # Turborepo pipelines
├── pnpm-workspace.yaml  # Workspace definitions
└── tsconfig.base.json   # Shared TS Compiler setup
```

### Technology Choices

| Area        | Stack/Tooling                                               |
| ----------- | ----------------------------------------------------------- |
| Backend     | Node.js 20, Express (placeholder), TypeScript, pnpm         |
| Web         | React + Next.js (placeholder), TypeScript                   |
| Mobile      | React Native / Expo (placeholder), TypeScript               |
| Worker      | Python 3 (placeholder) for CPU/GPU intensive processing     |
| Shared Libs | TypeScript types + light utilities packaged via pnpm        |
| Tooling     | Turborepo, ESLint, Prettier, Husky, lint-staged, Commitlint |

Each application or service is isolated yet shares conventions, configuration, and TypeScript primitives from `packages/shared`.

## Getting Started

### Prerequisites

- [Node.js 20.10.0](https://nodejs.org/en/) (`nvm use` picks it automatically via `.nvmrc`)
- [pnpm ≥ 8](https://pnpm.io/installation)
- [Python 3.11](https://www.python.org/downloads/) (for the video worker)
- [Docker + Docker Compose](https://docs.docker.com/compose/) if you plan to run the data services locally

### Install Dependencies

```bash
pnpm install
```

This installs all workspace dependencies plus root tooling (Turbo, ESLint, Prettier, Husky, etc.).

### Environment Variables

Copy `.env.example` to `.env` (or app-specific files) and adjust according to your environment:

```bash
cp .env.example .env
```

The example file contains the required OpenAI credentials, database URL, Redis URL, and MinIO storage configuration.

### Local Infrastructure

Spin up Postgres, Redis, and MinIO in the background:

```bash
pnpm docker:up
```

Stop the services when you are done:

```bash
pnpm docker:down
```

View logs:

```bash
pnpm docker:logs
```

## Development Workflow

Common scripts defined at the repo root:

| Command          | Description                                     |
| ---------------- | ----------------------------------------------- |
| `pnpm dev`       | Runs `turbo run dev` across all apps/services   |
| `pnpm build`     | Builds all packages via Turborepo               |
| `pnpm lint`      | Executes linting across workspaces              |
| `pnpm test`      | Placeholder for future test pipeline            |
| `pnpm format`    | Formats staged files with Prettier              |
| `pnpm typecheck` | Runs TypeScript compilers for affected packages |
| `pnpm clean`     | Cleans build artifacts                          |

### Husky & Commitlint

Husky installs git hooks during `pnpm install` (via the `prepare` script). Hooks currently enforce:

- **Pre-commit**: `lint-staged` runs ESLint + Prettier on staged files.
- **Commit-msg**: Commitlint enforces Conventional Commit messages.

## Apps & Services Overview

- **`apps/backend`** – Node.js/Express API server responsible for handling uploads, orchestrating background processing, and exposing GraphQL/REST endpoints.
- **`apps/web`** – Next.js web client for administrators and creators to manage uploads, monitor jobs, and review outputs.
- **`apps/mobile`** – React Native project meant for creators to capture footage, monitor processing, or review results on the go.
- **`services/video-worker`** – Python worker service consuming jobs from Redis, interacting with MinIO for source/target video objects, and running CPU/GPU-intensive tasks.
- **`packages/shared`** – Source of truth for TypeScript interfaces/enums describing videos, jobs, and shared utilities. Consumable via the `@repo/shared` workspace alias.

Each workspace contains lightweight placeholder scripts today but is ready to be expanded with full frameworks (Express, Next.js, Expo, FastAPI, etc.).

## Roadmap

- Flesh out the backend Express server, choosing ORM (Prisma/Drizzle) and message queue abstraction.
- Implement Next.js app with authentication and job dashboards.
- Bootstrap Expo/React Native app for mobile-first workflows.
- Add Python worker stack (FastAPI CLI, Celery/RQ, ffmpeg bindings, etc.).
- Expand shared package with Zod schemas + OpenAPI or GraphQL bindings.

---

Happy building!
