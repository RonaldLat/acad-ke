<script lang="ts">
	let {
		initials,
		logoUrl = null,
		schoolName,
		size = 'md'
	}: {
		initials: string;
		logoUrl?: string | null;
		schoolName: string;
		size?: 'sm' | 'md' | 'lg';
	} = $props();

	let imgFailed = $state(false);

	const sizeClass = $derived(
		size === 'sm' ? 'h-9 w-9 text-xs' : size === 'lg' ? 'h-14 w-14 text-base' : 'h-11 w-11 text-sm'
	);
</script>

{#if logoUrl && !imgFailed}
	<img
		src={logoUrl}
		alt="{schoolName} crest"
		class="{sizeClass} shrink-0 rounded-xl bg-white object-contain p-1 shadow-sm ring-1 ring-white/20"
		onerror={() => (imgFailed = true)}
	/>
{:else}
	<span
		aria-hidden="true"
		class="{sizeClass} relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-accent font-bold tracking-wider text-white shadow-sm ring-1 ring-white/25"
	>
		<svg class="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 40 40" fill="none">
			<path
				d="M20 3 34 8v11c0 8.5-5.8 14.8-14 18-8.2-3.2-14-9.5-14-18V8L20 3Z"
				stroke="currentColor"
				stroke-width="2"
			/>
		</svg>
		<span class="relative font-semibold">{initials}</span>
	</span>
{/if}
