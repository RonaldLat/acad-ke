<script lang="ts">
	import { Dialog } from 'bits-ui';
	import SchoolIcon from '#lib/components/SchoolIcon.svelte';
	import type { GalleryItem } from '#lib/utils/school.ts';

	let {
		open = $bindable(false),
		items,
		activeIndex = $bindable(0)
	}: {
		open: boolean;
		items: GalleryItem[];
		activeIndex: number;
	} = $props();

	const activePhoto: GalleryItem | null = $derived(items[activeIndex] ?? null);

	function step(delta: number) {
		if (!items.length) return;
		activeIndex = (activeIndex + delta + items.length) % items.length;
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			step(1);
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			step(-1);
		}
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay
			class="dialog-overlay fixed inset-0 z-[60] bg-slate-950/82 backdrop-blur-sm"
		/>
		<Dialog.Content
			{onkeydown}
			class="dialog-content fixed top-1/2 left-1/2 z-[61] w-[min(94vw,64rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-brand-950 text-white shadow-2xl focus:outline-none"
		>
			{#if activePhoto}
				<div class="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
					<div class="min-w-0">
						<span class="block text-[10px] font-bold tracking-widest text-accent-on-brand uppercase">
							{activePhoto.tag}
						</span>
						<Dialog.Title class="truncate text-base font-bold text-white sm:text-lg">
							{activePhoto.title}
						</Dialog.Title>
					</div>
					<Dialog.Close
						aria-label="Close photo preview"
						class="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
					>
						<SchoolIcon name="x" class="h-5 w-5" />
					</Dialog.Close>
				</div>

				<div class="relative bg-black">
					<img
						src={activePhoto.src}
						alt={activePhoto.alt}
						width="1200"
						height="900"
						class="max-h-[68vh] w-full object-contain"
					/>
					{#if items.length > 1}
						<button
							type="button"
							onclick={() => step(-1)}
							aria-label="Previous photo"
							class="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80"
						>
							<span class="rotate-180"><SchoolIcon name="arrow-right" class="h-5 w-5" /></span>
						</button>
						<button
							type="button"
							onclick={() => step(1)}
							aria-label="Next photo"
							class="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80"
						>
							<SchoolIcon name="arrow-right" class="h-5 w-5" />
						</button>
					{/if}
				</div>

				<div class="flex flex-col gap-1 px-5 py-4 text-sm text-white/85 sm:flex-row sm:items-center sm:justify-between">
					<p>{activePhoto.caption}</p>
					<span class="shrink-0 text-xs font-semibold text-white/60">
						{activeIndex + 1} / {items.length}
					</span>
				</div>
			{/if}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
