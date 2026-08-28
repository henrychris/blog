import { siteUrl } from '$lib/config';

export const prerender = true;

export function GET() {
	return new Response(
		JSON.stringify({
			issuer: siteUrl,
			authorization_endpoint: `${siteUrl}/oauth/authorize`,
			token_endpoint: `${siteUrl}/oauth/token`,
			jwks_uri: `${siteUrl}/.well-known/jwks.json`,
			grant_types_supported: ['authorization_code'],
			response_types_supported: ['code'],
			token_endpoint_auth_methods_supported: ['none'],
			agent_auth: {
				skill: `${siteUrl}/skills/website-navigation/SKILL.md`,
				register_uri: `${siteUrl}/agent/auth`,
				identity_types_supported: ['anonymous'],
				anonymous: {
					credential_types_supported: ['bearer']
				}
			}
		}),
		{
			headers: {
				'Content-Type': 'application/json; charset=utf-8'
			}
		}
	);
}
