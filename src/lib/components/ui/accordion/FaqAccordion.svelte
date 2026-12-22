<script lang="ts">
	import { Accordion } from 'bits-ui';
	import SchoolIcon from '#lib/components/SchoolIcon.svelte';
	import type { FaqItem } from '#lib/utils/school.ts';

	let { items }: { items: FaqItem[] } = $props();
</script>

<Accordion.Root type="single" class="space-y-3">
	{#each items as item, idx}
		<Accordion.Item
			value={`faq-${idx}`}
			class="overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-shadow duration-200 data-[state=open]:border-brand-100 data-[state=open]:shadow-md"
		>
			<Accordion.Header>
				<Accordion.Trigger
					class="group flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-brand-900 transition-colors hover:bg-brand-50/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
				>
					<span>{item.q}</span>
					<span
						class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-900 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-180 group-data-[state=open]:bg-brand-900 group-data-[state=open]:text-accent-on-brand"
					>
						<SchoolIcon name="chevron-down" class="h-4 w-4" />
					</span>
				</Accordion.Trigger>
			</Accordion.Header>
			<Accordion.Content
				class="faq-accordion-content overflow-hidden text-sm leading-relaxed text-slate-600"
			>
				<div class="border-t border-slate-100 px-5 pt-3.5 pb-5">
					{item.a}
				</div>
			</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>
