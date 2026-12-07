<script>
  import { base } from '$lib/paths';
  import { credits } from '$lib/data/credits.js';

  /** Internal links get the base path; outside ones open in a new tab. */
  const isExternal = (href) => /^https?:/.test(href);
</script>

<svelte:head>
  <title>Photo and video credits · Penélope Gonçalves</title>
  <meta
    name="description"
    content="The photographers, studios and channels behind the photos and videos on Penélope Gonçalves's website."
  />
</svelte:head>

<section class="ct-hero">
  <div class="container">
    <h1>Credits</h1>
    <p class="lead">The people behind the lens. Most of the good photos here aren't mine.</p>
  </div>
</section>

<section class="credits">
  <div class="container">
    <ul class="credit-list">
      {#each credits as credit (credit.name)}
        <li class="credit">
          <header class="credit-head">
            <p class="eyebrow">{credit.kind}</p>
            <h2>
              {#if credit.url}
                <a href={credit.url} target="_blank" rel="noopener noreferrer"
                  >{credit.name}<span class="visually-hidden"> (opens in a new tab)</span></a
                >
              {:else}
                {credit.name}
              {/if}
            </h2>
            {#if credit.handle}<p class="handle">{credit.handle}</p>{/if}
          </header>

          {#if credit.items.some((item) => item.src)}
            <ul class="thumbs" aria-label="Photos by {credit.name}">
              {#each credit.items.filter((item) => item.src) as item, i (item.src)}
                <li class="thumb" style="--tilt: {i % 2 ? 1.5 : -1.5}deg">
                  <span class="tape" aria-hidden="true"></span>
                  <img src="{base}{item.src}" alt={item.title} loading="lazy" decoding="async" />
                  {#if item.where}<span class="where">{item.where}</span>{/if}
                </li>
              {/each}
            </ul>
          {/if}

          {#if credit.items.some((item) => !item.src)}
            <ul class="pieces">
              {#each credit.items.filter((item) => !item.src) as item (item.title)}
                <li>
                  {#if item.href && isExternal(item.href)}
                    <a href={item.href} target="_blank" rel="noopener noreferrer"
                      >{item.title}<span class="visually-hidden"> (opens in a new tab)</span></a
                    >
                  {:else if item.href}
                    <a href="{base}{item.href}">{item.title}</a>
                  {:else}
                    {item.title}
                  {/if}
                  {#if item.where}<span class="where">· {item.where}</span>{/if}
                </li>
              {/each}
            </ul>
          {/if}
        </li>
      {/each}
    </ul>

    <p class="note">
      Took a photo that's on here and want it credited differently, or taken down?
      <a href="{base}/about">Get in touch</a>.
    </p>
  </div>
</section>

<style>
  .credits {
    padding: var(--spacing-16) 0 var(--spacing-24);
  }

  .credit-list {
    display: grid;
    gap: var(--spacing-12);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .credit {
    padding-bottom: var(--spacing-12);
    border-bottom: 1px solid var(--line);
  }

  .credit-head .eyebrow {
    margin: 0;
  }

  .credit-head h2 {
    margin: var(--spacing-1) 0 0;
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    line-height: 1.1;
  }

  .credit-head h2 a {
    text-decoration-thickness: 2px;
    text-underline-offset: 5px;
  }

  .credit-head h2 a:hover {
    color: var(--terracotta);
  }

  .handle {
    margin: var(--spacing-1) 0 0;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--ink-soft);
  }

  /* Taped-up thumbnails, same feel as the work cards */
  .thumbs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
    gap: var(--spacing-8) var(--spacing-6);
    margin: var(--spacing-8) 0 0;
    padding: 0;
    list-style: none;
  }

  .thumb {
    position: relative;
    padding: 0.5rem 0.5rem 0.4rem;
    background: var(--paper-card);
    border: 1px solid var(--line);
    box-shadow: var(--shadow-card);
    transform: rotate(var(--tilt));
  }

  .thumb .tape {
    top: -0.6rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-3deg);
  }

  .thumb img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .thumb .where {
    display: block;
    padding-top: var(--spacing-2);
  }

  .where {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--ink-soft);
  }

  .pieces {
    margin: var(--spacing-6) 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: var(--spacing-2);
  }

  .pieces a {
    color: var(--terracotta);
    font-weight: 600;
    text-underline-offset: 3px;
  }

  .note {
    margin: var(--spacing-12) 0 0;
    color: var(--ink-soft);
  }

  .note a {
    color: var(--terracotta);
  }

  @media (prefers-reduced-motion: reduce) {
    .thumb {
      transform: none;
    }
  }
</style>
