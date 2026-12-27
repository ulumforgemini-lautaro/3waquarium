<script lang="ts">
	import { toast } from '#lib/stores/toast.svelte';

	function handleSubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		toast.show('Terima kasih sudah bergabung! Fitur langganan akan segera tersedia.');
		event.currentTarget.reset();
	}
</script>

<section class="newsletter">
	<img
		class="newsletter-bg"
		src="/images/newsletter-fish/banner.webp"
		alt=""
		width="1886"
		height="400"
		loading="lazy"
		decoding="async"
	/>
	<div class="newsletter-inner container">
		<div>
			<p class="eyebrow eyebrow-light">CERITA DARI DUNIA AIR</p>
			<h2>Yuk, tetap terhubung!</h2>
			<p>Dapatkan kabar produk, promo, dan tips perawatan dari 3W Aquarium.</p>
		</div>
		<form class="newsletter-form" id="newsletter-form" onsubmit={handleSubmit}>
			<label class="sr-only" for="newsletter-email">Alamat email</label>
			<input id="newsletter-email" type="email" placeholder="Alamat email kamu" required />
			<button type="submit">Ikuti kabar kami <span>→</span></button>
		</form>
	</div>
</section>
