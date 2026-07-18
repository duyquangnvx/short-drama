# CLAUDE.md

## Session protocol

- Design decisions are grilled with the user one question at a time, each with a recommendation; the user decides. Don't build past an ungrilled decision.
- When a domain term crystallises, update `CONTEXT.md` immediately. Hard-to-reverse + surprising + real trade-off → new ADR.
- Research runs as a background agent against primary sources → one cited note in `docs/research/

## Conventions

- English for code & docs; **Vietnamese** when talking to the user.

## Pre-release

- We don't need backward compatibility at this stage; we need to keep the
codebase clean and the architecture responsive for the future.

## Agent skills

### Issue tracker

Issues and PRDs are stored as GitHub issues in the repo fork (`duyquangnvx/short-drama`), operated via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default set of 5 labels — `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context — one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### Project docs

- `docs/design` — feature design docs.
- `docs/templates/design-doc.md` — template for future design docs.
- `docs/deferred/` — deferred work, one file per item. Open list imported below.
- `docs/research`

@docs/defer/index.md

