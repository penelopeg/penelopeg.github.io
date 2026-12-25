<script>
  import { base } from '$lib/paths';
  import { tracks } from '$lib/data/tracks.js';

  /** @type {import('$lib/data/testimonials.js').Testimonial} */
  export let testimonial;
  /** Position in a list: sets the tilt and tape so notes on one wall differ. */
  export let i = 0;
  /** Bigger type, no tilt: a pull-quote inside a case study. */
  export let large = false;

  const tilts = [-1.2, 0.8, -0.6, 1.4];
  $: tilt = large ? 0 : tilts[i % tilts.length];
  $: accent = tracks[testimonial.track]?.color ?? 'var(--terracotta)';
</script>

<figure class="note" class:large style="--tilt: {tilt}deg; --accent: {accent}">
  <span class="tape tape--solid" class:tape--flip={i % 2 === 1} aria-hidden="true"></span>
  <span class="mark" aria-hidden="true">“</span>
  <blockquote>
    <p>{testimonial.quote}</p>
  </blockquote>
  <figcaption>
    {#if testimonial.photo}
      <img src="{base}{testimonial.photo}" alt="" width="48" height="48" loading="lazy" decoding="async" />
    {:else}
      <span class="initial" aria-hidden="true">{testimonial.name.charAt(0)}</span>
    {/if}
    <span class="who">
      <strong>{testimonial.name}</strong>
      <span class="role">{testimonial.role}</span>
    </span>
  </figcaption>
  {#if testimonial.note}<span class="handwritten margin" aria-hidden="true">{testimonial.note}</span>{/if}
</figure>

<style>
  /* A note pinned to the wall: paper card, tape, a big coral quote mark */
  .note {
    position: relative;
    margin: 0;
    padding: var(--spacing-8) var(--spacing-6) var(--spacing-6);
    background: var(--paper-card);
    background-image: var(--grain);
    border: 1px solid var(--line);
    border-top: 4px solid var(--accent);
    border-radius: var(--border-radius-card);
    box-shadow: var(--shadow-card);
    color: var(--ink);
    transform: rotate(var(--tilt));
    transition: var(--transition-base);
  }

  .note:hover {
    transform: rotate(calc(var(--tilt) * -0.5)) var(--lift-hover);
    box-shadow: var(--shadow-card-hover);
  }

  .tape {
    top: -0.75rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-2deg);
  }
  .tape--flip {
    left: auto;
    right: 1.5rem;
    margin: 0;
    transform: rotate(3deg);
  }

  .mark {
    position: absolute;
    top: -0.1rem;
    left: var(--spacing-4);
    font-family: var(--font-display);
    font-size: 4.5rem;
    line-height: 1;
    color: var(--coral);
    pointer-events: none;
  }

  blockquote {
    margin: var(--spacing-4) 0 var(--spacing-6);
    padding: 0;
    border: 0;
    background: none;
  }

  blockquote p {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.15rem;
    line-height: 1.45;
    color: var(--ink);
  }

  figcaption {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    padding-top: var(--spacing-4);
    border-top: 1px dashed var(--line);
  }

  /* Client photo, or their initial when there's none: a round cut with a ring in the vertical's colour */
  img,
  .initial {
    flex: none;
    width: 3rem;
    height: 3rem;
    border-radius: 999px;
    box-shadow: 0 0 0 2px var(--paper-card), 0 0 0 4px var(--accent);
  }

  img {
    object-fit: cover;
    filter: contrast(1.05) saturate(0.9);
  }

  .initial {
    display: grid;
    place-items: center;
    background: var(--accent);
    color: var(--paper);
    font-family: var(--font-display);
    font-size: 1.2rem;
  }

  .who {
    display: grid;
    gap: 0.1rem;
    line-height: 1.3;
  }

  .role {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.04em;
    color: var(--ink-soft);
  }

  .margin {
    position: absolute;
    right: var(--spacing-4);
    bottom: calc(var(--spacing-4) * -1);
    font-size: 1.4rem;
  }

  /* Pull-quote version inside a case study */
  .large {
    padding: var(--spacing-12) var(--spacing-8) var(--spacing-8);
  }
  .large .mark {
    font-size: 6rem;
    left: var(--spacing-6);
  }
  .large blockquote p {
    font-size: clamp(1.3rem, 2.6vw, 1.65rem);
    line-height: 1.4;
  }

  @media (prefers-reduced-motion: reduce) {
    .note,
    .note:hover {
      transform: rotate(var(--tilt));
      transition: none;
    }
  }
</style>
