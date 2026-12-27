<script lang="ts">
	let { ariaHidden = true }: { ariaHidden?: boolean } = $props();
</script>

<article class="product-card product-card-skeleton" aria-hidden={ariaHidden ? 'true' : undefined}>
	<div class="product-photo-wrap"><div class="skeleton-box skeleton-photo"></div></div>
	<div class="product-info">
		<span class="skeleton-line skeleton-category"></span>
		<span class="skeleton-line skeleton-title"></span>
		<span class="skeleton-line skeleton-rating"></span>
		<div class="product-price-row">
			<span class="skeleton-line skeleton-price"></span>
			<span class="skeleton-box skeleton-cart"></span>
		</div>
	</div>
</article>
