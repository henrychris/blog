<script lang="ts">
	import '../app.css';
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';
	import { Toaster } from 'svelte-sonner';
	import PageTransition from '$lib/components/PageTransition.svelte';
	import { IMAGES } from '$lib/constants/images';
	import { siteUrl } from '$lib/config';
	import { page } from '$app/state';
	import { onMount } from 'svelte';

	type WebMcpTool = {
		name: string;
		description: string;
		inputSchema: Record<string, unknown>;
		execute: (input: unknown) => string;
	};

	let { children, data } = $props();

	const DEFAULT_TITLE = 'Henry Ihenacho';
	const DEFAULT_DESCRIPTION =
		'Software Engineer & Writer. Exploring code, technology, and everything all at once.';

	// Use page-specific metadata if available, otherwise use defaults
	const pageTitle = $derived(page.data.meta?.title || DEFAULT_TITLE);
	const pageDescription = $derived(page.data.meta?.description || DEFAULT_DESCRIPTION);
	const pageUrl = $derived(page.data.meta?.url || siteUrl);
	const pageImage = $derived(page.data.meta?.image || IMAGES.ME);

	onMount(() => {
		const modelContext = (
			navigator as Navigator & {
				modelContext?: {
					provideContext?: (context: { tools: WebMcpTool[]; signal: AbortSignal }) => void;
					registerTool?: (tool: WebMcpTool) => void;
				};
			}
		).modelContext;

		if (!modelContext) return;

		const tools: WebMcpTool[] = [
			{
				name: 'navigate_site',
				description: 'Open one of the public pages on henryihenacho.com.',
				inputSchema: {
					type: 'object',
					properties: {
						path: {
							type: 'string',
							enum: ['/', '/writing', '/projects', '/media']
						}
					},
					required: ['path']
				},
				execute: (input) => {
					const path = (input as { path?: unknown })?.path;
					if (
						typeof path !== 'string' ||
						!['/', '/writing', '/projects', '/media'].includes(path)
					) {
						throw new Error('path must be a public site page');
					}
					window.location.assign(path);
					return `Opening ${path}`;
				}
			},
			{
				name: 'search_writing',
				description: 'Search published writing by title.',
				inputSchema: {
					type: 'object',
					properties: {
						query: { type: 'string', description: 'Words to search for in article titles.' }
					},
					required: ['query']
				},
				execute: (input) => {
					const query = (input as { query?: unknown })?.query;
					if (typeof query !== 'string') {
						throw new Error('query must be a string');
					}
					const search = new URL('/writing', window.location.origin);
					search.searchParams.set('search', query);
					window.location.assign(`${search.pathname}${search.search}`);
					return `Searching writing for ${query}`;
				}
			}
		];
		const controller = new AbortController();

		if (modelContext.provideContext) {
			modelContext.provideContext({ tools, signal: controller.signal });
		} else {
			for (const tool of tools) modelContext.registerTool?.(tool);
		}

		return () => controller.abort();
	});
</script>

<svelte:head>
	<link rel="icon" href={IMAGES.ME} />
	<link rel="sitemap" href="/sitemap.xml" />
	<link rel="api-catalog" href="/.well-known/api-catalog" />
	<link rel="ai-catalog" href="/.well-known/ai-catalog.json" />

	<!-- Basic Meta Tags -->
	<meta name="description" content={pageDescription} />
	<link rel="canonical" href={pageUrl} />

	<!-- Open Graph  -->
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:type" content="website" />
	<meta property="og:image" content={pageImage} />
	<meta property="og:image:alt" content="Henry Ihenacho profile picture" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta property="twitter:url" content={pageUrl} />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={pageImage} />
	<meta name="twitter:image:alt" content="Henry Ihenacho's profile picture" />

	<title>{pageTitle}</title>
</svelte:head>

<div class="mx-auto flex h-full max-w-5xl flex-col gap-7 p-7">
	<Header />

	<main class="flex-grow">
		<PageTransition url={data.url}>
			<Toaster position="top-right" />
			{@render children?.()}
		</PageTransition>
	</main>

	<Footer />
</div>
