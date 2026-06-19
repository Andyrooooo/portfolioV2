<script lang="ts">
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import SectionHeader from '$lib/components/SectionHeader.svelte';
  import { projects } from '$lib/data/projects';
</script>

<section class="section-shell py-16">
  <SectionHeader
    eyebrow="Work"
    title="Project case studies"
    copy="A collection of product, academic, client, and professional work. Each case study is powered by shared project data so new projects can be added without rebuilding the UI."
  />
  <div class="mt-10 grid gap-6 md:grid-cols-2">
    {#each projects as project}
      <ProjectCard {project} />
    {/each}
  </div>
</section>
