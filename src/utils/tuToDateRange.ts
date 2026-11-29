import { VersionsInfo } from "../data/versions";

export function tuToDateRange(name: string): { min: Date; max: Date } {
	const index = VersionsInfo.findIndex((ver) => ver.name == name || ver.version == name);
	return {
		min: VersionsInfo[index].date,
		max: new Date(+new Date(VersionsInfo[index + 1]?.date) - 1),
	};
}
