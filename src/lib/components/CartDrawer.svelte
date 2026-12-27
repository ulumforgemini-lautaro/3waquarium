<script lang="ts">
	import { tick } from 'svelte';
	import { page } from '$app/state';
	import type { StoreData } from '#lib/types';
	import { cart } from '#lib/stores/cart.svelte';
	import { normalizePathname } from '#lib/utils/catalog';
	import { formatRupiah, getCategoryName } from '#lib/utils/format';

	let { store }: { store: StoreData | null | undefined } = $props();

	const entries = $derived(cart.entries(store));
	const subtotal = $derived(cart.subtotal(store));
	let drawerEl: HTMLElement | undefined = $state();

	function handleOverlayClick(event: MouseEvent) {
		if (event.target === event.currentTarget) cart.closeCart();
	}

	function continueShopping() {
		if (normalizePathname(page.url.pathname) === '/') cart.closeCart();
		else window.location.href = '/#unggulan';
	}

	async function openCheckout() {
		cart.isCheckout = true;
		await tick();
		drawerEl?.scrollTo({ top: 0, behavior: 'smooth' });
	}

	function backToCart() {
		cart.isCheckout = false;
	}

	function handleCheckoutSubmit(event: SubmitEvent) {
		event.preventDefault();
		cart.submitOrder(event.currentTarget as HTMLFormElement, store);
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<div
	class={`overlay${cart.open ? ' is-open' : ''}`}
	id="cart-overlay"
	role="presentation"
	hidden={!cart.visible}
	onclick={handleOverlayClick}
>
	<!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
	<aside class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" bind:this={drawerEl}>
		<div class="drawer-header">
			<div><p class="eyebrow">BELANJAANMU</p><h2 id="cart-title">Keranjang</h2></div>
			<button class="icon-button" id="close-cart" type="button" aria-label="Tutup keranjang" onclick={() => cart.closeCart()}>×</button>
		</div>
		<div class="drawer-body" id="cart-body">
			{#if !store}
				<div class="empty-cart">
					<span>🫧</span>
					<h3>Keranjang sedang disiapkan</h3>
					<p>Data produk belum termuat. Periksa koneksi lalu muat ulang halaman.</p>
					<button class="button button-blue" type="button" id="reload-cart" onclick={() => window.location.reload()}>Muat ulang halaman</button>
				</div>
			{:else if entries.length === 0}
				<div class="empty-cart">
					<span>🫧</span>
					<h3>Keranjangmu masih kosong</h3>
					<p>Yuk, temukan teman baru untuk akuariummu.</p>
					<button class="button button-blue" type="button" id="continue-shopping" onclick={continueShopping}>Jelajahi produk</button>
				</div>
			{:else}
				<div class="cart-items">
					{#each entries as { product, quantity } (product.id)}
						<article class="cart-item">
							<img src={product.image} alt={product.name} decoding="async" />
							<div class="cart-item-info">
								<span>{getCategoryName(store.categories, product.category)}</span>
								<strong>{product.name}</strong>
								<b>{formatRupiah(product.price)}</b>
								<div class="quantity-control">
									<button type="button" data-quantity={product.id} data-change="-1" aria-label="Kurangi jumlah" onclick={() => cart.changeQuantity(product.id, -1, store)}>−</button>
									<span>{quantity}</span>
									<button type="button" data-quantity={product.id} data-change="1" aria-label="Tambah jumlah" onclick={() => cart.changeQuantity(product.id, 1, store)}>+</button>
									<button class="remove-item" type="button" data-remove={product.id} onclick={() => cart.remove(product.id)}>Hapus</button>
								</div>
							</div>
						</article>
					{/each}
				</div>
				<div class="delivery-notice"><span>ⓘ</span><p>Ongkir, stok, dan ketentuan produk hidup akan dikonfirmasi admin melalui WhatsApp.</p></div>
			{/if}
		</div>
		<div class="drawer-footer" id="cart-footer">
			{#if store && entries.length > 0}
				{#if cart.isCheckout}
					<form class="checkout-form" id="checkout-form" onsubmit={handleCheckoutSubmit}>
						<div class="checkout-heading">
							<button class="back-to-cart" id="back-to-cart" type="button" onclick={backToCart}>← Kembali ke keranjang</button>
							<h3>Data pemesan</h3>
							<p>Admin akan mengonfirmasi stok, ongkir, dan pembayaran melalui WhatsApp.</p>
						</div>
						<label>Nama lengkap<input name="name" autocomplete="name" required placeholder="Nama sesuai penerima" /></label>
						<label>Email<input name="email" type="email" autocomplete="email" required placeholder="nama@email.com" /></label>
						<label>Nomor telepon / WhatsApp<input name="phone" type="tel" autocomplete="tel" required placeholder="08xx xxxx xxxx" /></label>
						<label>Alamat lengkap<textarea name="address" autocomplete="street-address" required rows="3" placeholder="Nama jalan, nomor rumah, kelurahan, kecamatan, kabupaten"></textarea></label>
						<button class="button button-blue checkout-button" type="submit">Buat pesanan di WhatsApp <span>→</span></button>
						<small>Dengan melanjutkan, data ini akan disertakan dalam pesan WhatsApp kepada toko.</small>
					</form>
				{:else}
					<div class="subtotal-row"><span>Subtotal</span><strong>{formatRupiah(subtotal)}</strong></div>
					<small>Ongkir dihitung setelah alamat dan area layanan dikonfirmasi.</small>
					<button class="button button-blue checkout-button" id="open-checkout" type="button" onclick={openCheckout}>Lanjutkan via WhatsApp <span>→</span></button>
				{/if}
			{/if}
		</div>
	</aside>
</div>
