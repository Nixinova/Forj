import { useState } from "react";
import type { Bug } from "../../types/Bug";
import { dateToTU } from "../../utils/dateToTU";
import { formatDateTime } from "../../utils/formatDate";
// @ts-ignore css bundle import
import s from "./BugDetails.module.css";

export function BugDetails({ bug }: { bug: Bug }) {
	document.querySelector("title")!.innerText = "Forj | " + bug.title;
	const [copied, setCopied] = useState(false);
	return (
		<>
			<span
				className={[s.bugId, copied ? "" : s.copyable].join(" ")}
				title={copied ? "Copied" : "Copy"}
				onClick={() => {
					navigator.clipboard.writeText(location.href);
					setCopied(true);
				}}
			>
				{bug.id}
			</span>
			<h2 className={s.bugTitle}>{bug.title}</h2>
			<span className={s.bugDateTime}>
				<a className={s.url} href={bug.url} target="_blank" rel="noopener noreferrer">
					{formatDateTime(new Date(bug.dateTime))}
				</a>{" "}
				• {dateToTU(new Date(bug.dateTime))?.name}
			</span>
			<p className={s.bugDescription}>{bug.description.trim()}</p>
			<span className={s.bugReactions}>
				{bug.reactions?.map((reaction) => (
					<span key={reaction.emoji} className={s.bugReaction}>
						{reaction.emoji.length > 2 ? ":" + reaction.emoji + ":" : reaction.emoji}
						&thinsp;
						{reaction.count}
					</span>
				))}
			</span>
			<div className={s.bugReplies}>
				{bug.replies?.map((reply, index) => (
					<div key={reply.id} className={s.bugReply}>
						{reply.user.displayName !== bug.replies?.[index - 1]?.user.displayName && (
							<div className={s.bugReplyUser}>
								<span className={s.bugReplyUsername} style={{ color: reply.user.colour }}>
									{reply.user.displayName}
								</span>
								<span className={s.bugReplyRoleLabel}>{reply.user.specialRole}</span>
							</div>
						)}
						<span className={s.bugReplyDateTime}>
							<a className={s.url} href={reply.url} target="_blank" rel="noopener noreferrer">
								{formatDateTime(new Date(reply.dateTime))}
							</a>{" "}
							• {dateToTU(new Date(reply.dateTime))?.name}
						</span>
						<span className={s.bugReplyTo}>
							{[bug.replies?.find((x) => x.id === reply.replyTo)]
								.filter((x) => !!x)
								.map((replyTo) => (
									<a href={"#" + replyTo.id} className={s.bugReplyToLink}>
										<span className={s.bugReplyToUsername}>
											{replyTo.user.displayName}
										</span>{' '}
										{replyTo.text.replace(/(?<=^.{60}).+$/, "...")}
									</a>
								))}
						</span>
						<p className={s.bugReplyText} id={reply.id}>
							{reply.text}
						</p>
						<span className={s.bugReplyAttachments}>
							{reply.attachments?.map((attachment, i) => (
								<a key={i} className={s.bugReplyAttachment} title="Go to original message to view attachment">
									{{ image: "🖼️", video: "🎞️" }[attachment.type]}
								</a>
							))}
						</span>
						<span className={s.bugReplyReactions}>
							{reply.reactions?.map((reaction) => (
								<span key={reaction.emoji} className={s.bugReplyReaction}>
									{reaction.emoji.length > 2 ? ":" + reaction.emoji + ":" : reaction.emoji}
									&thinsp;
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
