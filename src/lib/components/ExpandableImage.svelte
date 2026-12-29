<script lang="ts">
  import { getContext } from 'svelte';
  import { lightbox, type OpenLightbox } from './lightbox';
  import type { ProjectMedia } from '$lib/data/projects';

  export let src: string | undefined;
  export let alt: string;
  export let fullSrc: string | undefined = undefined;
  export let gallery: ProjectMedia[] = [];
  export let imageClass: string;
  export let loading: 'lazy' | 'eager' = 'lazy';
  export let previewRatio: string | undefined = undefined;
  export let fill = false;

  const open = getContext<OpenLightbox>(lightbox);
  let failed: string | undefined;
  $: eligible = src && !src.includes('placeholder') && failed !== src;

  function expand(trigger: HTMLButtonElement) {
    if (!src) return;
    const items = gallery.flatMap(item =>
      item.type !== 'video' && item.src && !item.src.includes('placeholder')
        ? [{ preview: item.src, src: item.fullSrc ?? item.src, alt: item.alt ?? item.title }]
        : []
    );
    const index = items.findIndex(item => item.preview === src);
    const selected = { src: fullSrc ?? src, alt };
    if (index < 0) return open([selected], 0, trigger);
    open(items, index, trigger);
  }
</script>

{#if eligible}
  <button
    type="button"
    class="block w-full cursor-zoom-in rounded-md hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean motion-safe:transition"
    class:h-full={fill}
    aria-label={`Enlarge image: ${alt}`}
    aria-haspopup="dialog"
    on:click={event => expand(event.currentTarget)}
  >
    <img
      {src} {alt} {loading}
      class={imageClass}
      style:aspect-ratio={previewRatio && `auto ${previewRatio}`}
      on:error={() => failed = src}
    />
  </button>
{:else}
  <span class="block w-full p-3 text-center text-sm text-muted">{alt} — Image unavailable</span>
{/if}
