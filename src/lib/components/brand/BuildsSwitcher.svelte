<script>
  import { base } from '$lib/paths';
  import { tick } from 'svelte';
  import BuildsBadge from './BuildsBadge.svelte';
  import PhotoCut from '$lib/components/PhotoCut.svelte';
  import CaseStudyCard from '$lib/components/proof/CaseStudyCard.svelte';
  import { tracks, trackKeys } from '$lib/data/tracks.js';
  import { caseStudiesFor } from '$lib/data/posts.js';

  /** Heading level for the panel titles. */
  export let level = 3;

  /** @type {import('$lib/data/tracks.js').Track} */
  let active = 'communities';
  /** @type {Record<string, HTMLButtonElement>} */
  const tabs = {};

  /** Arrow keys move between tabs (WAI-ARIA tabs pattern) */
  async function onKey(/** @type {KeyboardEvent} */ e) {
    const i = trackKeys.indexOf(active);
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % trackKeys.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + trackKeys.length) % trackKeys.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = trackKeys.length - 1;
    if (next < 0) return;
    e.preventDefault();
    active = trackKeys[next];
    await tick();
    tabs[active]?.focus();
  }
</script>

<!-- "penélopebuilds [communities | leaders | spaces]": the badge's sticker is a set of tabs -->
<div class="switcher" style="--accent: {tracks[active].color}">
  <BuildsBadge size="lg">
    <span class="tabs" role="tablist" aria-label="What I build">
      {#each trackKeys as key, i (key)}
        <button
          bind:this={tabs[key]}
          id="builds-tab-{key}"
          class="tab"
          class:sticker={active === key}
          style="--accent: {tracks[key].color}; --tilt: {[-2, 1.5, -1][i]}deg"
          role="tab"
          aria-selected={active === key}
          aria-controls="builds-panel-{key}"
          tabindex={active === key ? 0 : -1}
          on:click={() => (active = key)}
          on:keydown={onKey}>{tracks[key].label.toLowerCase()}</button
        >
      {/each}
    </span>
  </BuildsBadge>

  {#each trackKeys as key (key)}
    {@const t = tracks[key]}
    {@const cs = caseStudiesFor(key)[0]}
    <div
      id="builds-panel-{key}"
      class="panel"
      role="tabpanel"
      aria-labelledby="builds-tab-{key}"
      hidden={active !== key}
    >
      <div class="pitch">
        <div class="cut"><PhotoCut {...t.cut} width="100%" seed={trackKeys.indexOf(key) + 2} /></div>
        <div class="pitch-text">
          <svelte:element this={'h' + level} class="pitch-title">{t.pitch}</svelte:element>
          <a class="button" href="{base}{t.href}">{t.cta}</a>
        </div>
      </div>
      {#if cs}
        <div class="case"><CaseStudyCard post={cs} variant="wide" level={level + 1} /></div>
      {/if}
    </div>
  {/each}
</div>

<style>
  .switcher {
    display: grid;
    gap: var(--spacing-12);
  }

  .tabs {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.3em;
  }

  /* Inactive tabs: a dashed outline waiting to be stuck down */
  .tab {
    font: inherit;
    font-weight: 600;
    line-height: 1;
    padding: 0.22em 0.6em 0.28em;
    color: var(--ink-soft);
    background: transparent;
    border: 2px dashed color-mix(in srgb, var(--ink) 35%, transparent);
    border-radius: var(--border-radius-sticker);
    cursor: pointer;
    transition: var(--transition-fast);
  }

  .tab:hover {
    color: var(--ink);
    border-color: var(--ink);
    transform: rotate(var(--tilt));
  }

  .tab:focus-visible {
    outline: 3px solid var(--cobalt);
    outline-offset: 4px;
  }

  /* The selected tab is stuck down: BuildsBadge's sticker look */
  .tabs .tab.sticker,
  .tabs .tab.sticker:hover {
    color: var(--paper);
    background: var(--accent);
    border: 2px solid var(--ink);
    box-shadow: 0.12em 0.12em 0 var(--ink);
    transform: rotate(var(--tilt));
    cursor: default;
  }

  .pitch {
    display: grid;
    gap: var(--spacing-8);
    align-items: center;
  }

  .cut {
    width: min(12rem, 50vw);
    justify-self: center;
  }

  .pitch-title {
    margin: 0 0 var(--spacing-6);
    max-width: 22ch;
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3.6vw, 2.4rem);
    line-height: 1.15;
  }

  @media (min-width: 760px) {
    .pitch {
      grid-template-columns: 12rem 1fr;
      gap: var(--spacing-12);
    }
    .cut {
      width: 100%;
    }
  }

  .panel:not([hidden]) {
    display: grid;
    gap: var(--spacing-12);
    animation: settle 0.35s var(--ease-out);
  }

  @keyframes settle {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .panel:not([hidden]) {
      animation: none;
    }
    .tab:hover {
      transform: none;
    }
  }
</style>
