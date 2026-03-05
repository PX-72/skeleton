# MFE Skeleton

Micro-frontend monorepo skeleton built with **Rspack**, **Module Federation 2.0**, **React 19**, **Tailwind v4**, **Zustand**, and **React Query**.

## Architecture

```
skeleton/
├── rspack-common/          Shared Rspack configs (base, dev, prod, env)
├── apps/
│   ├── app-shell/          Host app (port 3001) — loads remotes via MF runtime API
│   ├── remote-one/         Remote MFE (port 3002) — exposes ./RemoteOne
│   └── remote-two/         Remote MFE (port 3003) — exposes ./RemoteTwo
├── packages/
│   ├── shared-ui/          Component library (shadcn pattern, CVA, Tailwind v4)
│   └── shared-types/       Typed postMessage protocol
```

## Quick Start

```bash
pnpm install
pnpm dev                # Starts all 3 apps (shell + remotes) via Turbo
```

## Dev Modes

| Command | Description |
|---------|-------------|
| `pnpm dev` | Full federated dev — shell loads remotes via MF |
| `pnpm dev:remote-one` | Standalone dev for remote-one (no MF) |
| `pnpm dev:remote-two` | Standalone dev for remote-two (no MF) |

## Build & Serve

```bash
pnpm build:prod         # Production build (all apps)
pnpm build:qa           # QA build
pnpm build:local        # Local build
pnpm serve:local        # Serve production builds locally
```

## Quality

```bash
pnpm lint               # Biome check (lint + format)
pnpm format             # Biome format (auto-fix)
pnpm typecheck          # TypeScript type checking
pnpm test               # Vitest (all projects)
pnpm test:coverage      # Vitest with coverage
pnpm test:e2e           # Playwright smoke tests (starts dev servers, Chromium)
pnpm test:e2e:ui        # Playwright interactive UI mode
```

## Tech Stack

- **Bundler:** Rspack (built-in SWC)
- **Module Federation:** @module-federation/enhanced v2 (runtime API in host, plugin in remotes)
- **Styling:** Tailwind CSS v4 (CSS-first config via `@theme`, powered by Lightning CSS under the hood via `@tailwindcss/postcss`)
- **State:** Zustand (client) + React Query (server)
- **Testing:** Vitest Projects (unit) + Playwright (e2e)
- **Linting:** Biome v2 (replaces ESLint + Prettier)
- **Monorepo:** pnpm workspaces + Turborepo
