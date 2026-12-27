import { defineEnvVars } from '@sveltejs/kit/env';
import { FALLBACK_SITE_URL, normalizeSiteUrl } from '#lib/config/site';

export const variables = defineEnvVars({
	PUBLIC_SITE_URL: {
		public: true,
		description:
			'URL publik situs (contoh: https://3waquarium.id). Dipakai untuk canonical, Open Graph, robots.txt, dan sitemap.xml.',
		schema: (value: string | undefined) => normalizeSiteUrl(value ?? FALLBACK_SITE_URL)
	}
});
