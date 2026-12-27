<script lang="ts">
	import type { CategoryPageConfig, InfoPageConfig } from '#lib/config/pages';
	import Seo from '#lib/components/Seo.svelte';
	import PageHeading from '#lib/components/PageHeading.svelte';
	import ProductCard from '#lib/components/ProductCard.svelte';
	import GuideCard from '#lib/components/GuideCard.svelte';
	import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildGuideItemListJsonLd, buildProductItemList } from '#lib/seo/jsonld';
	import { activePromotions, matchesCategoryPage, promoProductIds } from '#lib/utils/catalog';
	import { getCategoryName } from '#lib/utils/format';
	import type { Guide, Product, StoreData } from '#lib/types';

	interface CatalogPageProps {
		kind: 'category' | 'guides' | 'promo';
		config: CategoryPageConfig | InfoPageConfig;
		store: StoreData;
		siteUrl: string;
	}

	let { kind, config, store, siteUrl }: CatalogPageProps = $props();

	const categoryConfig = $derived(kind === 'category' ? (config as CategoryPageConfig) : null);
	const pageProducts = $derived.by(() => {
		if (kind === 'category' && categoryConfig) {
			return store.products.filter((product) =>
				matchesCategoryPage(product, categoryConfig.categoryId, categoryConfig.exclude)
			);
		}
		if (kind === 'promo') {
			const promoIds = promoProductIds(store.promotions);
			return store.products.filter((product) => promoIds.has(product.id));
		}
		return [] as Product[];
	});
	const guides = $derived((kind === 'guides' ? store.guides : []) as Guide[]);
	const promotions = $derived(activePromotions(store.promotions));
	const promosWithProducts = $derived(
		promotions.filter(
			(promotion) => Array.isArray(promotion.productIds) && promotion.productIds.length > 0
		)
	);
	const activePromoIds = $derived(promoProductIds(store.promotions));
	function getPromoProducts(productIds: string[] | undefined): Product[] {
		return (productIds ?? [])
			.map((id) => store.products.find((product) => product.id === id))
			.filter((product): product is Product => Boolean(product));
	}

	const jsonLd = $derived.by(() => {
		const pageUrl = `${siteUrl}${config.path}`;
		const collection = buildCollectionPageJsonLd({
			siteUrl,
			path: config.path,
			name: config.seoTitle,
			description: config.seoDescription,
			mainEntityId: `${pageUrl}#items`
		});
		const breadcrumb = buildBreadcrumbJsonLd({
			siteUrl,
			path: config.path,
			name: config.title
		});

		if (kind === 'guides') {
			return [
				collection,
				breadcrumb,
				buildGuideItemListJsonLd({
					guides,
					siteUrl,
					name: config.title,
					url: pageUrl,
					id: `${pageUrl}#items`
				})
			];
		}

		return [
			collection,
			breadcrumb,
			buildProductItemList({
				products: pageProducts,
				categories: store.categories,
				siteUrl,
				name: config.title,
				url: pageUrl,
				id: `${pageUrl}#items`
			})
		];
	});
</script>

<Seo
	title={config.seoTitle}
	description={config.seoDescription}
	siteUrl={siteUrl}
	path={config.path}
	jsonLd={jsonLd}
/>

{#if kind === 'category' && categoryConfig}
	<main
		class="category-main"
		id="main-content"
		data-category-page={categoryConfig.categoryId}
		data-category-exclude={categoryConfig.exclude?.join(',')}
	>
		<div class="container">
			<section class="category-section" aria-labelledby="page-title">
				<PageHeading config={config} />
				<div
					class="product-grid product-grid-category"
					id="category-products"
					hidden={pageProducts.length === 0}
				>
					{#each pageProducts as product (product.id)}
						<ProductCard
							{product}
							categoryName={getCategoryName(store.categories, product.category)}
							isPromo={activePromoIds.has(product.id)}
							{store}
						/>
					{/each}
				</div>
				<p class="empty-state" id="category-empty" hidden={pageProducts.length > 0}>
					Belum ada produk pada kategori ini.
				</p>
				<p class="load-error" id="category-error" hidden>
					Data toko belum bisa dimuat. Pastikan aplikasi dijalankan melalui <code>npm run dev</code>.
				</p>
			</section>
		</div>
	</main>
{:else if kind === 'guides'}
	<main class="category-main" id="main-content" data-guide-page>
		<div class="container">
			<section class="category-section" aria-labelledby="page-title">
				<PageHeading config={config} />
				<div class="guide-grid" id="guide-grid" hidden={guides.length === 0}>
					{#each guides as guide, index (guide.title + index)}
						<GuideCard {guide} />
					{/each}
				</div>
				<p class="empty-state" id="guide-empty" hidden={guides.length > 0}>
					Belum ada panduan yang tersedia.
				</p>
				<p class="load-error" id="guide-error" hidden>
					Data toko belum bisa dimuat. Pastikan aplikasi dijalankan melalui <code>npm run dev</code>.
				</p>
			</section>
		</div>
	</main>
{:else}
	<main class="category-main" id="main-content" data-promo-page>
		<div class="container">
			<section class="category-section" aria-labelledby="page-title">
				<PageHeading config={config} />
				<div class="promo-list" id="promo-list">
					{#if promosWithProducts.length > 0}
						{#each promosWithProducts as promotion, index (promotion.id ?? promotion.title ?? index)}
							<section class="promo-group" aria-label={promotion.title || 'Promo'}>
								{#if getPromoProducts(promotion.productIds).length > 0}
									<div class="product-grid product-grid-category">
										{#each getPromoProducts(promotion.productIds) as product (product.id)}
											<ProductCard
												{product}
												categoryName={getCategoryName(store.categories, product.category)}
												isPromo={true}
												{store}
											/>
										{/each}
									</div>
								{:else}
									<p class="empty-state">Produk untuk promo ini sedang diperbarui.</p>
								{/if}
							</section>
						{/each}
					{:else}
						<article class="promo-banner promo-empty-card">
							<div class="promo-copy">
								<span class="promo-kicker">PROMO</span>
								<h2>Belum ada promo periode sekarang</h2>
								<p>
									Maaf, belum ada promo periode sekarang. Pantau terus halaman ini — penawaran
									menarik segera hadir untuk akuariummu.
								</p>
							</div>
							<span class="promo-emoji" aria-hidden="true">🐠</span>
						</article>
					{/if}
				</div>
				<p class="empty-state" id="promo-empty" hidden>
					Maaf, belum ada promo periode sekarang. Pantau terus halaman ini — penawaran menarik segera
					hadir untuk akuariummu.
				</p>
				<p class="load-error" id="promo-error" hidden>
					Data toko belum bisa dimuat. Pastikan aplikasi dijalankan melalui <code>npm run dev</code>.
				</p>
			</section>
		</div>
	</main>
{/if}
