<script lang="ts">
	let { rating = 5 }: { rating?: number } = $props();

	const wholeStars = $derived(Math.max(0, Math.min(5, Math.round(Number(rating)))));
	const label = $derived(`Rating ${wholeStars} dari 5`);
</script>

<span class="stars" aria-label={label}>{'★'.repeat(wholeStars)}{'☆'.repeat(5 - wholeStars)}</span>
