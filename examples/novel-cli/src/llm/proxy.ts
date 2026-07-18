import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { wrapProvider } from "ai";
import { jsonTextMiddleware } from "./json-text-middleware.js";
import type { ModelProvider } from "./model-provider.js";

// The proxy runs locally; the base URL is a default, not a secret. It stays internal
// so every caller passes an override or nothing, never repeats the fallback.
const DEFAULT_BASE_URL = "http://localhost:20128/v1";

const PROVIDER_NAME = "9router";

export interface ProxyConfig {
	apiKey: string;
	baseURL?: string;
}

// The one place a real connection to the proxy is opened, so it lives in composition
// roots only (never in a package a test can reach). The quirk-fix is applied
// provider-wide: every model drawn carries it without a caller asking.
export function createProxyModelProvider({
	apiKey,
	baseURL = DEFAULT_BASE_URL,
}: ProxyConfig): ModelProvider {
	const provider = createOpenAICompatible({
		name: PROVIDER_NAME,
		baseURL,
		apiKey,
	});
	return wrapProvider({
		provider,
		languageModelMiddleware: jsonTextMiddleware,
	});
}
