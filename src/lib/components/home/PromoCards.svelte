<script lang="ts">
	import type { Promotion } from '#lib/types';

	let { promotion }: { promotion: Promotion | undefined } = $props();
</script>

<section class="promo-grid section" id="promo" aria-label="Promo dan koleksi" hidden={!promotion}>
	<article class="promo-card promo-starter">
		<div class="promo-copy">
			<span class="promo-kicker">{promotion?.label || 'PROMO PILIHAN'}</span>
			<h2>{promotion?.title ?? ''}</h2>
			<p>{promotion?.description ?? ''}</p>
			<a class="button button-aqua button-small" href="/promo/">Lihat pilihan <span>→</span></a>
		</div>
		<span class="promo-emoji" aria-hidden="true">🐠</span>
	</article>
	<article class="promo-card promo-plants">
		<div class="promo-copy">
			<span class="promo-kicker">SEDIKIT SENTUHAN ALAM</span>
			<h2>Hidupkan<br />aquascape-mu</h2>
			<p>Tanaman dan dekorasi untuk sudut yang terasa lebih segar.</p>
			<a class="button button-blue button-small" href="#koleksi">Jelajahi tanaman <span>→</span></a>
		</div>
	</article>
</section>
