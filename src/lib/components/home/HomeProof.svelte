<script>
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import CaseStudyCard from '$lib/components/proof/CaseStudyCard.svelte';
  import Testimonials from '$lib/components/proof/Testimonials.svelte';
  import { caseStudyPerTrack } from '$lib/data/posts.js';
  import { testimonials } from '$lib/data/testimonials.js';

  /** Show the case files grid. Off on the homepage, where the switcher shows them. */
  export let cases = true;

  // Pick one quote per vertical first, so the wall covers all three
  const order = ['communities', 'leaders', 'spaces'];
  const firsts = order.map((t) => testimonials.find((q) => q.track === t)).filter(Boolean);
  const wall = [...firsts, ...testimonials.filter((q) => !firsts.includes(q))].slice(0, 3);
</script>

<!-- Proof: one case file per vertical, then what people say. Each block hides itself until it has content. -->
{#if cases && caseStudyPerTrack.length}
  <section class="cases" aria-labelledby="cases-title">
    <div class="container">
      <SectionHeading
        id="cases-title"
        eyebrow="Case files"
        title="What it looks like in real life."
        blurb="One story from each corner of the work: the problem, what we did and what changed."
      />
      <div class="case-grid">
        {#each caseStudyPerTrack as post, i (post.slug)}
          <CaseStudyCard {post} {i} />
        {/each}
      </div>
    </div>
  </section>
{/if}

{#if wall.length}
  <section class="voices" aria-labelledby="voices-title">
    <div class="container">
      <SectionHeading id="voices-title" eyebrow="In their words" title="What people say." />
      <Testimonials items={wall} />
    </div>
  </section>
{/if}

<style>
  .cases {
    padding: var(--spacing-16) 0 var(--spacing-24);
  }

  .case-grid {
    display: grid;
    gap: var(--spacing-12) var(--spacing-8);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
  }

  /* A board of pinned notes: olive, with paper grain */
  .voices {
    padding: var(--spacing-24) 0 var(--spacing-16);
    background-color: var(--olive);
    background-image: var(--grain);
    color: var(--paper);
  }

  .voices :global(.section-heading h2),
  .voices :global(.section-heading .eyebrow) {
    color: var(--paper);
  }
</style>
