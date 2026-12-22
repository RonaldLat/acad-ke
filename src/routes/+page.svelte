<script lang="ts">
	import SchoolPage from '#lib/components/SchoolPage.svelte';

	let { data, form } = $props();
</script>

<SchoolPage school={data.school} {form} />
