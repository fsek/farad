<script lang="ts">
	import { exhibitors } from '$lib/exhibitors';
	import { m } from '$lib/paraglide/messages';

	export let sorted = exhibitors.sort((a, b) => a.name.localeCompare(b.name));
	export let ignore_prio = false;
	let prio = [];
	let nonprio = [];
	if (ignore_prio == false) {
		for (let i = 0; i < sorted.length; i++) {
			if (sorted[i].priority) {
				prio.push(sorted[i]);
			} else {
				nonprio.push(sorted[i]);
			}
		}
	} else {
		prio = sorted;
	}
</script>

<div class="overflow-hidden dark:bg-white dark:text-black">
	<section class="mx-auto my-12 max-w-6xl px-4 sm:my-16">
		<!-- <h2 class="mb-16 text-3xl font-semibold md:text-5xl">{m.exhibitors()}</h2> -->

		<!-- <img src="/map.png" class="mb-16" alt={m.fair_map()} /> -->

		<div class="align grid grid-cols-3 items-center justify-center gap-8 md:gap-16">
			{#each prio as exhibitor (exhibitor.slug)}
				<a
					href={exhibitor.href}
					class="transform duration-75 hover:scale-107 last:nth-[3n+1]:col-start-2"
				>
					<img
						src={exhibitor.logo}
						alt={exhibitor.name}
						class="aspect-video object-contain transition group-hover:scale-110"
					/>
				</a>
			{/each}
		</div>
		<div class="grid grid-cols-6 items-center justify-center gap-8 md:gap-16">
			{#each nonprio as exhibitor (exhibitor.slug)}
				<a href={exhibitor.href} class="transform duration-75 hover:scale-107">
					<img
						src={exhibitor.logo}
						alt={exhibitor.name}
						class="aspect-video object-contain transition group-hover:scale-110"
					/>
				</a>
			{/each}
		</div>
		{#if !ignore_prio}
			<div
				class="grid grid-cols-6 items-center justify-center gap-8 rounded-lg px-3 py-3 lg:gap-16 lg:px-15 md:py-4 dark:bg-gray-50"
			>
				{#each nonprio as exhibitor (exhibitor.slug)}
					<a href={exhibitor.href} class="transform duration-75 hover:scale-107">
						<img
							src={exhibitor.logo}
							alt={exhibitor.name}
							class="aspect-video object-contain transition group-hover:scale-110"
						/>
					</a>
				{/each}
			</div>
		{/if}
	</section>
</div>
