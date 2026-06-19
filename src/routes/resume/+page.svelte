<script lang="ts">
  import ButtonLink from '$lib/components/ButtonLink.svelte';
  import SectionHeader from '$lib/components/SectionHeader.svelte';
  import { certifications, education, experience, skills } from '$lib/data/resume';
</script>

<section class="section-shell py-16">
  <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
    <SectionHeader
      eyebrow="Resume"
      title="Andrew Kester"
      copy="Junior full-stack/software developer focused on practical web and mobile applications."
    />
    <ButtonLink href="#" variant="secondary">Download resume placeholder</ButtonLink>
  </div>

  <div class="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
    <div class="space-y-10">
      <section>
        <h2 class="text-2xl font-semibold tracking-tight text-ink">Experience</h2>
        <div class="mt-5 space-y-5">
          {#each experience as item}
            <article class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
              <div class="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 class="text-xl font-semibold text-ink">{item.role}</h3>
                  <p class="font-medium text-ocean">{item.company}</p>
                </div>
                <p class="text-sm font-semibold text-muted">{item.period}</p>
              </div>
              <ul class="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted">
                {#each item.bullets as bullet}
                  <li>{bullet}</li>
                {/each}
              </ul>
            </article>
          {/each}
        </div>
      </section>

      <section>
        <h2 class="text-2xl font-semibold tracking-tight text-ink">Education</h2>
        <div class="mt-5 space-y-4">
          {#each education as item}
            <article class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
              <h3 class="text-xl font-semibold text-ink">{item.degree}</h3>
              <p class="mt-1 font-medium text-ocean">{item.school}</p>
              <p class="mt-3 leading-7 text-muted">{item.detail}</p>
            </article>
          {/each}
        </div>
      </section>
    </div>

    <aside class="space-y-8">
      <section class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
        <h2 class="text-2xl font-semibold tracking-tight text-ink">Skills</h2>
        <div class="mt-5 flex flex-wrap gap-2">
          {#each skills as skill}
            <span class="tag">{skill}</span>
          {/each}
        </div>
      </section>

      <section class="rounded-lg border border-line bg-surface/80 p-6 shadow-soft">
        <h2 class="text-2xl font-semibold tracking-tight text-ink">Certifications</h2>
        <ul class="mt-5 space-y-3 text-muted">
          {#each certifications as certification}
            <li>{certification}</li>
          {/each}
        </ul>
      </section>
    </aside>
  </div>
</section>
