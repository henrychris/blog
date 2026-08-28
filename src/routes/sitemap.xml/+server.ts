import { siteUrl } from '$lib/config';

export const prerender = true;

type PostModule = {
	metadata?: {
		published?: boolean;
		date?: string;
	};
};

const posts = import.meta.glob('/src/posts/*.md', { eager: true }) as Record<string, PostModule>;

function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export function GET() {
	const pages = [
		{ path: '/', lastmod: undefined },
		{ path: '/writing', lastmod: undefined },
		{ path: '/projects', lastmod: undefined },
		{ path: '/media', lastmod: undefined },
		...Object.entries(posts)
			.filter(([, post]) => post.metadata?.published)
			.map(([path, post]) => ({
				path: `/writing/${path.split('/').at(-1)?.replace(/\.md$/, '')}`,
				lastmod: post.metadata?.date
			}))
	];

	const urls = pages
		.map(({ path, lastmod }) => {
			const loc = new URL(path, siteUrl).href;
			return `<url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
		})
		.join('');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`,
		{
			headers: {
				'Content-Type': 'application/xml; charset=utf-8'
			}
		}
	);
}
