<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} — School Demo Not Found</title>
</svelte:head>

<div class="flex min-h-screen flex-col items-center justify-center bg-[#f3f1eb] px-4 text-center">
	<div class="max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
		<div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0d2240] text-lg font-extrabold text-[#f4c762]">
			{page.status}
		</div>
		<h1 class="mt-5 text-2xl font-bold text-[#0d2240]">School demo not found</h1>
		<p class="mt-2 text-sm leading-relaxed text-slate-600">
			{page.error?.message || 'We could not find a personalized demo page matching this link.'}
		</p>
		<a
			href="/"
			class="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0d2240] px-6 text-sm font-bold text-white transition hover:bg-[#163560]"
		>
			View Default School Demo
		</a>
	</div>
</div>
