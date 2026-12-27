<script lang="ts">
	import { page } from '$app/state';
	import { normalizePathname } from '#lib/utils/catalog';

	let { hasPromo }: { hasPromo: boolean } = $props();

	const isHome = $derived(normalizePathname(page.url.pathname) === '/');
	const year = new Date().getFullYear();
</script>

<footer class="site-footer" id="bantuan">
	<div class="footer-main container">
		<div class="footer-brand">
			<a class="brand brand-light" href={isHome ? '#' : '/'}>
				<img
					class="brand-logo"
					src="/images/brand/logo-utama-128.webp"
					srcset="/images/brand/logo-utama-128.webp 128w, /images/brand/logo-utama-192.webp 192w, /images/brand/logo-utama-320.webp 320w"
					sizes="(max-width: 680px) 42px, (max-width: 1000px) 48px, 54px"
					width="128"
					height="141"
					alt=""
					loading="lazy"
					decoding="async"
				/>
				<span class="brand-copy"><strong>3W Aquarium</strong><small>HOBI INDAH, HATI TENANG</small></span>
			</a>
			<p>Teman baik untuk merawat dunia bawah air di rumahmu.</p>
			<span class="footer-location">Trenggalek, Jawa Timur</span>
		</div>
		<div class="footer-column">
			<h3>Belanja</h3>
			<a href="/akuarium/">Akuarium</a>
			<a href="/ikan-hias/">Ikan hias</a>
			<a href="/tanaman-air/">Tanaman air</a>
			<a href="/perlengkapan/">Perlengkapan</a>
			<a href="/promo/" id="promo-footer-link" hidden={!hasPromo}>Promo</a>
		</div>
		<div class="footer-column">
			<h3>Bantuan</h3>
			<a href="#bantuan">Cara memesan</a>
			<a href="#bantuan">Pengiriman</a>
			<a href="#bantuan">Kebijakan toko</a>
			<a href="#bantuan">Hubungi kami</a>
		</div>
		<div class="footer-column footer-social">
			<h3>Ikuti kami</h3>
			<p>Temukan inspirasi dan kabar terbaru dari 3W Aquarium.</p>
			<div class="social-links">
				<a href="#bantuan" aria-label="Facebook">
					<svg viewBox="0 0 320 512" aria-hidden="true"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" /></svg>
				</a>
				<a href="#bantuan" aria-label="Instagram">
					<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>
				</a>
				<a href="#bantuan" aria-label="TikTok">
					<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" /></svg>
				</a>
			</div>
		</div>
	</div>
	<div class="footer-bottom">
		<div class="container">
			<div class="footer-bottom-row">
				<span>© {year} 3W Aquarium. Dibuat dengan sepenuh hati.</span>
				<span>Privasi &nbsp;·&nbsp; Syarat & Ketentuan</span>
			</div>
			<details class="icon-attribution">
				<summary>Atribusi ikon kategori (Flaticon)</summary>
				<p>
					<a href="https://www.flaticon.com/free-icons/aquarium" title="aquarium icons" target="_blank" rel="noopener noreferrer">Aquarium icons created by Magnific - Flaticon</a>
					<a href="https://www.flaticon.com/free-icons/clownfish" title="clownfish icons" target="_blank" rel="noopener noreferrer">Clownfish icons created by Magnific - Flaticon</a>
					<a href="https://www.flaticon.com/free-icon/seaweed_11854608" target="_blank" rel="noopener noreferrer">Ikon tanaman oleh juicy_fish — Flaticon</a>
					<a href="https://www.flaticon.com/free-icons/aquarium" title="aquarium icons" target="_blank" rel="noopener noreferrer">Aquarium icons created by Nikita Golubev - Flaticon</a>
					<a href="https://www.flaticon.com/free-icons/aquarium" title="aquarium icons" target="_blank" rel="noopener noreferrer">Aquarium icons created by Magnific - Flaticon</a>
					<a href="https://www.flaticon.com/free-icons/aquarium" title="aquarium icons" target="_blank" rel="noopener noreferrer">Aquarium icons created by Nikita Golubev - Flaticon</a>
					<a href="https://www.flaticon.com/free-icons/soil" title="soil icons" target="_blank" rel="noopener noreferrer">Soil icons created by Umeicon - Flaticon</a>
					<a href="https://www.flaticon.com/free-icons/fish-oil" title="fish oil icons" target="_blank" rel="noopener noreferrer">Fish oil icons created by Eucalyp - Flaticon</a>
				</p>
			</details>
		</div>
	</div>
</footer>
