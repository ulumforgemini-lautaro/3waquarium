/**
 * Kontrak aksi beranda yang dipanggil dari header (layout).
 * Filter beranda tetap berupa state lokal halaman beranda agar aman untuk SSR.
 */
export interface HomeActions {
	/** Submit pencarian dari header saat berada di beranda (query tidak di-trim). */
	submitSearch(value: string): void;
	/** Ketikan pada input pencarian header saat berada di beranda. */
	applySearchInput(value: string): void;
	/** Tombol favorit header saat berada di beranda. */
	showFavorites(): void;
}

export interface HomeContext {
	actions: HomeActions | null;
}

export const HOME_CONTEXT_KEY = Symbol('home-actions');
