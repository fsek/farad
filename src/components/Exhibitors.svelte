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

<div class="overflow-hidden dark:text-black">
	<section class="mx-auto my-6 max-w-6xl px-4 sm:my-12">
		<!-- <h2 class="mb-16 text-3xl font-semibold md:text-5xl">{m.exhibitors()}</h2> -->

		<!-- <img src="/map.png" class="mb-16" alt={m.fair_map()} /> -->

		<div
			class="align grid grid-cols-3 items-center justify-center gap-x-8 gap-y-2 md:mt-10 md:mb-8 md:gap-x-16 md:gap-y-5"
		>
			{#each prio as exhibitor (exhibitor.slug)}
				<a
					href={exhibitor.href}
					class="transform duration-75 hover:scale-107 last:nth-[3n+1]:col-start-2"
				>
					<img
						src={exhibitor.logo}
						alt={exhibitor.name}
						class={'aspect-video max-h-35 w-full object-contain transition group-hover:scale-110 ' +
							(exhibitor.logo_dark ? 'dark:hidden' : '')}
					/>
					{#if exhibitor.logo_dark}
						<img
							src={exhibitor.logo_dark}
							alt={exhibitor.name}
							class="aspect-video max-h-35 w-full object-contain transition not-dark:hidden group-hover:scale-110"
						/>
					{/if}
				</a>
			{/each}
		</div>
		{#if !ignore_prio}
			<div
				class="grid grid-cols-5 items-center justify-center gap-x-6 gap-y-5 rounded-lg px-3 py-3 sm:gap-x-13 sm:gap-y-6 md:py-4 lg:gap-x-24 lg:gap-y-8 lg:px-10 dark:bg-white"
			>
				{#each nonprio as exhibitor (exhibitor.slug)}
					<a
						href={exhibitor.href}
						class="transform duration-75 hover:scale-107 last:nth-[6n+1]:col-start-4"
					>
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
