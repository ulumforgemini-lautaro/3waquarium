<script lang="ts">
	import type { Guide } from '#lib/types';
	import GuideCard from '#lib/components/GuideCard.svelte';

	let { guides }: { guides: Guide[] } = $props();
</script>

<section class="section guides-section" id="panduan">
	<div class="section-heading">
		<div>
			<p class="eyebrow">BELAJAR BARENG</p>
			<h2>Panduan merawat akuarium</h2>
			<p class="section-subtitle">
				Tips sederhana untuk teman-teman yang baru mulai maupun sudah lama hobi.
			</p>
		</div>
		<a class="text-link" href="#panduan">Semua panduan <span>→</span></a>
	</div>
	<div class="guide-grid" id="guide-grid">
		{#each guides as guide, index (guide.title + index)}
			<GuideCard {guide} />
		{/each}
	</div>
</section>
