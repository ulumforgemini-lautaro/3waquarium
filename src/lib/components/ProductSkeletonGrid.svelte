<script lang="ts">
	import ProductSkeleton from './ProductSkeleton.svelte';

	interface ProductSkeletonGridProps {
		/** Jumlah kartu skeleton. Default 5 kartu (bukan 3 seperti boilerplate statis). */
		count?: number;
		id?: string;
		busy?: boolean;
		label?: string;
	}

	let { count = 5, id, busy = false, label = 'Memuat produk…' }: ProductSkeletonGridProps = $props();

	const items = $derived(Array.from({ length: Math.max(0, Math.floor(count)) }));
</script>

<div class="product-grid product-grid-category" id={id} aria-busy={busy ? 'true' : undefined}>
	{#if busy}<span class="sr-only">{label}</span>{/if}
	{#each items as _, index (index)}
		<ProductSkeleton />
	{/each}
</div>
