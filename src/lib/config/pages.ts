export interface PageHeadingConfig {
	eyebrow: string;
	title: string;
	subtitle: string;
	rightHref: string;
	rightLabel: string;
}

export interface CategoryPageConfig extends PageHeadingConfig {
	path: string;
	categoryId: string;
	exclude?: string[];
	seoTitle: string;
	seoDescription: string;
}

export interface InfoPageConfig extends PageHeadingConfig {
	path: string;
	seoTitle: string;
	seoDescription: string;
}

export const HOME_SEO = {
	path: '/',
	title: '3W Aquarium — Teman Baik untuk Dunia Bawah Air',
	description:
		'Temukan akuarium, ikan hias, tanaman air, dan perlengkapan pilihan di 3W Aquarium. Berbasis di Trenggalek, Jawa Timur.'
} as const;

export const CATEGORY_PAGES: Record<string, CategoryPageConfig> = {
	'/akuarium/': {
		path: '/akuarium/',
		categoryId: 'aquarium',
		eyebrow: 'KATEGORI PILIHAN',
		title: 'Akuarium',
		subtitle: 'Tank dan set akuarium pilihan untuk melengkapi sudut rumahmu.',
		rightHref: '/#kategori',
		rightLabel: 'Lihat kategori lain',
		seoTitle: 'Akuarium — 3W Aquarium',
		seoDescription:
			'Pilih akuarium kaca mini, akuarium akrilik, dan paket akuarium pilihan di 3W Aquarium, Trenggalek, Jawa Timur.'
	},
	'/ikan-hias/': {
		path: '/ikan-hias/',
		categoryId: 'fish',
		eyebrow: 'KATEGORI PILIHAN',
		title: 'Ikan Hias',
		subtitle: 'Ikan hias pilihan untuk menghidupkan akuarium di rumahmu.',
		rightHref: '/#kategori',
		rightLabel: 'Lihat kategori lain',
		seoTitle: 'Ikan Hias — 3W Aquarium',
		seoDescription:
			'Ikan hias pilihan untuk akuarium di rumah, tersedia di 3W Aquarium, Trenggalek, Jawa Timur.'
	},
	'/tanaman-air/': {
		path: '/tanaman-air/',
		categoryId: 'plants',
		eyebrow: 'KATEGORI PILIHAN',
		title: 'Tanaman Air',
		subtitle: 'Tanaman air dan dekorasi hijau untuk mempercantik aquascape-mu.',
		rightHref: '/#kategori',
		rightLabel: 'Lihat kategori lain',
		seoTitle: 'Tanaman Air — 3W Aquarium',
		seoDescription:
			'Tanaman air dan dekorasi aquascape pilihan di 3W Aquarium, Trenggalek, Jawa Timur.'
	},
	'/pakan/': {
		path: '/pakan/',
		categoryId: 'food',
		eyebrow: 'KATEGORI PILIHAN',
		title: 'Pakan',
		subtitle: 'Pakan dan nutrisi pilihan untuk menjaga ikan tetap sehat dan aktif.',
		rightHref: '/#kategori',
		rightLabel: 'Lihat kategori lain',
		seoTitle: 'Pakan — 3W Aquarium',
		seoDescription:
			'Pakan dan nutrisi ikan hias pilihan di 3W Aquarium, Trenggalek, Jawa Timur.'
	},
	'/perlengkapan/': {
		path: '/perlengkapan/',
		categoryId: 'perlengkapan',
		exclude: ['aquarium', 'fish', 'plants', 'food'],
		eyebrow: 'KATEGORI PILIHAN',
		title: 'Perlengkapan',
		subtitle: 'Filter, lampu, substrat, dan perawatan untuk melengkapi akuariummu.',
		rightHref: '/#kategori',
		rightLabel: 'Lihat kategori lain',
		seoTitle: 'Perlengkapan — 3W Aquarium',
		seoDescription:
			'Filter, lampu, substrat, dan perlengkapan perawatan akuarium pilihan di 3W Aquarium, Trenggalek, Jawa Timur.'
	}
};

export const GUIDES_PAGE: InfoPageConfig = {
	path: '/panduan/',
	eyebrow: 'BELAJAR BARENG',
	title: 'Panduan merawat akuarium',
	subtitle:
		'Tips sederhana untuk teman-teman yang baru mulai maupun sudah lama hobi.',
	rightHref: '/#unggulan',
	rightLabel: 'Jelajahi produk',
	seoTitle: 'Panduan — 3W Aquarium',
	seoDescription:
		'Panduan praktis merawat akuarium: persiapan awal, perawatan ikan, kualitas air, dan tanaman aquascape dari 3W Aquarium.'
};

export const PROMO_PAGE: InfoPageConfig = {
	path: '/promo/',
	eyebrow: 'PENAWARAN SPESIAL',
	title: 'Promo',
	subtitle:
		'Temukan penawaran terbaik dan produk pilihan dengan harga spesial untuk akuariummu.',
	rightHref: '/#unggulan',
	rightLabel: 'Lihat semua produk',
	seoTitle: 'Promo — 3W Aquarium',
	seoDescription:
		'Promo pilihan dan penawaran spesial produk akuarium di 3W Aquarium, Trenggalek, Jawa Timur.'
};

export interface NavLink {
	href: string;
	label: string;
	deal?: boolean;
}

export const NAV_LINKS: NavLink[] = [
	{ href: '/akuarium/', label: 'Akuarium' },
	{ href: '/ikan-hias/', label: 'Ikan Hias' },
	{ href: '/tanaman-air/', label: 'Tanaman Air' },
	{ href: '/pakan/', label: 'Pakan' },
	{ href: '/perlengkapan/', label: 'Perlengkapan' },
	{ href: '/panduan/', label: 'Panduan' },
	{ href: '/promo/', label: 'Promo', deal: true }
];

export type SkeletonPageConfig =
	| { kind: 'category'; path: string; config: CategoryPageConfig }
	| { kind: 'guides'; path: string; config: InfoPageConfig }
	| { kind: 'promo'; path: string; config: InfoPageConfig };

const pageKey = (path: string) => path.replace(/\/+$/, '') || '/';

/** Konfigurasi halaman yang menampilkan skeleton saat navigasi sisi klien. */
export const SKELETON_PAGES: Record<string, SkeletonPageConfig> = Object.fromEntries([
	...Object.values(CATEGORY_PAGES).map((config) => [
		pageKey(config.path),
		{ kind: 'category' as const, path: config.path, config }
	]),
	[pageKey(GUIDES_PAGE.path), { kind: 'guides' as const, path: GUIDES_PAGE.path, config: GUIDES_PAGE }],
	[pageKey(PROMO_PAGE.path), { kind: 'promo' as const, path: PROMO_PAGE.path, config: PROMO_PAGE }]
]);

/** Semua halaman yang masuk sitemap.xml dan robots.txt. */
export const SITEMAP_PAGES: string[] = [
	'/',
	'/akuarium/',
	'/ikan-hias/',
	'/tanaman-air/',
	'/pakan/',
	'/perlengkapan/',
	'/panduan/',
	'/promo/'
];
