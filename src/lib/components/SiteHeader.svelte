<script lang="ts">
	import { getContext } from 'svelte';
	import { page } from '$app/state';
	import { NAV_LINKS } from '#lib/config/pages';
	import { HOME_CONTEXT_KEY, type HomeContext } from '#lib/stores/home-context';
	import { cart } from '#lib/stores/cart.svelte';
	import { favorites } from '#lib/stores/favorites.svelte';
	import { ui } from '#lib/stores/ui.svelte';
	import { normalizePathname } from '#lib/utils/catalog';
	import { formatCount } from '#lib/utils/format';

	let { hasPromo }: { hasPromo: boolean } = $props();

	const homeContext = getContext<HomeContext>(HOME_CONTEXT_KEY);
	const currentPath = $derived(normalizePathname(page.url.pathname));
	const isHome = $derived(currentPath === '/');

	let searchInput: HTMLInputElement | undefined = $state();

	function isActive(href: string): boolean {
		return currentPath === normalizePathname(href);
	}

	function handleSearchSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (isHome) {
			// Di beranda query dipakai apa adanya (tidak di-trim), sama seperti boilerplate.
			homeContext.actions?.submitSearch(ui.searchValue);
			return;
		}
		const query = ui.searchValue.trim();
		if (!query) {
			searchInput?.focus();
			return;
		}
		window.location.href = `/?q=${encodeURIComponent(query)}#unggulan`;
	}

	function handleSearchInput(value: string) {
		ui.searchValue = value;
		if (isHome) homeContext.actions?.applySearchInput(value);
	}

	function handleWishlistClick() {
		if (isHome) {
			homeContext.actions?.showFavorites();
			return;
		}
		window.location.href = '/?view=favorit#unggulan';
	}
</script>

<header class="site-header">
	<div class="header-main container">
		<a class="brand" href={isHome ? '#' : '/'}>
			<img
				class="brand-logo"
				src="/images/brand/logo-utama-128.webp"
				srcset="/images/brand/logo-utama-128.webp 128w, /images/brand/logo-utama-192.webp 192w, /images/brand/logo-utama-320.webp 320w"
				sizes="(max-width: 680px) 42px, (max-width: 1000px) 48px, 54px"
				width="128"
				height="141"
				alt=""
				decoding="async"
			/>
			<span class="brand-copy">
				<strong>3W Aquarium</strong>
				<small>HOBI INDAH, HATI TENANG</small>
			</span>
		</a>

		<form class="search-form" id="search-form" role="search" onsubmit={handleSearchSubmit}>
			<label class="sr-only" for="site-search">Cari produk</label>
			<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
			<input
				id="site-search"
				type="search"
				placeholder="Cari ikan, akuarium, pakan..."
				autocomplete="off"
				value={ui.searchValue}
				oninput={(event) => handleSearchInput(event.currentTarget.value)}
				bind:this={searchInput}
			/>
			<button type="submit" aria-label="Cari">
				<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
			</button>
		</form>

		<div class="header-actions">
			<button class="header-action wishlist-action" id="wishlist-button" type="button" aria-label="Wishlist" onclick={handleWishlistClick}>
				<span class="action-icon">♡</span><span class="action-label">Favorit</span><span class="tiny-count" id="wishlist-count">{favorites.ids.length}</span>
			</button>
			<button class="header-action cart-action" id="cart-button" type="button" aria-label="Buka keranjang" onclick={() => cart.openCart()}>
				<span class="action-icon">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L21 8H6" /><circle cx="10" cy="20" r="1.2" /><circle cx="18" cy="20" r="1.2" /></svg>
				</span>
				<span class="action-label">Keranjang</span><span class="tiny-count" id="cart-count">{formatCount(cart.count)}</span>
			</button>
			<button
				class="mobile-menu-button"
				id="mobile-menu-button"
				type="button"
				aria-label="Buka menu"
				aria-expanded={ui.mobileMenuOpen}
				onclick={() => (ui.mobileMenuOpen = !ui.mobileMenuOpen)}
			>
				<span></span><span></span><span></span>
			</button>
		</div>
	</div>
	<nav
		class={`main-nav${ui.mobileMenuOpen ? ' nav-open' : ''}`}
		id="main-nav"
		aria-label="Navigasi utama"
	>
		<div class="container nav-inner">
			{#each NAV_LINKS as link (link.href)}
				{#if link.deal}
					<a
						class="nav-deal"
						id="promo-nav-link"
						href={link.href}
						hidden={!hasPromo}
						aria-current={isActive(link.href) ? 'page' : undefined}
						onclick={() => ui.closeMobileMenu()}
					>{link.label} <span>HOT</span></a>
				{:else}
					<a
						href={link.href}
						aria-current={isActive(link.href) ? 'page' : undefined}
						onclick={() => ui.closeMobileMenu()}
					>{link.label}</a>
				{/if}
			{/each}
		</div>
	</nav>
</header>
