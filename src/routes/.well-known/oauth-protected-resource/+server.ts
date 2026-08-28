import { siteUrl } from '$lib/config';

export const prerender = true;

export function GET() {
	return new Response(
		JSON.stringify({
			resource: siteUrl,
			authorization_servers: [siteUrl],
			scopes_supported: [],
			bearer_methods_supported: ['header']
		}),
		{
			headers: {
				'Content-Type': 'application/json; charset=utf-8'
			}
		}
	);
}
