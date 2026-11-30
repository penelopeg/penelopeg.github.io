<script>
  import CaseCard from '$lib/components/CaseCard.svelte';
  import { BOOKING_URL } from '$lib/data/communitylab.js';
  import HeroPhoto from '$lib/components/HeroPhoto.svelte';
  import WorkCard from '$lib/components/WorkCard.svelte';
  import { casesFor } from '$lib/data/cases.js';
  import { worksFor } from '$lib/data/works.js';

  /** @type {'communities' | 'leaders' | 'spaces'} */
  export let track;
  export let title = '';
  export let italic = '';
  export let lead = '';
  export let seoTitle = '';
  export let seoDescription = '';
  /** @type {{ title: string, text: string }[]} */
  export let points = [];
  export let worksTitle = 'Selected';
  export let worksItalic = 'work.';
  /** @type {{ src: string, position?: string } | null} */
  export let photo = null;
  export let ctaLabel = 'Book a call';

  $: studies = casesFor(track);
  $: works = worksFor(track);
</script>

<svelte:head>
  <title>{seoTitle}</title>
  <meta name="description" content={seoDescription} />
  <meta property="og:title" content={seoTitle} />
  <meta property="og:description" content={seoDescription} />
  <meta name="twitter:title" content={seoTitle} />
  <meta name="twitter:description" content={seoDescription} />
</svelte:head>

<section class="ct-hero">
  {#if photo}<HeroPhoto src={photo.src} position={photo.position} />{/if}
  <div class="container">
    <h1>{title} <span class="serif-italic">{italic}</span></h1>
    <p class="lead">{lead}</p>
    <div class="hero-actions">
      <a class="button button-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
        >{ctaLabel} ↗<span class="visually-hidden"> (opens in a new tab)</span></a
      >
    </div>
  </div>
</section>

<section class="points" aria-label="What this looks like">
  <div class="container">
    <ul>
      {#each points as point (point.title)}
        <li>
          <h2>{point.title}</h2>
          <p>{point.text}</p>
        </li>
      {/each}
    </ul>
  </div>
</section>

{#if works.length}
  <section class="works" aria-labelledby="works-title">
    <div class="container">
      <h2 id="works-title">{worksTitle} <span class="serif-italic">{worksItalic}</span></h2>
      <div class="work-grid">
        {#each works as { work, color }, i (work.title)}
          <WorkCard {work} {i} accent={color} />
        {/each}
      </div>
    </div>
  </section>
{/if}

<slot />

{#if studies.length}
  <section class="cases" aria-labelledby="cases-title">
    <div class="container">
      <h2 id="cases-title">How it <span class="serif-italic">played out.</span></h2>
      <div class="case-list">
        {#each studies as study (study.id)}
          <CaseCard {study} />
        {/each}
      </div>
    </div>
  </section>
{/if}

<style>
  .points,
  .works,
  .cases {
    padding: var(--spacing-16) 0;
  }
  .points ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: var(--spacing-8);
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  }
  .points h2 {
    font-family: var(--font-display);
    font-size: 1.5rem;
    margin: 0 0 var(--spacing-2);
  }
  .points p {
    margin: 0;
    color: var(--ink-soft);
  }
  .cases {
    background: var(--paper-deep);
  }
  .work-grid {
    display: grid;
    gap: var(--spacing-12) var(--spacing-8);
    grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
  }

  .works h2,
  .cases h2 {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    margin: 0 0 var(--spacing-8);
  }
  .case-list {
    display: grid;
    gap: var(--spacing-8);
  }
</style>
