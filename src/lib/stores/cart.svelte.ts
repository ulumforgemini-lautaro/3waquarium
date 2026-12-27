import { browser } from '$app/env';
import { tick } from 'svelte';
import type { CartEntry, StoreData } from '#lib/types';
import { rupiah } from '#lib/utils/format';
import { toast } from './toast.svelte';

export const CART_KEY = 'akuarium-cart';
const CART_TRANSITION_MS = 480;

function readCart(): Record<string, number> {
	try {
		const stored = JSON.parse(localStorage.getItem(CART_KEY) ?? 'null');
		if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return {};
		return Object.fromEntries(
			Object.entries(stored).filter(
				([, quantity]) => Number.isInteger(quantity) && (quantity as number) > 0
			)
		) as Record<string, number>;
	} catch {
		return {};
	}
}

function writeCart(quantities: Record<string, number>): void {
	try {
		localStorage.setItem(CART_KEY, JSON.stringify(quantities));
	} catch {
		// Keranjang tetap bisa dipakai selama halaman terbuka walau storage diblokir.
	}
}

class CartStore {
	quantities = $state<Record<string, number>>({});
	/** Overlay keranjang terlihat di DOM (kebalikan atribut `hidden`). */
	visible = $state(false);
	/** Drawer sedang terbuka (kelas `is-open`, menjalankan transisi). */
	open = $state(false);
	isCheckout = $state(false);

	loaded = false;
	closeTimer: ReturnType<typeof setTimeout> | undefined;
	lastFocused: HTMLElement | null = null;

	get count(): number {
		return Object.values(this.quantities).reduce((total, quantity) => total + quantity, 0);
	}

	/** Membaca localStorage sekali saat pertama dibutuhkan. */
	ensureLoaded(): void {
		if (!browser || this.loaded) return;
		this.quantities = readCart();
		this.loaded = true;
	}

	/** Membaca ulang localStorage (event `storage`). */
	refresh(): void {
		if (!browser) return;
		this.quantities = readCart();
		this.loaded = true;
		this.isCheckout = false;
	}

	entries(store: StoreData | null | undefined): CartEntry[] {
		const products = store?.products ?? [];
		return Object.entries(this.quantities)
			.map(([id, quantity]) => ({
				product: products.find((item) => item.id === id),
				quantity
			}))
			.filter((entry): entry is CartEntry => Boolean(entry.product) && entry.quantity > 0);
	}

	subtotal(store: StoreData | null | undefined): number {
		return this.entries(store).reduce(
			(total, { product, quantity }) => total + product.price * quantity,
			0
		);
	}

	persist(): void {
		writeCart({ ...this.quantities });
	}

	add(productId: string, store: StoreData | null | undefined): boolean {
		this.ensureLoaded();
		const product = store?.products?.find((item) => item.id === productId);
		if (!product) return false;
		const currentQuantity = this.quantities[productId] ?? 0;
		if (currentQuantity >= product.stock) {
			toast.show('Jumlah sudah mencapai stok yang tersedia.');
			return false;
		}
		this.quantities[productId] = currentQuantity + 1;
		this.persist();
		toast.show(`${product.name} ditambahkan ke keranjang.`);
		return true;
	}

	changeQuantity(
		productId: string,
		change: number,
		store: StoreData | null | undefined
	): void {
		this.ensureLoaded();
		const product = store?.products?.find((item) => item.id === productId);
		const next = (this.quantities[productId] ?? 0) + change;
		if (next <= 0) delete this.quantities[productId];
		else if (product && next <= product.stock) this.quantities[productId] = next;
		else toast.show('Jumlah sudah mencapai stok yang tersedia.');
		this.persist();
	}

	remove(productId: string): void {
		this.ensureLoaded();
		delete this.quantities[productId];
		this.persist();
		toast.show('Produk dihapus dari keranjang.');
	}

	async openCart(): Promise<void> {
		if (!browser) return;
		this.ensureLoaded();
		this.isCheckout = false;
		clearTimeout(this.closeTimer);
		const wasHidden = !this.visible;
		if (wasHidden) {
			this.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		}
		this.visible = true;
		// Tunggu DOM menerapkan `hidden=false` dan paksa reflow agar transisi
		// opacity/transform berjalan seperti overlay pada boilerplate.
		await tick();
		if (!this.visible) return;
		const overlay = document.getElementById('cart-overlay');
		if (overlay) void overlay.offsetWidth;
		this.open = true;
		await tick();
		document.getElementById('close-cart')?.focus({ preventScroll: true });
	}

	closeCart(): void {
		if (!this.visible || !this.open) return;
		this.open = false;
		clearTimeout(this.closeTimer);
		this.closeTimer = setTimeout(() => {
			this.visible = false;
			const lastFocused = this.lastFocused;
			this.lastFocused = null;
			if (lastFocused instanceof HTMLElement && lastFocused.isConnected) {
				lastFocused.focus({ preventScroll: true });
			}
		}, CART_TRANSITION_MS);
	}

	submitOrder(form: HTMLFormElement, store: StoreData | null | undefined): void {
		const entries = this.entries(store);
		if (!entries.length) {
			this.isCheckout = false;
			return;
		}

		const customer = Object.fromEntries(new FormData(form).entries());
		const storeInfo = store?.store;
		const phoneNumber = String(storeInfo?.whatsappNumber || '').replace(/\D/g, '');
		if (!phoneNumber) {
			toast.show('Nomor WhatsApp toko belum diatur di data JSON.');
			return;
		}

		const lines = [
			storeInfo?.whatsappGreeting || 'Halo 3W Aquarium, saya ingin memesan:',
			'',
			...entries.map(
				({ product, quantity }) =>
					`• ${product.name} x${quantity} — ${rupiah.format(product.price * quantity)}`
			),
			'',
			`Subtotal sementara: ${rupiah.format(this.subtotal(store))}`,
			'Ongkir: mohon dikonfirmasi admin',
			'',
			'Data pemesan:',
			`Nama: ${customer.name}`,
			`Email: ${customer.email}`,
			`No. telepon: ${customer.phone}`,
			`Alamat: ${customer.address}`,
			'',
			'Mohon konfirmasi stok, ongkir, dan metode pembayaran. Terima kasih.'
		];
		const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
		window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
		toast.show('Pesan WhatsApp sudah disiapkan. Kirim pesan untuk mengajukan pesanan.');
	}
}

export const cart = new CartStore();
