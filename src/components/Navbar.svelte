<script lang="ts">
	import { page } from '$app/state';
	import { setLocale, locales, getLocale } from '$lib/paraglide/runtime';
	import { routes } from '$lib/routes';
	import Dropdown from '../components/Dropdown.svelte';
	import { m } from '$lib/paraglide/messages';
	console.log(page.url.pathname);
</script>

<nav
	class="relative z-10 flex h-14 w-full items-center justify-between gap-2 bg-winered px-3 sm:h-16 sm:px-4 md:h-20"
>
	<ul class="flex items-center gap-2 min-[400px]:gap-4 md:gap-8">
		<li>
			<a href="/"
				><img
					src="/logga_orange.svg"
					alt="FARAD"
					class="h-7 w-auto min-[360px]:h-8 min-[400px]:h-10 sm:h-12 md:h-16"
				/></a
			>
		</li>
		<li>
			<a
				class={'text-xs whitespace-nowrap text-white hover:text-neutral-300 min-[360px]:text-sm sm:text-lg md:mr-5 md:ml-12 md:text-xl lg:ml-20 ' +
					(page.url.pathname === '/company' ? 'underline' : '')}
				href="/company"
			>
				{m.for_companies()}</a
			>
		</li>
		<!-- <li>
			<a
				class={'md:mr-5md:text-xl text-xs whitespace-nowrap text-white hover:text-neutral-300 min-[360px]:text-sm sm:text-lg ' +
					(page.url.pathname === '/student' ? 'underline' : '')}
				href="/student"
			>
				{m.student_session()}</a
			>
		</li> -->
		<li>
			<Dropdown
				title={m.for_students()}
				hrefs={[
					{ url: '/student', name: m.student_sessions() },
					{ url: '/exhibitors', name: m.exhibitors() }
				]}
			></Dropdown>
		</li>
	</ul>

	<div class="flex items-center gap-1 text-xs text-white min-[400px]:text-sm sm:gap-3 sm:text-base">
		{#each locales as locale (locale)}
			<span class="text-neutral-200 first-of-type:hidden">/</span>
			{#if locale === getLocale()}
				<span class="uppercase underline">{locale}</span>
			{:else}
				<button class="cursor-pointer uppercase" onclick={() => setLocale(locale)}>{locale}</button>
			{/if}
		{/each}
	</div>
</nav>
