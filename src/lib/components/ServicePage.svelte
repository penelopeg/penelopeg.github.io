<script>
  import { BOOKING_URL } from '$lib/data/communitylab.js';
  import HeroPhoto from '$lib/components/HeroPhoto.svelte';
  import PhotoCut from '$lib/components/PhotoCut.svelte';
  import WorkCard from '$lib/components/WorkCard.svelte';
  import { worksFor } from '$lib/data/works.js';
  import ServiceProof from '$lib/components/proof/ServiceProof.svelte';
  import BuildsBadge from '$lib/components/brand/BuildsBadge.svelte';
  import { tracks } from '$lib/data/tracks.js';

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
  /** Optional photo cut that overlaps the hero's bottom edge, beside the points. */
  /** @type {{ src: string, alt?: string, shape?: 'arch' | 'circle' | 'pill' | 'zigzag' | 'torn', tilt?: number, position?: string, caption?: string } | null} */
  export let cut = null;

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
    <p class="hero-badge"><BuildsBadge thing={track} color={tracks[track].color} on="hero" /></p>
    <h1>{title} {italic}</h1>
    {#if lead}<p class="lead">{lead}</p>{/if}
  </div>
</section>

<section class="points" class:has-cut={cut} aria-label="What this looks like">
  <div class="container">
    {#if cut}
      <div class="points-cut">
        <PhotoCut {...cut} width="100%" />
      </div>
    {/if}
    <ul>
      {#each points as point (point.title)}
        <li>
          <h2>{point.title}</h2>
          <p>{point.text}</p>
        </li>
      {/each}
    </ul>
    <p class="points-cta">
      <a class="button button-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
        >{ctaLabel}<span class="visually-hidden"> (opens in a new tab)</span></a
      >
    </p>
  </div>
</section>

<ServiceProof {track} />

{#if works.length}
  <section class="works" aria-labelledby="works-title">
    <div class="container">
      <h2 id="works-title">{worksTitle} {worksItalic}</h2>
      <div class="work-grid">
        {#each works as { work, color }, i (work.title)}
          <WorkCard {work} {i} accent={color} />
        {/each}
      </div>
    </div>
  </section>
{/if}

<slot />

<style>
  .hero-badge {
    margin: 0 0 var(--spacing-6);
  }
  .points,
  .works {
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
  /* The cut sits on top of the hero's bottom edge */
  .points.has-cut {
    position: relative;
    z-index: 2;
  }
  .points.has-cut .container {
    display: grid;
    gap: var(--spacing-8);
  }
  .points-cut {
    justify-self: end;
    width: min(11rem, 45vw);
    margin: calc(var(--spacing-16) * -1 - var(--spacing-8)) var(--spacing-2) calc(var(--spacing-4) * -1) 0;
  }
  @media (min-width: 900px) {
    .points.has-cut .container {
      grid-template-columns: 1fr 15rem;
      column-gap: var(--spacing-12);
    }
    .points-cut {
      grid-column: 2;
      grid-row: 1 / span 2;
      align-self: start;
      width: 100%;
      margin: calc(var(--spacing-24) * -1 - var(--spacing-8)) 0 0;
    }
    .points.has-cut ul {
      grid-column: 1;
      grid-row: 1;
      grid-template-columns: 1fr;
      gap: var(--spacing-6);
    }
    .points.has-cut .points-cta {
      grid-column: 1;
      margin-top: var(--spacing-4);
    }
  }
  .points .points-cta {
    margin: var(--spacing-12) 0 0;
  }
  .points p {
    margin: 0;
    color: var(--ink-soft);
  }
  .work-grid {
    display: grid;
    gap: var(--spacing-12) var(--spacing-8);
    grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
  }

  .works h2 {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    margin: 0 0 var(--spacing-8);
  }
</style>
