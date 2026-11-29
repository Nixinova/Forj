export function formatDate(date: Date): string {
	const [, month, day, year] = date.toDateString().split(" ");
	return `${day} ${month} ${year}`;
}

export function formatDateTime(date: Date): string {
	return date.toUTCString().replace("GMT", "UTC");
}
