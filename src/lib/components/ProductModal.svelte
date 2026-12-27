<script lang="ts">
	import type { StoreData } from '#lib/types';
	import { cart } from '#lib/stores/cart.svelte';
	import { ui } from '#lib/stores/ui.svelte';
	import { formatRupiah, getCategoryName } from '#lib/utils/format';
	import Stars from './Stars.svelte';

	let { store }: { store: StoreData | null | undefined } = $props();

	const product = $derived(
		ui.activeProductId
			? ((store?.products ?? []).find((item) => item.id === ui.activeProductId) ?? null)
			: null
	);
	const categoryName = $derived(getCategoryName(store?.categories, product?.category ?? ''));

	function addToCart() {
		if (!product) return;
		cart.add(product.id, store);
		ui.closeProduct();
	}

	function handleOverlayClick(event: MouseEvent) {
		if (event.target === event.currentTarget) ui.closeProduct();
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<div class="overlay" id="product-overlay" role="presentation" hidden={!product} onclick={handleOverlayClick}>
	<!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
	<section class="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title">
		<button class="icon-button dialog-close" id="close-product" type="button" aria-label="Tutup detail" onclick={() => ui.closeProduct()}>×</button>
		<div id="product-dialog-content">
			{#if product}
				<div class="product-detail">
					<div class="product-detail-image"><img src={product.image} alt={product.name} decoding="async" /></div>
					<div class="product-detail-copy">
						<span class="product-category">{categoryName}</span>
						<h2 id="product-dialog-title">{product.name}</h2>
						<div class="product-rating"><Stars rating={product.rating} /> <span>{product.reviewCount ?? 0} ulasan</span></div>
						<strong class="detail-price">{formatRupiah(product.price)}</strong>
						{#if product.oldPrice}<del class="detail-old-price">{formatRupiah(product.oldPrice)}</del>{/if}
						<p>{product.description}</p>
						<ul>
							{#each product.details ?? [] as detail}<li>{detail}</li>{/each}
						</ul>
						{#if product.category === 'fish'}
							<div class="delivery-notice"><span>ⓘ</span><p>Produk hidup: area layanan dan kondisi pengiriman dikonfirmasi melalui WhatsApp.</p></div>
						{/if}
						<button class="button button-blue detail-add-button" type="button" data-add-cart={product.id} onclick={addToCart}>Tambah ke keranjang <span>＋</span></button>
						<small class="stock-note">{product.stock > 0 ? `${product.stock} tersedia (stok akan dikonfirmasi)` : 'Stok perlu dikonfirmasi'}</small>
					</div>
				</div>
			{/if}
		</div>
	</section>
</div>
