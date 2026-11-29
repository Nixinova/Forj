// @ts-ignore css bundle import
import s from "./Filters.module.css";
import { VersionsInfo } from "../../data/versions";
import { tuToDateRange } from "../../utils/tuToDateRange";
import { useEffect, useState } from "react";
import type { Bug } from "../../types/Bug";
import { isBugTriaged } from "../../utils/isBugTriaged";
import bugs from "../../data/bugs.json" with { type: "json" };

type FiltersProps = {
	setFilteredBugs: (bugs: Bug[]) => void;
};

export function Filters({ setFilteredBugs }: FiltersProps) {
	const [search, setSearch] = useState<string | null>(null);
	const [dateRange, setDateRange] = useState<{ min: Date; max: Date } | null>(null);
	const [status, setStatus] = useState<"triaged" | "untriaged" | null>(null);

	useEffect(() => {
		const inclusionFilter = (bug: Bug) => {
			const matchesSearch = !search || JSON.stringify(Object.values(bug)).toLocaleLowerCase().includes(search.toLocaleLowerCase());
			const matchesDateRange = !dateRange || (new Date(bug.dateTime) >= dateRange.min && new Date(bug.dateTime) <= dateRange.max);
			const matchesStatus = !status || (status === "triaged") === isBugTriaged(bug);
			return matchesSearch && matchesDateRange && matchesStatus;
		};
		const newBugs = bugs.filter(inclusionFilter);
		setFilteredBugs(newBugs);
	}, [bugs, search, dateRange, status]);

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
			<label className={s.label}>
				<>Status: </>
				<select onChange={({ target: { value } }) => setStatus(!value ? null : (value as "triaged" | "untriaged"))}>
					<option></option>
					<option value="triaged">Triaged</option>
					<option value="untriaged">Stale</option>
				</select>
			</label>
		</>
	);
}
