<script lang="ts">
	import { enhance } from '$app/forms';
	import { reveal } from '#lib/actions/reveal.ts';
	import SchoolCrest from '#lib/components/SchoolCrest.svelte';
	import SchoolIcon from '#lib/components/SchoolIcon.svelte';
	import FaqAccordion from '#lib/components/ui/accordion/FaqAccordion.svelte';
	import GalleryDialog from '#lib/components/ui/dialog/GalleryDialog.svelte';
	import GalleryTabs from '#lib/components/ui/tabs/GalleryTabs.svelte';
	import TermRadioGroup from '#lib/components/ui/radio-group/TermRadioGroup.svelte';
	import {
		buildPresetStyleVars,
		buildWhatsappHref,
		formatTelHref
	} from '#lib/utils/school.ts';
	import type { ActiveSchool } from '#lib/server/schoolProfile.ts';

	interface InquiryActionResult {
		success?: boolean;
		error?: string;
		reference?: string;
		whatsappSummary?: string;
		whatsappHref?: string;
		values?: {
			parentName?: string;
			phone?: string;
			email?: string;
			learnerName?: string;
			gradeLevel?: string;
			preferredTerm?: string;
			visitRequested?: boolean;
			notes?: string;
		};
	}

	let {
		school,
		form = null
	}: {
		school: ActiveSchool;
		form?: InquiryActionResult | null;
	} = $props();

	let scrollY = $state(0);
	let mobileMenuOpen = $state(false);
	let submitting = $state(false);
	let copiedRef = $state(false);
	let liveAnnouncement = $state('');

	let galleryOpen = $state(false);
	let activeSlideIndex = $state(0);
	let galleryFilter = $state('All');
	let preferredTerm = $state('Term 1');
	let inquiryFormEl: HTMLFormElement | undefined = $state();

	$effect(() => {
		if (form?.values?.preferredTerm) {
			preferredTerm = form.values.preferredTerm;
		}
	});

	const presetStyle = $derived(buildPresetStyleVars(school.preset));
	const isScrolled = $derived(scrollY > 56 || mobileMenuOpen);
	const heroLines = $derived(
		school.heroHeading.split('\n').filter((line) => line.trim().length > 0)
	);

	const defaultWaHref = $derived(
		buildWhatsappHref(
			school.whatsapp,
			`Hello ${school.name}, I would like to inquire about admissions and available spaces.`
		)
	);

	const galleryTags = $derived([
		'All',
		...Array.from(new Set(school.content.gallery.map((g) => g.tag)))
	]);

	const filteredGallery = $derived(
		galleryFilter === 'All'
			? school.content.gallery
			: school.content.gallery.filter((g) => g.tag === galleryFilter)
	);

	const navLinks = [
		{ href: '#about', label: 'About' },
		{ href: '#programs', label: 'Programs' },
		{ href: '#campus', label: 'Campus' },
		{ href: '#admissions', label: 'Admissions' },
		{ href: '#contact', label: 'Contact' }
	];

	function openGalleryModal(index: number) {
		activeSlideIndex = index;
		galleryOpen = true;
	}

	// Keep aria-invalid and aria-describedby synced with CSS :user-invalid (Modern Web Guidance)
	$effect(() => {
		const formNode = inquiryFormEl;
		if (!formNode) return;

		const flagged = new WeakSet<Element>();
		const announced = new WeakSet<Element>();
		let timer: ReturnType<typeof setTimeout> | undefined;

		const linkError = (el: HTMLElement, shown: boolean) => {
			const errorId = el.dataset.error;
			if (!errorId) return;
			const ids = (el.getAttribute('aria-describedby') || '')
				.split(/\s+/)
				.filter((id) => id && id !== errorId);
			if (shown) ids.push(errorId);
			if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
			else el.removeAttribute('aria-describedby');
		};

		const announceFieldError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
			const errorId = el.dataset.error;
			if (!errorId) return;
			const errorEl = document.getElementById(errorId);
			if (!errorEl) return;
			const labelText = el.labels?.[0]?.textContent?.replace('*', '').trim() ?? '';
			const msg = errorEl.textContent?.trim() ?? '';
			clearTimeout(timer);
			liveAnnouncement = '';
			timer = setTimeout(() => {
				liveAnnouncement = labelText ? `${labelText}: ${msg}` : msg;
			}, 350);
		};

		const syncAria = (target: EventTarget | null, shouldAnnounce = false) => {
			if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
				return;
			}
			const isInvalid = target.matches(':user-invalid');
			if (isInvalid) {
				if (shouldAnnounce && !announced.has(target)) {
					announceFieldError(target);
					announced.add(target);
				}
				target.setAttribute('aria-invalid', 'true');
				linkError(target, true);
				flagged.add(target);
			} else if (flagged.has(target) || target.getAttribute('aria-invalid') !== 'true') {
				target.setAttribute('aria-invalid', 'false');
				linkError(target, false);
				flagged.delete(target);
				announced.delete(target);
			}
		};

		formNode.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

		const onBlur = (e: FocusEvent) => syncAria(e.target, true);
		const onInput = (e: Event) => {
			if (e.target instanceof HTMLElement && e.target.hasAttribute('aria-invalid')) {
				syncAria(e.target);
			}
		};
		const onChange = (e: Event) => syncAria(e.target, true);
		const onInvalid = (e: Event) => {
			if (e.target instanceof Element) announced.add(e.target);
			syncAria(e.target);
		};
		const onReset = () => {
			setTimeout(() => {
				formNode.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
			});
		};

		formNode.addEventListener('blur', onBlur, true);
		formNode.addEventListener('input', onInput);
		formNode.addEventListener('change', onChange, true);
		formNode.addEventListener('invalid', onInvalid, true);
		formNode.addEventListener('reset', onReset, true);

		return () => {
			clearTimeout(timer);
			formNode.removeEventListener('blur', onBlur, true);
			formNode.removeEventListener('input', onInput);
			formNode.removeEventListener('change', onChange, true);
			formNode.removeEventListener('invalid', onInvalid, true);
			formNode.removeEventListener('reset', onReset, true);
		};
	});

	async function copySummary(text: string) {
		try {
			await navigator.clipboard.writeText(text);
			copiedRef = true;
			liveAnnouncement = 'Admission summary copied to clipboard.';
			setTimeout(() => (copiedRef = false), 2500);
		} catch {
			liveAnnouncement = 'Unable to copy automatically. Please select the summary text.';
		}
	}
</script>

<svelte:window bind:scrollY />

<svelte:head>
	<title>{school.name} — {school.tagline}</title>
	<meta name="description" content={school.description} />
	<meta property="og:title" content="{school.name} — {school.shortLocation}" />
	<meta property="og:description" content={school.description} />
	<meta name="theme-color" content={school.preset.brand900} />
</svelte:head>

<div class="school-theme min-h-screen pb-20 md:pb-0" style={presetStyle}>
	<!-- Skip link -->
	<a
		href="#main-content"
		class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg"
	>
		Skip to main content
	</a>

	<!-- ═══ HEADER ═══ -->
	<header
		class="fixed top-0 right-0 left-0 z-50 transition-all duration-300 {isScrolled
			? 'bg-brand-950/95 shadow-lg backdrop-blur-md'
			: 'bg-gradient-to-b from-black/55 via-black/25 to-transparent'}"
	>
		<div class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:py-3.5">
			<a
				href="#top"
				aria-label="{school.name} home"
				class="flex min-w-0 items-center gap-2.5 text-white transition hover:opacity-95"
			>
				<SchoolCrest
					initials={school.initials}
					logoUrl={school.logoUrl}
					schoolName={school.name}
					size="sm"
				/>
				<div class="min-w-0">
					<div class="truncate text-sm font-bold tracking-tight sm:text-base">
						{school.name}
					</div>
					<div class="hidden truncate text-[11px] font-medium text-white/75 sm:block">
						{school.shortLocation} · {school.content.badgeLabel}
					</div>
				</div>
			</a>

			<nav aria-label="Primary" class="hidden items-center gap-1 md:flex">
				{#each navLinks as link}
					<a
						href={link.href}
						class="rounded-lg px-3.5 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
					>
						{link.label}
					</a>
				{/each}
			</nav>

			<div class="flex items-center gap-2">
				<a
					href="#admissions"
					class="hidden items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 md:inline-flex"
				>
					<span>Apply Now</span>
					<SchoolIcon name="arrow-right" class="h-4 w-4" />
				</a>

				<button
					type="button"
					onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
					aria-expanded={mobileMenuOpen}
					aria-controls="mobile-nav"
					aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
					class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 md:hidden"
				>
					<SchoolIcon name={mobileMenuOpen ? 'x' : 'menu'} class="h-5 w-5" />
				</button>
			</div>
		</div>

		{#if mobileMenuOpen}
			<nav
				id="mobile-nav"
				aria-label="Mobile navigation"
				class="border-t border-white/10 bg-brand-950/98 px-4 pt-3 pb-5 shadow-2xl backdrop-blur-md md:hidden"
			>
				<div class="mb-3 flex items-center justify-between border-b border-white/10 pb-3 text-xs text-white/75">
					<span class="truncate pr-3 font-medium">{school.location}</span>
					{#if school.hasStrongReviews && school.rating}
						<span class="inline-flex shrink-0 items-center gap-1 font-semibold text-accent-on-brand">
							<SchoolIcon name="star" class="h-3.5 w-3.5" />
							{school.rating.toFixed(1)}
						</span>
					{/if}
				</div>
				<div class="flex flex-col gap-1">
					{#each navLinks as link}
						<a
							href={link.href}
							onclick={() => (mobileMenuOpen = false)}
							class="rounded-xl px-4 py-3 text-base font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
						>
							{link.label}
						</a>
					{/each}
				</div>
				<div class="mt-4 grid grid-cols-2 gap-2.5">
					<a
						href={formatTelHref(school.phone)}
						onclick={() => (mobileMenuOpen = false)}
						class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/20 px-3 text-sm font-semibold text-white"
					>
						<SchoolIcon name="phone" class="h-4 w-4" />
						<span>Call</span>
					</a>
					<a
						href={defaultWaHref}
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => (mobileMenuOpen = false)}
						class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 text-sm font-semibold text-white"
					>
						<SchoolIcon name="message-circle" class="h-4 w-4" />
						<span>WhatsApp</span>
					</a>
				</div>
			</nav>
		{/if}
	</header>

	<main id="main-content">
		<!-- ═══ HERO ═══ -->
		<section id="top" class="relative flex min-h-[92svh] flex-col justify-end overflow-hidden bg-brand-950 text-white sm:min-h-[88svh]">
			<img
				src={school.content.heroImage}
				alt={school.content.heroImageAlt}
				fetchpriority="high"
				width="1600"
				height="900"
				class="absolute inset-0 h-full w-full object-cover object-center"
			/>
			<div
				class="absolute inset-0"
				style="background: linear-gradient(180deg, color-mix(in srgb, var(--brand-950) 58%, transparent) 0%, color-mix(in srgb, var(--brand-950) 44%, transparent) 38%, color-mix(in srgb, var(--brand-950) 90%, transparent) 100%);"
			></div>
			<div
				class="absolute inset-0"
				style="background: linear-gradient(90deg, color-mix(in srgb, var(--brand-950) 78%, transparent) 0%, color-mix(in srgb, var(--brand-950) 35%, transparent) 58%, transparent 100%);"
			></div>

			<div class="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-24 lg:pb-28">
				<div class="max-w-2xl">
					<div class="mb-5 flex flex-wrap items-center gap-2.5">
						<span class="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white uppercase backdrop-blur-md">
							<SchoolIcon name="graduation-cap" class="h-3.5 w-3.5 text-accent-on-brand" />
							{school.categoryLabel}
						</span>

						{#if school.hasStrongReviews && school.rating}
							<a
								href={school.googleMapsUrl ?? '#contact'}
								target={school.googleMapsUrl ? '_blank' : undefined}
								rel={school.googleMapsUrl ? 'noopener noreferrer' : undefined}
								class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/50"
							>
								<SchoolIcon name="star" class="h-3.5 w-3.5 text-amber-400" />
								<span>{school.rating.toFixed(1)}</span>
								<span class="text-white/75">({school.reviewsCount} Google reviews)</span>
							</a>
						{:else if school.googleMapsUrl}
							<a
								href={school.googleMapsUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/50"
							>
								<SchoolIcon name="map-pin" class="h-3.5 w-3.5 text-accent-on-brand" />
								<span>Verified on Google Maps</span>
							</a>
						{:else}
							<span class="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
								<SchoolIcon name="check-circle" class="h-3.5 w-3.5 text-emerald-300" />
								<span>Now Enrolling · {school.shortLocation}</span>
							</span>
						{/if}
					</div>

					<p class="mb-3 text-sm font-semibold tracking-wide text-accent-on-brand uppercase sm:text-base">
						{school.name} · {school.shortLocation}
					</p>

					<h1 class="text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
						{#each heroLines as line, i}
							<span class={['block', i > 0 && 'mt-1']}>{line}</span>
						{/each}
					</h1>

					<p class="mt-5 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg">
						{school.heroSubtext}
					</p>

					<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
						<a
							href="#admissions"
							class="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:brightness-105 sm:text-base"
						>
							<span>Admissions Inquiry</span>
							<SchoolIcon name="arrow-right" class="h-4 w-4" />
						</a>
						<a
							href={defaultWaHref}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/12 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 sm:text-base"
						>
							<SchoolIcon name="message-circle" class="h-4 w-4 text-emerald-300" />
							<span>Chat on WhatsApp</span>
						</a>
					</div>

					<div class="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/80 sm:text-sm">
						<span class="inline-flex items-center gap-1.5">
							<SchoolIcon name="map-pin" class="h-4 w-4 text-accent-on-brand" />
							{school.location}
						</span>
						<span class="inline-flex items-center gap-1.5">
							<SchoolIcon name="clock" class="h-4 w-4 text-accent-on-brand" />
							{school.hours}
						</span>
					</div>
				</div>
			</div>
		</section>

		<!-- ═══ STATS STRIP ═══ -->
		<section aria-label="School highlights" class="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6">
			<div class="grid grid-cols-2 gap-2.5 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xl shadow-slate-900/8 sm:gap-3 sm:p-6 lg:grid-cols-4 lg:gap-6">
				{#each school.content.stats as stat, i}
					<div
						{@attach reveal({ delay: i * 50 })}
						class="flex flex-col items-start gap-2.5 rounded-xl bg-brand-50/70 p-3 sm:flex-row sm:items-center sm:gap-3 sm:p-3.5"
					>
						<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-accent-on-brand sm:h-11 sm:w-11">
							<SchoolIcon name={stat.icon} class="h-5 w-5" />
						</div>
						<div class="min-w-0">
							<div class="text-base leading-tight font-extrabold tracking-tight text-brand-900 sm:text-xl">
								{stat.value}
							</div>
							<div class="mt-0.5 text-xs leading-snug font-medium text-slate-600 sm:text-sm">
								{stat.label}
							</div>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- ═══ ABOUT & PRINCIPAL'S WELCOME ═══ -->
		<section id="about" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
			<div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
				<div class="lg:col-span-7" {@attach reveal()}>
					<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-dark uppercase">
						<span class="h-0.5 w-6 rounded-full bg-accent"></span>
						Welcome to {school.name}
					</span>
					<h2 class="mt-3 text-3xl leading-tight font-bold text-brand-900 sm:text-4xl">
						{school.tagline}
					</h2>
					<p class="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
						{school.content.principal.message}
					</p>

					<blockquote class="mt-7 rounded-2xl border-l-4 border-accent bg-accent-soft px-5 py-4 sm:px-6">
						<p class="text-base font-medium text-brand-900 italic sm:text-lg">
							“{school.content.principal.quote}”
						</p>
						<footer class="mt-3 flex items-center gap-3">
							<span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-white">
								{school.content.principal.name
									.split(/\s+/)
									.filter((w) => !w.includes('.'))
									.slice(0, 2)
									.map((w) => w[0])
									.join('')}
							</span>
							<div>
								<div class="text-sm font-bold text-brand-900">{school.content.principal.name}</div>
								<div class="text-xs font-medium text-slate-600">
									{school.content.principal.role} · {school.name}
								</div>
							</div>
						</footer>
					</blockquote>

					<div class="mt-6 flex flex-wrap gap-2">
						{#each school.content.clubs as club}
							<span class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
								<SchoolIcon name={club.icon} class="h-3.5 w-3.5 text-accent-dark" />
								{club.label}
							</span>
						{/each}
					</div>
				</div>

				<div class="lg:col-span-5" {@attach reveal({ delay: 100 })}>
					<div class="relative">
						<div class="aspect-[4/3] overflow-hidden rounded-3xl bg-brand-100 shadow-lg ring-1 ring-slate-900/5">
							<img
								src={school.content.gallery[1]?.src ?? school.content.heroImage}
								alt={school.content.gallery[1]?.alt ?? school.content.heroImageAlt}
								loading="lazy"
								width="1200"
								height="900"
								class="h-full w-full object-cover"
							/>
						</div>
						<div class="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:absolute sm:-right-4 sm:-bottom-6 sm:mt-0 sm:max-w-[16rem] sm:shadow-xl">
							<div class="flex items-center gap-2 text-xs font-bold tracking-wider text-accent-dark uppercase">
								<SchoolIcon name="check-circle" class="h-4 w-4 text-accent" />
								<span>Curriculum</span>
							</div>
							<div class="mt-1 text-sm font-bold text-brand-900">
								{school.content.curriculumLabel}
							</div>
							<div class="mt-0.5 text-xs text-slate-600">
								Located in {school.location}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- ═══ PROGRAMS / PATHWAYS ═══ -->
		<section id="programs" class="bg-surface-warm py-16 sm:py-24">
			<div class="mx-auto max-w-7xl px-4 sm:px-6">
				<div class="max-w-2xl" {@attach reveal()}>
					<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-dark uppercase">
						<span class="h-0.5 w-6 rounded-full bg-accent"></span>
						Academics
					</span>
					<h2 class="mt-3 text-3xl font-bold text-brand-900 sm:text-4xl">
						{school.content.programsHeading}
					</h2>
					<p class="mt-3 text-base text-slate-700 sm:text-lg">
						{school.content.programsSubheading}
					</p>
				</div>

				<div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
					{#each school.content.programs as program, i}
						<article
							{@attach reveal({ delay: i * 80 })}
							class="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
						>
							<div class="flex items-start justify-between gap-3">
								<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-900">
									<SchoolIcon name={program.icon} class="h-6 w-6" />
								</div>
								<span class="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent-dark">
									{program.code}
								</span>
							</div>

							<h3 class="mt-5 text-xl font-bold text-brand-900">{program.title}</h3>
							<p class="mt-1 text-sm font-medium text-accent-dark">{program.subtitle}</p>
							<p class="mt-3 text-sm leading-relaxed text-slate-600">{program.description}</p>

							<ul class="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
								{#each program.highlights as item}
									<li class="flex items-start gap-2">
										<SchoolIcon name="check-circle" class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
										<span>{item}</span>
									</li>
								{/each}
							</ul>
						</article>
					{/each}
				</div>
			</div>
		</section>

		<!-- ═══ CAMPUS GALLERY ═══ -->
		<section id="campus" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
			<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" {@attach reveal()}>
				<div class="max-w-2xl">
					<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-dark uppercase">
						<span class="h-0.5 w-6 rounded-full bg-accent"></span>
						Campus Life
					</span>
					<h2 class="mt-3 text-3xl font-bold text-brand-900 sm:text-4xl">
						Spaces Built for Learning & Joy
					</h2>
				</div>
				<GalleryTabs tags={galleryTags} bind:value={galleryFilter} />
			</div>

			<div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
				{#each filteredGallery as item, idx (item.src + item.title)}
					<button
						type="button"
						onclick={() => openGalleryModal(idx)}
						{@attach reveal({ delay: (idx % 3) * 50 })}
						class="group relative cursor-pointer overflow-hidden rounded-2xl bg-brand-950 text-left shadow-sm ring-1 ring-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-xl"
					>
						<div class="aspect-[4/3] w-full overflow-hidden">
							<img
								src={item.src}
								alt={item.alt}
								loading="lazy"
								width="1200"
								height="900"
								class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
							/>
						</div>
						<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"></div>
						<div class="absolute right-0 bottom-0 left-0 p-4 text-white">
							<span class="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide backdrop-blur-sm">
								{item.tag}
							</span>
							<div class="mt-1.5 text-base font-bold">{item.title}</div>
							<p class="mt-0.5 line-clamp-2 text-xs text-white/85">{item.caption}</p>
						</div>
					</button>
				{/each}
			</div>
		</section>

		<!-- ═══ WHY CHOOSE US & TERM CALENDAR ═══ -->
		<section class="bg-brand-900 py-16 text-white sm:py-24">
			<div class="mx-auto max-w-7xl px-4 sm:px-6">
				<div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
					<div class="lg:col-span-7" {@attach reveal()}>
						<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-on-brand uppercase">
							<span class="h-0.5 w-6 rounded-full bg-accent"></span>
							Why Families Choose Us
						</span>
						<h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">
							A School Community Parents Trust
						</h2>
						<div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
							{#each school.content.whyChoose as reason}
								<div class="rounded-2xl border border-white/12 bg-white/7 p-5 backdrop-blur-sm">
									<div class="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
										<SchoolIcon name={reason.icon} class="h-5 w-5" />
									</div>
									<h3 class="mt-4 text-base font-bold text-white">{reason.title}</h3>
									<p class="mt-1.5 text-sm leading-relaxed text-white/78">{reason.desc}</p>
								</div>
							{/each}
						</div>
					</div>

					<div class="lg:col-span-5" {@attach reveal({ delay: 100 })}>
						<div class="rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur-md sm:p-7">
							<div class="flex items-center gap-2 text-xs font-bold tracking-widest text-accent-on-brand uppercase">
								<SchoolIcon name="calendar" class="h-4 w-4" />
								<span>Upcoming Term Dates</span>
							</div>
							<h3 class="mt-2 text-xl font-bold text-white">School Calendar Highlights</h3>
							<ul class="mt-6 space-y-4">
								{#each school.content.events as ev}
									<li class="flex items-start gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
										<div class="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-accent text-white">
											<span class="text-lg leading-none font-extrabold">{ev.day}</span>
											<span class="mt-0.5 text-[10px] font-bold tracking-wider uppercase">{ev.month}</span>
										</div>
										<div class="min-w-0">
											<div class="text-sm font-bold text-white">{ev.title}</div>
											<p class="mt-0.5 text-xs leading-relaxed text-white/75">{ev.detail}</p>
										</div>
									</li>
								{/each}
							</ul>
							<a
								href={defaultWaHref}
								target="_blank"
								rel="noopener noreferrer"
								class="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/20"
							>
								<SchoolIcon name="message-circle" class="h-4 w-4 text-emerald-300" />
								<span>Request Full Term Calendar</span>
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- ═══ TESTIMONIALS ═══ -->
		<section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
			<div class="mx-auto max-w-2xl text-center" {@attach reveal()}>
				<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-dark uppercase">
					Parent Voices
				</span>
				<h2 class="mt-2 text-3xl font-bold text-brand-900 sm:text-4xl">
					What Families Say
				</h2>
				{#if school.hasStrongReviews && school.rating}
					<p class="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600">
						<span class="inline-flex text-amber-500">
							<SchoolIcon name="star" class="h-4 w-4" />
						</span>
						Rated {school.rating.toFixed(1)} / 5 on Google across {school.reviewsCount} reviews
					</p>
				{:else}
					<p class="mt-2 text-sm font-medium text-slate-600">
						Serving families in {school.shortLocation} — visit our campus to meet our teachers and parents.
					</p>
				{/if}
			</div>

			<div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
				{#each school.content.testimonials as t, i}
					<figure
						{@attach reveal({ delay: i * 70 })}
						class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
					>
						<div>
							<div class="mb-3 flex gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
								{#each [0, 1, 2, 3, 4] as _}
									<SchoolIcon name="star" class="h-4 w-4" />
								{/each}
							</div>
							<blockquote class="text-sm leading-relaxed text-slate-700 sm:text-base">
								“{t.text}”
							</blockquote>
						</div>
						<figcaption class="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
							<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-900">
								{t.initials}
							</span>
							<div class="min-w-0">
								<div class="truncate text-sm font-bold text-brand-900">{t.name}</div>
								<div class="truncate text-xs text-slate-500">{t.role}</div>
							</div>
						</figcaption>
					</figure>
				{/each}
			</div>
		</section>

		<!-- ═══ ADMISSIONS & INQUIRY FORM ═══ -->
		<section id="admissions" class="bg-surface-warm py-16 sm:py-24">
			<div class="mx-auto max-w-7xl px-4 sm:px-6">
				<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
					<!-- Left: Steps & Fee Note -->
					<div class="lg:col-span-5" {@attach reveal()}>
						<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-dark uppercase">
							<span class="h-0.5 w-6 rounded-full bg-accent"></span>
							Admissions
						</span>
						<h2 class="mt-3 text-3xl font-bold text-brand-900 sm:text-4xl">
							Start Your Admission Journey
						</h2>
						<p class="mt-3 text-base text-slate-700">
							Inquire online in under a minute — we’ll prepare a reference summary you can send straight to {school.name} on WhatsApp.
						</p>

						<ol class="mt-8 space-y-5">
							{#each school.content.admissionSteps as item}
								<li class="flex items-start gap-4">
									<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-xs font-extrabold text-accent-on-brand">
										{item.step}
									</span>
									<div>
										<h3 class="text-base font-bold text-brand-900">{item.title}</h3>
										<p class="mt-0.5 text-sm text-slate-600">{item.desc}</p>
									</div>
								</li>
							{/each}
						</ol>

						<div class="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
							<div class="flex items-center gap-2 text-xs font-bold tracking-wider text-brand-900 uppercase">
								<SchoolIcon name="wallet" class="h-4 w-4 text-accent" />
								<span>Fees & M-Pesa Payment</span>
							</div>
							<p class="mt-2 text-sm leading-relaxed text-slate-600">
								{school.content.feeNote}
							</p>
						</div>
					</div>

					<!-- Right: Form -->
					<div class="lg:col-span-7" {@attach reveal({ delay: 80 })}>
						<div class="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
							{#if form?.success}
								<div role="status" aria-live="polite" class="space-y-5">
									<div class="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
										<SchoolIcon name="check-circle" class="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
										<div>
											<h3 class="text-lg font-bold">Inquiry Ready ({form.reference})</h3>
											<p class="mt-1 text-sm text-emerald-900/85">
												Your details for <strong>{school.name}</strong> are ready. Tap below to send directly via WhatsApp for the fastest response.
											</p>
										</div>
									</div>

									<pre class="overflow-x-auto whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 font-sans text-sm leading-relaxed text-slate-800">{form.whatsappSummary}</pre>

									<div class="flex flex-col gap-3 sm:flex-row">
										<a
											href={form.whatsappHref ?? defaultWaHref}
											target="_blank"
											rel="noopener noreferrer"
											class="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
										>
											<SchoolIcon name="message-circle" class="h-5 w-5" />
											<span>Send on WhatsApp</span>
										</a>
										<button
											type="button"
											onclick={() => form?.whatsappSummary && copySummary(form.whatsappSummary)}
											class="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
										>
											{copiedRef ? 'Copied!' : 'Copy Summary'}
										</button>
									</div>

									<a
										href="#admissions"
										onclick={(e) => {
											e.preventDefault();
											window.location.href = window.location.pathname + '#admissions';
										}}
										class="inline-block text-sm font-semibold text-brand-800 underline underline-offset-4 hover:text-brand-900"
									>
										Submit another inquiry
									</a>
								</div>
							{:else}
								<h3 id="inquiry-heading" class="text-xl font-bold text-brand-900">
									Admission & Tour Inquiry
								</h3>
								<p class="mt-1 text-sm text-slate-600">
									Fields marked <span class="font-semibold text-red-700">*</span> are required.
								</p>

								{#if form?.error}
									<div
										role="alert"
										class="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
									>
										{form.error}
									</div>
								{/if}

								<form
									bind:this={inquiryFormEl}
									method="POST"
									aria-labelledby="inquiry-heading"
									class="mt-6 space-y-5"
									use:enhance={() => {
										submitting = true;
										return async ({ update }) => {
											await update({ reset: false });
											submitting = false;
										};
									}}
								>
									<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
										<div>
											<label for="parentName" class="mb-1.5 block text-sm font-semibold text-slate-800">
												Parent / Applicant Name <span aria-hidden="true" class="text-red-700">*</span>
											</label>
											<span class="mb-1.5 block text-xs text-slate-500">
												Full name for the admission record
											</span>
											<input
												id="parentName"
												name="parentName"
												type="text"
												required
												autocomplete="name"
												enterkeyhint="next"
												value={form?.values?.parentName ?? ''}
												data-error="parentName-error"
												aria-invalid="false"
												class="school-input"
												placeholder="e.g. Jane Mwangi"
											/>
											<div id="parentName-error" class="school-error-msg">
												Please enter your full name.
											</div>
										</div>

										<div>
											<label for="phone" class="mb-1.5 block text-sm font-semibold text-slate-800">
												Phone / WhatsApp <span aria-hidden="true" class="text-red-700">*</span>
											</label>
											<span id="phone-hint" class="mb-1.5 block text-xs text-slate-500">
												Format: 0712 345 678 or +254 712 345 678
											</span>
											<input
												id="phone"
												name="phone"
												type="tel"
												required
												autocomplete="tel"
												inputmode="tel"
												enterkeyhint="next"
												pattern={'[0-9+\\s\\-\\(\\)]{9,20}'}
												value={form?.values?.phone ?? ''}
												aria-describedby="phone-hint"
												data-error="phone-error"
												aria-invalid="false"
												class="school-input"
												placeholder="0712 345 678"
											/>
											<div id="phone-error" class="school-error-msg">
												Enter a valid Kenyan phone number (at least 9 digits).
											</div>
										</div>
									</div>

									<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
										<div>
											<label for="learnerName" class="mb-1.5 block text-sm font-semibold text-slate-800">
												Learner’s Name <span class="text-xs font-normal text-slate-500">(optional)</span>
											</label>
											<input
												id="learnerName"
												name="learnerName"
												type="text"
												enterkeyhint="next"
												value={form?.values?.learnerName ?? ''}
												class="school-input"
												placeholder="e.g. Baraka Mwangi"
											/>
										</div>

										<div>
											<label for="email" class="mb-1.5 block text-sm font-semibold text-slate-800">
												Email Address <span class="text-xs font-normal text-slate-500">(optional)</span>
											</label>
											<input
												id="email"
												name="email"
												type="email"
												autocomplete="email"
												autocorrect="off"
												autocapitalize="none"
												spellcheck="false"
												enterkeyhint="next"
												value={form?.values?.email ?? ''}
												data-error="email-error"
												aria-invalid="false"
												class="school-input"
												placeholder="you@example.com"
											/>
											<div id="email-error" class="school-error-msg">
												Enter a valid email address like you@example.com.
											</div>
										</div>
									</div>

									<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
										<div>
											<label for="gradeLevel" class="mb-1.5 block text-sm font-semibold text-slate-800">
												Level / Track <span aria-hidden="true" class="text-red-700">*</span>
											</label>
											<select
												id="gradeLevel"
												name="gradeLevel"
												required
												data-error="gradeLevel-error"
												aria-invalid="false"
												class="school-select"
											>
												<option value="" selected={!form?.values?.gradeLevel}>Select level…</option>
												{#each school.content.gradeOptions as opt}
													<option value={opt} selected={form?.values?.gradeLevel === opt}>{opt}</option>
												{/each}
											</select>
											<div id="gradeLevel-error" class="school-error-msg">
												Please select the level or track you are inquiring about.
											</div>
										</div>

										<fieldset>
											<legend class="mb-1.5 text-sm font-semibold text-slate-800">Preferred Intake</legend>
											<TermRadioGroup name="preferredTerm" bind:value={preferredTerm} />
										</fieldset>
									</div>

									<div>
										<label for="notes" class="mb-1.5 block text-sm font-semibold text-slate-800">
											Questions or Transport Estate <span class="text-xs font-normal text-slate-500">(optional)</span>
										</label>
										<textarea
											id="notes"
											name="notes"
											rows="3"
											class="school-textarea"
											placeholder="Ask about fees, school bus routes, meals, or transfer dates…"
										>{form?.values?.notes ?? ''}</textarea>
									</div>

									<label class="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
										<input
											type="checkbox"
											name="visitRequested"
											checked={form?.values?.visitRequested ?? true}
											class="school-checkbox"
										/>
										<span>I would like to schedule a campus visit / tour</span>
									</label>

									<button
										type="submit"
										disabled={submitting}
										class="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-6 text-base font-bold text-white shadow-md transition hover:bg-brand-800 disabled:opacity-70"
									>
										<span>{submitting ? 'Preparing Inquiry…' : 'Prepare Inquiry & WhatsApp Summary'}</span>
										<SchoolIcon name="arrow-right" class="h-5 w-5" />
									</button>
								</form>
							{/if}
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- ═══ FAQ (bits-ui Accordion) ═══ -->
		<section class="mx-auto max-w-4xl px-4 py-16 sm:px-6">
			<div class="text-center" {@attach reveal()}>
				<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-dark uppercase">
					Good to Know
				</span>
				<h2 class="mt-2 text-3xl font-bold text-brand-900">Frequently Asked Questions</h2>
			</div>
			<div class="mt-8">
				<FaqAccordion items={school.content.faqs} />
			</div>
		</section>

		<!-- ═══ CONTACT & LOCATION ═══ -->
		<section id="contact" class="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
			<div class="overflow-hidden rounded-3xl bg-brand-950 text-white shadow-2xl">
				<div class="grid grid-cols-1 lg:grid-cols-12">
					<div class="p-6 sm:p-10 lg:col-span-7">
						<span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent-on-brand uppercase">
							<span class="h-0.5 w-6 rounded-full bg-accent"></span>
							Visit or Call Us
						</span>
						<h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">
							Get in Touch with {school.name}
						</h2>
						<p class="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
							Our admissions office is happy to walk you through term dates, bus routes, fee schedules, and campus tour times.
						</p>

						<div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
							<a
								href={formatTelHref(school.phone)}
								class="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-4 transition hover:bg-white/14"
							>
								<SchoolIcon name="phone" class="mt-0.5 h-5 w-5 shrink-0 text-accent-on-brand" />
								<div class="min-w-0">
									<div class="text-xs font-semibold text-white/65 uppercase">Phone</div>
									<div class="mt-0.5 truncate text-sm font-bold text-white">{school.phone}</div>
								</div>
							</a>

							<a
								href={defaultWaHref}
								target="_blank"
								rel="noopener noreferrer"
								class="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-4 transition hover:bg-white/14"
							>
								<SchoolIcon name="message-circle" class="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
								<div class="min-w-0">
									<div class="text-xs font-semibold text-white/65 uppercase">WhatsApp</div>
									<div class="mt-0.5 text-sm font-bold text-white">Chat with Admissions</div>
								</div>
							</a>

							<a
								href="mailto:{school.email}"
								class="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-4 transition hover:bg-white/14"
							>
								<SchoolIcon name="mail" class="mt-0.5 h-5 w-5 shrink-0 text-accent-on-brand" />
								<div class="min-w-0">
									<div class="text-xs font-semibold text-white/65 uppercase">Email</div>
									<div class="mt-0.5 truncate text-sm font-bold text-white">{school.email}</div>
								</div>
							</a>

							<div class="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-4">
								<SchoolIcon name="clock" class="mt-0.5 h-5 w-5 shrink-0 text-accent-on-brand" />
								<div class="min-w-0">
									<div class="text-xs font-semibold text-white/65 uppercase">Office Hours</div>
									<div class="mt-0.5 text-sm font-bold text-white">{school.hours}</div>
								</div>
							</div>
						</div>
					</div>

					<div class="flex flex-col justify-between bg-brand-800 p-6 sm:p-10 lg:col-span-5">
						<div>
							<div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-white">
								<SchoolIcon name="map-pin" class="h-6 w-6" />
							</div>
							<h3 class="mt-5 text-xl font-bold text-white">Campus Location</h3>
							<p class="mt-2 text-base font-medium text-white/90">{school.location}</p>
							{#if school.hasStrongReviews && school.rating}
								<div class="mt-4 inline-flex items-center gap-2 rounded-full bg-black/25 px-3.5 py-1.5 text-sm font-semibold text-white">
									<SchoolIcon name="star" class="h-4 w-4 text-amber-400" />
									<span>{school.rating.toFixed(1)} Google Rating</span>
									<span class="text-white/70">· {school.reviewsCount} reviews</span>
								</div>
							{:else}
								<div class="mt-4 inline-flex items-center gap-2 rounded-full bg-black/25 px-3.5 py-1.5 text-sm font-semibold text-white">
									<SchoolIcon name="calendar" class="h-4 w-4 text-accent-on-brand" />
									<span>Weekday Campus Tours Available</span>
								</div>
							{/if}
						</div>

						<div class="mt-8 flex flex-col gap-3">
							{#if school.googleMapsUrl}
								<a
									href={school.googleMapsUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-bold text-white transition hover:brightness-105"
								>
									<span>Open in Google Maps</span>
									<SchoolIcon name="external-link" class="h-4 w-4" />
								</a>
							{/if}
							<a
								href={formatTelHref(school.phone)}
								class="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20"
							>
								<SchoolIcon name="phone" class="h-4 w-4" />
								<span>Call {school.phone}</span>
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	</main>

	<!-- ═══ FOOTER ═══ -->
	<footer class="border-t border-slate-200 bg-white">
		<div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
			<div class="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
				<div class="max-w-sm">
					<div class="flex items-center gap-3">
						<SchoolCrest
							initials={school.initials}
							logoUrl={school.logoUrl}
							schoolName={school.name}
							size="md"
						/>
						<div>
							<div class="text-base font-bold text-brand-900">{school.name}</div>
							<div class="text-xs text-slate-600">{school.content.badgeLabel} · {school.shortLocation}</div>
						</div>
					</div>
					<p class="mt-3 text-sm leading-relaxed text-slate-600">{school.description}</p>
				</div>

				<div class="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-700">
					{#each navLinks as link}
						<a href={link.href} class="transition hover:text-brand-900">{link.label}</a>
					{/each}
				</div>
			</div>

			<div class="mt-8 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
				<p>© {new Date().getFullYear()} {school.name}. All rights reserved.</p>
				<p>
					Interactive school website demo powered by <span class="font-semibold text-slate-700">Dimencity Lab</span>
				</p>
			</div>
		</div>
	</footer>

	<!-- ═══ MOBILE STICKY QUICK-ACTION BAR ═══ -->
	<nav
		aria-label="Quick contact actions"
		class="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 p-2 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden"
		style="padding-bottom: max(0.5rem, env(safe-area-inset-bottom));"
	>
		<a
			href={formatTelHref(school.phone)}
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold text-slate-800 active:bg-slate-100"
		>
			<SchoolIcon name="phone" class="h-4.5 w-4.5 text-brand-900" />
			<span>Call</span>
		</a>
		<a
			href={defaultWaHref}
			target="_blank"
			rel="noopener noreferrer"
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-emerald-600 text-xs font-bold text-white shadow-sm active:bg-emerald-700"
		>
			<SchoolIcon name="message-circle" class="h-4.5 w-4.5" />
			<span>WhatsApp</span>
		</a>
		<a
			href="#admissions"
			class="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold text-slate-800 active:bg-slate-100"
		>
			<SchoolIcon name="graduation-cap" class="h-4.5 w-4.5 text-accent-dark" />
			<span>Apply</span>
		</a>
	</nav>

	<!-- ═══ BITS-UI GALLERY LIGHTBOX DIALOG ═══ -->
	<GalleryDialog
		bind:open={galleryOpen}
		items={filteredGallery}
		bind:activeIndex={activeSlideIndex}
	/>

	<!-- Single polite live region for form errors and copy status -->
	<div aria-live="polite" class="visually-hidden">{liveAnnouncement}</div>
</div>
