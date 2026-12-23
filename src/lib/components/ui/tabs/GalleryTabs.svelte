<script lang="ts">
	import { Tabs } from 'bits-ui';

	let {
		tags,
		value = $bindable('All')
	}: {
		tags: string[];
		value: string;
	} = $props();
</script>

<Tabs.Root bind:value class="w-full sm:w-auto">
	<Tabs.List
		aria-label="Filter school facility photos"
		class="inline-flex max-w-full items-center gap-1 overflow-x-auto scroll-smooth rounded-xl border border-slate-200/80 bg-white p-1 shadow-xs"
	>
		{#each tags as tag (tag)}
			<Tabs.Trigger
				value={tag}
				class="shrink-0 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-slate-600 transition-all duration-200 ease-out hover:bg-slate-100/80 hover:text-brand-900 active:scale-[0.98] data-[state=active]:bg-brand-900 data-[state=active]:text-white data-[state=active]:shadow-sm sm:text-sm"
			>
				{tag}
			</Tabs.Trigger>
		{/each}
	</Tabs.List>
</Tabs.Root>
