# TypeScript/JavaScript Testing

> This file extends [common/testing.md](../common/testing.md) with TypeScript/JavaScript specific content.

## E2E Testing

**Playwright**, in `apps/e2e` — chromium only, headless, run by `pnpm e2e` and gated on pre-push.

It is a **wiring smoke**, not a regression net: one journey that crosses the real HTTP hop between `apps/web` and `apps/server`. Anything a jsdom test can reach belongs in jsdom. See [web/testing.md](../web/testing.md) for the split and [.claude/agents/e2e-runner.md](../../agents/e2e-runner.md) for the gate's rules.

Agent Browser is for exploratory QA, not for the gate — it has no assertions, retries, or trace.

## Agent Support

- **e2e-runner** — owns the `apps/e2e` gate.
