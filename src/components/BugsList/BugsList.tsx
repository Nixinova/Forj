import { useState } from "react";
import bugs from "../../data/bugs.json" with { type: "json" };
import type { Bug } from "../../types/Bug";
// @ts-ignore css bundle import
import s from "./BugsList.module.css";
import { Filters } from "../Filters/Filters";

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
					</div>
				))}
				{!bugsList.length && <div className={s.noResults}>No results found</div>}
			</div>
			<div className={s.bugDetails}>
				{selectedBug && (
					<>
						<span className={s.bugId}>{selectedBug.id}</span>
						<h2 className={s.bugTitle}>{selectedBug.title}</h2>
						<span className={s.bugDateTime}>
							<a href={selectedBug.url} target="_blank" rel="noopener noreferrer">
								{new Date(selectedBug.dateTime).toUTCString()}
							</a>
						</span>
						<p className={s.bugDescription}>{selectedBug.description}</p>
						<span className={s.bugReactions}>
							{selectedBug.reactions?.map((reaction) => (
								<span key={reaction.emoji} className={s.bugReaction}>
									{reaction.emoji}
									{reaction.count}
								</span>
							))}
						</span>
						<div className={s.bugReplies}>
							{selectedBug.replies?.map((reply) => (
								<div key={reply.id} className={s.bugReply}>
									<span className={s.bugReplyUser}>{reply.user.displayName}</span>
									<span className={s.bugReplyRoleLabel} style={{ backgroundColor: reply.user.topRole?.colour }}>
										{reply.user.topRole?.name}
									</span>
									<span className={s.bugReplyDateTime}>
										<a href={reply.url} target="_blank" rel="noopener noreferrer">
											{new Date(reply.dateTime).toUTCString()}
										</a>
									</span>
									<p className={s.bugReplyText}>{reply.text}</p>
									<span className={s.bugReplyReactions}>
										{reply.reactions?.map((reaction) => (
											<span key={reaction.emoji} className={s.bugReplyReaction}>
												{reaction.emoji}
												{reaction.count}
											</span>
										))}
									</span>
								</div>
							))}
						</div>
					</>
				)}
			</div>
		</div>
	);
}
