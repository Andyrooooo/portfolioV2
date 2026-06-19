<script lang="ts">
  export let href: string;
  export let variant: 'primary' | 'secondary' | 'ghost' = 'primary';
</script>

<a
  class={[
    'inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-ocean/70 focus:ring-offset-2 focus:ring-offset-paper',
    variant === 'primary' && 'bg-ocean/90 text-paper shadow-soft hover:bg-ocean',
    variant === 'secondary' && 'border border-line bg-surface/80 text-ink hover:border-ocean/60 hover:bg-surface2',
    variant === 'ghost' && 'text-ink/90 underline decoration-line hover:text-ocean'
  ]
    .filter(Boolean)
    .join(' ')}
  {href}
>
  <slot />
</a>
