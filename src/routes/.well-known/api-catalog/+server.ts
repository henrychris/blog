import { siteUrl } from '$lib/config';

export const prerender = true;

export function GET() {
	return new Response(
		JSON.stringify({
			linkset: [
				{
					anchor: siteUrl,
					'service-desc': [{ href: `${siteUrl}/openapi.json` }],
					'service-doc': [{ href: `${siteUrl}/auth.md` }],
					status: [{ href: siteUrl }]
				}
			]
		}),
		{
			headers: {
				'Content-Type': 'application/linkset+json; charset=utf-8'
			}
		}
	);
}
