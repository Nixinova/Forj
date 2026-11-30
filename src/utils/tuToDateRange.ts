import { VersionsInfo } from "../data/versions";

export function tuToDateRange(name: string): { min: Date; max: Date | null } {
	const index = VersionsInfo.findIndex((ver) => ver.name == name || ver.version == name);
	const maxDate = VersionsInfo[index + 1]?.date;
	return {
		min: VersionsInfo[index].date,
		max: maxDate ? new Date(+new Date(maxDate) - 1) : null,
	};
}
