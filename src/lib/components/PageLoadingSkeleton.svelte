<script lang="ts">
	import type { SkeletonPageConfig } from '#lib/config/pages';
	import GuideSkeletonGrid from './GuideSkeletonGrid.svelte';
	import PageHeading from './PageHeading.svelte';
	import ProductSkeleton from './ProductSkeleton.svelte';
	import ProductSkeletonGrid from './ProductSkeletonGrid.svelte';

	let { config }: { config: SkeletonPageConfig } = $props();

	const promoItems = Array.from({ length: 5 });
</script>

{#if config.kind === 'category'}
	<main
		class="category-main"
		id="main-content"
		data-category-page={config.config.categoryId}
		data-category-exclude={config.config.exclude?.join(',')}
	>
		<div class="container">
			<section class="category-section" aria-labelledby="page-title">
				<PageHeading config={config.config} />
				<ProductSkeletonGrid count={5} id="category-products" busy={true} label="Memuat produk…" />
			</section>
		</div>
	</main>
{:else if config.kind === 'guides'}
	<main class="category-main" id="main-content" data-guide-page>
		<div class="container">
			<section class="category-section" aria-labelledby="page-title">
				<PageHeading config={config.config} />
				<GuideSkeletonGrid count={5} id="guide-grid" busy={true} label="Memuat panduan…" />
			</section>
		</div>
	</main>
{:else}
	<main class="category-main" id="main-content" data-promo-page>
		<div class="container">
			<section class="category-section" aria-labelledby="page-title">
				<PageHeading config={config.config} />
				<div class="promo-list" id="promo-list" aria-busy="true">
					<span class="sr-only">Memuat promo…</span>
					<div class="product-grid product-grid-category" aria-hidden="true">
						{#each promoItems as _, index (index)}
							<ProductSkeleton ariaHidden={false} />
						{/each}
					</div>
				</div>
			</section>
		</div>
	</main>
{/if}
