import { useState } from "react";
import bugs from "../../data/bugs.json" with { type: "json" };
import type { Bug } from "../../types/Bug";
// @ts-ignore css bundle import
import s from "./BugsList.module.css";
import { Filters } from "../Filters/Filters";
import { BugDetails } from "../BugDetails/BugDetails";
import { dateToTU } from "../../utils/dateToTU";

export function BugsList() {
	const [selectedBug, setSelectedBug] = useState<Bug | null>(null);

	const [search, setSearch] = useState("");
	const [dateRange, setDateRange] = useState<{ min: Date; max: Date } | null>(null);
	const inclusionFilter = (bug: Bug) => {
		const matchesSearch = JSON.stringify(Object.values(bug)).toLocaleLowerCase().includes(search.toLocaleLowerCase());
		const matchesDateRange = !dateRange || (new Date(bug.dateTime) >= dateRange.min && new Date(bug.dateTime) <= dateRange.max);
		return matchesSearch && matchesDateRange;
	};

	const bugsList = bugs.filter(inclusionFilter).sort((a, b) => -a.dateTime.localeCompare(b.dateTime));

	return (
		<div className={s.bugsList}>
			<div className={s.bugListSidebar}>
				<Filters onSearchChanged={setSearch} onVersionChanged={setDateRange} />
				{bugsList.map((bug: Bug) => (
					<div key={bug.id} className={[s.bugItem, selectedBug?.id === bug.id ? s.selectedBugItem : ""].join(" ")} onClick={() => setSelectedBug(bug)}>
						<h2 className={s.bugTitle}>{bug.title}</h2>
						<span className={s.pill}>{dateToTU(new Date(bug.dateTime))?.name}</span>
						<span className={s.pill}>💬 {bug.replies?.length ?? 0}</span>
					</div>
				))}
				{!bugsList.length && <div className={s.noResults}>No results found</div>}
			</div>
			<div className={s.bugDetails}>{selectedBug && <BugDetails bug={selectedBug} />}</div>
		</div>
	);
}
