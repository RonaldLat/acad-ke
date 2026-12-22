<script lang="ts">
	import { RadioGroup } from 'bits-ui';

	let {
		name = 'preferredTerm',
		options = ['Term 1', 'Term 2', 'Term 3'],
		value = $bindable('Term 1')
	}: {
		name?: string;
		options?: string[];
		value?: string;
	} = $props();
</script>

<input type="hidden" {name} {value} />
<RadioGroup.Root bind:value class="grid grid-cols-3 gap-2" aria-label="Preferred intake term">
	{#each options as opt}
		<RadioGroup.Item
			value={opt}
			class="flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-2 text-sm font-medium text-slate-700 transition hover:border-brand-800/60 data-[state=checked]:border-brand-900 data-[state=checked]:bg-brand-50 data-[state=checked]:font-bold data-[state=checked]:text-brand-900 data-[state=checked]:ring-1 data-[state=checked]:ring-brand-900/20"
		>
			{opt}
		</RadioGroup.Item>
	{/each}
</RadioGroup.Root>
