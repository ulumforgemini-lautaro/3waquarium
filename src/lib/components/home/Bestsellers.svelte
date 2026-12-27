<script lang="ts">
	import type { Category, Product, StoreData } from '#lib/types';
	import { getCategoryName } from '#lib/utils/format';
	import ProductCard from '#lib/components/ProductCard.svelte';

	interface BestsellersProps {
		/** Produk yang sudah difilter (kategori, favorit, pencarian). */
		products: Product[];
		categories: Category[];
		store: StoreData;
		promoIds: Set<string>;
		favoritesOnly: boolean;
		onExplore: () => void;
	}

	let { products, categories, store, promoIds, favoritesOnly, onExplore }: BestsellersProps =
		$props();

	const bestsellers = $derived(products.filter((product) => product.bestseller));
	const hidden = $derived(
		products.length === 0 || bestsellers.length === 0 || favoritesOnly
	);
</script>

<section class="section bestsellers-section" id="bestsellers-section" hidden={hidden}>
	<div class="section-heading compact-heading">
		<div>
			<p class="eyebrow">BANYAK DISUKAI</p>
			<h2>Favorit para penghobi</h2>
		</div>
		<button class="text-link" id="bestsellers-button" type="button" onclick={onExplore}
			>Jelajahi produk <span>→</span></button
		>
	</div>
	<div class="product-grid product-grid-compact" id="bestseller-products">
		{#each bestsellers as product (product.id)}
			<ProductCard
				{product}
				compact={true}
				categoryName={getCategoryName(categories, product.category)}
				isPromo={promoIds.has(product.id)}
				{store}
			/>
		{/each}
	</div>
</section>
