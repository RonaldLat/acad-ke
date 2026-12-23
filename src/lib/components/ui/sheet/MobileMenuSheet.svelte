<script lang="ts">
	import { Dialog } from 'bits-ui';
	import SchoolCrest from '#lib/components/SchoolCrest.svelte';
	import SchoolIcon from '#lib/components/SchoolIcon.svelte';
	import { formatTelHref } from '#lib/utils/school.ts';

	interface NavLink {
		href: string;
		label: string;
	}

	let {
		open = $bindable(false),
		schoolName,
		initials,
		logoUrl = null,
		location,
		phone,
		whatsappHref,
		rating = null,
		hasStrongReviews = false,
		navLinks
	}: {
		open: boolean;
		schoolName: string;
		initials: string;
		logoUrl?: string | null;
		location: string;
		phone: string;
		whatsappHref: string;
		rating?: number | null;
		hasStrongReviews?: boolean;
		navLinks: NavLink[];
	} = $props();
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger
		aria-label="Open navigation menu"
		class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 md:hidden"
	>
		<SchoolIcon name="menu" class="h-4.5 w-4.5" />
	</Dialog.Trigger>

	<Dialog.Portal>
		<Dialog.Overlay
			class="sheet-overlay fixed inset-0 z-[60] bg-slate-950/65 backdrop-blur-xs md:hidden"
		/>
		<Dialog.Content
			aria-label="Mobile navigation"
			class="sheet-content fixed top-0 right-0 bottom-0 z-[61] flex w-[min(82vw,20rem)] flex-col bg-brand-950 text-white shadow-2xl ring-1 ring-white/10 focus:outline-none md:hidden"
		>
			<!-- Header -->
			<div class="flex items-center justify-between gap-2.5 border-b border-white/10 px-4 py-3">
				<div class="flex min-w-0 flex-1 items-center gap-2.5">
					<SchoolCrest {initials} {logoUrl} {schoolName} size="sm" />
					<Dialog.Title class="line-clamp-2 text-[13px] leading-tight font-bold text-white">
						{schoolName}
					</Dialog.Title>
				</div>
				<Dialog.Close
					aria-label="Close navigation menu"
					class="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
				>
					<SchoolIcon name="x" class="h-4.5 w-4.5" />
				</Dialog.Close>
			</div>

			<!-- Meta -->
			<div class="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 text-xs text-white/75">
				<span class="flex min-w-0 items-center gap-1.5">
					<SchoolIcon name="map-pin" class="h-3.5 w-3.5 shrink-0 text-accent-on-brand" />
					<span class="truncate font-medium">{location}</span>
				</span>
				{#if hasStrongReviews && rating}
					<span class="inline-flex shrink-0 items-center gap-1 font-semibold text-accent-on-brand">
						<SchoolIcon name="star" class="h-3.5 w-3.5" />
						{rating.toFixed(1)}
					</span>
				{/if}
			</div>

			<!-- Links -->
			<nav class="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-3">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={() => (open = false)}
						class="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-white/90 transition hover:bg-white/10 hover:text-white active:bg-white/15"
					>
						<span>{link.label}</span>
						<SchoolIcon name="arrow-right" class="h-4 w-4 text-white/35" />
					</a>
				{/each}
			</nav>

			<!-- Quick actions -->
			<div
				class="grid grid-cols-2 gap-2 border-t border-white/10 px-4 pt-3 pb-4"
				style="padding-bottom: max(1rem, env(safe-area-inset-bottom));"
			>
				<a
					href={formatTelHref(phone)}
					onclick={() => (open = false)}
					class="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/20 px-3 text-sm font-semibold text-white transition hover:bg-white/10"
				>
					<SchoolIcon name="phone" class="h-4 w-4" />
					<span>Call</span>
				</a>
				<a
					href={whatsappHref}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => (open = false)}
					class="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
				>
					<SchoolIcon name="message-circle" class="h-4 w-4" />
					<span>WhatsApp</span>
				</a>
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
