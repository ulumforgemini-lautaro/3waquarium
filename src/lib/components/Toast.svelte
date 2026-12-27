<script lang="ts">
	import { toast } from '#lib/stores/toast.svelte';
</script>

<div
	class={`toast${toast.visible ? ' toast-visible' : ''}`}
	id="toast"
	role="status"
	aria-live="polite"
>
	{toast.message}
</div>
