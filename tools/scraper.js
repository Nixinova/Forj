const selectors = {
	threadTitle: 'div[class*="chat"] > section[class*="chatContent"][aria-label]',
	reactions: '.container:has(div[class*="reactButtons"]) div[id^="message-reactions"] div[class*="reactionInner"][role="button"]',
	msg: 'div[class*="chat"] [data-list-id="chat-messages"] li[id^="chat-messages-"]',
	msg_text: 'div[class*="contents"] > div[id^="message-content"]',
	msg_reply: 'div[id^="message-reply-context"] div[id^="message-content"]',
	msg_userText: 'span[id^="message-username"] > span:first-child',
	msg_topRole: 'span[id^="message-username"] > span:last-child',
	msg_time: 'time[id^="message-timestamp"]',
	msg_reactions: 'div[id^="message-reactions"] div[class*="reactionInner"][role="button"]',
	msg_reactions_emoji: 'img[class="emoji"]',
	msg_reactions_count: 'div[class*="reactionCount"]',
	msg_attachments: 'div[id^="message-accessories"] :is(.imageWrapper a, video source)',
};

function scrape() {
	window.bugs ??= {};

	prepare();

	/** @type {Partial<import('../src/types/Bug').Bug>} */
	const newBug = {};

	const getReactions = (elements) =>
		Array.from(elements).map((reaction) => {
			const emoji = reaction.querySelector(selectors.msg_reactions_emoji);
			const count = reaction.querySelector(selectors.msg_reactions_count);
			return { emoji: emoji.alt, count: Number(count.textContent) };
		});

	newBug.title = document
		.querySelector(selectors.threadTitle)
		.getAttribute("aria-label")
		.replace(/ \(thread\)$/, "");
	const threadReactions = document.querySelector(selectors.reactions);
	newBug.reactions = threadReactions ? getReactions([threadReactions]) : [];

	const msgs = Array.from(document.querySelectorAll(selectors.msg));
	let lastUser, lastRole;
	for (let i = 0; i < msgs.length; i++) {
		const msg = msgs[i];
		const msgText = msg.querySelector(selectors.msg_text);
		const msgReply = msg.querySelector(selectors.msg_reply);
		const msgUser = (lastUser = msg.querySelector(selectors.msg_userText) || lastUser);
		const msgRole = (lastRole = msg.querySelector(selectors.msg_topRole) || lastRole);
		const msgTime = msg.querySelector(selectors.msg_time).getAttribute("datetime");
		const msgReactions = getReactions(msg.querySelectorAll(selectors.msg_reactions));
		const msgAttachments = msg.querySelectorAll(selectors.msg_attachments);
		if (i === 0) {
			const match = msgText.textContent.match(/^ID:\s?(\S+)\s+Description:\s+(.+)\s+Please add any relevant images as a reply.$/s);
			newBug.url = window.location.href;
			newBug.id = match[1];
			newBug.description = match[2];
			newBug.dateTime = msgTime;
		} else {
			newBug.replies ??= [];
			newBug.replies.push({
				url: window.location.href.replace(/\d+\/threads\/\d+$/, "") + msg.id.split("-").slice(2).join("/"),
				id: msgs[i].id.split("-")[3],
				user: {
					displayName: msgUser.textContent,
					colour: msgUser.style.color || msgUser.style.textDecorationColor,
					specialRole: msgRole.textContent !== msgUser.textContent ? msgRole.textContent.replace(/ Level \d+/, "") : undefined,
				},
				text: msgText?.textContent ?? "",
				replyTo: msgReply?.id.replace("message-content-", ""),
				dateTime: msgTime,
				reactions: msgReactions,
				attachments: msgAttachments.length
					? // elem is either an <a href> or a <source src>
						[...msgAttachments].map((elem) => ({
							type: elem.getAttribute("data-role") === "img" ? "image" : elem.tagName === "SOURCE" ? "video" : null,
							href: elem.href ?? elem.src,
						}))
					: undefined,
			});
		}
	}

	window.bugs[newBug.id] = newBug;
}

function prepare() {
	// inline all emojis
	document.querySelectorAll("img.emoji").forEach((img) => (img.innerHTML = img.alt));
	// remove hidden text
	document.querySelectorAll(selectors.msg_text + " " + '[class*="hiddenVisually"]').forEach((span) => span.remove());
	// replace all lists (ol, ul) with text bullets
	document.querySelectorAll(selectors.msg_text + " ol, " + selectors.msg_text + " ul").forEach((list) => {
		const text = Array.from(list.querySelectorAll("li"))
			.map((li, index) => `${list.tagName === "OL" ? list.start + index + "." : "•"} ${li.textContent}`)
			.join("\n");
		list.replaceWith(document.createTextNode(text));
	});
	// inline threads links
	document.querySelectorAll("span.channelWithIcon").forEach((span) => (span.innerText = "[[" + span.innerText + "]]"));
}

function copyBugs() {
	copy(JSON.stringify(Array.from(Object.values(window.bugs)), null, 4).replace(/ {4}/g, "\t"));
}

/** map bugs from the bugs.json format into the browser scraping format */
function transformBugs() {
	window.bugs = Object.fromEntries(window.bugs.map((x) => [x.id, x]));
}

scrape();
