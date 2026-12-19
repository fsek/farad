<script>
	import Markdown from '@magidoc/plugin-svelte-marked';

	import { exhibitors } from '$lib/exhibitors';
	import { m } from '$lib/paraglide/messages';
	import Exhibitors from '../../components/Exhibitors.svelte';

	let exhibitorsWithDesc = [];
	for (let i = 0; i < exhibitors.length; i++) {
		if (Object.hasOwn(exhibitors[i], 'about')) {
			exhibitorsWithDesc.push(exhibitors[i]);
		}
	}
</script>

<svelte:head>
	<title>{m.exhibitors()} | FARAD</title>
</svelte:head>

<div class="flow-root bg-white">
	{#each exhibitorsWithDesc as exhibitor (exhibitor.slug)}
		<section
			id={exhibitor.slug}
			class="mx-auto mt-10 max-w-4xl px-4 after:mx-auto after:mt-8 after:block after:h-px after:w-full after:bg-neutral-300 after:content-[''] max-md:after:max-w-20 md:mt-16 md:after:mt-16"
		>
			<div class="flex flex-col items-center gap-x-12 gap-y-4">
				<img
					src={exhibitor.logo}
					alt={exhibitor.name}
					class="max-h-24 w-48 flex-shrink-0 object-contain md:max-h-32 md:w-70 lg:w-80"
				/>
				<div>
					<p class="about prose-lg max-w-[65ch] text-neutral-700">
						<Markdown source={exhibitor.about()} />
					</p>
				</div>
			</div>
		</section>
	{/each}
	<Exhibitors />
</div>

<style>
	@reference "tailwindcss";

	.about :global(a) {
		@apply text-blue-500 underline;
	}
</style>
