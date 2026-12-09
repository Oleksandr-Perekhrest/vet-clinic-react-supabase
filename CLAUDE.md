# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Pawspital** (repo `vet-clinic-react-supabase`): a vet clinic web app with a game-like "toy clinic" look. Four roles: owner, doctor, nurse, manager. Each visitor gets their own sandbox demo clinic. UI is English-only.

## Stack

**Current:** Vite 8, React 19, TypeScript 6 (pinned to `~6.0` — `typescript-eslint` does not support TS 7 yet; do not upgrade), TanStack Router 1.170.46 (file-based, `src/routes/`), TanStack Query 5.108.4, Tailwind CSS v4, shadcn/ui (radix-nova preset, Radix primitives, Lucide icons), Motion (`motion/react`, v15).

**Planned — not installed; do not add unless the task asks:**
React Hook Form + Zod, Supabase (Postgres, Auth, RLS, Realtime, Edge Functions), Vitest + Testing Library, pgTAP.

## Environment

Node 26 (`.nvmrc`). **pnpm 12 only** — never use `npm`, `npx`, or `yarn`; use `pnpm exec` / `pnpm dlx`. The shell already has the right Node; do not run `nvm use`.

## Commands

```bash
pnpm dev            # dev server with HMR
pnpm build          # tsc -b then bundle
pnpm lint           # ESLint
pnpm typecheck      # tsc type-check only
pnpm test           # Vitest unit tests
pnpm test:e2e                   # Playwright (all)
pnpm test:e2e e2e/smoke.spec.ts # one file — no "--" before the path
pnpm format         # Prettier write
pnpm format:check   # Prettier check (no write)

pnpm db:start       # start local Supabase stack (requires Docker)
pnpm db:stop        # stop local Supabase stack
pnpm db:status      # show running services and connection URLs
pnpm db:reset       # drop and recreate the local DB, run all migrations and seeds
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

## UI / shadcn

shadcn components live in `src/components/ui/` and are progressively restyled to match the Pawspital "toy clinic" look inside that directory.

Color tokens: our design tokens in `src/styles/theme.css` are the single source of truth. Inside `@theme static`, there is a shadcn alias block that maps shadcn semantic names (`--color-background`, `--color-primary`, etc.) to our token names (`--color-canvas`, `--color-coral`, etc.). **Our own product code always uses the token names directly (e.g. `bg-canvas`, `text-ink`, `border-line-calm`). Only files in `src/components/ui/` may use the shadcn semantic names (e.g. `bg-background`, `text-foreground`, `border-border`).** Never add or change the alias block from outside `src/styles/theme.css`.

Always import `cn` from `@/lib/utils` — never from the `cn` package directly. The local version extends tailwind-merge's class-group map with our custom tokens; importing from `cn` bypasses that and breaks deduplication. An ESLint `no-restricted-imports` rule enforces this.

No dark mode: `@custom-variant dark` is not defined; `dark:` classes in shadcn components simply have no effect.

**Play / Work modes:** Play is the default; no attribute needed. Use `<ModeProvider mode="work">` (from `@/components/ui/mode`) instead of a raw `data-mode` attribute; it renders `<div data-mode={mode}>` and exposes `useMode()` to descendants via context. The `work:` Tailwind variant (defined in `src/styles/theme.css`) applies `work:*` classes when the element or any ancestor carries `data-mode="work"`. Radix portals (e.g. `SelectContent`) render outside the DOM tree and do not inherit the ancestor's `data-mode`; every portaled UI component must call `useMode()` and set `data-mode={mode}` on its portal root to restore the variant inside the portal.

**Toasts are always Play-style.** The `<Toaster>` (from `@/components/ui/sonner`) does not use `useMode()` and renders its toy clinic style regardless of the surrounding mode context. Never add work-mode overrides to toast styling.

## Motion

Design-system presets live in `src/lib/motion.ts` (durations, easings, `spring` and softer `bounce`, plus `fadeIn` / `popIn` / `dropIn` variants and their reduced-motion opacity-only counterparts). Always consume them via `useMotionPreset()` — it picks the reduced set when `useReducedMotion()` is `true`. Never hand-roll durations or spring configs in components.

The app is wrapped once in `<MotionConfig reducedMotion="user">` (in `src/main.tsx`). That makes Motion disable transform and layout animations globally for users with `prefers-reduced-motion`, which covers more than just our presets — any `motion.*` component anywhere in the tree honours the user's setting without each call site having to check.

Motion is for appear/exit (`<Appear>`), list reordering and new/removed items (`<AnimatedList>` from `src/components/motion/`), and pet reactions (`<AnimatedPet>`). Buttons keep their CSS press transitions — do not wrap them in motion components (would break `asChild` composition with Radix Slot).

**Work mode uses fades and reorders only.** `Appear` and `AnimatedList` consult `useMode()` and swap `popIn` / `dropIn` for `fadeIn` in Work. `AnimatedPet` falls back to the static `PetAvatar` in Work mode or when reduced motion is on — no blink, ear wiggle or hop.

**Pet parts animation.** Species SVGs (`Cat`, `Dog`, …) render each `<g data-part>` through the `<Part>` helper in `src/components/pets/animated-parts.tsx`, which reads `AnimatedPartsContext` and upgrades the group to `<motion.g>` only when a parent provides motion props for that part. The default context is `null`, so plain `PetAvatar` keeps rendering lightweight static `<g>` elements. `AnimatedPet` drives the `eyes` and `ears` parts through `useAnimationControls` and wraps the whole svg in a `motion.span` for the hop.

## Testing

Test files inside `src/routes/` must be prefixed with `-` so TanStack Router's `routeFileIgnorePrefix` skips them, e.g. `-ui.test.tsx`.

Write tests only for critical parts: Supabase connection, RLS/RPC via pgTAP, and key business logic (such as the queue simulation and visit redistribution). UI components and the `/ui` showcase get no tests unless they contain real logic. Do not write tests unless the prompt asks for them.

## Supabase (local)

The CLI is a pinned dev dependency (`supabase@3.3.0`). Always run it via `pnpm exec supabase` or the `db:*` scripts — never a global install. The local stack requires Docker to be running. Migrations live in `supabase/migrations/`.

Never run `supabase link`, `supabase db push`, or any command that targets the cloud project — deploys happen only from CI.

## Architecture rules

Every table has a `clinic_id` column. The client reads data through RLS-protected selects and changes data only through Postgres RPC functions — never direct `insert`, `update`, or `delete`.

## Router rules

Route files in `src/routes/` export only `Route` — exporting other values breaks code-splitting. Page components live as named function expressions inside the route options; never export them separately. `src/routeTree.gen.ts` is generated by the Vite plugin; never edit it by hand. Router shared options (`defaultPreload`, `defaultPreloadStaleTime`, etc.) live in `routerDefaults` in `src/router.ts`.

Route components are named function expressions inside the `createFileRoute` / `createRootRouteWithContext` options (e.g. `component: function HomePage() {…}`). Never export them and never declare them as top-level statements — top-level `function` or `const` declarations with capital names are flagged by `react-refresh/only-export-components`. If a component needs to be shared, move it to a separate file under `src/components/`.

## Working rules

Do not commit and do not run git commands that change state. Do not add dependencies the task does not ask for. When a task is done, report what changed per file and the results of the checks.
