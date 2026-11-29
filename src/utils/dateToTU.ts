import { VersionsInfo } from "../data/versions";

export function dateToTU(date: Date) {
	const index = VersionsInfo.findIndex((ver) => ver.date > date);
	return index == -1 ? VersionsInfo.at(-1) : VersionsInfo.at(index - 1);
}
