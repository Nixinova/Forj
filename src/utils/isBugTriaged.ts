import type { Bug } from "../types/Bug";

export function isBugTriaged(bug: Bug) {
	return [...new Set(bug.replies?.map((x) => x.user.specialRole) ?? [])].filter((role) => role && devRoles.includes(role)).length > 0;
}

const devRoles = ["4J Studios", "Player Support"];
