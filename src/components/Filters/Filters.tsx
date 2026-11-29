// @ts-ignore css bundle import
import s from "./Filters.module.css";
import { VersionsInfo } from "../../data/versions";
import { tuToDateRange } from "../../utils/tuToDateRange";
import { useEffect, useState } from "react";
import type { Bug } from "../../types/Bug";

type FiltersProps = {
	bugs: Bug[];
	setFilteredBugs: (bugs: Bug[]) => void;
};

export function Filters({ bugs, setFilteredBugs }: FiltersProps) {
	const [search, setSearch] = useState<string | null>(null);
	const [dateRange, setDateRange] = useState<{ min: Date; max: Date } | null>(null);

	useEffect(() => {
		const inclusionFilter = (bug: Bug) => {
			const matchesSearch = !search || JSON.stringify(Object.values(bug)).toLocaleLowerCase().includes(search.toLocaleLowerCase());
			const matchesDateRange = !dateRange || (new Date(bug.dateTime) >= dateRange.min && new Date(bug.dateTime) <= dateRange.max);
			return matchesSearch && matchesDateRange;
		};
		const newBugs = bugs.filter(inclusionFilter);
		setFilteredBugs(newBugs);
	}, [bugs, search, dateRange]);

	return (
		<>
			<label className={s.label}>
				<>Search: </>
				<input onChange={({ target: { value } }) => setSearch(!value ? null : value)} />
			</label>
			<label className={s.label}>
				<>Reported version: </>
				<select onChange={({ target: { value } }) => setDateRange(!value ? null : tuToDateRange(value))}>
					<option></option>
					{VersionsInfo.map((x) => (
						<option key={x.version}>{x.name}</option>
					))}
				</select>
			</label>
		</>
	);
}
