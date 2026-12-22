<script>
  import { onMount } from 'svelte';

  /**
   * Swaps the highlighted end of a sentence every few seconds.
   * All phrases share one grid cell, so the line keeps the height of the
   * longest one and nothing below jumps. Screen readers get every phrase
   * once, read as a list; the animated copies are hidden from them.
   * Pauses on hover/focus and when the tab is hidden; with reduced motion it
   * stays on the first phrase.
   */

  /** @type {{ text: string, color?: string }[]} */
  export let phrases = [];
  /** Milliseconds each phrase stays up. */
  export let interval = 3200;

  let active = 0;
  /** The phrase on its way out, so it leaves upwards while the rest wait below */
  let prev = -1;
  let paused = false;

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (paused || document.hidden) return;
      prev = active;
      active = (active + 1) % phrases.length;
    }, interval);
    return () => clearInterval(id);
  });

  // "a, b and c" for screen readers
  $: spoken = phrases
    .map((p) => p.text.replace(/\.$/, ''))
    .join(', ')
    .replace(/, ([^,]*)$/, ' and $1');
</script>

<span class="visually-hidden">{spoken}.</span>
<span
  class="rotator"
  aria-hidden="true"
  on:mouseenter={() => (paused = true)}
  on:mouseleave={() => (paused = false)}
>
  {#each phrases as p, i (p.text)}
    <span class="phrase" class:on={i === active}
      class:was={i === prev} style="--accent: {p.color ?? 'var(--terracotta)'}">{p.text}</span>
  {/each}
</span>

<style>
  .rotator {
    display: grid;
    justify-items: center;
  }

  /* A soft crossfade: the old phrase drifts up and blurs out while the new
     one rises in from just below, overlapping so there's no blank beat */
  .phrase {
    --ease: cubic-bezier(0.45, 0, 0.2, 1);
    grid-area: 1 / 1;
    color: var(--accent);
    opacity: 0;
    visibility: hidden;
    filter: blur(3px);
    transform: translateY(-0.2em);
    transition:
      opacity 0.45s var(--ease),
      transform 0.45s var(--ease),
      filter 0.45s var(--ease),
      visibility 0s 0.45s;
  }

  /* Waiting below, ready to rise in */
  .phrase:not(.on):not(.was) {
    transform: translateY(0.25em);
  }

  .phrase.on {
    opacity: 1;
    visibility: visible;
    filter: none;
    transform: none;
    transition:
      opacity 0.5s var(--ease) 0.15s,
      transform 0.55s var(--ease) 0.15s,
      filter 0.5s var(--ease) 0.15s,
      visibility 0s;
  }

  @media (prefers-reduced-motion: reduce) {
    .phrase,
    .phrase.on {
      transform: none;
      filter: none;
      transition: none;
    }
  }
</style>
