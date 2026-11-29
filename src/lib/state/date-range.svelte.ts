import { SvelteDate } from "svelte/reactivity";

export interface DateRange {
	start: string;
	end: string;
}

const DATE_LENGTH = 10,
	JULY = 6;

function toDateString(date: Date): string {
	return date.toISOString().slice(0, DATE_LENGTH);
}

function range(start: Date, end: Date): DateRange {
	return { start: toDateString(start), end: toDateString(end) };
}

export function yesterday(): DateRange {
	const date = new SvelteDate();

	date.setUTCDate(date.getUTCDate() - 1);

	return range(date, date);
}

export function thisMonth(): DateRange {
	const today = new SvelteDate(),
		year = today.getUTCFullYear(),
		month = today.getUTCMonth();

	return range(
		new SvelteDate(Date.UTC(year, month, 1)),
		new SvelteDate(Date.UTC(year, month + 1, 0)),
	);
}

export function lastMonth(): DateRange {
	const today = new SvelteDate(),
		year = today.getUTCFullYear(),
		month = today.getUTCMonth();

	return range(
		new SvelteDate(Date.UTC(year, month - 1, 1)),
		new SvelteDate(Date.UTC(year, month, 0)),
	);
}

export function thisFinancialYear(): DateRange {
	const today = new SvelteDate(),
		startYear =
			today.getUTCMonth() >= JULY
				? today.getUTCFullYear()
				: today.getUTCFullYear() - 1;

	return range(
		new SvelteDate(Date.UTC(startYear, JULY, 1)),
		new SvelteDate(Date.UTC(startYear + 1, JULY, 0)),
	);
}

export const dateRange = $state(yesterday());
