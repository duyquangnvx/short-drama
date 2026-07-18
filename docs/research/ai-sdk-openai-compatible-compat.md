# AI SDK v7 — `ai` + `@ai-sdk/openai-compatible` + `@ai-sdk/google` compatibility

> **Verdict:** ✅ The target set resolves cleanly. `ai@7.0.31`, `@ai-sdk/openai-compatible@3.0.12`, and `@ai-sdk/provider@4.0.3` all sit on the same release train and pin **exactly** `@ai-sdk/provider@4.0.3` + `@ai-sdk/provider-utils@5.0.11`. There are **no peer dependencies on `ai` or `@ai-sdk/provider`** anywhere in this set — the only peer dependency is `zod` (`^3.25.76 || ^4.1.8`) — so a classic peer-dep conflict is not possible here. Recommended Google provider: **`@ai-sdk/google@4.0.18`** (current `latest`, pins the identical provider `4.0.3` + provider-utils `5.0.11`, giving a single-instance install).

> **Note on this file's location:** the repo had no prior research-notes convention, so `docs/research/` is introduced here as the sensible home for primary-source investigation notes.

All version metadata below was read from the **npm registry** (authoritative for *published* peer/dependency data) via `npm view`, and cross-checked against the **`vercel/ai` GitHub monorepo** `package.json` sources and the official docs at **ai-sdk.dev**. Where npm and GitHub could differ, npm's published metadata is treated as ground truth for "what actually resolves"; no material discrepancy was found (GitHub shows the internal deps as `workspace:*`, which npm publishes as exact pins — same structure).

---

## Key architectural fact (read this first)

The AI SDK provider packages do **not** declare `ai` or `@ai-sdk/provider` as `peerDependencies`. Instead:

- Each provider package (`@ai-sdk/openai-compatible`, `@ai-sdk/google`) **and `ai` itself** carry **exact-pinned direct `dependencies`** on `@ai-sdk/provider` and `@ai-sdk/provider-utils`.
- The **only** `peerDependency` across all of them is `zod`.

Consequences:

1. There is **no way to get an `npm ERR! peer` conflict on `ai`/`@ai-sdk/provider`** for this set — they aren't peers.
2. A *clean* (single-instance) install just requires every package to pin the **same** `@ai-sdk/provider` and `@ai-sdk/provider-utils` versions. If they diverge (e.g. one pins `provider-utils@5.0.0` and another `5.0.11`), npm/pnpm installs **both** nested copies — not an install error, but a correctness risk (duplicate module instances can break `instanceof`/type identity). The fix is to align on versions from the same release, which the recommended set below does.

The registry uses **dist-tags to track the `ai` major line**, which makes the correct pairing unambiguous:

| Package | `latest` (→ `ai@7`) | `ai-v6` tag | `ai-v5` tag |
|---|---|---|---|
| `ai` | `7.0.31` | `6.0.230` | `5.0.216` |
| `@ai-sdk/openai-compatible` | `3.0.12` | `2.0.62` | `1.0.46` |
| `@ai-sdk/google` | `4.0.18` | `3.0.95` | `2.0.82` |

So the mapping is: **`ai@7` ↔ `openai-compatible@3.x` ↔ `google@4.x`** (all sharing `@ai-sdk/provider@4.x` / `@ai-sdk/provider-utils@5.x`).
Source: `npm view ai dist-tags --json`, `npm view @ai-sdk/openai-compatible dist-tags --json`, `npm view @ai-sdk/google dist-tags --json`.

---

## 1. Peer-deps of `@ai-sdk/openai-compatible@3.0.12`

**Claim to confirm:** that it requires `@ai-sdk/provider@4.x`.
**Result: CONFIRMED — but via an exact-pinned `dependency`, not a `peerDependency`.** It does **not** peer-depend on `ai` or `@ai-sdk/provider`; its only peer is `zod`.

Exact output of `npm view @ai-sdk/openai-compatible@3.0.12 peerDependencies dependencies version --json`:

```json
{
  "peerDependencies": {
    "zod": "^3.25.76 || ^4.1.8"
  },
  "dependencies": {
    "@ai-sdk/provider": "4.0.3",
    "@ai-sdk/provider-utils": "5.0.11"
  },
  "version": "3.0.12"
}
```

- `@ai-sdk/provider`: **`4.0.3`** (exact pin) → satisfies "requires provider 4.x". ✅
- `@ai-sdk/provider-utils`: **`5.0.11`** (exact pin).
- Peer on `ai`: **none**. Peer on `@ai-sdk/provider`: **none**. Peer on `zod`: **`^3.25.76 || ^4.1.8`**.

Cross-check (GitHub source, `packages/openai-compatible/package.json` on `main`): `version: 3.0.12`, `dependencies: { "@ai-sdk/provider": "workspace:*", "@ai-sdk/provider-utils": "workspace:*" }`, `peerDependencies: { "zod": "^3.25.76 || ^4.1.8" }` — same structure; `workspace:*` is resolved to the exact pin at publish time.
Source: <https://raw.githubusercontent.com/vercel/ai/main/packages/openai-compatible/package.json>

Also confirmed there is no hidden `ai` peer — full JSON inspection shows only `zod` under `peerDependencies` (`npm view @ai-sdk/openai-compatible@3.0.12 --json`).

> Note on `^3.0.12`: the project pins `"^3.0.12"`. Right now `latest` **is** `3.0.12`, so `^3.0.12` currently resolves to exactly `3.0.12`. Future `3.0.x` patches could bump the pinned `provider-utils`, which would then differ from `ai@7.0.31`'s pin. If you want a guaranteed single-instance install, pin exact versions (see snippet below) or keep `ai`/providers upgraded together.

---

## 2. Peer-deps / deps of `ai@7.0.31` and whole-set resolution

Exact output of `npm view ai@7.0.31 dependencies peerDependencies version --json`:

```json
{
  "dependencies": {
    "@ai-sdk/gateway": "4.0.23",
    "@ai-sdk/provider": "4.0.3",
    "@ai-sdk/provider-utils": "5.0.11"
  },
  "peerDependencies": {
    "zod": "^3.25.76 || ^4.1.8"
  },
  "version": "7.0.31"
}
```

- `ai@7.0.31` pins **`@ai-sdk/provider@4.0.3`** and **`@ai-sdk/provider-utils@5.0.11`** — **identical** to `@ai-sdk/openai-compatible@3.0.12`.
- Only peer: **`zod` `^3.25.76 || ^4.1.8`**. No peer on any `@ai-sdk/*`.
- It also pulls `@ai-sdk/gateway@4.0.23`, which itself pins the same `@ai-sdk/provider@4.0.3` + `@ai-sdk/provider-utils@5.0.11` (`npm view @ai-sdk/gateway@4.0.23 dependencies peerDependencies --json`), so the transitive tree stays aligned.

**`@ai-sdk/provider@4.0.3`** — exists and is the current 4.x tip. `npm view @ai-sdk/provider@4.0.3 version dependencies --json` →

```json
{ "version": "4.0.3", "dependencies": { "json-schema": "^0.4.0" } }
```

The tail of `npm view @ai-sdk/provider versions --json` ends at `... "4.0.0", "4.0.1", "4.0.2", "4.0.3"` — so `4.0.3` is the latest published `@ai-sdk/provider@4`.

**`@ai-sdk/provider-utils@5.0.11`** — `npm view @ai-sdk/provider-utils@5.0.11 peerDependencies dependencies version --json` →

```json
{
  "peerDependencies": { "zod": "^3.25.76 || ^4.1.8" },
  "dependencies": {
    "@workflow/serde": "4.1.0",
    "@ai-sdk/provider": "4.0.3",
    "eventsource-parser": "^3.0.8",
    "@standard-schema/spec": "^1.1.0"
  },
  "version": "5.0.11"
}
```

It pins the same `@ai-sdk/provider@4.0.3`, so everything collapses to a single `@ai-sdk/provider@4.0.3` and a single `@ai-sdk/provider-utils@5.0.11`.

**Whole-set resolution — `ai@7.0.31` + `@ai-sdk/openai-compatible@3.0.12` + `@ai-sdk/provider@4.0.3`:** ✅ **No conflict.**
- No `ai`/`@ai-sdk/provider` peer edges exist to conflict.
- Every package pins the identical `@ai-sdk/provider@4.0.3` and `@ai-sdk/provider-utils@5.0.11` → a single deduped instance of each.
- The one real peer constraint, **`zod`**, is the same across all packages: **`^3.25.76 || ^4.1.8`**. The project must provide a `zod` in that range (i.e. `zod@^3.25.76`, or `zod@^4.1.8`). This is the only version the consumer actually has to satisfy.

Note: putting `@ai-sdk/provider@^4.0.3` directly in your `package.json` is redundant (it is already pulled and pinned transitively) but harmless — `^4.0.3` is satisfied by the pinned `4.0.3`.

---

## 3. `@ai-sdk/google` version compatible with `ai@7.0.31`

**Recommended: `@ai-sdk/google@4.0.18`** (current `latest`).

`npm view @ai-sdk/google@4.0.18 peerDependencies dependencies --json` →

```json
{
  "peerDependencies": { "zod": "^3.25.76 || ^4.1.8" },
  "dependencies": {
    "@ai-sdk/provider": "4.0.3",
    "@ai-sdk/provider-utils": "5.0.11"
  }
}
```

This pins **exactly** `@ai-sdk/provider@4.0.3` + `@ai-sdk/provider-utils@5.0.11` — byte-for-byte the same as `ai@7.0.31` and `@ai-sdk/openai-compatible@3.0.12` → clean single-instance install, no duplicate provider trees.

**The whole `@ai-sdk/google@4.0.x` line is the `ai@7` line** (dist-tag `latest → 4.0.18`; the `ai-v6` tag points at `3.0.95` and `ai-v5` at `2.0.82`). Any `4.0.x` works with `ai@7`/`provider@4.x`, but earlier `4.0.x` releases pin *older* provider-utils and therefore won't dedupe with `ai@7.0.31`:

- `@ai-sdk/google@4.0.18` → `@ai-sdk/provider@4.0.3`, `@ai-sdk/provider-utils@5.0.11` ✅ **exact match — recommended**
- `@ai-sdk/google@4.0.0` → `@ai-sdk/provider@4.0.0`, `@ai-sdk/provider-utils@5.0.0` (compatible major, but installs a *second* nested `provider-utils@5.0.0` alongside `ai`'s `5.0.11`)
- `@ai-sdk/google@3.0.95` → `@ai-sdk/provider@3.0.14`, `@ai-sdk/provider-utils@4.0.40` ❌ **this is the `ai@6` line — do not use with `ai@7`**
- `@ai-sdk/google@3.0.0` → `@ai-sdk/provider@3.0.0`, `@ai-sdk/provider-utils@4.0.0` ❌ `ai@6` line

**Range guidance:** use `@ai-sdk/google@^4.0.0` for `ai@7` (major-compatible), and prefer the **latest `4.0.x`** (`4.0.18`) so the pinned `@ai-sdk/provider-utils` matches `ai@7.0.31`'s. Pin `4.0.18` exactly if you want a guaranteed single provider-utils instance.
Source: `npm view @ai-sdk/google versions --json`, `npm view @ai-sdk/google dist-tags --json`, and the per-version `npm view @ai-sdk/google@<v> ...` calls above. GitHub cross-check (`packages/google/package.json`, `main`): `version 4.0.18`, deps `@ai-sdk/provider`/`@ai-sdk/provider-utils` as `workspace:*`, peer `zod ^3.25.76 || ^4.1.8` — <https://raw.githubusercontent.com/vercel/ai/main/packages/google/package.json>.

---

## 4. How to use them together

Both providers build a model with `provider('model-id')` and hand it to `generateText`/`streamText` from `ai`. This construction API has been stable across AI SDK **v5 → v6 → v7** — nothing about provider or model construction changed for these calls between v5 and v7, so v5-era snippets for `createOpenAICompatible` and the Google provider apply unchanged to `ai@7`. (The larger breaking changes were at v4→v5: the move to the `provider('model-id')` factory form and the message-format overhaul. v7 keeps that shape.)

```ts
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateText, streamText } from 'ai';

// OpenAI-compatible endpoint (any server exposing the OpenAI /v1 shape)
const compat = createOpenAICompatible({
  name: 'my-provider',
  baseURL: 'https://api.provider.com/v1',
  apiKey: process.env.PROVIDER_API_KEY,
  // includeUsage: true,        // optional: ask the server to return token usage
  // headers: { 'X-Extra': '…' } // optional: added after the Bearer apiKey header
});

// Google Generative AI (Gemini)
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});
// Shortcut: `import { google } from '@ai-sdk/google'` gives a default instance
// that reads GOOGLE_GENERATIVE_AI_API_KEY from the environment automatically.

// One-shot generation
const { text } = await generateText({
  model: compat('model-id'),
  prompt: 'Write a vegetarian lasagna recipe for 4 people.',
});

// Streaming
const result = streamText({
  model: google('gemini-2.5-flash'),
  prompt: 'Explain quantum entanglement to a 10-year-old.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
```

Notes:
- `createOpenAICompatible({ name, baseURL, apiKey, ... })` and the `compat('model-id')` call are quoted directly from the official docs example (verbatim: `import { createOpenAICompatible } from '@ai-sdk/openai-compatible'`, then `provider('model-id')` passed as `model` to `generateText`). `baseURL` sets the URL prefix; `apiKey` becomes the `Authorization: Bearer <apiKey>` header; `headers` are merged after that.
- The Google snippet follows the same factory pattern from the AI SDK Google provider docs — `createGoogleGenerativeAI({ apiKey })` (or the ready-made `google` export) then `google('gemini-2.5-flash')`. Model-id strings should match what the docs list for your target Gemini model.
- Only `zod@^3.25.76 || ^4.1.8` needs to be installed by the consumer to satisfy the shared peer.
Source (openai-compatible usage, verbatim example): <https://ai-sdk.dev/providers/openai-compatible-providers>. Source (Google provider factory + `google('model')` pattern): <https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai>.

---

## Recommended `package.json` snippet (verified to resolve cleanly)

```jsonc
{
  "dependencies": {
    "ai": "7.0.31",
    "@ai-sdk/openai-compatible": "3.0.12",
    "@ai-sdk/google": "4.0.18",
    "zod": "^3.25.76",            // satisfies the shared peer (^3.25.76 || ^4.1.8); zod@^4.1.8 also OK
    "@ai-sdk/provider": "4.0.3"   // OPTIONAL / redundant — pulled transitively; keep only if you import it directly
  }
}
```

Why this set: `ai@7.0.31`, `@ai-sdk/openai-compatible@3.0.12`, and `@ai-sdk/google@4.0.18` each pin the **identical** `@ai-sdk/provider@4.0.3` + `@ai-sdk/provider-utils@5.0.11`, so the tree dedupes to one instance of each and there are no peer conflicts (the only peer, `zod`, is satisfied once). Exact pins (not `^`) are used for the `@ai-sdk/*` packages to keep the pinned `provider-utils` aligned; if you prefer ranges, `"@ai-sdk/google": "^4.0.0"` and `"@ai-sdk/openai-compatible": "^3.0.0"` stay within the `ai@7` train, at the cost of possible duplicate nested `provider-utils` when a provider lags behind `ai`'s patch level.

---

## Sources

All `npm view` commands were run against the public npm registry on 2026-07-18; outputs are quoted verbatim above.

- `npm view @ai-sdk/openai-compatible@3.0.12 peerDependencies dependencies version --json`
- `npm view @ai-sdk/openai-compatible@3.0.12 --json` (full — confirmed only `zod` under peerDependencies)
- `npm view @ai-sdk/openai-compatible dist-tags --json`
- `npm view ai@7.0.31 dependencies peerDependencies version --json`
- `npm view ai dist-tags --json`
- `npm view @ai-sdk/provider@4.0.3 version dependencies --json`
- `npm view @ai-sdk/provider versions --json` (tail confirms 4.0.3 is latest 4.x)
- `npm view @ai-sdk/provider-utils@5.0.11 peerDependencies dependencies version --json`
- `npm view @ai-sdk/gateway@4.0.23 dependencies peerDependencies --json`
- `npm view @ai-sdk/google versions --json`
- `npm view @ai-sdk/google dist-tags --json`
- `npm view @ai-sdk/google@4.0.18 peerDependencies dependencies --json`
- `npm view @ai-sdk/google@4.0.0 peerDependencies dependencies --json`
- `npm view @ai-sdk/google@3.0.95 peerDependencies dependencies --json`
- `npm view @ai-sdk/google@3.0.0 peerDependencies dependencies --json`
- GitHub monorepo source (cross-check, `main` branch):
  - <https://raw.githubusercontent.com/vercel/ai/main/packages/openai-compatible/package.json>
  - <https://raw.githubusercontent.com/vercel/ai/main/packages/google/package.json>
- Official docs (usage snippets):
  - <https://ai-sdk.dev/providers/openai-compatible-providers>
  - <https://ai-sdk.dev/providers/ai-sdk-providers/google-generative-ai>
