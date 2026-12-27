import type { Category, Product } from '#lib/types';
import { getCategoryName } from '#lib/utils/format';

export interface HomeFilterState {
	products: Product[];
	categories: Category[] | undefined;
	/** Query mentah (tidak di-trim) agar judul/subjudul sama dengan boilerplate. */
	query: string;
	activeCategory: string;
	favoritesOnly: boolean;
	favoriteIds: string[];
}

/** Logika filter beranda yang sama persis dengan `filteredProducts` di boilerplate. */
export function filterHomeProducts(state: HomeFilterState): Product[] {
	const normalizedQuery = state.query.trim().toLocaleLowerCase('id-ID');
	return state.products.filter((product) => {
		const matchesCategory = !state.activeCategory || product.category === state.activeCategory;
		const matchesFavorites = !state.favoritesOnly || state.favoriteIds.includes(product.id);
		const searchable = `${product.name} ${product.description} ${getCategoryName(
			state.categories,
			product.category
		)}`.toLocaleLowerCase('id-ID');
		const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);
		return matchesCategory && matchesFavorites && matchesQuery;
	});
}

export function featuredProductsHeading(input: {
	query: string;
	activeCategory: string;
	showAllProducts: boolean;
	favoritesOnly: boolean;
	categories: Category[] | undefined;
}): string {
	if (input.favoritesOnly) return 'Produk favoritmu';
	if (input.query || input.activeCategory) {
		return input.activeCategory
			? `Produk ${getCategoryName(input.categories, input.activeCategory)}`
			: 'Hasil pencarian';
	}
	return input.showAllProducts ? 'Semua produk' : 'Produk unggulan';
}

export function featuredProductsSubtitle(input: { query: string; activeCategory: string; favoritesOnly: boolean }): string {
	if (input.query) return `Menampilkan hasil untuk “${input.query}”.`;
	if (input.favoritesOnly) return 'Koleksi yang kamu simpan untuk nanti.';
	if (input.activeCategory) return 'Pilihan produk dari kategori yang kamu pilih.';
	return 'Teman terbaik untuk akuarium yang lebih sehat dan menawan.';
}
