export function formatDate(date: Date): string {
	return date.toUTCString().replace("GMT", "UTC");
}
