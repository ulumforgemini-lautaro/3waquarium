export const FALLBACK_SITE_URL = 'https://example.com';

export const SITE_NAME = '3W Aquarium';

export const DEFAULT_SITE_DESCRIPTION =
	'Temukan akuarium, ikan hias, tanaman air, dan perlengkapan pilihan di 3W Aquarium. Berbasis di Trenggalek, Jawa Timur.';

export const DEFAULT_OG_IMAGE = '/images/hero/hero-clownfish-1280.webp';

/** Membersihkan garis miring di akhir dan memakai URL cadangan bila env kosong. */
export function normalizeSiteUrl(value: string | undefined | null): string {
	const trimmed = value?.trim();
	return (trimmed || FALLBACK_SITE_URL).replace(/\/+$/, '');
}
