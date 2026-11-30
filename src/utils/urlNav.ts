import bugs from "../data/bugs.json" with { type: "json" };
import type { Bug } from "../types/Bug";

const bugIdQueryKey = "id";

export function getUrlBug(): Bug | null {
	const urlBugId = new URLSearchParams(location.search).get(bugIdQueryKey);
	return bugs.find((x) => x.id === urlBugId) ?? null;
}

export function saveUrlBug(bugId: string): void {
	window.history.pushState({}, "", location.origin + "/?" + new URLSearchParams({ [bugIdQueryKey]: bugId }) + location.hash);
}
