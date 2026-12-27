import { PUBLIC_SITE_URL } from '$app/env/public';
import { normalizeSiteUrl } from '#lib/config/site';
import { storeData } from '#lib/server/store-data';
import type { LayoutServerLoad } from './$types';

// Semua halaman memakai garis miring di akhir (mis. `/ikan-hias/`), termasuk `/`.
export const trailingSlash = 'always';

export const load: LayoutServerLoad = () => {
	return {
		store: storeData,
		siteUrl: normalizeSiteUrl(PUBLIC_SITE_URL)
	};
};
