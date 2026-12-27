<script lang="ts">
	import type { Guide } from '#lib/types';

	let { guide }: { guide: Guide } = $props();
</script>

<article class="guide-card">
	<span class="guide-art" aria-hidden="true"><span>{guide.icon}</span></span>
	<span class="guide-copy"><small>{guide.category}</small><strong>{guide.title}</strong><span>{guide.description}</span></span>
</article>
