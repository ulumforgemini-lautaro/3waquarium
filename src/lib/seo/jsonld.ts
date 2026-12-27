import { DEFAULT_OG_IMAGE, DEFAULT_SITE_DESCRIPTION, SITE_NAME } from '#lib/config/site';
import type { Category, Guide, Product, StoreData } from '#lib/types';
import { categoryPagePathFor } from '#lib/utils/catalog';
import { getCategoryName } from '#lib/utils/format';

type JsonLd = Record<string, unknown>;

const SCHEMA_CONTEXT = 'https://schema.org';

/** Mengubah path aset/halaman menjadi URL absolut. */
export function absoluteUrl(siteUrl: string, path: string): string {
	if (/^https?:\/\//i.test(path)) return path;
	return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

function buildProductListItem(
	product: Product,
	categories: Category[] | undefined,
	siteUrl: string,
	position: number
): JsonLd {
	const categoryName = getCategoryName(categories, product.category);
	const productUrl = absoluteUrl(siteUrl, categoryPagePathFor(product.category));
	const item: JsonLd = {
		'@type': 'Product',
		name: product.name,
		description: product.description,
		image: absoluteUrl(siteUrl, product.image),
		category: categoryName,
		offers: {
			'@type': 'Offer',
			url: productUrl,
			price: product.price,
			priceCurrency: 'IDR',
			availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
		}
	};

	if (product.rating && product.reviewCount) {
		item.aggregateRating = {
			'@type': 'AggregateRating',
			ratingValue: product.rating,
			reviewCount: product.reviewCount
		};
	}

	return { '@type': 'ListItem', position, item };
}

export function buildProductItemList(input: {
	products: Product[];
	categories: Category[] | undefined;
	siteUrl: string;
	name: string;
	url: string;
	id?: string;
}): JsonLd {
	const list: JsonLd = {
		'@context': SCHEMA_CONTEXT,
		'@type': 'ItemList',
		name: input.name,
		url: input.url,
		numberOfItems: input.products.length,
		itemListElement: input.products.map((product, index) =>
			buildProductListItem(product, input.categories, input.siteUrl, index + 1)
		)
	};
	if (input.id) list['@id'] = input.id;
	return list;
}

export function buildHomeJsonLd(store: StoreData, siteUrl: string): JsonLd[] {
	const homeUrl = `${siteUrl}/`;
	const storeId = `${homeUrl}#store`;
	const websiteId = `${homeUrl}#website`;
	const products = store.products ?? [];
	const featured = products.filter((product) => product.featured);
	const listProducts = featured.length ? featured : products;

	return [
		{
			'@context': SCHEMA_CONTEXT,
			'@type': 'Store',
			'@id': storeId,
			name: store.store.name || SITE_NAME,
			description: DEFAULT_SITE_DESCRIPTION,
			url: homeUrl,
			image: absoluteUrl(siteUrl, DEFAULT_OG_IMAGE),
			address: {
				'@type': 'PostalAddress',
				addressLocality: store.store.city,
				addressRegion: store.store.province,
				addressCountry: 'ID'
			},
			areaServed: [store.store.city, store.store.province].filter(Boolean).join(', '),
			priceRange: 'Rp'
		},
		{
			'@context': SCHEMA_CONTEXT,
			'@type': 'WebSite',
			'@id': websiteId,
			name: store.store.name || SITE_NAME,
			url: homeUrl,
			inLanguage: 'id-ID',
			publisher: { '@id': storeId },
			potentialAction: {
				'@type': 'SearchAction',
				target: {
					'@type': 'EntryPoint',
					urlTemplate: `${homeUrl}?q={search_term_string}#unggulan`
				},
				'query-input': 'required name=search_term_string'
			}
		},
		buildProductItemList({
			products: listProducts,
			categories: store.categories,
			siteUrl,
			name: `Produk unggulan ${store.store.name || SITE_NAME}`,
			url: `${homeUrl}#unggulan`,
			id: `${homeUrl}#products`
		})
	];
}

export function buildCollectionPageJsonLd(input: {
	siteUrl: string;
	path: string;
	name: string;
	description: string;
	mainEntityId?: string;
}): JsonLd {
	const pageUrl = absoluteUrl(input.siteUrl, input.path);
	const page: JsonLd = {
		'@context': SCHEMA_CONTEXT,
		'@type': 'CollectionPage',
		'@id': `${pageUrl}#webpage`,
		url: pageUrl,
		name: input.name,
		description: input.description,
		inLanguage: 'id-ID',
		isPartOf: { '@id': `${input.siteUrl}/#website` },
		about: { '@id': `${input.siteUrl}/#store` },
		breadcrumb: { '@id': `${pageUrl}#breadcrumb` }
	};
	if (input.mainEntityId) page.mainEntity = { '@id': input.mainEntityId };
	return page;
}

export function buildBreadcrumbJsonLd(input: {
	siteUrl: string;
	path: string;
	name: string;
}): JsonLd {
	const pageUrl = absoluteUrl(input.siteUrl, input.path);
	return {
		'@context': SCHEMA_CONTEXT,
		'@type': 'BreadcrumbList',
		'@id': `${pageUrl}#breadcrumb`,
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Beranda', item: `${input.siteUrl}/` },
			{ '@type': 'ListItem', position: 2, name: input.name, item: pageUrl }
		]
	};
}

export function buildGuideItemListJsonLd(input: {
	guides: Guide[];
	siteUrl: string;
	name: string;
	url: string;
	id?: string;
}): JsonLd {
	const list: JsonLd = {
		'@context': SCHEMA_CONTEXT,
		'@type': 'ItemList',
		name: input.name,
		url: input.url,
		numberOfItems: input.guides.length,
		itemListElement: input.guides.map((guide, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			item: {
				'@type': 'Article',
				headline: guide.title,
				description: guide.description,
				articleSection: guide.category,
				inLanguage: 'id-ID'
			}
		}))
	};
	if (input.id) list['@id'] = input.id;
	return list;
}
