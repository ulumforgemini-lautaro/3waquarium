<script lang="ts">
	import type { CollectionItem } from '#lib/types';

	interface CollectionsSectionProps {
		collections: CollectionItem[];
		onSelect: (categoryId: string) => void;
	}

	let { collections, onSelect }: CollectionsSectionProps = $props();
</script>

<section class="section collections-section" id="koleksi">
	<div class="section-heading">
		<div>
			<p class="eyebrow">INSPIRASI UNTUKMU</p>
			<h2>Jelajahi koleksi</h2>
		</div>
		<a class="text-link" href="#kategori">Lihat semua koleksi <span>→</span></a>
	</div>
	<div class="collection-grid" id="collection-grid">
		{#each collections as collection (collection.category + collection.title)}
			<button
				class="collection-card"
				type="button"
				data-category={collection.category}
				onclick={() => onSelect(collection.category)}
			>
				<img src={collection.image} alt="" loading="lazy" decoding="async" />
				<span class="collection-overlay"></span>
				<span class="collection-copy"
					><strong>{collection.title}</strong><small>{collection.subtitle}</small></span
				>
				<span class="collection-arrow" aria-hidden="true">↗</span>
			</button>
		{/each}
	</div>
</section>
