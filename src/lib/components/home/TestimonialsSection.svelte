<script lang="ts">
	import { onMount } from 'svelte';
	import type { Testimonial } from '#lib/types';
	import Stars from '#lib/components/Stars.svelte';

	let { testimonials }: { testimonials: Testimonial[] } = $props();

	let swiperEl: HTMLDivElement | undefined = $state();
	let paginationEl: HTMLDivElement | undefined = $state();
	let prevEl: HTMLButtonElement | undefined = $state();
	let nextEl: HTMLButtonElement | undefined = $state();

	function initials(name: string): string {
		return name
			.split(' ')
			.map((part) => part[0])
			.join('')
			.slice(0, 2);
	}

	onMount(() => {
		let cancelled = false;
		let swiper: { destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void } | null = null;

		void (async () => {
			const [{ default: Swiper }, { Autoplay, Navigation, Pagination }] = await Promise.all([
				import('swiper'),
				import('swiper/modules')
			]);
			if (cancelled || !swiperEl || !paginationEl || !prevEl || !nextEl) return;

			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

			const testimonialSwiper = new Swiper(swiperEl, {
				modules: [Autoplay, Navigation, Pagination],
				loop: true,
				speed: 550,
				spaceBetween: 16,
				autoplay: reducedMotion
					? false
					: { delay: 7000, disableOnInteraction: false, pauseOnMouseEnter: true },
				slidesPerView: 1,
				breakpoints: {
					640: { slidesPerView: 2, spaceBetween: 14 },
					1024: { slidesPerView: 3, spaceBetween: 16 }
				},
				navigation: {
					prevEl,
					nextEl
				},
				pagination: {
					el: paginationEl,
					clickable: true
				},
				a11y: {
					prevSlideMessage: 'Testimoni sebelumnya',
					nextSlideMessage: 'Testimoni berikutnya',
					paginationBulletMessage: 'Buka testimoni {{index}}'
				}
			});

			swiper = testimonialSwiper;
		})();

		return () => {
			cancelled = true;
			swiper?.destroy(true, true);
		};
	});
</script>

<section class="section testimonials-section">
	<div class="section-heading">
		<div>
			<p class="eyebrow">CERITA DARI PELANGGAN</p>
			<h2>Senang mendengarnya</h2>
		</div>
		<span class="rating-summary"><strong>★★★★★</strong> <span>Ulasan pelanggan</span></span>
	</div>
	<div class="testimonial-carousel">
		<div class="swiper testimonial-swiper" bind:this={swiperEl}>
			<div class="swiper-wrapper testimonial-grid" id="testimonial-grid">
				{#each testimonials as review, index (review.name + index)}
					<article class="testimonial-card swiper-slide">
						<div class="testimonial-top">
							<span class="avatar avatar-{index + 1}" aria-hidden="true">{initials(review.name)}</span>
							<div><Stars rating={review.rating} /><small>{review.location}</small></div>
						</div>
						<p>“{review.text}”</p>
						<strong class="reviewer-name">{review.name}</strong>
					</article>
				{/each}
			</div>
		</div>
		<div class="testimonial-controls">
			<div
				class="swiper-pagination testimonial-pagination"
				id="testimonial-pagination"
				role="group"
				aria-label="Pilih testimoni"
				bind:this={paginationEl}
			></div>
			<div class="testimonial-arrows">
				<button class="carousel-arrow" id="testimonial-prev" type="button" aria-label="Testimoni sebelumnya" bind:this={prevEl}>‹</button>
				<button class="carousel-arrow" id="testimonial-next" type="button" aria-label="Testimoni berikutnya" bind:this={nextEl}>›</button>
			</div>
		</div>
	</div>
</section>
