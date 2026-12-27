<script lang="ts">
	import type { Category, Product, StoreData } from '#lib/types';
	import { featuredProductsHeading, featuredProductsSubtitle } from '#lib/utils/home-filter';
	import { getCategoryName } from '#lib/utils/format';
	import ProductCard from '#lib/components/ProductCard.svelte';

	interface FeaturedProductsProps {
		/** Produk yang sudah difilter (kategori, favorit, pencarian). */
		products: Product[];
		categories: Category[];
		store: StoreData;
		promoIds: Set<string>;
		query: string;
		activeCategory: string;
		showAllProducts: boolean;
		favoritesOnly: boolean;
		onShowAll: () => void;
	}

	let {
		products,
		categories,
		store,
		promoIds,
		query,
		activeCategory,
		showAllProducts,
		favoritesOnly,
		onShowAll
	}: FeaturedProductsProps = $props();

	const featured = $derived(products.filter((product) => product.featured));
	const shouldShowAll = $derived(
		showAllProducts || favoritesOnly || Boolean(query) || Boolean(activeCategory)
	);
	const visibleProducts = $derived(
		shouldShowAll ? products : featured.length ? featured : products
	);
	const isEmpty = $derived(products.length === 0);
	const heading = $derived(
		featuredProductsHeading({
			query,
			activeCategory,
			showAllProducts,
			favoritesOnly,
			categories
		})
	);
	const subtitle = $derived(
		featuredProductsSubtitle({ query, activeCategory, favoritesOnly })
	);
</script>

<section class="section products-section" id="unggulan">
	<div class="section-heading">
		<div>
			<p class="eyebrow">PILIHAN UNTUKMU</p>
			<h2>{heading}</h2>
			<p class="section-subtitle">{subtitle}</p>
		</div>
		<button class="text-link" id="all-products-button" type="button" onclick={onShowAll}
			>Lihat semua produk <span>→</span></button
		>
	</div>
	<div
		class={`product-grid product-grid-featured${shouldShowAll ? ' product-grid-expanded' : ''}`}
		id="featured-products"
		hidden={isEmpty}
	>
		{#each visibleProducts as product (product.id)}
			<ProductCard
				{product}
				categoryName={getCategoryName(categories, product.category)}
				isPromo={promoIds.has(product.id)}
				{store}
			/>
		{/each}
	</div>
	<p class="empty-state" id="search-empty" hidden={!isEmpty}>
		Produk belum ditemukan. Coba kata kunci atau kategori lain.
	</p>
</section>
