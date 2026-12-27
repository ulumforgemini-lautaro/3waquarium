<script lang="ts">
	import { onMount, setContext } from 'svelte';
	import { navigating, page } from '$app/state';
	import { normalizePathname } from '#lib/utils/catalog';
	import { hasActivePromo } from '#lib/utils/catalog';
	import { SKELETON_PAGES } from '#lib/config/pages';
	import type { LayoutProps } from './$types';
	import '../app.css';
	import AnnouncementBar from '#lib/components/AnnouncementBar.svelte';
	import CartDrawer from '#lib/components/CartDrawer.svelte';
	import PageLoadingSkeleton from '#lib/components/PageLoadingSkeleton.svelte';
	import ProductModal from '#lib/components/ProductModal.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import Toast from '#lib/components/Toast.svelte';
	import { cart } from '#lib/stores/cart.svelte';
	import { FAVORITES_KEY, favorites } from '#lib/stores/favorites.svelte';
	import { HOME_CONTEXT_KEY, type HomeContext } from '#lib/stores/home-context';
	import { ui } from '#lib/stores/ui.svelte';

	let { children, data }: LayoutProps = $props();

	const homeContext = $state<HomeContext>({ actions: null });
	setContext(HOME_CONTEXT_KEY, homeContext);

	const hasPromo = $derived(hasActivePromo(data.store));
	const pathname = $derived(normalizePathname(page.url.pathname));
	const loadingPage = $derived.by(() => {
		const navigation = navigating;
		if (!navigation?.to || navigation.type === 'leave' || navigation.willUnload) return null;
		const targetPath = normalizePathname(navigation.to.url.pathname);
		if (targetPath === pathname) return null;
		return SKELETON_PAGES[targetPath] ?? null;
	});

	$effect(() => {
		// Header tidak membawa query pencarian ketika pengguna pindah dari beranda.
		if (pathname !== '/') ui.searchValue = '';
	});

	$effect(() => {
		if (typeof document === 'undefined') return;
		document.body.classList.toggle('modal-open', cart.visible || Boolean(ui.activeProductId));
	});

	onMount(() => {
		cart.ensureLoaded();
		favorites.ensureLoaded();

		const syncStoredState = () => {
			cart.refresh();
			favorites.load();
		};
		const handleStorage = (event: StorageEvent) => {
			if (event.key === null || event.key === 'akuarium-cart') cart.refresh();
			if (event.key === null || event.key === FAVORITES_KEY) favorites.load();
		};
		const handleKeydown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			if (ui.activeProductId) ui.closeProduct();
			else if (cart.open) cart.closeCart();
		};

		window.addEventListener('pageshow', syncStoredState);
		window.addEventListener('storage', handleStorage);
		window.addEventListener('keydown', handleKeydown);

		return () => {
			window.removeEventListener('pageshow', syncStoredState);
			window.removeEventListener('storage', handleStorage);
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

<div class={`site-shell${pathname !== '/' ? ' is-subpage' : ''}`}>
	<AnnouncementBar />
	<SiteHeader {hasPromo} />
	{#if loadingPage}
		<PageLoadingSkeleton config={loadingPage} />
	{:else}
		{@render children()}
	{/if}
	<SiteFooter {hasPromo} />
</div>

<CartDrawer store={data.store} />
<ProductModal store={data.store} />
<Toast />
