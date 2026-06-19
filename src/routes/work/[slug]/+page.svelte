<script lang="ts">
  import ButtonLink from '$lib/components/ButtonLink.svelte';
  import type { PageData } from './$types';

  export let data: PageData;

  const { project, previous, next } = data;
</script>

<svelte:head>
  <title>{project.title} | Andrew Kester</title>
</svelte:head>

<article>
  <section class="section-shell py-16">
    <a class="text-sm font-semibold text-ocean hover:underline" href="/work">Back to work</a>
    <div class="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p class="eyebrow">{project.role}</p>
        <h1 class="mt-4 text-5xl font-semibold tracking-tight text-ink sm:text-6xl">{project.title}</h1>
        <p class="mt-5 text-xl leading-8 text-muted">{project.subtitle}</p>
        <div class="mt-7 flex flex-wrap gap-3">
          {#if project.github}
            <ButtonLink href={project.github.url} variant="secondary">{project.github.label}</ButtonLink>
          {/if}
          {#if project.live}
            <ButtonLink href={project.live.url}>{project.live.label}</ButtonLink>
          {/if}
        </div>
      </div>
      <aside class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft backdrop-blur">
        <dl class="grid gap-5">
          <div>
            <dt class="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Timeline</dt>
            <dd class="mt-1 text-lg font-semibold text-ink">{project.timeline}</dd>
          </div>
          <div>
            <dt class="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Role</dt>
            <dd class="mt-1 text-lg font-semibold text-ink">{project.role}</dd>
          </div>
          <div>
            <dt class="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Tech stack</dt>
            <dd class="mt-3 flex flex-wrap gap-2">
              {#each project.techStack as tech}
                <span class="tag">{tech}</span>
              {/each}
            </dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="border-y border-line bg-surface/35 py-14">
    <div class="section-shell grid gap-8 lg:grid-cols-3">
      <div>
        <p class="eyebrow">Overview</p>
        <h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">What this project does</h2>
      </div>
      <p class="section-copy lg:col-span-2">{project.overview}</p>
    </div>
  </section>

  <section class="section-shell grid gap-10 py-16 lg:grid-cols-2">
    <div>
      <p class="eyebrow">Problem</p>
      <h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">The need</h2>
      <p class="mt-4 leading-7 text-muted">{project.problem}</p>
    </div>
    <div>
      <p class="eyebrow">Solution</p>
      <h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">The approach</h2>
      <p class="mt-4 leading-7 text-muted">{project.solution}</p>
    </div>
  </section>

  <section class="border-y border-line bg-surface/35 py-16">
    <div class="section-shell grid gap-10 lg:grid-cols-2">
      <div>
        <h2 class="section-title">Key features</h2>
        <ul class="mt-6 space-y-3">
          {#each project.keyFeatures as feature}
            <li class="rounded-md border border-line bg-surface/80 p-4 font-medium text-ink shadow-soft">{feature}</li>
          {/each}
        </ul>
      </div>
      <div>
        <h2 class="section-title">Technical decisions</h2>
        <ul class="mt-6 space-y-3">
          {#each project.technicalDecisions as decision}
            <li class="rounded-md border border-line bg-surface/80 p-4 font-medium text-ink shadow-soft">{decision}</li>
          {/each}
        </ul>
      </div>
    </div>
  </section>

  <section class="section-shell py-16">
    <h2 class="section-title">Challenges and solutions</h2>
    <div class="mt-8 grid gap-5">
      {#each project.challenges as item}
        <div class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
          <h3 class="text-xl font-semibold text-ink">{item.challenge}</h3>
          <p class="mt-3 leading-7 text-muted">{item.solution}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="border-y border-line bg-surface/35 py-16">
    <div class="section-shell">
      <h2 class="section-title">Screenshots</h2>
      <div class="mt-8 grid gap-6 md:grid-cols-2">
        {#each project.screenshots as screenshot}
          <figure class="rounded-lg border border-line bg-surface/80 p-4 shadow-soft">
            <div class="aspect-[16/10] rounded-md border border-dashed border-line bg-[linear-gradient(135deg,rgba(103,232,249,0.1),rgba(167,139,250,0.08),rgba(17,24,39,0.9))] p-5">
              <div class="flex h-full items-end text-sm font-medium text-muted">{screenshot.description}</div>
            </div>
            <figcaption class="mt-4 text-lg font-semibold text-ink">{screenshot.title}</figcaption>
          </figure>
        {/each}
      </div>
    </div>
  </section>

  <section class="section-shell grid gap-8 py-16 lg:grid-cols-[0.8fr_1.2fr]">
    <div>
      <p class="eyebrow">Lessons learned</p>
      <h2 class="mt-3 section-title">What I took forward</h2>
    </div>
    <ul class="space-y-3">
      {#each project.lessonsLearned as lesson}
        <li class="rounded-md border border-line bg-surface/80 p-4 font-medium text-ink shadow-soft">{lesson}</li>
      {/each}
    </ul>
  </section>

  <nav class="section-shell flex flex-col gap-4 border-t border-line py-10 sm:flex-row sm:items-center sm:justify-between" aria-label="Project navigation">
    <ButtonLink href={`/work/${previous.slug}`} variant="secondary">Previous: {previous.title}</ButtonLink>
    <ButtonLink href={`/work/${next.slug}`} variant="secondary">Next: {next.title}</ButtonLink>
  </nav>
</article>
