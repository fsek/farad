<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import SpamMarquee from '../SpamMarquee.svelte';
	import { exhibitors } from '$lib/exhibitors';
	import Exhibitors from '../Exhibitors.svelte';
	import { getLocale } from '$lib/paraglide/runtime';

	const GOOGLE_FORM_URL =
		getLocale() === 'sv'
			? 'https://forms.gle/49QCGstoiLcEcjtF9'
			: 'https://forms.gle/qshRqzD9TGKGBL1T9';
	const sorted = exhibitors
		.sort((a, b) => a.name.localeCompare(b.name))
		.filter((a) => a.has_contacttalks);
</script>

<section class="mx-auto mt-16 mb-0 max-w-6xl space-y-12 px-4">
	<p
		class="max-w-[45ch] text-xl leading-normal text-neutral-700 sm:text-2xl md:text-3xl dark:text-white"
	>
		{m.student_session_desc_for_students()}
	</p>
	<!-- Det utkommenterade är länken till registrering och en marquee  --

	<!-- <div class="flex flex-wrap items-center gap-12">
		<Triathlon className="h-8" />
		<Ericsson className="h-10" />
		<div
			class="aspect-1463/728 h-20 bg-current"
			style="mask-image: url('/exhibitors/acconeer.png');
         mask-repeat: no-repeat; mask-size: contain; mask-position: center;"
		></div>
	</div>-->

	<a
		href={GOOGLE_FORM_URL}
		aria-disabled="false"
		class=" mb-3 inline-block rounded-lg bg-forange px-4 py-3 text-sm font-semibold text-white shadow md:px-6 md:py-4 md:text-lg dark:bg-white dark:font-medium dark:text-black"
		>{m.sok_kontaktsamtal()} -></a
	>

	<!-- <p
		class="sm:text-1xl max-w-[55ch] text-xl leading-normal font-normal text-neutral-600 md:text-2xl dark:text-white"
	>
		{m.student_session_disabled()}
	</p> -->
</section>

<Exhibitors {sorted} ignore_prio={true}></Exhibitors>

<SpamMarquee>{m.sok_kontaktsamtal()}</SpamMarquee>

<!-- Kan med fördel användas innan mässan då det ej ska vara möjligt att söka! -->
<style>
	.btnDisabled {
		@apply cursor-not-allowed opacity-50;
	}
</style>
