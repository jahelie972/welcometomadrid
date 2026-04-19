# AI Agent Instructions

> **You are building a DoNotDev app.** Read this file completely before doing anything else.

## What To Do Right Now

1. **Verify MCP is working.** Call `list_features()`. If it fails, run `get_guide("AGENT_START_HERE")` for IDE-specific setup.
2. Call `start_phase(0)` — begin **Phase 0: BRAINSTORM**
3. Follow each phase in order. Do not skip phases.

## The 5 Phases

| Phase | Name | What Happens |
|-------|------|-------------|
| 0 | **BRAINSTORM** | Ask questions, understand requirements, produce validated spec |
| 1 | **SCAFFOLD** | Create all routes and page stubs from spec |
| 2 | **ENTITIES** | Define all data models (fields, access, visibility) |
| 3 | **COMPOSE** | Build pages with framework components (hardcode strings) |
| 4 | **CONFIGURE** | Config, test, polish, i18n. Run `/grill` and `/techdebt` before shipping |

## Workflow Per Phase

```
start_phase(N)          → get blueprint + persona + context + lessons
  ↓
work                    → follow blueprint, lookup_symbol for every component
  ↓
complete_phase(files)   → validate conventions + symbol usage → submit for review
  ↓
approve_phase()         → phase done, move to next
```

## Component Usage — Non-Negotiable

**Never guess component props.** Call `lookup_symbol({ symbol: "ComponentName" })` before writing ANY `@donotdev` component. Every call is tracked — `complete_phase` flags components used without lookup.

Without MCP: read `.d.ts` files directly from `node_modules/@donotdev/*/dist/`.

## CLI Commands

`dndev` is an **installed CLI** (globally via `npm install -g @donotdev/cli`). Run it directly — **never** use `bunx dndev` or `npx dndev`.

| Command | What it does |
|---------|-------------|
| `dndev create-app` | Interactive wizard — creates a new app in the monorepo |
| `dndev dev` | Start the dev server (Vite/Next.js via Turbo) |
| `dndev emu start` | Start Firebase emulators |
| `dndev deploy` | Deploy to production |
| `dndev setup firebase` | Configure Firebase project + .env |
| `dndev setup supabase` | Configure Supabase project + .env |

`dndev create-app` is **interactive** — it prompts for builder (Vite/Next.js/Expo), backend (Firebase/Supabase/none), and features. There is no `--preset` flag.

## Rules

- **ESM only** — never `require()`
- **RTL safe** — use `start`/`end`, never `left`/`right`
- **Import order** — React → vendors → @donotdev → relative
- **Framework-first** — if something's missing, say what and stop
- **No .md file creation** — never create documentation/analysis/summary .md files unless explicitly asked. Session notes go in `.dndev/`
- **Follow existing patterns** — the scaffolded files ARE your documentation

## MCP Tools

Call `get_guide("AGENT_START_HERE")` for the full tool reference, IDE setup, env var guide, and fallback instructions.

Key tools: `start_phase` · `complete_phase` · `approve_phase` · `lookup_symbol` · `get_guide` · `get_guideline` · `search_framework` · `list_features` · `record_lesson`

## Security Gate

Before production: run `dn soc2`. See `get_guide("SOC2")` for details.
