export function formatDate(date: Date): string {
	return Intl.DateTimeFormat("en-GB", {
		year: "numeric",
		month: "short",
		day: "numeric",
	}).format(date);
}

export function formatDateTime(date: Date): string {
	return (
		Intl.DateTimeFormat("en-GB", {
			year: "numeric",
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			timeZone: "Etc/UTC",
		}).format(date) + " UTC"
	);
}
