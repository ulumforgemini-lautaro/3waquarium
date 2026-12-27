<script lang="ts">
	import { getContext, onDestroy, onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import type { PageProps } from './$types';
	import { HOME_SEO } from '#lib/config/pages';
	import { buildHomeJsonLd } from '#lib/seo/jsonld';
	import { cart } from '#lib/stores/cart.svelte';
	import { HOME_CONTEXT_KEY, type HomeContext } from '#lib/stores/home-context';
	import { favorites } from '#lib/stores/favorites.svelte';
	import { toast } from '#lib/stores/toast.svelte';
	import { ui } from '#lib/stores/ui.svelte';
	import { activePromotions, firstActivePromotion, promoProductIds } from '#lib/utils/catalog';
	import { filterHomeProducts } from '#lib/utils/home-filter';
	import BenefitsStrip from '#lib/components/home/BenefitsStrip.svelte';
	import Bestsellers from '#lib/components/home/Bestsellers.svelte';
	import CategorySection from '#lib/components/home/CategorySection.svelte';
	import CollectionsSection from '#lib/components/home/CollectionsSection.svelte';
	import FeaturedProducts from '#lib/components/home/FeaturedProducts.svelte';
	import GuidesSection from '#lib/components/home/GuidesSection.svelte';
	import HeroCarousel from '#lib/components/home/HeroCarousel.svelte';
	import Newsletter from '#lib/components/home/Newsletter.svelte';
	import PromoCards from '#lib/components/home/PromoCards.svelte';
	import ServiceNote from '#lib/components/home/ServiceNote.svelte';
	import TestimonialsSection from '#lib/components/home/TestimonialsSection.svelte';
	import Seo from '#lib/components/Seo.svelte';

	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	let query = $state(data.q ?? '');
	let activeCategory = $state('');
	let showAllProducts = $state(false);
	let favoritesOnly = $state(false);

	const homeContext = getContext<HomeContext>(HOME_CONTEXT_KEY);
	const products = $derived(
		filterHomeProducts({
			products: data.store.products,
			categories: data.store.categories,
			query,
			activeCategory,
			favoritesOnly,
			favoriteIds: favorites.ids
		})
	);
	const promotions = $derived(activePromotions(data.store.promotions));
	const promoIds = $derived(promoProductIds(data.store.promotions));
	const jsonLd = $derived(buildHomeJsonLd(data.store, data.siteUrl));

	function clearFilters() {
		query = '';
		activeCategory = '';
		showAllProducts = false;
		favoritesOnly = false;
		ui.searchValue = '';
	}

	function setCategory(categoryId: string) {
		activeCategory = activeCategory === categoryId ? '' : categoryId;
		query = '';
		showAllProducts = true;
		favoritesOnly = false;
		ui.searchValue = '';
		document.getElementById('unggulan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	function selectHeroCategory(categoryId: string) {
		activeCategory = categoryId;
		query = '';
		showAllProducts = true;
		favoritesOnly = false;
		ui.searchValue = '';
	}

	function applySearchInput(value: string) {
		query = value;
		activeCategory = '';
		showAllProducts = Boolean(query);
		favoritesOnly = false;
	}

	function submitSearch(value: string) {
		query = value;
		activeCategory = '';
		showAllProducts = true;
		favoritesOnly = false;
		document.getElementById('unggulan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	function showFavorites() {
		favorites.ensureLoaded();
		if (!favorites.ids.length) {
			toast.show('Belum ada produk favorit. Tekan ikon hati pada produk.');
			return;
		}
		query = '';
		activeCategory = '';
		showAllProducts = true;
		favoritesOnly = true;
		ui.searchValue = '';
		document.getElementById('unggulan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	function showAllCategories() {
		clearFilters();
		document.getElementById('kategori')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	function showAllProductsClick() {
		clearFilters();
		showAllProducts = true;
	}

	function exploreBestsellers() {
		clearFilters();
		document
			.getElementById('bestsellers-section')
			?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	// Beranda menyediakan aksi ke header melalui context; state filter tetap lokal halaman.
	homeContext.actions = { submitSearch, applySearchInput, showFavorites };
	onDestroy(() => {
		if (homeContext.actions?.submitSearch === submitSearch) homeContext.actions = null;
	});

	onMount(() => {
		favorites.ensureLoaded();
		ui.searchValue = data.q ?? '';

		const params = new URLSearchParams(window.location.search);
		const queryParam = params.get('q');
		const view = params.get('view');
		if (!queryParam && !view) return;

		// Bersihkan parameter masuk tanpa memulai request SSR ulang.
		const cleanUrl = new URL(`${page.url.pathname}${page.url.hash}`, page.url.origin);
		void goto(cleanUrl, { replace: true, shallow: true, state: page.state });

		if (queryParam) {
			query = queryParam;
			activeCategory = '';
			showAllProducts = true;
			favoritesOnly = false;
			ui.searchValue = queryParam;
			return;
		}

		if (view === 'keranjang') {
			void cart.openCart();
			return;
		}

		if (view === 'favorit') showFavorites();
	});
</script>

<svelte:head>
	<link
		rel="preload"
		as="image"
		type="image/webp"
		href="/images/hero/hero-clownfish-1280.webp"
		imagesrcset="/images/hero/hero-clownfish-640.webp 640w, /images/hero/hero-clownfish-960.webp 960w, /images/hero/hero-clownfish-1280.webp 1280w, /images/hero/hero-clownfish-1600.webp 1600w"
		imagesizes="100vw"
		fetchpriority="high"
	/>
</svelte:head>

<Seo
	title={HOME_SEO.title}
	description={HOME_SEO.description}
	siteUrl={data.siteUrl}
	path={HOME_SEO.path}
	jsonLd={jsonLd}
/>

<main>
	<HeroCarousel onSelectCategory={selectHeroCategory} />
	<div class="page-content container">
		<CategorySection
			categories={data.store.categories}
			onSelect={setCategory}
			onShowAll={showAllCategories}
		/>
		<FeaturedProducts
			products={products}
			categories={data.store.categories}
			store={data.store}
			{promoIds}
			{query}
			{activeCategory}
			{showAllProducts}
			{favoritesOnly}
			onShowAll={showAllProductsClick}
		/>
		<Bestsellers
			products={products}
			categories={data.store.categories}
			store={data.store}
			{promoIds}
			{favoritesOnly}
			onExplore={exploreBestsellers}
		/>
		<PromoCards promotion={promotions[0]} />
		<CollectionsSection collections={data.store.collections} onSelect={setCategory} />
		<GuidesSection guides={data.store.guides} />
		<TestimonialsSection testimonials={data.store.testimonials} />
		<BenefitsStrip />
		<ServiceNote />
	</div>
</main>
<Newsletter />
