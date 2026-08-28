import { siteUrl } from '$lib/config';

export const prerender = true;

export function GET() {
	return new Response(
		`# auth.md

## Audience

AI agents and other automated clients can read the public pages on ${siteUrl}.

## Access

This site is a public, read-only personal website. Its pages do not require an account,
an API key, or an OAuth access token.

OAuth discovery metadata is available at:

- ${siteUrl}/.well-known/oauth-authorization-server
- ${siteUrl}/.well-known/oauth-protected-resource
`,
		{
			headers: {
				'Content-Type': 'text/markdown; charset=utf-8'
			}
		}
	);
}
