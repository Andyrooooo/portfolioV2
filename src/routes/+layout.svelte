<script lang="ts">
  import '../app.css';

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/resume', label: 'Resume' },
    { href: '/contact', label: 'Contact' }
  ];
</script>

<svelte:head>
  <title>Andrew Kester | Developer Portfolio</title>
</svelte:head>

<div class="min-h-screen text-ink">
  <header class="sticky top-0 z-20 border-b border-line bg-paper/82 backdrop-blur-xl">
    <nav class="section-shell flex min-h-16 items-center justify-between gap-6" aria-label="Main navigation">
      <a class="text-base font-bold tracking-tight text-ink" href="/">Andrew Kester</a>
      <div class="flex flex-wrap justify-end gap-x-5 gap-y-2 text-sm font-semibold text-muted">
        {#each navItems as item}
          <a class="transition hover:text-ocean" href={item.href}>{item.label}</a>
        {/each}
      </div>
    </nav>
  </header>

  <main>
    <slot />
  </main>

  <footer class="border-t border-line py-10">
    <div class="section-shell flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>&copy; 2026 Andrew Kester. Built with SvelteKit and Tailwind CSS.</p>
      <div class="flex gap-4">
        <a class="hover:text-ocean" href="mailto:andrew@example.com">Email</a>
        <a class="hover:text-ocean" href="https://github.com/">GitHub</a>
        <a class="hover:text-ocean" href="https://www.linkedin.com/">LinkedIn</a>
      </div>
    </div>
  </footer>
</div>
