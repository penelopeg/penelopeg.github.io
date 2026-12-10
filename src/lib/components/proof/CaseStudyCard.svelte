<script>
  import { base } from '$lib/paths';
  import { tracks } from '$lib/data/tracks.js';

  /** A post from posts.js that has `caseStudy`. */
  /** @type {import('$lib/data/posts.js').Post} */
  export let post;
  /** 'stack': photo on top, for grids. 'wide': photo beside the text, for one card alone. */
  /** @type {'stack' | 'wide'} */
  export let variant = 'stack';
  /** Position in a list: varies the tilt of the photo. */
  export let i = 0;
  /** Heading level of the title, so it fits the page outline. */
  export let level = 3;

  $: cs = /** @type {import('$lib/data/posts.js').CaseStudy} */ (post.caseStudy);
  $: track = tracks[cs.track];
  $: tilt = [-1.5, 1.2, -0.8][i % 3];
</script>

<article class="file file--{variant}" style="--accent: {track.color}; --tilt: {tilt}deg">
  <span class="tab">Case file · {track.label}</span>
  <div class="sheet">
    <div class="photo">
      <span class="tape" class:tape--flip={i % 2 === 1} aria-hidden="true"></span>
      <img
        src="{base}{cs.image}"
        alt=""
        loading="lazy"
        decoding="async"
        style="object-position: {cs.imagePosition ?? 'center'}"
      />
      {#if cs.note}<span class="handwritten note" aria-hidden="true">{cs.note}</span>{/if}
    </div>

    <div class="text">
      <p class="meta">{cs.client} · {cs.year}</p>
      <svelte:element this={'h' + level} class="title">
        <a href="{base}/blog/{post.slug}">{post.title}</a>
      </svelte:element>
      {#if variant === 'wide'}<p class="desc">{post.description}</p>{/if}

      {#if cs.stats.length}
        <dl class="stats">
          {#each cs.stats as s (s.label)}
            <div>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          {/each}
        </dl>
      {/if}

      <span class="read" aria-hidden="true">Read the case study</span>
    </div>
  </div>
</article>

<style>
  /* A manila case file: coloured folder tab, paper sheet, a taped-on print */
  .file {
    position: relative;
    padding-top: 1.9rem;
    height: 100%;
  }

  .tab {
    position: absolute;
    top: 0;
    left: var(--spacing-6);
    z-index: 1;
    padding: 0.45rem 1rem 0.6rem;
    background: var(--accent);
    color: var(--paper);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border-radius: 6px 6px 0 0;
  }

  .sheet {
    position: relative;
    display: grid;
    gap: var(--spacing-6);
    height: 100%;
    padding: var(--spacing-6);
    background: var(--paper-card);
    background-image: var(--grain);
    border: 1px solid var(--line);
    border-top: 4px solid var(--accent);
    border-radius: 0 var(--border-radius-card) var(--border-radius-card) var(--border-radius-card);
    box-shadow: var(--shadow-card);
    transition: var(--transition-base);
  }

  .file:hover .sheet,
  .file:focus-within .sheet {
    transform: var(--lift-card-hover);
    box-shadow: var(--shadow-card-hover);
  }

  /* The photo is a print taped onto the sheet */
  .photo {
    position: relative;
    align-self: start;
    padding: 0.5rem 0.5rem 0.5rem;
    background: #fff;
    box-shadow: 0 1px 0 var(--line), 0 8px 18px -12px rgba(38, 33, 28, 0.5);
    transform: rotate(var(--tilt));
    transition: var(--transition-base);
  }

  .file:hover .photo,
  .file:focus-within .photo {
    transform: rotate(calc(var(--tilt) * -1));
  }

  .photo img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    filter: contrast(1.05) saturate(0.85);
  }

  .tape {
    top: -0.7rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-3deg);
  }
  .tape--flip {
    transform: rotate(3deg);
  }

  .note {
    position: absolute;
    right: -0.4rem;
    bottom: -1.1rem;
    padding: 0.1rem 0.5rem;
    background: var(--paper-card);
    font-size: 1.35rem;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-3);
  }

  .meta {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  .title {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.4rem;
    line-height: 1.2;
  }

  /* The whole card is the link target */
  .title a {
    color: var(--ink);
    text-decoration: none;
  }
  .title a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 3;
  }
  .title a:focus-visible {
    outline: none;
  }
  .file:focus-within .sheet {
    outline: 3px solid var(--cobalt);
    outline-offset: 4px;
  }

  .desc {
    margin: 0;
    color: var(--ink-soft);
  }

  /* Stats: big serif numbers with a highlighter swipe */
  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--spacing-4);
    margin: var(--spacing-2) 0 0;
    padding-top: var(--spacing-4);
    border-top: 1px dashed var(--line);
  }

  .stats div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    gap: var(--spacing-1);
  }

  dd {
    margin: 0;
    align-self: flex-start;
    font-family: var(--font-display);
    font-size: 1.5rem;
    line-height: 1.1;
    overflow-wrap: anywhere;
    background: linear-gradient(transparent 58%, color-mix(in srgb, var(--ochre-light) 85%, transparent) 58%);
    padding: 0 0.15rem;
  }

  dt {
    font-size: 0.78rem;
    line-height: 1.35;
    color: var(--ink-soft);
  }

  .read {
    margin-top: auto;
    padding-top: var(--spacing-2);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--terracotta);
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;
  }

  @media (min-width: 820px) {
    .file--wide .sheet {
      grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      gap: var(--spacing-12);
      padding: var(--spacing-8);
      align-items: center;
    }
    .file--wide .title {
      font-size: 1.9rem;
    }
    .file--wide dd {
      font-size: 2rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sheet,
    .photo {
      transition: none;
    }
    .file:hover .sheet,
    .file:focus-within .sheet {
      transform: none;
    }
    .file:hover .photo,
    .file:focus-within .photo {
      transform: rotate(var(--tilt));
    }
  }
</style>
