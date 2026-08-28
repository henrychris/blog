import { siteUrl } from '$lib/config';

export const prerender = true;

export function GET() {
	return new Response(
		JSON.stringify({
			serverInfo: {
				name: 'henryihenacho.com',
				version: '1.0.0'
			},
			endpoint: `${siteUrl}/mcp`,
			transport: 'streamable-http',
			capabilities: {
				tools: {},
				resources: {},
				prompts: {}
			}
		}),
		{
			headers: {
				'Content-Type': 'application/json; charset=utf-8'
			}
		}
	);
}
