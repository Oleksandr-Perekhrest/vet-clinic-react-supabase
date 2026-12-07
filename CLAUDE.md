# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Pawspital** (repo `vet-clinic-react-supabase`): a vet clinic web app with a game-like "toy clinic" look. Four roles: owner, doctor, nurse, manager. Each visitor gets their own sandbox demo clinic. UI is English-only.

## Stack

**Current:** Vite 8, React 19, TypeScript 6 (pinned to `~6.0` — `typescript-eslint` does not support TS 7 yet; do not upgrade).

**Planned — not installed; do not add unless the task asks:**
TanStack Router (file-based), TanStack Query, Tailwind CSS + shadcn/ui + Motion, React Hook Form + Zod, Supabase (Postgres, Auth, RLS, Realtime, Edge Functions), Vitest + Testing Library, Playwright, pgTAP.

## Environment

Node 26 (`.nvmrc`). **pnpm 12 only** — never use `npm`, `npx`, or `yarn`; use `pnpm exec` / `pnpm dlx`. The shell already has the right Node; do not run `nvm use`.

## Commands

```bash
pnpm dev            # dev server with HMR
pnpm build          # tsc -b then bundle
pnpm lint           # ESLint
pnpm typecheck      # tsc type-check only
pnpm test           # Vitest unit tests
pnpm test:e2e       # Playwright
pnpm format         # Prettier write
pnpm format:check   # Prettier check (no write)
```

Before reporting a task done, run in order: `format:check`, `lint`, `typecheck`, `test`, `build`. If a script does not exist yet, skip it and mention that in the report.

## Code style

Prettier with **4-space indentation** (`tabWidth: 4`); JSON, YAML, and Markdown use 2 spaces.

Imports are in two groups separated by one blank line:

```ts
// outsource dependencies
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

// local dependencies
import "./index.css";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils/formatDate";
```

Within each group, lines are sorted by length shortest-first. Side-effect imports go first in the local group (manually — ESLint `perfectionist` enforces length-sort but not side-effect position).

Do not use `eslint-disable` comments, `@ts-ignore`, non-null assertions (`!`), or loosen types to silence errors. Fix the cause using the library's documented approach, or stop and report.

## Architecture rules

Every table has a `clinic_id` column. The client reads data through RLS-protected selects and changes data only through Postgres RPC functions — never direct `insert`, `update`, or `delete`.

## Working rules

Do not commit and do not run git commands that change state. Do not add dependencies the task does not ask for. When a task is done, report what changed per file and the results of the checks.
