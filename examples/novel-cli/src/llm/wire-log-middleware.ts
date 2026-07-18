import { appendFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import type { LanguageModelV4StreamPart } from "@ai-sdk/provider";
import type { LanguageModelMiddleware } from "ai";

// Wire-level trace: logs the exact request params and raw reply crossing to the
// proxy, one JSONL line per call. Meant to sit INNERMOST in the middleware chain
// so it sees what jsonTextMiddleware actually sent, not what the engine asked for.
export function createWireLogMiddleware(logPath: string): LanguageModelMiddleware {
	mkdirSync(dirname(logPath), { recursive: true });
	const append = (entry: Record<string, unknown>) => {
		appendFileSync(
			logPath,
			`${JSON.stringify({ at: new Date().toISOString(), ...entry })}\n`,
			"utf8",
		);
	};

	return {
		wrapGenerate: async ({ doGenerate, params }) => {
			const result = await doGenerate();
			append({
				kind: "generate",
				params,
				content: result.content,
				finishReason: result.finishReason,
				usage: result.usage,
			});
			return result;
		},
		wrapStream: async ({ doStream, params }) => {
			const { stream, ...rest } = await doStream();
			let text = "";
			const tap = new TransformStream<
				LanguageModelV4StreamPart,
				LanguageModelV4StreamPart
			>({
				transform(part, controller) {
					if (part.type === "text-delta") text += part.delta;
					controller.enqueue(part);
				},
				flush() {
					append({ kind: "stream", params, text });
				},
			});
			return { stream: stream.pipeThrough(tap), ...rest };
		},
	};
}
