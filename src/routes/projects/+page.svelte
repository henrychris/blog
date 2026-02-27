<script lang="ts">
	interface Project {
		title: string;
		description: string;
		links?: { label: string; url: string }[];
	}

	const projects: Project[] = [
		{
			title: 'QSet',
			description:
				"A tool for managing football sets at drop-in sessions. Born from a real argument at a pitch in Gbagada, built overnight, and demoed the next day. Now live with 20+ weekly users and a growing list of shipped features.",
			links: [
				{ label: 'Website', url: 'https://qset.qballxi.com' },
				{ label: 'Twitter', url: 'https://x.com/hiddenhenry/status/1894704565032714465' },
				{ label: 'Read More', url: 'https://henryihenacho.com/writing/qset' }
			]
		},
		{
			title: 'Listenfy',
			description:
				'A Discord bot that tracks Spotify listening stats and sends weekly reports to your server. Built after a friend group complained there was no way to see who had the best music taste. Survived two Spotify API curveballs mid-build.',
			links: [
				{ label: 'Website', url: 'https://listenfy.henryihenacho.com' },
				{ label: 'Read More', url: 'https://henryihenacho.com/writing/listenfy' }
			]
		}
	];
</script>

<svelte:head>
	<title>Projects</title>
</svelte:head>

<section class="flex flex-col gap-4">
	<h1 class="text-2xl font-bold">Projects</h1>

	<ul class="flex flex-col gap-1">
		{#each projects as project (project.title)}
			<li class="flex flex-col gap-0 py-2 hover:bg-gray-50">
				<div class="flex items-baseline justify-between gap-4">
					<h2 class="font-medium">{project.title}</h2>
					{#if project.links && project.links.length > 0}
						<div class="flex shrink-0 gap-2 text-xs">
							{#each project.links as link (link.label)}
								<a
									href={link.url}
									target="_blank"
									rel="noopener noreferrer"
									class="text-blue-500 hover:underline"
								>
									{link.label}
								</a>
							{/each}
						</div>
					{/if}
				</div>
				<p class="text-sm text-gray-600">{project.description}</p>
			</li>
		{/each}
	</ul>
</section>
