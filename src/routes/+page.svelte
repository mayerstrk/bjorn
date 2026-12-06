<script lang="ts">
	import {
		name,
		headline,
		location,
		links,
		summary,
		roles,
		skills,
		education
	} from '#lib/data/cv.ts';
</script>

<svelte:head>
	<title>{name} · {headline}</title>
	<meta name="description" content="{name}, {headline}. {location}." />
</svelte:head>

<main class="mx-auto w-full max-w-[44rem] px-6 pt-16 pb-24 md:px-10 md:pt-28">
	<header class="flex flex-col gap-1">
		<h1 class="m-0 text-2xl leading-8 text-ink lg:text-[2rem] lg:leading-10">
			{name}
		</h1>
		<p class="m-0 text-ink-2">{headline} · {location}</p>
		<!-- eslint-disable svelte/no-navigation-without-resolve -- external URLs; resolve() is for app routes -->
		<ul class="m-0 mt-3 flex list-none gap-6 p-0 text-sm">
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						target="_blank"
						rel="noopener noreferrer"
						class="text-ink-2 underline decoration-rule-2 underline-offset-4 hover:text-ink hover:decoration-ink"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	</header>

	<section class="mt-16 flex flex-col gap-4">
		{#each summary as paragraph (paragraph)}
			<p class="m-0">{paragraph}</p>
		{/each}
	</section>

	<section class="mt-20">
		<h2
			class="m-0 mb-8 border-b border-rule pb-2 text-sm font-normal tracking-wider text-ink-3 uppercase"
		>
			Experience
		</h2>
		<ol class="m-0 flex list-none flex-col gap-12 p-0">
			{#each roles as role (`${role.organization} ${role.period}`)}
				<li>
					<div class="flex flex-wrap items-baseline justify-between gap-x-6">
						<h3 class="m-0 text-base font-normal text-ink">
							{role.title}, {role.organization}
						</h3>
						<span class="text-sm whitespace-nowrap text-ink-3 tabular-nums">
							{role.period}
						</span>
					</div>
					<p class="m-0 text-sm text-ink-3">{role.location}</p>
					<ul
						class="m-0 mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-ink-2 marker:text-rule-2"
					>
						{#each role.points as point (point)}
							<li>{point}</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
	</section>

	<section class="mt-20">
		<h2
			class="m-0 mb-8 border-b border-rule pb-2 text-sm font-normal tracking-wider text-ink-3 uppercase"
		>
			Skills
		</h2>
		<dl
			class="m-0 grid grid-cols-1 gap-x-6 gap-y-3 text-sm md:grid-cols-[9rem_1fr]"
		>
			{#each skills as group (group.area)}
				<dt class="text-ink">{group.area}</dt>
				<dd class="m-0 text-ink-2 max-md:mb-2">{group.items.join(', ')}</dd>
			{/each}
		</dl>
	</section>

	<section class="mt-20">
		<h2
			class="m-0 mb-8 border-b border-rule pb-2 text-sm font-normal tracking-wider text-ink-3 uppercase"
		>
			Education
		</h2>
		<ul class="m-0 flex list-none flex-col gap-6 p-0 text-sm">
			{#each education as study (study.subject)}
				<li>
					<div class="flex flex-wrap items-baseline justify-between gap-x-6">
						<span class="text-ink">{study.subject}, {study.institution}</span>
						<span class="whitespace-nowrap text-ink-3 tabular-nums">
							{study.period}
						</span>
					</div>
					{#if study.note}
						<p class="m-0 mt-1 text-ink-2">{study.note}</p>
					{/if}
				</li>
			{/each}
		</ul>
	</section>
</main>
