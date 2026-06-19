<script lang="ts">
  import ButtonLink from '$lib/components/ButtonLink.svelte';
  import SectionHeader from '$lib/components/SectionHeader.svelte';
</script>

<section class="section-shell grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr]">
  <SectionHeader
    eyebrow="About"
    title="Developer, product builder, and UVU graduate."
    copy="I earned a B.S. in Web & App Design & Development from Utah Valley University and focus on building practical software that helps people complete real tasks."
  />
  <div class="space-y-6 text-lg leading-8 text-muted">
    <p>
      My work spans full-stack development, frontend engineering, backend/API work, UX/UI, and practical software products. I like projects where design and engineering meet: clear workflows, useful interfaces, and code that can grow without becoming difficult to maintain.
    </p>
    <p>
      I have experience from internships, freelance/client work, capstone work, and an ongoing product project. That mix has helped me learn how to move from ambiguous goals to organized screens, data models, and user flows.
    </p>
    <div class="flex flex-wrap gap-3">
      <ButtonLink href="/work">See my work</ButtonLink>
      <ButtonLink href="/contact" variant="secondary">Get in touch</ButtonLink>
    </div>
  </div>
</section>

<section class="border-y border-line bg-surface/35 py-16">
  <div class="section-shell grid gap-6 md:grid-cols-2 lg:grid-cols-4">
    {#each ['Full-stack development', 'Frontend engineering', 'Backend/API work', 'UX/UI'] as focus}
      <div class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
        <h2 class="text-xl font-semibold text-ink">{focus}</h2>
        <p class="mt-3 leading-7 text-muted">Building practical, maintainable software with users and business needs in mind.</p>
      </div>
    {/each}
  </div>
</section>
