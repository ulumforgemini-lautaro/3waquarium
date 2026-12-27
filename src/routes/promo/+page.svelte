<script lang="ts">
	import type { PageProps } from './$types';
	import CatalogPage from '#lib/components/CatalogPage.svelte';
	import { PROMO_PAGE } from '#lib/config/pages';

	let { data }: PageProps = $props();
</script>

<CatalogPage kind="promo" config={PROMO_PAGE} store={data.store} siteUrl={data.siteUrl} />
