<script lang="ts">
  import ExpandableImage from '$lib/components/ExpandableImage.svelte';
  import ButtonLink from '$lib/components/ButtonLink.svelte';
  import type { ProjectMedia } from '$lib/data/projects';
  import type { PageData } from './$types';

  export let data: PageData;

  const { project, previous, next } = data;
</script>

<svelte:head>
  <title>{project.title} | Andrew Kester</title>
  <meta name="description" content={project.subtitle} />
</svelte:head>

{#snippet sectionVisuals(visuals: ProjectMedia[] | undefined)}
  {#each visuals ?? [] as visual}
    {#if visual.src}
      <figure class="mt-6 overflow-hidden rounded-lg border border-line bg-surface/80 p-4 shadow-soft">
        <ExpandableImage
          gallery={visuals}
          previewRatio={visual.previewRatio ?? '16 / 9'}
          src={visual.src}
          alt={visual.alt ?? visual.title}
          imageClass="h-auto w-full rounded-md"
        />
        <figcaption class="mt-4">
          <p class="text-lg font-semibold text-ink">{visual.title}</p>
          {#if visual.description}
            <p class="mt-2 text-sm leading-6 text-muted">{visual.description}</p>
          {/if}
        </figcaption>
      </figure>
    {/if}
  {/each}
{/snippet}

<article>
  <!-- Hero -->
  <section class="section-shell py-16">
    <a class="text-sm font-semibold text-ocean hover:underline" href="/work">
      Back to work
    </a>

    <div class="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p class="eyebrow">{project.role}</p>

        <h1 class="mt-4 text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
          {project.title}
        </h1>

        <p class="mt-5 text-xl leading-8 text-muted">
          {project.subtitle}
        </p>

        <div class="mt-7 flex flex-wrap gap-3">
          {#if project.github}
            <ButtonLink href={project.github.url} variant="secondary" target="_blank">
              {project.github.label}
            </ButtonLink>
          {/if}

          {#if project.live}
            <ButtonLink href={project.live.url} disabled={project.live.label === 'Live Demo (not yet available)'} variant="secondary">
              {project.live.label}
            </ButtonLink>
          {/if}
        </div>
      </div>

      <aside class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft backdrop-blur">
        <dl class="grid gap-5">
          <div>
            <dt class="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              Timeline
            </dt>
            <dd class="mt-1 text-lg font-semibold text-ink">
              {@html project.timeline}
            </dd>
          </div>

          <div>
            <dt class="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              Role
            </dt>
            <dd class="mt-1 text-lg font-semibold text-ink">
              {project.role}
            </dd>
          </div>

          <div>
            <dt class="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              Tech stack
            </dt>

            <dd class="mt-3 flex flex-wrap gap-2">
              {#each project.techStack as tech}
                <span class="tag">{tech}</span>
              {/each}
            </dd>
          </div>
        </dl>
      </aside>
    </div>

    {#if project.heroImage}
      <div class="mt-12 overflow-hidden rounded-xl border border-line bg-surface/80 shadow-soft">
        <ExpandableImage
          loading="eager"
          previewRatio="16 / 9"
          src={project.heroImage}
          alt={project.heroImageAlt ?? `${project.title} project preview`}
          imageClass="w-full object-cover"
        />
      </div>
    {/if}
  </section>

  <!-- Overview -->
  <section class="border-y border-line bg-surface/35 py-14">
    <div class="section-shell grid gap-8 lg:grid-cols-3">
      <div>
        <p class="eyebrow">Overview</p>
        <h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">
          What this project is
        </h2>
      </div>

      <p class="section-copy lg:col-span-2">
        {project.overview}
      </p>
    </div>
  </section>

  <!-- Context -->
  {#if project.context}
    <section class="section-shell grid gap-8 py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p class="eyebrow">Context</p>
        <h2 class="mt-3 section-title">How the project began</h2>
      </div>

      <p class="section-copy">
        {project.context}
      </p>
    </section>
  {/if}

  <!-- Problem / Solution -->
  <section class="border-y border-line bg-surface/35 py-16">
    <div class="section-shell grid gap-10 lg:grid-cols-2">
      <div>
        <p class="eyebrow">Problem</p>
        <h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">
          The need
        </h2>

        <p class="mt-4 leading-7 text-muted">
          {project.problem}
        </p>
      </div>

      <div>
        <p class="eyebrow">Solution</p>
        <h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">
          The approach
        </h2>

        <p class="mt-4 leading-7 text-muted">
          {project.solution}
        </p>
      </div>
    </div>
  </section>

  <!-- Responsibilities -->
  {#if project.responsibilities?.length}
    <section class="section-shell py-16">
      <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="eyebrow">My contribution</p>
          <h2 class="mt-3 section-title">What I was responsible for</h2>
        </div>

        <ul class="grid gap-3 sm:grid-cols-2">
          {#each project.responsibilities as responsibility}
            <li class="rounded-md border border-line bg-surface/80 p-4 font-medium text-ink shadow-soft">
              {responsibility}
            </li>
          {/each}
        </ul>
      </div>
    </section>
  {/if}

  <!-- discovery / Design Process -->
  {#if project.discovery?.length || project.designProcess?.length}
    <section class="border-y border-line bg-surface/35 py-16">
      <div class="section-shell grid gap-10 lg:grid-cols-2">

        {#if project.discovery?.length}
          <div>
            <p class="eyebrow">Research & discovery</p>
            <h2 class="mt-3 section-title">Understanding the problem</h2>

            <ul class="mt-6 space-y-3">
              {#each project.discovery as item}
                <li class="rounded-md border border-line bg-surface/80 p-4 text-muted shadow-soft">
                  {item}
                </li>
              {/each}
            </ul>
            {@render sectionVisuals(project.discoveryMedia)}
          </div>
        {/if}

        {#if project.designProcess?.length}
          <div>
            <p class="eyebrow">Process</p>
            <h2 class="mt-3 section-title">Designing the experience</h2>

            <ul class="mt-6 space-y-3">
              {#each project.designProcess as item}
                <li class="rounded-md border border-line bg-surface/80 p-4 text-muted shadow-soft">
                  {item}
                </li>
              {/each}
            </ul>
            {@render sectionVisuals(project.designProcessMedia)}
          </div>
        {/if}

      </div>
    </section>
  {/if}

  <!-- Architecture -->
  {#if project.architecture}
    <section class="section-shell py-16">
      <div>
        <p class="eyebrow">Technical architecture</p>
        <h2 class="mt-3 section-title">How it works</h2>

        <p class="mt-5 max-w-4xl leading-7 text-muted">
          {project.architecture.summary}
        </p>
      </div>

      {#if project.architecture.technologies?.length}
        <div class="mt-6 flex flex-wrap gap-2">
          {#each project.architecture.technologies as tech}
            <span class="tag">{tech}</span>
          {/each}
        </div>
      {/if}

      {#if project.architecture.decisions?.length}
        <div class="mt-10">
          <h3 class="text-xl font-semibold text-ink">
            Key technical decisions
          </h3>

          <ul class="mt-5 grid gap-4 md:grid-cols-2">
            {#each project.architecture.decisions as decision}
              <li class="rounded-lg border border-line bg-surface/80 p-5 leading-7 text-muted shadow-soft">
                {decision}
              </li>
            {/each}
          </ul>
        </div>
      {/if}

      {#if project.architecture.diagram?.src}
        <figure class="mt-10 overflow-hidden rounded-lg border border-line bg-surface/80 p-4 shadow-soft">
          <ExpandableImage
            src={project.architecture.diagram.src}
            fullSrc={project.architecture.diagram.fullSrc}
            previewRatio={project.architecture.diagram.previewRatio}
            alt={project.architecture.diagram.alt ?? project.architecture.diagram.title}
            imageClass="w-full rounded-md"
          />

          <figcaption class="mt-4">
            <p class="text-lg font-semibold text-ink">
              {project.architecture.diagram.title}
            </p>

            {#if project.architecture.diagram.description}
              <p class="mt-2 text-sm leading-6 text-muted">
                {project.architecture.diagram.description}
              </p>
            {/if}
          </figcaption>
        </figure>
      {/if}
    </section>
  {/if}

  <!-- Key Features -->
  {#if project.keyFeatures?.length}
    <section class="border-y border-line bg-surface/35 py-16">
      <div class="section-shell">
        <p class="eyebrow">Product highlights</p>
        <h2 class="mt-3 section-title">Key features</h2>

        <div class="mt-8 grid gap-6 md:grid-cols-2">
          {#each project.keyFeatures as feature}
            <article class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
              <h3 class="text-xl font-semibold text-ink">
                {feature.title}
              </h3>

              <p class="mt-3 leading-7 text-muted">
                {feature.description}
              </p>

              {#if feature.media?.src}
                <ExpandableImage
                  src={feature.media.src}
                  fullSrc={feature.media.fullSrc}
                  alt={feature.media.alt ?? feature.media.title}
                  imageClass="mt-6 w-full rounded-md border border-line"
                />
              {/if}
            </article>
          {/each}
        </div>
      </div>
    </section>
  {/if}

  <!-- Challenges -->
  {#if project.challenges?.length}
    <section class="section-shell py-16">
      <p class="eyebrow">Problem solving</p>
      <h2 class="mt-3 section-title">Challenges and solutions</h2>

      <div class="mt-8 grid gap-5">
        {#each project.challenges as item}
          <div class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
            <h3 class="text-xl font-semibold text-ink">
              {item.challenge}
            </h3>

            <p class="mt-3 leading-7 text-muted">
              {item.solution}
            </p>
          </div>
        {/each}
      </div>
    </section>
  {/if}

  <!-- Results -->
  {#if project.results}
    <section class="border-y border-line bg-surface/35 py-16">
      <div class="section-shell">
        <p class="eyebrow">Outcome</p>
        <h2 class="mt-3 section-title">Results and impact</h2>

        <p class="mt-5 max-w-4xl leading-7 text-muted">
          {project.results.summary}
        </p>

        {#if project.results.metrics?.length}
          <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {#each project.results.metrics as metric}
              <div class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
                <p class="text-3xl font-semibold text-ink">
                  {metric.value}
                </p>

                <p class="mt-2 font-semibold text-ink">
                  {metric.label}
                </p>

                {#if metric.description}
                  <p class="mt-2 text-sm leading-6 text-muted">
                    {metric.description}
                  </p>
                {/if}
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </section>
  {/if}

  <!-- Media -->
  {#if project.media?.length}
    <section class="section-shell py-16">
      <p class="eyebrow">Project visuals</p>
      <h2 class="mt-3 section-title">Screens and systems</h2>

      <div class="mt-8 grid gap-6 md:grid-cols-2">
        {#each project.media as media}
          <figure class="rounded-lg border border-line bg-surface/80 p-4 shadow-soft">

            {#if media.src}
              {#if media.type === 'image' || media.type === 'diagram'}
                <ExpandableImage
                  gallery={project.media}
                  src={media.src}
                  alt={media.alt ?? media.title}
                  imageClass="aspect-[16/10] w-full rounded-md object-cover"
                />
              {:else if media.type === 'video'}
                <video
                  src={media.src}
                  controls
                  class="aspect-[16/10] w-full rounded-md"
                >
                  <track kind="captions" />
                </video>
              {/if}
            {:else}
              <div
                class="aspect-[16/10] rounded-md border border-dashed border-line bg-surface p-5"
                style:aspect-ratio={media.placeholderAspectRatio}
              >
                <div class="flex h-full items-end text-sm font-medium text-muted">
                  {media.description ?? 'Project media placeholder'}
                </div>
              </div>
            {/if}

            <figcaption class="mt-4">
              <p class="text-lg font-semibold text-ink">
                {media.title}
              </p>

              {#if media.src && media.description}
                <p class="mt-2 text-sm leading-6 text-muted">
                  {media.description}
                </p>
              {/if}
            </figcaption>
          </figure>
        {/each}
      </div>
    </section>
  {/if}

  <!-- Lessons -->
  {#if project.lessonsLearned?.length}
    <section class="border-y border-line bg-surface/35 py-16">
      <div class="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="eyebrow">Lessons learned</p>
          <h2 class="mt-3 section-title">
            What I took forward
          </h2>
        </div>

        <ul class="space-y-3">
          {#each project.lessonsLearned as lesson}
            <li class="rounded-md border border-line bg-surface/80 p-4 font-medium text-ink shadow-soft">
              {lesson}
            </li>
          {/each}
        </ul>
      </div>
    </section>
  {/if}

  <!-- Project navigation -->
  <nav
    class="section-shell flex flex-col gap-4 border-t border-line py-10 sm:flex-row sm:items-center sm:justify-between"
    aria-label="Project navigation"
  >
    {#if previous}
      <ButtonLink href={`/work/${previous.slug}`} variant="secondary">
        Previous: {previous.title}
      </ButtonLink>
    {/if}

    {#if next}
      <ButtonLink href={`/work/${next.slug}`} variant="secondary">
        Next: {next.title}
      </ButtonLink>
    {/if}
  </nav>
</article>
