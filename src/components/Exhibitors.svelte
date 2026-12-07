<script lang="ts">
	import { exhibitors } from '$lib/exhibitors';
	import { m } from '$lib/paraglide/messages';

	export let sorted = exhibitors.sort((a, b) => a.name.localeCompare(b.name));
</script>

<div class="overflow-hidden dark:bg-white dark:text-black">
	<section class="mx-auto my-16 max-w-6xl px-4">
		<!-- <h2 class="mb-16 text-3xl font-semibold md:text-5xl">{m.exhibitors()}</h2> -->

		<!-- <img src="/map.png" class="mb-16" alt={m.fair_map()} /> -->

		<div class="grid grid-cols-3 items-center justify-center gap-8 md:gap-16">
			{#each sorted as exhibitor (exhibitor.slug)}
				<a href={exhibitor.href} class="transform duration-75 hover:scale-107">
					<img
						src={exhibitor.logo}
						alt={exhibitor.name}
						class="aspect-video object-contain transition group-hover:scale-110"
					/>
				</a>
			{/each}
		</div>
	</section>
</div>
