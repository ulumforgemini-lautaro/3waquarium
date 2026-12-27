<script lang="ts">
	import type { Product, StoreData } from '#lib/types';
	import { cart } from '#lib/stores/cart.svelte';
	import { favorites } from '#lib/stores/favorites.svelte';
	import { ui } from '#lib/stores/ui.svelte';
	import { formatRupiah } from '#lib/utils/format';
	import Stars from './Stars.svelte';

	interface ProductCardProps {
		product: Product;
		categoryName?: string;
		compact?: boolean;
		isPromo?: boolean;
		store?: StoreData | null;
	}

	let {
		product,
		categoryName = 'Pilihan',
		compact = false,
		isPromo = false,
		store = null
	}: ProductCardProps = $props();

	const isFavorite = $derived(favorites.has(product.id));
	const badge = $derived(product.badge ? product.badge : isPromo ? 'Promo' : '');
	const badgeClass = $derived(product.badge ? 'product-badge' : 'product-badge product-badge-sale');
	const imageLabel = $derived(`${product.name} — ${categoryName}`);
</script>

<article class={`product-card${compact ? ' product-card-compact' : ''}`}>
	<div class="product-photo-wrap">
		<button
			class="product-image-button"
			type="button"
			data-product={product.id}
			aria-label={`Lihat detail ${product.name}`}
			onclick={() => ui.openProduct(product.id)}
		>
			<img class="product-photo" src={product.image} alt={imageLabel} loading="lazy" decoding="async" />
		</button>
		{#if badge}<span class={badgeClass}>{badge}</span>{/if}
		<button
			class={`favorite-toggle${isFavorite ? ' is-favorite' : ''}`}
			type="button"
			data-favorite={product.id}
			aria-label={`${isFavorite ? 'Hapus dari' : 'Tambah ke'} favorit`}
			aria-pressed={isFavorite}
			onclick={() => favorites.toggle(product.id)}
		>{isFavorite ? '♥' : '♡'}</button>
	</div>
	<div class="product-info">
		<span class="product-category">{categoryName}</span>
		<button class="product-title" type="button" data-product={product.id} onclick={() => ui.openProduct(product.id)}>{product.name}</button>
		{#if !compact}
			<div class="product-rating"><Stars rating={product.rating} /> <span>({product.reviewCount ?? 0})</span></div>
		{/if}
		<div class="product-price-row">
			<div class="product-prices">
				{#if product.oldPrice}<del>{formatRupiah(product.oldPrice)}</del>{/if}
				<strong>{formatRupiah(product.price)}</strong>
			</div>
			<button
				class="add-cart-button"
				type="button"
				data-add-cart={product.id}
				aria-label={`Tambah ${product.name} ke keranjang`}
				onclick={() => cart.add(product.id, store)}
			>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L21 8H6" /><circle cx="10" cy="20" r="1.2" /><circle cx="18" cy="20" r="1.2" /></svg>
			</button>
		</div>
	</div>
</article>
