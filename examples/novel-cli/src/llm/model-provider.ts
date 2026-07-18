import type { LanguageModel } from "ai";

export type { LanguageModel };

// The seam every studio feature reaches an LLM through. One method, narrowed from
// AI SDK's own `Provider` interface: a `modelId` in, a provider-agnostic
// `LanguageModel` out, already wired to the proxy and carrying its quirk-fix. It
// deliberately omits `.imageModel`/`.speechModel` — the text-only proxy cannot serve
// them, and an interface should not advertise what it cannot do. Which model a given
// operation gets (a strong drafting model vs a cheap ledger one) is each feature's
// policy, not this seam's; features keep their own role→modelId map and call down.
export interface ModelProvider {
	languageModel(modelId: string): LanguageModel;
}
