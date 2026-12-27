<script lang="ts">
	import GuideSkeleton from './GuideSkeleton.svelte';

	interface GuideSkeletonGridProps {
		/** Jumlah kartu skeleton. Default 5 kartu (bukan 3 seperti boilerplate statis). */
		count?: number;
		id?: string;
		busy?: boolean;
		label?: string;
	}

	let { count = 5, id, busy = false, label = 'Memuat panduan…' }: GuideSkeletonGridProps = $props();

	const items = $derived(Array.from({ length: Math.max(0, Math.floor(count)) }));
</script>

<div class="guide-grid" id={id} aria-busy={busy ? 'true' : undefined}>
	{#if busy}<span class="sr-only">{label}</span>{/if}
	{#each items as _, index (index)}
		<GuideSkeleton />
	{/each}
</div>
