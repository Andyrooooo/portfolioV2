<script lang="ts">
  import ButtonLink from '$lib/components/ButtonLink.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import SectionHeader from '$lib/components/SectionHeader.svelte';
  import { featuredProjects } from '$lib/data/projects';
  import { skills } from '$lib/data/resume';
</script>

<section class="section-shell grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
  <div>
    <p class="eyebrow">Software Developer</p>
    <h1 class="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-7xl">
      Practical web and mobile software for real users.
    </h1>
    <p class="mt-6 max-w-2xl text-lg leading-8 text-muted">
      I build software across the web, mobile, and backend stack, with a focus on creating thoughtful user experiences and reliable technical solutions.
    </p>
    <div class="mt-8 flex flex-wrap gap-3">
      <ButtonLink href="/work">View projects</ButtonLink>
      <ButtonLink href="/contact" variant="secondary">Contact me</ButtonLink>
    </div>
  </div>

  <div class="rounded-lg border border-line bg-surface/75 p-5 shadow-soft backdrop-blur">
    <div class="aspect-[4/5] rounded-md border border-line bg-[linear-gradient(145deg,rgba(103,232,249,0.16),rgba(167,139,250,0.12),rgba(251,191,36,0.06),rgba(17,24,39,0.95))] p-6">
      <div class="flex h-full flex-col justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-ocean">Current build</p>
          <h2 class="mt-4 text-3xl font-semibold tracking-tight text-ink">Elite Tee Times</h2>
          <p class="mt-3 leading-7 text-muted">
            A mobile tee time watch app with matching logic, booking flows, watch lifecycle automation, and backend-driven product behavior.
          </p>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-md border border-line bg-surface/70 p-3">
              <p class="text-muted">Role</p>
              <p class="mt-1 font-semibold text-ink">Solo Developer</p>
            </div>

            <div class="rounded-md border border-line bg-surface/70 p-3">
              <p class="text-muted">Focus</p>
              <p class="mt-1 font-semibold text-ink">Mobile + Backend</p>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <span class="tag">React Native</span>
            <span class="tag">NestJS</span>
            <span class="tag">PostgreSQL</span>
            <span class="tag">Prisma</span>
            <span class="tag">Tailwind CSS</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="border-y border-line bg-surface/35 py-16">
  <div class="section-shell">
    <SectionHeader
      eyebrow="Featured work"
      title="Projects built around practical problems"
      copy="A first look at product, client, capstone, and professional work, structured as case studies instead of simple thumbnails."
    />
    <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {#each featuredProjects as project}
        <ProjectCard {project} />
      {/each}
    </div>
  </div>
</section>

<section class="section-shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
  <SectionHeader
    eyebrow="Skills"
    title="A stack for modern product development"
    copy="Comfortable moving between interface details, application structure, API thinking, and user experience decisions."
  />
  <div class="flex flex-wrap content-start gap-3">
    {#each skills as skill}
      <span class="tag">{skill}</span>
    {/each}
  </div>
</section>

<section class="section-shell grid gap-8 pb-20 lg:grid-cols-2">
  <div>
    <p class="eyebrow">About</p>
    <h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">A developer shaped by school, client work, internships, and product building.</h2>
  </div>
  <div class="space-y-6 text-lg leading-8 text-muted">
    <p>
      I earned a B.S. in Web & App Design & Development from Utah Valley University and focus on full-stack development, frontend engineering, backend/API work, UX/UI, and useful software products.
    </p>
    <div class="flex flex-wrap gap-3">
      <ButtonLink href="/about" variant="secondary">More about me</ButtonLink>
      <ButtonLink href="/resume" variant="ghost">View resume</ButtonLink>
    </div>
  </div>
</section>
