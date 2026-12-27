/** State UI global yang dipakai lintas halaman (header & modal detail produk). */
class UiStore {
	mobileMenuOpen = $state(false);
	searchValue = $state('');
	activeProductId = $state<string | null>(null);

	openProduct(productId: string): void {
		this.activeProductId = productId;
	}

	closeProduct(): void {
		this.activeProductId = null;
	}

	closeMobileMenu(): void {
		this.mobileMenuOpen = false;
	}
}

export const ui = new UiStore();
