import { useState } from "react";
import bugs from "../../data/bugs.json" with { type: "json" };
import type { Bug } from "../../types/Bug";
// @ts-ignore css bundle import
import s from "./BugsList.module.css";
import { Filters } from "../Filters/Filters";
import { BugDetails } from "../BugDetails/BugDetails";
import { dateToTU } from "../../utils/dateToTU";
import { isBugTriaged } from "../../utils/isBugTriaged";
import { formatDate } from "../../utils/formatDate";
import { getUrlBug, saveUrlBug } from "../../utils/urlNav";

export function BugsList() {
	const [selectedBug, setSelectedBug] = useState<Bug | null>(getUrlBug());
	const [filteredBugs, setFilteredBugs] = useState<Bug[]>(bugs);

	const bugsList = filteredBugs.sort((a, b) => -a.dateTime.localeCompare(b.dateTime));

	return (
		<div className={s.bugsList}>
			<div className={s.bugListSidebar}>
				<Filters setFilteredBugs={setFilteredBugs} />
				{bugsList.map((bug: Bug) => (
					<div
						key={bug.id}
						className={[s.bugItem, selectedBug?.id === bug.id ? s.selectedBugItem : ""].join(" ")}
						onClick={() => {
							setSelectedBug(bug);
							saveUrlBug(bug.id);
						}}
					>
						<h2 className={s.bugTitle}>{bug.title}</h2>
						<span className={s.bugDate}>
							{formatDate(new Date(bug.dateTime))}
							{bug.replies && new Date(bug.dateTime).toDateString() !== new Date(bug.replies.at(-1)!.dateTime).toDateString() && (
								<> &ndash; {formatDate(new Date(bug.replies.at(-1)!.dateTime))}</>
							)}
						</span>
						<span className={s.pill}>{dateToTU(new Date(bug.dateTime))?.name}</span>
						<span className={s.pill}>{bug.reactions?.map((x) => x.emoji + x.count)}</span>
						<span className={s.pill}>💬 {bug.replies?.length ?? 0}</span>
						<span className={[s.pill, s.smallPill].join(" ")}>{isBugTriaged(bug) ? "Triaged" : ""}</span>
					</div>
				))}
				{!bugsList.length && <div className={s.noResults}>No results found</div>}
			</div>
			<div className={s.bugDetails}>{selectedBug && <BugDetails key={selectedBug.id} bug={selectedBug} />}</div>
		</div>
	);
}
