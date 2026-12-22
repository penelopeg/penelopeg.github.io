<script>
  /**
   * The "penélopebuilds [thing]" lockup: the wordmark plus a sticker with
   * what's being built (a vertical, a community, a project).
   */

  /** What's being built. Shown in lowercase. */
  export let thing = '';
  /** Sticker colour, e.g. var(--olive). Defaults to terracotta. */
  export let color = 'var(--terracotta)';
  /** @type {'sm' | 'md' | 'lg'} */
  export let size = 'md';
  /**
   * 'paper': on a light background (ink wordmark, filled sticker).
   * 'hero': on the terracotta header (paper wordmark, paper sticker with coloured text).
   * @type {'paper' | 'hero'}
   */
  export let on = 'paper';
  /** Small rotation of the sticker in degrees (keep within ±3). */
  export let tilt = -2;
  /** Makes the wordmark a link (the nav bar's home link). */
  export let href = '';
  /** Accessible name for that link. */
  export let hrefLabel = 'Penélope Builds, home';
</script>

<span
  class="builds builds--{size} builds--on-{on}"
  style="--accent: {color}; --tilt: {tilt}deg"
  role={thing ? 'img' : undefined}
  aria-label={thing ? `penélopebuilds ${thing}` : undefined}
>
  {#if href}
    <a class="word word--link" {href} aria-label={hrefLabel}>penélope<span class="light">builds</span></a>
  {:else}
    <span class="word" aria-hidden={thing ? 'true' : undefined}>penélope<span class="light">builds</span></span>
  {/if}
  {#if thing}<span class="sticker" aria-hidden="true">{thing}</span>{/if}
  <!-- Anything slotted after the sticker; give it class="sticker" for the same look -->
  <slot />
</span>

<style>
  .builds {
    --fs: 1.4rem;
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35em 0.4em;
    font-family: var(--font-display);
    font-size: var(--fs);
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .builds--sm {
    --fs: 1rem;
  }
  .builds--lg {
    --fs: clamp(1.9rem, 5vw, 3.2rem);
  }

  .word {
    font-weight: 700;
    color: var(--ink);
    white-space: nowrap;
  }

  .word--link {
    text-decoration: none;
  }
  .word--link:focus-visible {
    outline: 3px solid var(--cobalt);
    outline-offset: 4px;
    border-radius: 4px;
  }

  .light {
    font-weight: 400;
    color: var(--terracotta);
  }

  /* The thing: a pill sticker with a printed offset shadow, like the buttons */
  /* Also styles slotted stickers (e.g. the homepage switcher's tabs) */
  .builds :global(.sticker) {
    display: inline-block;
    padding: 0.22em 0.6em 0.28em;
    font-weight: 600;
    text-transform: lowercase;
    white-space: nowrap;
    background: var(--accent);
    color: var(--paper);
    border: 2px solid var(--ink);
    border-radius: var(--border-radius-sticker);
    box-shadow: 0.12em 0.12em 0 var(--ink);
    transform: rotate(var(--tilt));
  }

  .builds--sm :global(.sticker) {
    border-width: 1.5px;
  }

  /* On the terracotta header */
  .builds--on-hero .word {
    color: var(--on-hero);
  }
  /* Ochre-light only passes contrast as large text */
  .builds--on-hero .light {
    color: var(--on-hero);
  }
  .builds--on-hero.builds--lg .light {
    color: var(--on-hero-accent);
  }
  .builds--on-hero :global(.sticker) {
    background: var(--paper);
    color: var(--accent);
  }
</style>
