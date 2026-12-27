import type { PageServerLoad } from './$types';

/**
 * Parameter masuk beranda: `/?q=...#unggulan` (pencarian dari halaman lain),
 * `/?view=keranjang` (buka keranjang), dan `/?view=favorit#unggulan`.
 * Nilai dibaca apa adanya tanpa trim, sama seperti boilerplate.
 */
export const load: PageServerLoad = ({ url }) => {
	return {
		q: url.searchParams.get('q'),
		view: url.searchParams.get('view')
	};
};
