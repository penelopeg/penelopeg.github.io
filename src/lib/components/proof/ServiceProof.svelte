<script>
  import CaseStudyCard from './CaseStudyCard.svelte';
  import { caseStudiesFor } from '$lib/data/posts.js';
  import { tracks } from '$lib/data/tracks.js';

  /** @type {import('$lib/data/tracks.js').Track} */
  export let track;

  $: cases = caseStudiesFor(track);
</script>

<!-- A service page's case studies. Hidden until there is one. -->
{#if cases.length}
  <section class="proof" aria-labelledby="proof-{track}">
    <div class="container">
      <h2 id="proof-{track}">{tracks[track]?.proofTitle ?? (cases.length > 1 ? 'Case files.' : 'The case file.')}</h2>
      <div class="cases">
        {#each cases as post, i (post.slug)}
          <CaseStudyCard {post} {i} variant={i === 0 ? 'wide' : 'stack'} />
        {/each}
      </div>
    </div>
  </section>
{/if}

<style>
  .proof {
    padding: var(--spacing-16) 0;
    background-color: var(--paper-deep);
    background-image: var(--grain);
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    margin: 0 0 var(--spacing-8);
  }

  .cases {
    display: grid;
    gap: var(--spacing-12) var(--spacing-8);
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
  }

  /* The first case file runs full width */
  .cases > :global(:first-child) {
    grid-column: 1 / -1;
  }
</style>
