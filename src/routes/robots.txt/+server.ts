import { PUBLIC_SITE_URL } from '$app/env/public';
import { normalizeSiteUrl } from '#lib/config/site';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const siteUrl = normalizeSiteUrl(PUBLIC_SITE_URL);
	const body = [
		'# robots.txt untuk 3W Aquarium',
		'# Alamat sitemap mengikuti PUBLIC_SITE_URL (atau https://example.com bila belum diatur).',
		'',
		'User-agent: *',
		'Allow: /',
		'',
		`Sitemap: ${siteUrl}/sitemap.xml`,
		''
	].join('\n');

	return new Response(body, {
		headers: {
			'content-type': 'text/plain; charset=utf-8'
		}
	});
};
