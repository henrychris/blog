import type { Handle } from '@sveltejs/kit';

const markdown = `# Henry Ihenacho

## Product Engineer

I'm a backend engineer who cares about the product side of things. I like building features real
users interact with, not just infrastructure no one sees. My stack is TypeScript/Node and C#/.NET.
I also build in Svelte when I need to work on the frontend.

I write about software engineering, literature, videogames, animanga, movies, sports, and music.

- [Writing](/writing)
- [Projects](/projects)
- [Media](/media)
- [GitHub](https://github.com/henrychris)
- [LinkedIn](https://www.linkedin.com/in/henry-ihenacho)
`;

const discoveryLinks = [
	'</.well-known/api-catalog>; rel="api-catalog"',
	'</openapi.json>; rel="service-desc"',
	'</auth.md>; rel="service-doc"',
	'</.well-known/ai-catalog.json>; rel="describedby"'
];

function addDiscoveryHeaders(response: Response) {
	for (const link of discoveryLinks) {
		response.headers.append('Link', link);
	}
	return response;
}

export const handle: Handle = async ({ event, resolve }) => {
	const acceptsMarkdown = event.request.headers.get('accept')?.includes('text/markdown');

	if (event.url.pathname === '/' && acceptsMarkdown) {
		const response = new Response(markdown, {
			headers: {
				'Content-Type': 'text/markdown; charset=utf-8',
				Vary: 'Accept',
				'x-markdown-tokens': String(markdown.trim().split(/\s+/).length)
			}
		});
		return addDiscoveryHeaders(response);
	}

	const response = await resolve(event);
	if (event.url.pathname === '/') {
		response.headers.set('Vary', 'Accept');
		addDiscoveryHeaders(response);
	}
	if (event.url.pathname === '/.well-known/ai-catalog.json') {
		response.headers.set('Access-Control-Allow-Origin', '*');
	}
	return response;
};
