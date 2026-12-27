import { PUBLIC_SITE_URL } from '$app/env/public';
import { SITEMAP_PAGES } from '#lib/config/pages';
import { normalizeSiteUrl } from '#lib/config/site';
import type { RequestHandler } from './$types';

export const prerender = true;

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const GET: RequestHandler = () => {
	const siteUrl = normalizeSiteUrl(PUBLIC_SITE_URL);
	const lastmod = new Date().toISOString().slice(0, 10);

	const urls = SITEMAP_PAGES.map(
		(path) => `  <url>
    <loc>${escapeXml(`${siteUrl}${path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
	).join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(body, {
		headers: {
			'content-type': 'application/xml; charset=utf-8'
		}
	});
};
