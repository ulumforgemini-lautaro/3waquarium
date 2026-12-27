<script lang="ts">
	import type { PageHeadingConfig } from '#lib/config/pages';

	let { config }: { config: PageHeadingConfig } = $props();
</script>

<div class="section-heading category-heading">
	<div>
		<p class="eyebrow">{config.eyebrow}</p>
		<h1 id="page-title">{config.title}</h1>
		<p class="section-subtitle">{config.subtitle}</p>
	</div>
	<a class="text-link" href={config.rightHref}>{config.rightLabel} <span aria-hidden="true">→</span></a>
</div>
