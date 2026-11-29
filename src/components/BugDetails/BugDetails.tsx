import type { Bug } from "../../types/Bug";
import { dateToTU } from "../../utils/dateToTU";
import { formatDate } from "../../utils/formatDate";
// @ts-ignore css bundle import
import s from "./BugDetails.module.css";

export function BugDetails({ bug }: { bug: Bug }) {
	return (
		<>
			<span className={s.bugId}>{bug.id}</span>
			<h2 className={s.bugTitle}>{bug.title}</h2>
			<span className={s.bugDateTime}>
				<a className={s.url} href={bug.url} target="_blank" rel="noopener noreferrer">
					{formatDate(new Date(bug.dateTime))}
				</a> • {dateToTU(new Date(bug.dateTime))?.name}
			</span>
			<p className={s.bugDescription}>{bug.description}</p>
			<span className={s.bugReactions}>
				{bug.reactions?.map((reaction) => (
					<span key={reaction.emoji} className={s.bugReaction}>
						{reaction.emoji}
						{reaction.count}
					</span>
				))}
			</span>
			<div className={s.bugReplies}>
				{bug.replies?.map((reply) => (
					<div key={reply.id} className={s.bugReply}>
						<span className={s.bugReplyUser}>{reply.user.displayName}</span>
						<span className={s.bugReplyRoleLabel} style={{ backgroundColor: reply.user.topRole?.colour }}>
							{reply.user.topRole?.name}
						</span>
						<span className={s.bugReplyDateTime}>
							<a className={s.url} href={reply.url} target="_blank" rel="noopener noreferrer">
								{formatDate(new Date(reply.dateTime))}
							</a> • {dateToTU(new Date(reply.dateTime))?.name}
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
	);
}
