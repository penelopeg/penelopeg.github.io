<script>
  import { base } from '$lib/paths';
  import BuildsPicker from './BuildsPicker.svelte';
  import PhotoCut from '$lib/components/PhotoCut.svelte';
  import CaseStudyCard from '$lib/components/proof/CaseStudyCard.svelte';
  import { tracks, trackKeys } from '$lib/data/tracks.js';
  import { caseStudiesFor } from '$lib/data/posts.js';

  /** Heading level for the panel titles. */
  export let level = 3;

  /** @type {import('$lib/data/tracks.js').Track} */
  let active = 'communities';
</script>

<!-- "penélopebuilds [communities ▾]": pick a vertical from the badge's dropdown -->
<div class="switcher">
  <BuildsPicker bind:value={active} size="lg" />
  <p class="visually-hidden" aria-live="polite">Showing {active}</p>

  {#each trackKeys as key (key)}
    {@const t = tracks[key]}
    {@const cs = caseStudiesFor(key)[0]}
    <div
      id="builds-panel-{key}"
      class="panel"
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
  }
</style>
