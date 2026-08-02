# CLAUDE.md

## Session protocol

- Design decisions are grilled with the user one question at a time, each with a recommendation; the user decides. Don't build past an ungrilled decision.
- When a domain term crystallises, update `CONTEXT.md` immediately. Hard-to-reverse + surprising + real trade-off → new ADR.
- Research runs as a background agent against primary sources → one cited note in `docs/research/

## Conventions

- English for code; **Vietnamese** when talking to the user.

## Pre-release

- We don't need backward compatibility at this stage; we need to keep the
codebase clean and the architecture responsive for the future.

## Agent skills

### Domain docs

Single-context — one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### Project docs

- `docs/research`
- `docs/issues/` — deferred work, one file per issue; `index.md` owns the open set and the rules.

@docs/issues/index.md
