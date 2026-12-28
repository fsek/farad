<script>
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import Exhibitors from '../components/Exhibitors.svelte';
</script>

<svelte:head>
	<title>FARAD</title>
</svelte:head>
<section class="mx-auto mt-2 -mb-1 max-w-6xl px-4 md:mt-4 md:mb-6">
	<div class="flex flex-col items-center">
		<!-- The date badge overlaps the logo's top-right corner, and hangs outside it from lg -->
		<div class="relative w-full max-w-lg md:max-w-[38rem] xl:max-w-[45rem]">
			<img
				src="/logga_burgundy.svg"
				alt="FARAD"
				width="2007"
				height="892"
				class="mx-auto mt-[12%] block h-auto w-[88%] lg:mt-0 lg:w-full dark:hidden"
			/>
			<img
				src="/logga_white.png"
				alt="FARAD"
				width="2007"
				height="892"
				class="mx-auto mt-[12%] h-auto w-[88%] not-dark:hidden lg:mt-0 lg:w-full"
			/>

			<div
				class="@container absolute top-0 -right-2 z-0 w-[32%] rotate-12 drop-shadow-lg lg:right-auto lg:left-full lg:w-44 lg:rotate-6 lg:drop-shadow-none xl:w-64"
			>
				<svg
					viewBox="0 0 481 479"
					xmlns="http://www.w3.org/2000/svg"
					class="animate-spin"
					style="animation-duration: 30s"
				>
					<path
						d="M210.087 16.8245C224.811 -4.39314 256.189 -4.39314 270.913 16.8245V16.8245C281.545 32.145 301.913 37.1652 318.447 28.5406V28.5406C341.345 16.5961 369.129 31.1778 372.306 56.8079V56.8079C374.601 75.3145 390.303 89.2252 408.951 89.2722V89.2722C434.777 89.3373 452.601 115.16 443.504 139.331V139.331C436.935 156.784 444.374 176.399 460.864 185.106V185.106C483.702 197.166 487.484 228.315 468.196 245.489V245.489C454.269 257.89 451.74 278.715 462.295 294.089V294.089C476.912 315.38 465.786 344.719 440.726 350.962V350.962C422.631 355.471 410.714 372.735 412.915 391.253V391.253C415.964 416.899 392.477 437.706 367.386 431.588V431.588C349.268 427.171 330.694 436.92 324.037 454.339V454.339C314.818 478.464 284.353 485.973 264.978 468.896V468.896C250.989 456.565 230.011 456.565 216.022 468.896V468.896C196.647 485.973 166.182 478.464 156.963 454.339V454.339C150.306 436.92 131.732 427.171 113.614 431.588V431.588C88.5226 437.706 65.0365 416.899 68.0849 391.253V391.253C70.2861 372.735 58.3694 355.471 40.2743 350.962V350.962C15.2142 344.719 4.08765 315.38 18.7051 294.089V294.089C29.2598 278.715 26.7312 257.89 12.804 245.489V245.489C-6.48406 228.315 -2.70195 197.166 20.1358 185.106V185.106C36.6261 176.399 44.0649 156.784 37.4961 139.331V139.331C28.3988 115.16 46.2231 89.3373 72.0493 89.2722V89.2722C90.6975 89.2252 106.399 75.3145 108.694 56.8079V56.8079C111.871 31.1778 139.655 16.5961 162.553 28.5406V28.5406C179.087 37.1652 199.455 32.145 210.087 16.8245V16.8245Z"
						class="fill-forange"
					/>
				</svg>

				<div
					class="absolute top-1/2 left-1/2 flex -translate-1/2 flex-col items-center text-center leading-none font-semibold text-winered"
				>
					<span class="text-[42cqw]" style="font-feature-settings: 'cv04'"
						>28{#if getLocale() === 'en'}<sup class="-top-[1.1em] text-[40%]">th</sup>{/if}</span
					>
					<span class="text-[14cqw]">{m.january()}</span>
				</div>
			</div>
		</div>

		<p
			class="mt-7 max-w-[42ch] text-center text-xl leading-normal text-red-950 sm:text-2xl md:text-3xl dark:text-red-50"
		>
			{m.about_farad()}
		</p>

		<div
			class="mt-7 mb-20 flex w-full max-w-xs text-center max-sm:flex-col sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center md:gap-4"
		>
			<a
				href="/company"
				class="mb-3 rounded-lg bg-winered px-4 py-3 text-sm font-semibold whitespace-nowrap text-white shadow sm:mx-6 sm:mt-0 md:px-6 md:py-4 md:text-lg dark:bg-white dark:font-medium dark:text-black"
				>{m.for_companies()} -&gt;
			</a>
			<a
				href="/student"
				class="mb-3 rounded-lg bg-winered px-4 py-3 text-sm font-semibold whitespace-nowrap text-white shadow sm:mx-6 sm:mt-0 md:px-6 md:py-4 md:text-lg dark:bg-white dark:font-medium dark:text-black"
				>{m.student_sessions()} -&gt;
			</a>
			<a
				href="/exhibitors"
				class="mb-3 rounded-lg bg-winered px-4 py-3 text-sm font-semibold whitespace-nowrap text-white shadow sm:mx-6 sm:mt-0 md:px-6 md:py-4 md:text-lg dark:bg-white dark:font-medium dark:text-black"
				>{m.exhibitors()} -&gt;
			</a>
		</div>
	</div>

	<!-- <p class="relative mt-2 max-w-[42ch] text-xl leading-normal sm:text-2xl md:mt-5 md:text-3xl">
		{m.host_application()}
	</p> -->
	<!-- <div>
		<h2 class="mb-8 text-3xl font-semibold md:text-5xl">{m.additional_offers()}</h2>
		<img src="/karta2027.svg" alt="BYT UT DENNA TEXT" />
	</div> -->
</section>

<Exhibitors />

<div class="my-10 px-40">
	<img src="/karta2027.svg" alt={m.fair_map()} />
</div>
<img
	src="/environment.jpg"
	alt={m.alt_farad_banner()}
	class="h-72 w-full object-cover sm:h-128 dark:opacity-90"
/>
