<script lang="ts">
	import { onMount } from 'svelte';

	type Quote = {
		text: string;
		author?: string;
	};

	const quotes: Quote[] = [
		{
			text: "Despite everything, it's still you.",
			author: 'Undertale'
		},
		{
			text: "I kind of feel like I'm on drugs when I'm with you. Not that I do drugs. Unless you do drugs. Then I do drugs all the time, every drug.",
			author: 'Scott Pilgrim, Scott Pilgrim vs The World'
		},
		{
			text: "Everyone of us has been special since the day we were born - we're free.",
			author: 'Eren Yeager, Attack On Titan'
		},
		{
			text: "Sometimes, life's a bitch and then you keep living.",
			author: 'Bojack Horseman'
		},
		{
			text: 'No risk, full push.',
			author: 'Max Verstappen'
		},
		{
			text: 'Whatever happens, happens',
			author: 'Spike, Cowboy Bebop'
		},
		{
			text: "[What do you plan to do if this dream of yours doesn't work out?] That doesn't even enter my consciousness.",
			author: 'Marty Mauser, Marty Supreme'
		}
	];
	const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

	let now = $state(new Date());
	let time = $derived(
		now.toLocaleTimeString('en-US', {
			hour: '2-digit',
			minute: '2-digit',
			hour12: true,
			timeZone: 'Africa/Lagos'
		})
	);
	let year = $derived(now.getFullYear());

	onMount(() => {
		const interval = setInterval(() => {
			now = new Date();
		}, 1000);

		return () => clearInterval(interval);
	});
</script>

<footer class="border-t">
	<div class="mt-2 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
		<div class="w-full max-w-md">
			<p class="text-gray-600 italic">"{randomQuote.text}"</p>
			{#if randomQuote.author}
				<p class="text-xs text-gray-500">— {randomQuote.author}</p>
			{/if}
		</div>

		<div
			class="flex w-full flex-col gap-0 text-right sm:w-auto sm:flex-row sm:items-center sm:gap-2"
		>
			<span>{time}</span>
			<span class="mx-1 hidden text-gray-400 sm:inline">|</span>
			<span>Lagos, NG</span>
			<span class="mx-1 hidden text-gray-400 sm:inline">|</span>
			<span>{year}</span>
		</div>
	</div>
</footer>
