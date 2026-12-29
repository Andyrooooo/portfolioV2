<script lang="ts">
  import { onDestroy, tick } from 'svelte';
  import { constrain, gesture, type Slide } from './lightbox';

  let dialog: HTMLDialogElement;
  let stage: HTMLDivElement;
  let image: HTMLImageElement;
  let origin: HTMLButtonElement | undefined;
  let slides: Slide[] = [];
  let index = 0;
  let state: 'loading' | 'ready' | 'error' = 'loading';
  let closing = false;
  let timer: ReturnType<typeof setTimeout>;
  let scale = 1;
  let x = 0;
  let y = 0;
  const maxScale = 6;
  const pointers = new Map<number, { x: number; y: number }>();
  let start: { x: number; y: number; time: number; outside: boolean } | undefined;
  let lastTap: typeof start;
  let moved = false;
  let pinched = false;

  export async function open(items: Slide[], selected: number, trigger: HTMLButtonElement) {
    // Stop any in-progress smooth page scroll before making the page inert.
    window.scrollTo({ top: window.scrollY, behavior: 'instant' });
    origin = trigger;
    slides = items;
    select(selected);
    await tick();
    if (slides.length) dialog.showModal();
  }

  export function dismiss() {
    clearTimeout(timer);
    dialog?.close();
    origin?.focus({ preventScroll: true });
    origin = undefined;
    slides = [];
    closing = false;
    reset();
  }

  onDestroy(() => clearTimeout(timer));

  function close() {
    if (closing) return;
    closing = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) dismiss();
    else timer = setTimeout(dismiss, 150);
  }

  function reset() {
    pointers.clear();
    start = lastTap = undefined;
    scale = 1;
    x = y = 0;
  }

  function select(next: number) {
    reset();
    index = (next + slides.length) % slides.length;
    state = 'loading';
  }

  function pan(left: number, top: number) {
    x = constrain(left, image.offsetWidth * scale, stage.clientWidth);
    y = constrain(top, image.offsetHeight * scale, stage.clientHeight);
  }

  // Keep the point beneath the cursor or pinch midpoint anchored during zoom.
  function zoom(value: number, clientX?: number, clientY?: number) {
    if (state !== 'ready') return;
    const rect = stage.getBoundingClientRect();
    const px = clientX === undefined ? 0 : clientX - rect.left - rect.width / 2;
    const py = clientY === undefined ? 0 : clientY - rect.top - rect.height / 2;
    const next = Math.max(1, Math.min(maxScale, value));
    const ratio = next / scale;
    scale = next;
    pan(px + (x - px) * ratio, py + (y - py) * ratio);
  }

  function begin(e: PointerEvent) {
    if (closing || e.button !== 0 || pointers.size >= 2) return;
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      start = { x: e.clientX, y: e.clientY, time: e.timeStamp, outside: e.target === stage };
      moved = pinched = false;
    } else {
      pinched = true;
      lastTap = undefined;
    }
  }

  function move(e: PointerEvent) {
    if (!start || !pointers.has(e.pointerId)) return;
    const before = gesture(pointers);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const after = gesture(pointers);
    if (Math.hypot(after.x - start.x, after.y - start.y) > 8) moved = true;
    if (before.distance) zoom(scale * after.distance / before.distance, before.x, before.y);
    if (scale > 1) pan(x + after.x - before.x, y + after.y - before.y);
  }

  function end(e: PointerEvent) {
    if (!pointers.delete(e.pointerId) || pointers.size || !start || pinched) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (moved || Math.hypot(dx, dy) > 8) {
      lastTap = undefined;
      if (scale === 1 && slides.length > 1 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        select(index - Math.sign(dx));
      } else if (scale === 1 && dy > 90 && dy > Math.abs(dx) * 1.5) close();
    } else if (start.outside) {
      close();
    } else if (lastTap && e.timeStamp - lastTap.time < 350 &&
      Math.hypot(lastTap.x - e.clientX, lastTap.y - e.clientY) < 30) {
      zoom(scale > 1 ? 1 : 2.5, e.clientX, e.clientY);
      lastTap = undefined;
    } else lastTap = start;
  }

  function keydown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey || closing) return;
    if (e.key === 'Tab') {
      const buttons = dialog.querySelectorAll('button');
      const first = buttons[0], last = buttons[buttons.length - 1];
      if (e.shiftKey ? e.target !== first : e.target !== last) return;
      (e.shiftKey ? last : first).focus();
    } else if (e.key === '+' || e.key === '=') zoom(scale * 1.5);
    else if (e.key === '-') zoom(scale / 1.5);
    else if (e.key === '0') reset();
    else if (e.key.startsWith('Arrow')) {
      const horizontal = e.key === 'ArrowRight' || e.key === 'ArrowLeft';
      const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
      if (scale > 1) pan(x - (horizontal ? step * 60 : 0), y - (horizontal ? 0 : step * 60));
      else if (horizontal && slides.length > 1) select(index + step);
    } else return;
    e.preventDefault();
  }
</script>

<svelte:window on:resize={() => { if (slides.length) reset(); }} />

<dialog
  class="viewer" bind:this={dialog} class:closing aria-label="Image viewer" aria-describedby="viewer-help" aria-modal="true"
  on:cancel|preventDefault={close} on:keydown={keydown}
  on:pointerup={e => { if (e.target === dialog) close(); }}
>
  {#if slides.length}
    <p class="sr-only" id="viewer-help">Use plus and minus to zoom and zero to reset. Arrow keys pan when zoomed or switch gallery images at normal size. Escape closes the viewer.</p>
    <button class="close" aria-label="Close image viewer" on:click={close}>×</button>
    <div class="top" aria-live="polite" aria-atomic="true">
      {#if slides.length > 1}{index + 1} of {slides.length}{/if}
      <span class="sr-only">{slides[index].alt}</span>
    </div>
    <div
      role="presentation" class="stage" bind:this={stage} class:zoomed={scale > 1}
      on:pointerdown={begin} on:pointermove={move} on:pointerup={end}
      on:lostpointercapture={e => pointers.delete(e.pointerId)}
      on:wheel|nonpassive|preventDefault={e => zoom(scale * Math.exp(-e.deltaY * (e.deltaMode ? .05 : .002)), e.clientX, e.clientY)}
    >
      {#key index}
        <img bind:this={image} src={slides[index].src} alt={slides[index].alt}
          draggable="false" class:invisible={state !== 'ready'}
          style:transform={`translate(${x}px, ${y}px) scale(${scale})`}
          on:load={() => state = 'ready'} on:error={() => state = 'error'} />
      {/key}
      <span role="status" class="absolute pointer-events-none">
        {state === 'loading' ? 'Loading image…' : state === 'error' ? 'Image unavailable' : ''}
      </span>
    </div>
    <div class="controls">
      {#if slides.length > 1}
        <button aria-label="Previous image" on:click={() => select(index - 1)}>‹</button>
      {/if}
      <button aria-label="Zoom out" aria-disabled={scale === 1} on:click={() => zoom(scale / 1.5)}>−</button>
      <button class="reset" aria-label="Reset zoom" on:click={reset}>
        <span aria-live="polite">{Math.round(scale * 100)}%</span>
      </button>
      <button aria-label="Zoom in" aria-disabled={state !== 'ready' || scale === maxScale} on:click={() => zoom(scale * 1.5)}>+</button>
      {#if slides.length > 1}
        <button aria-label="Next image" on:click={() => select(index + 1)}>›</button>
      {/if}
    </div>
  {/if}
</dialog>

<style>
  :global(html:has(dialog[open].viewer)), :global(html:has(dialog[open].viewer) body) {
    overflow: hidden;
    overscroll-behavior: none;
  }
  dialog {
    position: fixed;
    inset: 0;
    margin: 0;
    width: 100%;
    height: 100%;
    height: 100dvh;
    max-width: none;
    max-height: none;
    padding: calc(6px + env(safe-area-inset-top)) calc(8px + env(safe-area-inset-right))
      calc(8px + env(safe-area-inset-bottom)) calc(8px + env(safe-area-inset-left));
    background: rgb(5 9 15 / 96%);
    color: #f4f7fb;
    overflow: hidden;
  }
  dialog::backdrop { background: transparent; }
  dialog[open] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 44px minmax(0, 1fr) 44px;
    gap: 6px;
    animation: reveal 150ms ease-out;
  }
  dialog.closing { animation: hide 150ms ease-in forwards; }
  @keyframes reveal { from { opacity: 0; } }
  @keyframes hide { to { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    dialog[open] { animation: none; }
  }
  .top, .controls, .stage { display: flex; align-items: center; justify-content: center; }
  .top, .controls { pointer-events: none; gap: clamp(4px, 2vw, 16px); font-variant-numeric: tabular-nums; }
  .top, .close { grid-area: 1 / 1; }
  .close { justify-self: end; }
  .stage { min-height: 0; position: relative; overflow: hidden; touch-action: none; user-select: none; }
  img { max-width: 100%; max-height: 100%; width: auto; height: auto; cursor: zoom-in; }
  .zoomed img { cursor: grab; }
  .zoomed:active img { cursor: grabbing; }
  button {
    pointer-events: auto;
    width: 44px;
    height: 44px;
    border-radius: 999px;
    background: #151f2c;
    border: 1px solid #415064;
    font-size: 1.75rem;
    line-height: 1;
    touch-action: manipulation;
  }
  .reset { width: 72px; font-size: 0.875rem; }
  button:hover, button:focus-visible { color: #67e8f9; border-color: currentColor; }
  button:focus-visible { outline: 2px solid #67e8f9; outline-offset: 2px; }
  button[aria-disabled="true"] { color: #94a3b8; }
</style>
