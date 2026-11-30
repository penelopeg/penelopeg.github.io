<script>
  import { base } from '$lib/paths';
  import StrikeHero from '$lib/components/home/StrikeHero.svelte';
  import HomeSections from '$lib/components/home/HomeSections.svelte';

  /** Playful pinboard of everything that isn't "services". `tone` picks the card colour. */
  const stuff = [
    { href: '/trinketbox', title: 'Trinketbox', text: 'Small tools and curiosities.', note: 'poke around', tone: 'ochre' },
    { href: '/cv', title: 'CV', text: 'The tech and leadership track record.', note: 'the serious one', tone: 'paper' },
    { href: '/speaker', title: 'Speaker', text: 'Talks, TEDx and bio.', note: 'mic check', tone: 'cobalt' },
    { href: '/portfolio', title: 'Portfolio', text: 'All the work, in one place.', note: 'the full pile', tone: 'olive' },
    { href: 'https://instagram.com/lepsies_art', title: 'Art', text: 'Sketches and experiments on Instagram.', note: 'messy & proud', tone: 'paper' },
    { href: 'https://zez.am/lepsies', title: 'All links', text: 'Everything else, in one list.', note: 'rabbit hole ↓', tone: 'ochre' }
  ];

  /** @param {string} href */
  const isExternal = (href) => href.startsWith('http');
</script>

<svelte:head>
  <title>Personlab · Penélope Gonçalves</title>
  <meta
    name="description"
    content="Penélope Gonçalves' personal corner: experiments, Trinketbox, CV, art, fiction writing and other side projects."
  />
</svelte:head>

<StrikeHero />

<section class="corner" aria-labelledby="corner-title">
  <div class="container">
    <h2 id="corner-title">Poke <span class="serif-italic">around.</span></h2>
    <ul class="board">
      {#each stuff as c, i (c.href)}
        <li class="pin tone-{c.tone}" style="--tilt: {[-2, 1.5, -1, 2, -1.5, 1][i]}deg">
          <span class="tape" aria-hidden="true"></span>
          <a
            href={isExternal(c.href) ? c.href : `${base}${c.href}`}
            target={isExternal(c.href) ? '_blank' : undefined}
            rel={isExternal(c.href) ? 'noopener noreferrer' : undefined}
          >
            <span class="note handwritten" aria-hidden="true">{c.note}</span>
            <span class="name">{c.title}{isExternal(c.href) ? ' ↗' : ''}</span>
            {#if isExternal(c.href)}<span class="visually-hidden"> (opens in a new tab)</span>{/if}
            <span class="text">{c.text}</span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
</section>

<HomeSections notebook={false} />

<style>
  .corner {
    padding: var(--spacing-16) 0 var(--spacing-8);
  }
  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    margin: 0 0 var(--spacing-10, 2.5rem);
  }
  .board {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: var(--spacing-8);
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  }
  .pin {
    position: relative;
    transform: rotate(var(--tilt));
    transition: transform 0.25s var(--ease-out);
    border: 1px solid var(--line);
    box-shadow: var(--shadow-card);
    --fg: var(--ink);
    --fg-soft: var(--ink-soft);
    color: var(--fg);
  }
  .pin:hover,
  .pin:focus-within {
    transform: rotate(calc(var(--tilt) * -1)) translateY(-6px) scale(1.02);
    box-shadow: var(--shadow-card-hover);
  }
  @media (prefers-reduced-motion: reduce) {
    .pin,
    .pin:hover,
    .pin:focus-within {
      transform: none;
      transition: none;
    }
  }
  .tone-paper {
    background: var(--paper-card);
  }
  .tone-ochre {
    background: var(--ochre-light);
  }
  .tone-cobalt {
    background: var(--cobalt);
    --fg: var(--paper);
    --fg-soft: var(--paper);
  }
  .tone-olive {
    background: var(--olive);
    --fg: var(--paper);
    --fg-soft: var(--paper);
  }
  .pin .tape {
    top: -0.6rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-3deg);
  }
  a {
    display: grid;
    gap: var(--spacing-1);
    height: 100%;
    padding: var(--spacing-8) var(--spacing-6) var(--spacing-6);
    color: inherit;
    text-decoration: none;
  }
  .note {
    font-size: 1.4rem;
    line-height: 1;
    color: var(--fg);
    transform: rotate(-2deg);
    transform-origin: left;
  }
  .name {
    font-family: var(--font-display);
    font-size: 1.7rem;
    font-weight: 600;
  }
  .text {
    color: var(--fg-soft);
  }
</style>
