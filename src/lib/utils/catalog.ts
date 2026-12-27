import type { Product, Promotion, StoreData } from '#lib/types';

/** Mengubah pathname menjadi bentuk tanpa garis miring di akhir, mis. `/akuarium`. */
export function normalizePathname(pathname: string): string {
	const trimmed = (pathname || '/').replace(/\/+$/, '');
	return trimmed === '' ? '/' : trimmed;
}

/** Path kanonik dengan garis miring di akhir sesuai trailingSlash = 'always'. */
export function canonicalPath(pathname: string): string {
	const normalized = normalizePathname(pathname);
	return normalized === '/' ? '/' : `${normalized}/`;
}

/**
 * ID produk yang sedang promo. Sama seperti boilerplate: semua promotion yang
 * `active` digabung, lalu dipakai untuk badge kartu produk.
 */
export function promoProductIds(promotions: Promotion[] | undefined): Set<string> {
	return new Set(
		(promotions ?? [])
			.filter((promotion) => promotion?.active)
			.flatMap((promotion) => promotion.productIds ?? [])
	);
}

/** Menu promo (nav & footer) hanya tampil bila ada promo aktif dengan produk. */
export function hasActivePromo(data: StoreData | null | undefined): boolean {
	return (data?.promotions ?? []).some(
		(promotion) =>
			promotion?.active && Array.isArray(promotion.productIds) && promotion.productIds.length > 0
	);
}

export function activePromotions(promotions: Promotion[] | undefined): Promotion[] {
	return (promotions ?? []).filter((promotion) => promotion?.active);
}

export function firstActivePromotion(promotions: Promotion[] | undefined): Promotion | undefined {
	return (promotions ?? []).find((promotion) => promotion?.active);
}

/** Halaman kategori untuk sebuah produk (dipakai pada URL ItemList JSON-LD). */
export function categoryPagePathFor(categoryId: string): string {
	switch (categoryId) {
		case 'aquarium':
			return '/akuarium/';
		case 'fish':
			return '/ikan-hias/';
		case 'plants':
			return '/tanaman-air/';
		case 'food':
			return '/pakan/';
		default:
			return '/perlengkapan/';
	}
}

/** Mencocokkan produk dengan konfigurasi halaman kategori. */
export function matchesCategoryPage(
	product: Product,
	categoryId: string,
	exclude: string[] = []
): boolean {
	if (exclude.length) return !exclude.includes(product.category);
	return product.category === categoryId;
}

export function searchableText(
	product: Product,
	categoryShortName: string
): string {
	return `${product.name} ${product.description} ${categoryShortName}`.toLocaleLowerCase('id-ID');
}
