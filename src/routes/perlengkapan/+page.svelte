<script lang="ts">
	import type { PageProps } from './$types';
	import CatalogPage from '#lib/components/CatalogPage.svelte';
	import { CATEGORY_PAGES } from '#lib/config/pages';

	let { data }: PageProps = $props();
</script>

<CatalogPage kind="category" config={CATEGORY_PAGES['/perlengkapan/']} store={data.store} siteUrl={data.siteUrl} />
