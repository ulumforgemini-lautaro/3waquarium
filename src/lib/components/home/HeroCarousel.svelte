<script lang="ts">
	import { onMount } from 'svelte';
	import 'swiper/css';
	import 'swiper/css/navigation';
	import 'swiper/css/pagination';

	interface HeroCarouselProps {
		/** Dipanggil saat CTA slide yang memiliki `data-hero-category` diklik. */
		onSelectCategory?: (categoryId: string) => void;
	}

	let { onSelectCategory }: HeroCarouselProps = $props();

	interface HeroSlide {
		id: string;
		kicker: string;
		titleLine1: string;
		titleLine2: string;
		description: string;
		ctaLabel: string;
		ctaHref: string;
		/** `undefined` berarti CTA tidak mengubah filter kategori (hanya anchor). */
		heroCategory?: string;
		imageBase: string;
		width: number;
		height: number;
		eager?: boolean;
		perks: string[];
	}

	const slides: HeroSlide[] = [
		{
			id: 'clownfish',
			kicker: 'IKAN HIAS PILIHAN',
			titleLine1: 'Warna ceria',
			titleLine2: 'setiap hari',
			description:
				'Ikan hias yang sehat untuk akuarium di rumah Anda. Kami bantu memilih yang sesuai dengan ukuran tangki.',
			ctaLabel: 'Lihat Ikan Hias',
			ctaHref: '#unggulan',
			heroCategory: 'fish',
			imageBase: '/images/hero/hero-clownfish',
			width: 1600,
			height: 1067,
			eager: true,
			perks: [
				'Stok dikonfirmasi sebelum pemesanan',
				'Pilihan sesuai ukuran tangki',
				'Cocok untuk pemula hingga hobiis'
			]
		},
		{
			id: 'aquascape',
			kicker: 'KEBUTUHAN AQUARIUM',
			titleLine1: 'Semua kebutuhan',
			titleLine2: 'akuariummu',
			description:
				'Dari akuarium, filter, lampu, hingga pakan. Temukan perlengkapan yang pas untuk merawat ekosistem kecil di rumah.',
			ctaLabel: 'Temukan Kebutuhanmu',
			ctaHref: '#kategori',
			imageBase: '/images/hero/hero-aquascape',
			width: 1600,
			height: 1067,
			perks: [
				'Perlengkapan lengkap untuk pemula',
				'Rekomendasi sesuai ukuran tank',
				'Bantuan memilih via WhatsApp'
			]
		},
		{
			id: 'betta',
			kicker: 'PRODUK TERKURASI',
			titleLine1: 'Pilihan terbaik',
			titleLine2: 'untukmu',
			description:
				'Jelajahi produk pilihan dari ikan hias, tanaman air, hingga perlengkapan. Stok dikonfirmasi sebelum pemesanan.',
			ctaLabel: 'Lihat Semua Produk',
			ctaHref: '#unggulan',
			heroCategory: '',
			imageBase: '/images/hero/hero-betta',
			width: 1600,
			height: 1280,
			perks: [
				'Produk terkurasi dengan cermat',
				'Stok dicek sebelum pengiriman',
				'Pesan praktis lewat WhatsApp'
			]
		}
	];

	const heroSteps = [
		{ number: '01', label: 'Ikan hias' },
		{ number: '02', label: 'Kebutuhan' },
		{ number: '03', label: 'Produk' }
	] as const;

	let heroEl: HTMLDivElement | undefined = $state();
	let heroPaginationEl: HTMLDivElement | undefined = $state();
	let heroPrevEl: HTMLButtonElement | undefined = $state();
	let heroNextEl: HTMLButtonElement | undefined = $state();

	onMount(() => {
		let cancelled = false;
		let swiper: { destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void } | null = null;

		void (async () => {
			const [{ default: Swiper }, { Autoplay, Navigation, Pagination }] = await Promise.all([
				import('swiper'),
				import('swiper/modules')
			]);
			if (cancelled || !heroEl || !heroPaginationEl || !heroPrevEl || !heroNextEl) return;

			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			const autoplay = reducedMotion
				? false
				: { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true };

			const heroSwiper = new Swiper(heroEl, {
				modules: [Autoplay, Navigation, Pagination],
				loop: true,
				speed: 750,
				autoplay,
				navigation: {
					prevEl: heroPrevEl,
					nextEl: heroNextEl
				},
				pagination: {
					el: heroPaginationEl,
					clickable: true,
					renderBullet(index: number, className: string) {
						const step = heroSteps[index] || {
							number: String(index + 1).padStart(2, '0'),
							label: `Slide ${index + 1}`
						};
						return `<button class="${className} hero-step" type="button" aria-label="Buka slide ${step.number}: ${step.label}">
							<span class="hero-step-line"></span>
							<span class="hero-step-number">${step.number}</span>
							<span class="hero-step-label">${step.label}</span>
						</button>`;
					}
				},
				a11y: {
					prevSlideMessage: 'Slide sebelumnya',
					nextSlideMessage: 'Slide berikutnya',
					paginationBulletMessage: 'Buka slide {{index}}'
				}
			});

			const syncHeroSteps = () => {
				heroPaginationEl?.querySelectorAll<HTMLElement>('.hero-step').forEach((bullet, index) => {
					if (index === heroSwiper.realIndex) bullet.setAttribute('aria-current', 'true');
					else bullet.removeAttribute('aria-current');
				});
			};
			heroSwiper.on('init', syncHeroSteps);
			heroSwiper.on('slideChange', syncHeroSteps);
			syncHeroSteps();

			swiper = heroSwiper;
		})();

		return () => {
			cancelled = true;
			swiper?.destroy(true, true);
		};
	});
</script>

<section class="hero" aria-label="Pilihan unggulan 3W Aquarium">
	<div class="hero-shell">
		<div class="swiper hero-swiper" bind:this={heroEl}>
			<div class="swiper-wrapper">
				{#each slides as slide, index (slide.id)}
					<article class="swiper-slide hero-slide hero-slide-{slide.id}">
						<div class="hero-image">
							<img
								class="hero-photo"
								src="{slide.imageBase}-1280.webp"
								srcset="{slide.imageBase}-640.webp 640w, {slide.imageBase}-960.webp 960w, {slide.imageBase}-1280.webp 1280w, {slide.imageBase}-1600.webp 1600w"
								sizes="100vw"
								width={slide.width}
								height={slide.height}
								alt=""
								fetchpriority={slide.eager ? 'high' : undefined}
								loading={slide.eager ? undefined : 'lazy'}
								decoding="async"
							/>
						</div>
						<div class="hero-shade"></div>
						<div class="hero-content">
							<p class="hero-kicker">
								<span class="hero-kicker-number">{String(index + 1).padStart(2, '0')}</span>
								<span>{slide.kicker}</span>
							</p>
							<h1>{slide.titleLine1}<br /><span>{slide.titleLine2}</span></h1>
							<p class="hero-description">{slide.description}</p>
							{#if slide.heroCategory !== undefined}
								<a
									class="hero-cta"
									href={slide.ctaHref}
									data-hero-category={slide.heroCategory}
									onclick={() => onSelectCategory?.(slide.heroCategory ?? '')}>{slide.ctaLabel} <span aria-hidden="true">→</span></a
								>
							{:else}
								<a class="hero-cta" href={slide.ctaHref}>{slide.ctaLabel} <span aria-hidden="true">→</span></a>
							{/if}
						</div>
						<aside class="hero-perks" aria-label="Yang Anda dapatkan">
							<p class="hero-perks-title">YANG ANDA DAPAT</p>
							<ul>
								{#each slide.perks as perk (perk)}
									<li>
										<span class="hero-perk-check" aria-hidden="true"
											><svg viewBox="0 0 12 10"><path d="m1 5.2 3.1 3.1L11 1.5" /></svg></span
										><span>{perk}</span>
									</li>
								{/each}
							</ul>
						</aside>
					</article>
				{/each}
			</div>
		</div>
		<div class="hero-controls" role="group" aria-label="Navigasi slide">
			<button class="hero-arrow hero-arrow-prev" id="hero-prev" type="button" aria-label="Slide sebelumnya" bind:this={heroPrevEl}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" /></svg>
			</button>
			<button class="hero-arrow hero-arrow-next" id="hero-next" type="button" aria-label="Slide berikutnya" bind:this={heroNextEl}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg>
			</button>
		</div>
		<div class="swiper-pagination hero-pagination" id="hero-pagination" role="group" aria-label="Pilih slide" bind:this={heroPaginationEl}></div>
	</div>
</section>
