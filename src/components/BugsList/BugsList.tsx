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
import { useNavigate, useSearchParams } from "react-router";

export function BugsList() {
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();
	const urlBugId = location.pathname.slice(1);
	const [bugsList, setFilteredBugs] = useState<Bug[]>(bugs);
	const [selectedBug, setSelectedBug] = useState<Bug | null>(urlBugId ? (bugs.find((b) => b.id === urlBugId) ?? null) : null);

	return (
		<div className={s.bugsList}>
			<div className={s.bugListSidebar}>
				<Filters setFilteredBugs={setFilteredBugs} />
				{bugsList.map((bug: Bug) => (
					<div
						key={bug.id}
						className={[s.bugItem, selectedBug?.id === bug.id ? s.selectedBugItem : ""].join(" ")}
						onClick={() => {
							navigate(`/${bug.id}?${searchParams}`);
							setSelectedBug(bugs.find((b) => b.id === bug.id) ?? null);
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
