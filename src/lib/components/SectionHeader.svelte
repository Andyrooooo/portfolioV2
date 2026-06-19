<script lang="ts">
  export let eyebrow = '';
  export let title: string;
  export let copy = '';
</script>

<div class="max-w-3xl">
  {#if eyebrow}
    <p class="eyebrow">{eyebrow}</p>
  {/if}
  <h1 class="mt-3 section-title">{title}</h1>
  {#if copy}
    <p class="mt-4 section-copy">{copy}</p>
  {/if}
</div>
