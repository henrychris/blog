<script lang="ts">
	import * as config from '$lib/config';
</script>

<svelte:head>
	<title>{config.title}</title>
</svelte:head>

<article class="flex flex-col gap-4">
	<div>
		<h1 class="text-2xl font-bold">Henry Ihenacho</h1>
		<p class="text-sm italic">Product Engineer</p>
	</div>

	<div class="flex flex-col gap-5 text-base">
		<p>
			I'm a backend engineer who cares about the product side of things — I like building features
			real users interact with, not just infrastructure no one sees. My stack is TypeScript/Node and
			C#/.NET. I also build in Svelte when I need to work on the frontend.
		</p>
		<p>
			I love all things technology, literature, videogames, animanga and movies. Sports too -
			football and F1. You'll find the odd technical article here, some yapping about movies, a lot
			of music recommendations and some old fiction I wrote back in 2022 (and earlier).
		</p>
	</div>

	<!-- socials -->
	<ul class="flex gap-2 text-sm text-blue-500 underline">
		<li>
			<a href="https://x.com/hiddenhenry" target="_blank">Twitter</a>
		</li>
		<li>
			<a href="https://github.com/henrychris" target="_blank">GitHub</a>
		</li>
		<li>
			<a href="https://www.linkedin.com/in/henry-ihenacho" target="_blank">LinkedIn</a>
		</li>
	</ul>
</article>
