import { siteUrl } from '$lib/config';

export const prerender = true;

export function GET() {
	return new Response(
		JSON.stringify({
			specVersion: '1.0',
			host: {
				displayName: 'Henry Ihenacho',
				identifier: 'did:web:henryihenacho.com'
			},
			entries: [
				{
					identifier: 'urn:air:henryihenacho.com:website:pages',
					displayName: 'Public website pages',
					type: 'text/html',
					url: siteUrl,
					representativeQueries: [
						'What is Henry Ihenacho working on?',
						'Show me Henry Ihenacho’s public pages'
					]
				},
				{
					identifier: 'urn:air:henryihenacho.com:website:writing',
					displayName: 'Henry Ihenacho’s writing',
					type: 'text/html',
					url: `${siteUrl}/writing`,
					representativeQueries: [
						'Find Henry Ihenacho’s articles about software engineering',
						'Read Henry Ihenacho’s latest writing'
					]
				},
				{
					identifier: 'urn:air:henryihenacho.com:discovery:skills',
					displayName: 'Agent skills discovery index',
					type: 'application/json',
					url: `${siteUrl}/.well-known/agent-skills/index.json`,
					representativeQueries: [
						'What agent skills does henryihenacho.com publish?',
						'How can an agent navigate this website?'
					]
				},
				{
					identifier: 'urn:air:henryihenacho.com:discovery:api-catalog',
					displayName: 'API catalog',
					type: 'application/linkset+json',
					url: `${siteUrl}/.well-known/api-catalog`,
					representativeQueries: [
						'What machine-readable resources does henryihenacho.com publish?',
						'Where is the website API catalog?'
					]
				},
				{
					identifier: 'urn:air:henryihenacho.com:discovery:mcp',
					displayName: 'MCP server discovery card',
					type: 'application/json',
					url: `${siteUrl}/.well-known/mcp/server-card.json`,
					representativeQueries: [
						'Does henryihenacho.com publish an MCP server card?',
						'Where is the MCP endpoint for henryihenacho.com?'
					]
				}
			]
		}),
		{
			headers: {
				'Access-Control-Allow-Origin': '*',
				'Content-Type': 'application/json; charset=utf-8'
			}
		}
	);
}
