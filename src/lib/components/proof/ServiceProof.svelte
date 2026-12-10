<script>
  import CaseStudyCard from './CaseStudyCard.svelte';
  import Testimonials from './Testimonials.svelte';
  import { caseStudiesFor } from '$lib/data/posts.js';
  import { testimonialsFor } from '$lib/data/testimonials.js';

  /** @type {import('$lib/data/tracks.js').Track} */
  export let track;

  $: cases = caseStudiesFor(track);
  $: quotes = testimonialsFor(track);
</script>

<!-- A service page's proof: its case studies, then quotes from that vertical. Hidden until there is content. -->
{#if cases.length || quotes.length}
  <section class="proof" aria-labelledby="proof-{track}">
    <div class="container">
      {#if cases.length}
        <h2 id="proof-{track}">{cases.length > 1 ? 'Case files.' : 'The case file.'}</h2>
        <div class="cases">
          {#each cases as post, i (post.slug)}
            <CaseStudyCard {post} {i} variant={i === 0 ? 'wide' : 'stack'} />
          {/each}
        </div>
      {:else}
        <h2 id="proof-{track}">What people say.</h2>
      {/if}
      {#if cases.length && quotes.length}
        <h3 class="voices-title">What people say.</h3>
      {/if}
      <Testimonials items={quotes} />
    </div>
  </section>
{/if}

<style>
  .proof {
    padding: var(--spacing-16) 0 var(--spacing-8);
    background-color: var(--paper-deep);
    background-image: var(--grain);
  }

  h2,
  .voices-title {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    margin: 0 0 var(--spacing-8);
  }

  .voices-title {
    margin-top: var(--spacing-16);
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
