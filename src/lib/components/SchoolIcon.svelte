<script lang="ts">
	import type { SchoolIconName } from '#lib/utils/school.ts';

	let {
		name,
		class: className = 'h-5 w-5'
	}: {
		name: SchoolIconName;
		class?: string;
	} = $props();
</script>

<svg
	class={className}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.85"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if name === 'graduation-cap'}
		<path d="M22 10 12 5 2 10l10 5 10-5Z" />
		<path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
		<path d="M22 10v6" />
	{:else if name === 'book-open'}
		<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2Z" />
		<path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7Z" />
	{:else if name === 'flask'}
		<path d="M9 3h6" />
		<path d="M10 3v6.4L4.7 19.2A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.3-2.3L14 9.4V3" />
		<path d="M7.5 15h9" />
	{:else if name === 'laptop'}
		<rect x="3" y="4" width="18" height="12" rx="2" />
		<path d="M2 20h20" />
	{:else if name === 'trophy'}
		<path d="M6 9H4a2 2 0 0 1-2-2V5h4" />
		<path d="M18 9h2a2 2 0 0 0 2-2V5h-4" />
		<path d="M6 4h12v5a6 6 0 0 1-12 0V4Z" />
		<path d="M12 15v4" />
		<path d="M8 21h8" />
	{:else if name === 'bus'}
		<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6Z" />
		<path d="M4 11h16" />
		<path d="M8 18v2" />
		<path d="M16 18v2" />
		<circle cx="8" cy="14.5" r="0.75" fill="currentColor" stroke="none" />
		<circle cx="16" cy="14.5" r="0.75" fill="currentColor" stroke="none" />
	{:else if name === 'shield-check'}
		<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
		<path d="m9 12 2 2 4-4" />
	{:else if name === 'users'}
		<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
		<circle cx="9" cy="7" r="4" />
		<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
		<path d="M16 3.13a4 4 0 0 1 0 7.75" />
	{:else if name === 'clock'}
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3 2" />
	{:else if name === 'map-pin'}
		<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
		<circle cx="12" cy="10" r="3" />
	{:else if name === 'phone'}
		<path
			d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.2a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92Z"
		/>
	{:else if name === 'mail'}
		<rect x="2" y="4" width="20" height="16" rx="2" />
		<path d="m22 7-10 6L2 7" />
	{:else if name === 'message-circle'}
		<path
			d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"
		/>
	{:else if name === 'star'}
		<polygon
			points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
			fill="currentColor"
			stroke="none"
		/>
	{:else if name === 'calendar'}
		<rect x="3" y="4" width="18" height="18" rx="2" />
		<path d="M16 2v4M8 2v4M3 10h18" />
	{:else if name === 'check-circle'}
		<circle cx="12" cy="12" r="9" />
		<path d="m8.5 12 2.3 2.3 4.7-4.8" />
	{:else if name === 'sparkles'}
		<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
	{:else if name === 'heart'}
		<path
			d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
		/>
	{:else if name === 'award'}
		<circle cx="12" cy="8" r="6" />
		<path d="m15.48 12.89 1.52 9.11-5-3-5 3 1.52-9.11" />
	{:else if name === 'music'}
		<path d="M9 18V5l12-2v13" />
		<circle cx="6" cy="18" r="3" />
		<circle cx="18" cy="16" r="3" />
	{:else if name === 'globe'}
		<circle cx="12" cy="12" r="9" />
		<path d="M3 12h18" />
		<path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
	{:else if name === 'arrow-right'}
		<path d="M5 12h14" />
		<path d="m13 6 6 6-6 6" />
	{:else if name === 'external-link'}
		<path d="M15 3h6v6" />
		<path d="M10 14 21 3" />
		<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
	{:else if name === 'menu'}
		<path d="M4 6h16M4 12h16M4 18h16" />
	{:else if name === 'x'}
		<path d="M18 6 6 18M6 6l12 12" />
	{:else if name === 'compass'}
		<circle cx="12" cy="12" r="9" />
		<polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
	{:else if name === 'wallet'}
		<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
		<path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
		<path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
	{:else if name === 'utensils'}
		<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
		<path d="M7 2v20" />
		<path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
	{:else if name === 'library'}
		<path d="m16 6 4 14" />
		<path d="M12 6v14" />
		<path d="M8 8v12" />
		<path d="M4 4v16" />
	{:else if name === 'chevron-down'}
		<path d="m6 9 6 6 6-6" />
	{/if}
</svg>
