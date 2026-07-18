// The proxy's cx/gpt-* models can't honor responseFormat, so JSON arrives as
// chat text — possibly fenced or wrapped in prose. Every structured-output schema
// has an object root, hence the "{" requirement.
export function extractJsonText(raw: string): string | null {
	const trimmed = raw.trim();
	const candidates = [trimmed];

	const fence = /```(?:json)?\s*([\s\S]*?)```/.exec(trimmed);
	if (fence?.[1]) {
		candidates.push(fence[1].trim());
	}

	for (const base of [...candidates]) {
		const start = base.indexOf("{");
		const end = base.lastIndexOf("}");
		if (start !== -1 && end > start) {
			candidates.push(base.slice(start, end + 1));
		}
	}

	return candidates.find(isJsonObjectText) ?? null;
}

function isJsonObjectText(candidate: string): boolean {
	if (!candidate.startsWith("{")) {
		return false;
	}
	try {
		JSON.parse(candidate);
		return true;
	} catch {
		return false;
	}
}
