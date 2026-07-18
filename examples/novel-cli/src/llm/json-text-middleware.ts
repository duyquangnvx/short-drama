import type {
	LanguageModelV4CallOptions,
	LanguageModelV4Content,
} from "@ai-sdk/provider";
import type { LanguageModelMiddleware } from "ai";
import { extractJsonText } from "./json-text.js";

const MAX_JSON_ATTEMPTS = 3;

// Rewrites structured-output requests for models that ignore responseFormat
// (the local proxy's cx/gpt-* family): drop responseFormat, ask for a bare
// JSON object in the prompt, then clean the reply so the AI SDK's own parser
// sees pure JSON. Tool-call steps pass through — retrying them would break
// the tool loop. Disposable scaffolding: it compensates for a proxy weakness
// and comes out the day the proxy honors responseFormat.
export const jsonTextMiddleware: LanguageModelMiddleware = {
	wrapGenerate: async ({ doGenerate, params, model }) => {
		if (params.responseFormat?.type !== "json") {
			return doGenerate();
		}

		const transformed = withJsonInstruction(params);
		let last = await model.doGenerate(transformed);
		for (let attempt = 1; ; attempt++) {
			if (last.content.some((part) => part.type === "tool-call")) {
				return last;
			}
			const cleaned = extractJsonText(textOf(last.content));
			if (cleaned !== null) {
				return { ...last, content: [{ type: "text", text: cleaned }] };
			}
			if (attempt >= MAX_JSON_ATTEMPTS) {
				return last;
			}
			last = await model.doGenerate(transformed);
		}
	},
};

function withJsonInstruction(
	params: LanguageModelV4CallOptions,
): LanguageModelV4CallOptions {
	const { responseFormat, ...rest } = params;
	const schema =
		responseFormat?.type === "json" ? responseFormat.schema : undefined;
	const instruction = [
		"Respond with a single JSON object and nothing else — no prose, no markdown fences.",
		...(schema
			? [`It must conform to this JSON Schema:\n${JSON.stringify(schema)}`]
			: []),
	].join("\n");
	return {
		...rest,
		prompt: [
			...rest.prompt,
			{ role: "user", content: [{ type: "text", text: instruction }] },
		],
	};
}

function textOf(content: readonly LanguageModelV4Content[]): string {
	return content
		.filter((part) => part.type === "text")
		.map((part) => part.text)
		.join("");
}
