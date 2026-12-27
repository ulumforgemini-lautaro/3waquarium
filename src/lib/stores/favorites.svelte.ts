import { browser } from '$app/env';
import { normalizeFavorites, readStorage, writeStorage } from '#lib/utils/storage';
import { toast } from './toast.svelte';

export const FAVORITES_KEY = 'akuarium-favorites';

class FavoritesStore {
	ids = $state<string[]>([]);
	loaded = false;

	/** Membaca localStorage sekali saat pertama dibutuhkan (mis. saat mount / entry params). */
	ensureLoaded(): void {
		if (!browser || this.loaded) return;
		this.load();
	}

	/** Membaca ulang localStorage (dipakai event `storage` dan `pageshow`). */
	load(): void {
		if (!browser) return;
		this.ids = normalizeFavorites(readStorage<unknown>(FAVORITES_KEY, []));
		this.loaded = true;
	}

	has(productId: string): boolean {
		return this.ids.includes(productId);
	}

	toggle(productId: string): void {
		this.ensureLoaded();
		const added = !this.ids.includes(productId);
		this.ids = added ? [...this.ids, productId] : this.ids.filter((id) => id !== productId);
		writeStorage(FAVORITES_KEY, this.ids);
		toast.show(added ? 'Ditambahkan ke favorit.' : 'Dihapus dari favorit.');
	}
}

export const favorites = new FavoritesStore();
