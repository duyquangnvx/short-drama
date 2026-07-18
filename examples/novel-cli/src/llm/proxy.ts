import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { type LanguageModelMiddleware, wrapProvider } from "ai";
import { jsonTextMiddleware } from "./json-text-middleware.js";
import type { ModelProvider } from "./model-provider.js";

// The proxy runs locally; the base URL is a default, not a secret. It stays internal
// so every caller passes an override or nothing, never repeats the fallback.
const DEFAULT_BASE_URL = "http://localhost:20128/v1";

const PROVIDER_NAME = "9router";

export interface ProxyConfig {
	apiKey: string;
	baseURL?: string;
	// Placed innermost (after jsonTextMiddleware) so it observes the actual wire
	// request, including the JSON instruction the quirk-fix injects.
	wireLog?: LanguageModelMiddleware;
}

// The one place a real connection to the proxy is opened, so it lives in composition
// roots only (never in a package a test can reach). The quirk-fix is applied
// provider-wide: every model drawn carries it without a caller asking.
export function createProxyModelProvider({
	apiKey,
	baseURL = DEFAULT_BASE_URL,
	wireLog,
}: ProxyConfig): ModelProvider {
	const provider = createOpenAICompatible({
		name: PROVIDER_NAME,
		baseURL,
		apiKey,
	});
	return wrapProvider({
		provider,
		languageModelMiddleware: wireLog
			? [jsonTextMiddleware, wireLog]
			: jsonTextMiddleware,
	});
}
