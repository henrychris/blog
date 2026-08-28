import { error } from '@sveltejs/kit';
import { siteUrl } from '$lib/config';
import type { EntryGenerator } from './$types';

const posts = import.meta.glob('../../../posts/*.md');

export const entries: EntryGenerator = () =>
	Object.entries(posts).map(([path]) => ({
		slug: path.split('/').at(-1)?.replace(/\.md$/, '') ?? ''
	}));

export async function load({ params, url }) {
	try {
		const post = await import(`../../../posts/${params.slug}.md`);
		if (!post.metadata.published) error(404, `Could not find ${params.slug}`);

		return {
			content: post.default,
			meta: post.metadata,
			url: `${siteUrl}${url.pathname}`
		};
	} catch {
		error(404, `Could not find ${params.slug}`);
	}
}
