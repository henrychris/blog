<script lang="ts">
	import { Menu, X } from 'lucide-svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { ROUTES, type Route } from '$lib/constants/routes';
	import { IMAGES } from '$lib/constants/images';

	let menuOpen = $state(false);
	let currentPath = $derived(page.url.pathname.toString());

	const resolvedHome = $derived(resolve(ROUTES.HOME));
	const resolvedResume = $derived(ROUTES.RESUME);

	function isActive(routePath: Exclude<Route, '/resume'>): boolean {
		const resolvedPath = resolve(routePath);
		if (routePath === ROUTES.HOME) {
			return currentPath === resolvedPath || currentPath === resolvedPath + '/';
		}

		// dont highlight writing if user is viewing brag document
		// so that both nav elements aren't highlighted
		if (routePath === ROUTES.WRITING) {
			return currentPath.startsWith(resolvedPath) && currentPath !== resolve(ROUTES.BRAG);
		}

		return currentPath.startsWith(resolvedPath);
	}
</script>

<nav class="flex items-center justify-between">
	<div class="flex items-center gap-2">
		<img src={IMAGES.ME} alt="Favicon" class="h-12 max-w-full rounded-2xl" />

		{#if currentPath !== resolvedHome && currentPath !== resolvedResume}
			<a href={resolvedHome}>
				<b>Henry Ihenacho</b>
			</a>
		{/if}
	</div>

	<!-- Desktop nav -->
	<ul class="hidden gap-7 lg:flex">
		<li class="hover:underline">
			<a href={resolve(ROUTES.HOME)} class={isActive(ROUTES.HOME) ? 'underline' : ''}>Me</a>
		</li>
		<li class="hover:underline">
			<a href={resolve(ROUTES.WRITING)} class={isActive(ROUTES.WRITING) ? 'underline' : ''}>
				Writing
			</a>
		</li>
		<li class="hover:underline">
			<a href={resolve(ROUTES.BRAG)} class={isActive(ROUTES.BRAG) ? 'underline' : ''}>
				Brag Document
			</a>
		</li>
		<li class="hover:underline">
			<a href={resolve(ROUTES.PROJECTS)} class={isActive(ROUTES.PROJECTS) ? 'underline' : ''}>
				Projects
			</a>
		</li>
		<li class="hover:underline">
			<a
				href="https://docs.google.com/document/d/e/2PACX-1vTS3fsjeXS3DoisMJQlAj0gv34_z8CcWXHtTv6lRaAz8zqbra-fFooQCFRcqX2I-z8LewH5j0HeZG0L/pub"
				target="_blank"
				rel="noopener noreferrer"
				download="henry-ihenacho-resume.pdf"
			>
				Resume
			</a>
		</li>
		<li class="hover:underline">
			<a href={resolve(ROUTES.MEDIA)} class={isActive(ROUTES.MEDIA) ? 'underline' : ''}>Media</a>
		</li>
	</ul>

	<!-- Mobile dropdown -->
	<div class="relative lg:hidden">
		<button class="relative p-2" aria-label="Open menu" onclick={() => (menuOpen = !menuOpen)}>
			<div class="relative h-6 w-6">
				<div
					class="absolute inset-0 transition-all duration-300 {menuOpen
						? 'rotate-90 opacity-0'
						: 'rotate-0 opacity-100'}"
				>
					<Menu class="h-6 w-6" />
				</div>
				<div
					class="absolute inset-0 transition-all duration-300 {menuOpen
						? 'rotate-0 opacity-100'
						: '-rotate-90 opacity-0'}"
				>
					<X class="h-6 w-6" />
				</div>
			</div>
		</button>
		{#if menuOpen}
			<ul class="absolute right-0 z-10 mt-2 w-40 rounded border bg-white shadow-lg">
				<li class="hover:bg-gray-100">
					<a
						href={resolve(ROUTES.HOME)}
						class="block px-4 py-2 {isActive(ROUTES.HOME) ? 'underline' : ''}"
						onclick={() => (menuOpen = false)}>Me</a
					>
				</li>
				<li class="hover:bg-gray-100">
					<a
						href={resolve(ROUTES.WRITING)}
						class="block px-4 py-2 {isActive(ROUTES.WRITING) ? 'underline' : ''}"
						onclick={() => (menuOpen = false)}>Writing</a
					>
				</li>
				<li class="hover:bg-gray-100">
					<a
						href={resolve(ROUTES.BRAG)}
						class="block px-4 py-2 {isActive(ROUTES.BRAG) ? 'underline' : ''}"
						onclick={() => (menuOpen = false)}>Brag Document</a
					>
				</li>
				<li class="hover:bg-gray-100">
					<a
						href={resolve(ROUTES.PROJECTS)}
						class="block px-4 py-2 {isActive(ROUTES.PROJECTS) ? 'underline' : ''}"
						onclick={() => (menuOpen = false)}>Projects</a
					>
				</li>
				<li class="hover:bg-gray-100">
					<a
						href="https://docs.google.com/document/d/e/2PACX-1vTS3fsjeXS3DoisMJQlAj0gv34_z8CcWXHtTv6lRaAz8zqbra-fFooQCFRcqX2I-z8LewH5j0HeZG0L/pub"
						target="_blank"
						rel="noopener noreferrer"
						download="henry-ihenacho-resume.pdf"
						class="block px-4 py-2"
						onclick={() => (menuOpen = false)}>Resume</a
					>
				</li>
				<li class="hover:bg-gray-100">
					<a
						href={resolve(ROUTES.MEDIA)}
						class="block px-4 py-2 {isActive(ROUTES.MEDIA) ? 'underline' : ''}"
						onclick={() => (menuOpen = false)}>Media</a
					>
				</li>
			</ul>
		{/if}
	</div>
</nav>
