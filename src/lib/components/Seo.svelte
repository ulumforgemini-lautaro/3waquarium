<script lang="ts">
	import { DEFAULT_OG_IMAGE, SITE_NAME } from '#lib/config/site';
	import { canonicalPath } from '#lib/utils/catalog';

	interface SeoProps {
		title: string;
		description: string;
		siteUrl: string;
		/** Path kanonik halaman, mis. `/ikan-hias/`. */
		path: string;
		image?: string;
		imageAlt?: string;
		type?: string;
		robots?: string;
		jsonLd?: Record<string, unknown>[];
	}

	let {
		title,
		description,
		siteUrl,
		path,
		image = DEFAULT_OG_IMAGE,
		imageAlt = '',
		type = 'website',
		robots,
		jsonLd = []
	}: SeoProps = $props();

	const canonical = $derived(`${siteUrl}${canonicalPath(path)}`);
	const imageUrl = $derived(/^https?:\/\//i.test(image) ? image : `${siteUrl}${image}`);
	const jsonLdList = $derived(jsonLd ?? []);

	/** Escape `<` agar JSON-LD aman disisipkan ke dalam tag script. */
	function serializeJsonLd(value: unknown): string {
		return JSON.stringify(value).replace(/</g, '\\u003c');
	}
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if robots}<meta name="robots" content={robots} />{/if}
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="id_ID" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={imageUrl} />
	{#if imageAlt}<meta property="og:image:alt" content={imageAlt} />{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
	{#each jsonLdList as item, index (index)}
		{@html `<script type="application/ld+json">${serializeJsonLd(item)}</script>`}
	{/each}
</svelte:head>
