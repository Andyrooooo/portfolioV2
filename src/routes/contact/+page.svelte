<script lang="ts">
  import ButtonLink from '$lib/components/ButtonLink.svelte';
  import SectionHeader from '$lib/components/SectionHeader.svelte';
</script>

<section class="section-shell grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[0.95fr_1.05fr]">
  <SectionHeader
    eyebrow="Contact"
    title="Let's talk about practical software."
    copy="I am open to junior developer opportunities, internships, freelance work, and product conversations."
  />

  <div class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft backdrop-blur">
    <h2 class="text-2xl font-semibold tracking-tight text-ink">Reach me</h2>
    <div class="mt-6 grid gap-4">
      <a class="rounded-md border border-line bg-surface2/45 p-4 font-semibold text-ink transition hover:border-ocean/60 hover:text-ocean" href="mailto:andrew@example.com">
        andrew@example.com
      </a>
      <a class="rounded-md border border-line bg-surface2/45 p-4 font-semibold text-ink transition hover:border-ocean/60 hover:text-ocean" href="https://github.com/">
        GitHub placeholder
      </a>
      <a class="rounded-md border border-line bg-surface2/45 p-4 font-semibold text-ink transition hover:border-ocean/60 hover:text-ocean" href="https://www.linkedin.com/">
        LinkedIn placeholder
      </a>
    </div>
    <div class="mt-8">
      <ButtonLink href="/work">Review case studies</ButtonLink>
    </div>
  </div>
</section>
