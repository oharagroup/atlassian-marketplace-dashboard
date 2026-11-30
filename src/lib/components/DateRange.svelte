<script lang="ts">
	import { type DateRange, dateRange, lastMonth, thisFinancialYear, thisMonth, yesterday } from "$lib/state/date-range.svelte";

	const presets: { label: string; range: () => DateRange }[] = [
		{ label: "Yesterday", range: yesterday },
		{ label: "This month", range: thisMonth },
		{ label: "Last month", range: lastMonth },
		{ label: "This year", range: thisFinancialYear },
	],
		newDateRange = $state({ ...dateRange });

	function updateStart(start: string): void {
		newDateRange.start = start;
		if (newDateRange.end && start > newDateRange.end) {
			newDateRange.end = start;
		}
	}

	function updateEnd(end: string): void {
		newDateRange.end = end;
		if (newDateRange.start && newDateRange.start > end) {
			newDateRange.start = end;
		}
	}

	function onclick(): void {
		Object.assign(dateRange, newDateRange);
	}

	function selectPreset(range: () => DateRange): void {
		Object.assign(newDateRange, range());
		onclick();
	}
</script>

<form>
	<label>
		From
		<input type="date" bind:value={(): string => newDateRange.start, updateStart}/>
	</label>
	<label>
		To
		<input type="date" bind:value={(): string => newDateRange.end, updateEnd}/>
	</label>
	<button {onclick} type="button">Go</button>
	<div class="presets">
		{#each presets as { label, range } (label)}
			<button onclick={(): void => selectPreset(range)} type="button">{label}</button>
		{/each}
	</div>
</form>

<style>
	form {
		display: flex;
		flex-direction: column;
		flex-wrap: wrap;
		flex-grow: 0;
		gap: 1rem;
		align-items: end;

		label {
			display: flex;
			gap: 0.5rem;
			align-items: center;
			font-weight: 500;

			input {
				border: 1px solid var(--border-secondary);
				border-radius: 0.5rem;
				padding: 0.5rem;
				color: var(--text-primary);
				appearance: none;
			}
		}

		> button {
			border: 1px solid var(--border-secondary);
			border-radius: 0.5rem;
			padding: 0.34rem;
			min-width: 5rem;
			font-size: 1.25rem;
			margin-left: auto;
			color: var(--text-primary);
		}

		.presets {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			gap: 0.4rem;

			button {
				border: 1px solid var(--border-secondary);
				border-radius: 999px;
				padding: 0.25rem 0.5rem;
				font-size: 0.75rem;
				color: var(--text-secondary);
				background: transparent;
			}
		}
	}

	@media (max-width: 768px) {
		form {
			display: grid;
			grid-template-columns: repeat(3, auto) 1fr;
			flex-grow: 1;
			gap: 0.4rem;

			label {
				flex-direction: column;
				align-items: start;

				input {
					width: 85px;
					height: 19px;
				}

				input[type="date"]::-webkit-calendar-picker-indicator {
					display: none;
					-webkit-appearance: none;
				}
			}

			> button {
				min-width: 2.5rem;
				margin-left: 0;
			}

			.presets {
				grid-column: 1 / -1;
				grid-template-columns: repeat(auto-fill, minmax(4.5rem, 1fr));

				button {
					padding-inline: 0.2rem;
				}
			}
		}
	}
</style>