<script lang="ts">
  import ExpandableImage from '$lib/components/ExpandableImage.svelte';
  import type { Project } from '$lib/data/projects';
  import ButtonLink from './ButtonLink.svelte';

  export let project: Project;
</script>

<article class="flex h-full flex-col justify-between rounded-lg border border-line bg-surface/80 p-5 shadow-soft backdrop-blur transition hover:border-ocean/35 hover:bg-surface2/70">
  <div>
    <div
      class="mb-5 aspect-[16/10] rounded-md border border-dashed border-line bg-[linear-gradient(135deg,rgba(103,232,249,0.1),rgba(167,139,250,0.08),rgba(17,24,39,0.9))]"
      style:aspect-ratio={project.thumbnailAspectRatio}
    >
      <div class="flex h-full items-end text-sm font-medium text-muted">
        <ExpandableImage
          fill
          src={project.thumbnail}
          alt={project.thumbnailAlt ?? project.title}
          imageClass={`h-full w-full rounded-md ${project.thumbnailAspectRatio ? 'object-contain' : 'object-cover'}`}
        />
      </div>
    </div>
    <p class="text-sm font-semibold text-ocean">{project.role}</p>
    <h2 class="mt-2 text-2xl font-semibold tracking-tight text-ink">{project.title}</h2>
    <p class="mt-3 leading-7 text-muted">{project.subtitle}</p>
    <div class="mt-5 flex flex-wrap gap-2">
      {#each project.techStack.slice(0, 4) as tech}
        <span class="tag">{tech}</span>
      {/each}
    </div>
  </div>
  <div class="mt-7">
    <ButtonLink href={`/work/${project.slug}`} variant="secondary">Read case study</ButtonLink>
  </div>
</article>
