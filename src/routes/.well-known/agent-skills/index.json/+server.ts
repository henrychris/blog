import { siteUrl } from '$lib/config';

export const prerender = true;

export function GET() {
	return new Response(
		JSON.stringify({
			$schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
			skills: [
				{
					name: 'website-navigation',
					type: 'skill-md',
					description: 'Navigate and discover the public pages and writing on henryihenacho.com.',
					url: `${siteUrl}/skills/website-navigation/SKILL.md`,
					digest: 'sha256:8217264202615e46ce4a86e163d54aa06905031e9a937584bfc04338b5847361'
				}
			]
		}),
		{
			headers: {
				'Content-Type': 'application/json; charset=utf-8'
			}
		}
	);
}
