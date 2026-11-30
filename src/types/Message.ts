import type { Attachment } from "./Attachment";
import type { Reaction } from "./Reaction";
import type { User } from "./User";

type MessageId = string;

export type Message = {
	url: string;
	id: MessageId;
	user: User;
	text: string;
	dateTime: string;
	reactions?: Reaction[];
	replyTo?: MessageId;
	attachments?: Attachment[];
};
