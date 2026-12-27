<script lang="ts">
	import type { Category } from '#lib/types';

	interface CategorySectionProps {
		categories: Category[];
		onSelect: (categoryId: string) => void;
		onShowAll: () => void;
	}

	let { categories, onSelect, onShowAll }: CategorySectionProps = $props();
</script>

<section class="section category-section" id="kategori">
	<div class="section-heading">
		<div>
			<p class="eyebrow">MULAI DARI SINI</p>
			<h2>Belanja berdasarkan kategori</h2>
		</div>
		<button class="text-link" id="all-categories-button" type="button" onclick={onShowAll}
			>Lihat semua kategori <span>→</span></button
		>
	</div>
	<div class="category-grid" id="category-grid">
		{#each categories as category, index (category.id)}
			<button
				class="category-card"
				type="button"
				data-category={category.id}
				style="--category-index:{index}"
				onclick={() => onSelect(category.id)}
			>
				<span class="category-icon category-icon-{category.id}" aria-hidden="true"
					>{#if category.iconImage}<img
							src={category.iconImage}
							alt=""
							width="46"
							height="46"
							loading="lazy"
							decoding="async"
						/>{:else}{category.icon}{/if}</span
				>
				<span class="category-name">{category.shortName}</span>
				<span class="category-description">{category.description}</span>
			</button>
		{/each}
	</div>
</section>
