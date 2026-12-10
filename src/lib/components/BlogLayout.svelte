<script>
  import { base } from '$lib/paths';
  import { page } from '$app/state';
  import { posts } from '$lib/data/posts.js';
  import { tracks } from '$lib/data/tracks.js';
  import { testimonialById } from '$lib/data/testimonials.js';
  import { BOOKING_URL } from '$lib/data/communitylab.js';
  import HeroPhoto from '$lib/components/HeroPhoto.svelte';
  import PhotoCut from '$lib/components/PhotoCut.svelte';
  import TestimonialNote from '$lib/components/proof/TestimonialNote.svelte';

  export let title = '';
  export let subtitle = '';
  export let date = '';
  export let description = '';
  export let tags = [];

  $: slug = page.url.pathname.split('/').filter(Boolean).pop();
  $: currentIndex = posts.findIndex((p) => p.slug === slug);
  $: prev = currentIndex > 0 ? posts[currentIndex - 1] : null;
  $: next = currentIndex >= 0 && currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  // Case studies get the case-file header, a pull-quote and a call to action
  $: cs = posts[currentIndex]?.caseStudy;
  $: track = cs ? tracks[cs.track] : null;
  $: quote = cs ? testimonialById(cs.testimonial) : undefined;
</script>

{#if cs && track}
  <div class="ct-hero case-hero" style="--accent: {track.color}">
    <HeroPhoto src={cs.image} position={cs.imagePosition ?? 'center'} />
    <div class="container">
      <p class="eyebrow case-eyebrow">Case study · <a href="{base}{track.href}">{track.label}</a></p>
      <h1>{title}</h1>
      {#if subtitle || description}<p class="lead">{subtitle || description}</p>{/if}
    </div>
  </div>

  <section class="case-sheet-wrap" aria-label="Case at a glance">
    <div class="container">
      <div class="case-sheet" style="--accent: {track.color}">
        <span class="tape" aria-hidden="true"></span>
        <dl class="facts">
          <div><dt>Client</dt><dd>{cs.client}</dd></div>
          <div><dt>When</dt><dd>{cs.year}</dd></div>
          <div><dt>My role</dt><dd>{cs.role}</dd></div>
          <div><dt>Format</dt><dd>{cs.format}</dd></div>
        </dl>
        {#if cs.stats.length}
          <dl class="case-stats">
            {#each cs.stats as s (s.label)}
              <div><dt>{s.label}</dt><dd>{s.value}</dd></div>
            {/each}
          </dl>
        {/if}
      </div>
      <div class="case-cut">
        <PhotoCut src={cs.image} alt={cs.imageAlt ?? ''} shape="arch" tilt={2} width="100%" position={cs.imagePosition ?? 'center'} caption={cs.note ?? ''} />
      </div>
    </div>
  </section>
{:else}
  <div class="post-hero ct-hero ct-hero--dark ct-hero--dark-context">
    <div class="container">
      <h1>{title}</h1>
      {#if subtitle}<p class="post-hero-subtitle">{subtitle}</p>{/if}
    </div>
  </div>
{/if}

<div class="blog-post">
  <div class="container">
    <a href="{base}/blog" class="back-link">← Back to blog</a>

    <article class="post-content" class:case={cs}>
      {#if !cs}
      <header class="post-header">
        {#if date}
          <time class="post-date">{date}</time>
        {/if}
        {#if description}
          <p class="post-description">{description}</p>
        {/if}
        {#if tags.length > 0}
          <div class="post-tags">
            {#each tags as tag}
              <span class="tag">{tag}</span>
            {/each}
          </div>
        {/if}
      </header>
      {/if}

      <div class="prose">
        <slot />
      </div>

      {#if cs && track}
        {#if quote}
          <div class="case-quote">
            <TestimonialNote testimonial={quote} large />
          </div>
        {/if}
        <aside class="case-cta" aria-label="Work together">
          <p class="handwritten case-cta-note" aria-hidden="true">your turn?</p>
          <h2>Want something like this for your {cs.track === 'spaces' ? 'space' : cs.track === 'leaders' ? 'leaders' : 'community'}?</h2>
          <div class="case-cta-actions">
            <a class="button button-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
              >Book a call<span class="visually-hidden"> (opens in a new tab)</span></a
            >
            <a class="button button-ghost" href="{base}{track.href}">More on {track.label}</a>
          </div>
        </aside>
      {/if}

      <!-- Blog navigation: horizontal MP3 player -->
      <nav class="mp3-player" aria-label="Blog post navigation">
        <div class="mp3-brand" aria-hidden="true">penélope fm</div>
        <div class="mp3-screen">
          <div class="screen-header">
            <span class="screen-label">&#9835; Now Playing</span>
            <span class="screen-track">{currentIndex + 1}/{posts.length}</span>
          </div>
          <div class="screen-title">{title}</div>
          <div class="progress-bar"><div class="progress-fill"></div></div>
        </div>
        <div class="mp3-controls">
          <a
            href={prev ? `${base}/blog/${prev.slug}` : '#'}
            class="ctl"
            class:disabled={!prev}
            aria-label={prev ? `Previous: ${prev.title}` : 'No previous post'}
          >
            <svg width="14" height="12" viewBox="0 0 14 12" fill="currentColor" aria-hidden="true">
              <rect x="0" y="1" width="2" height="10"/><polygon points="14,1 4,6 14,11"/>
            </svg>
          </a>
          <a href="{base}/blog" class="ctl ctl-main" aria-label="Back to all posts">
            <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor" aria-hidden="true">
              <polygon points="0,0 6,7 0,14"/><rect x="9" y="0" width="3" height="14"/><rect x="13" y="0" width="3" height="14"/>
            </svg>
          </a>
          <a
            href={next ? `${base}/blog/${next.slug}` : '#'}
            class="ctl"
            class:disabled={!next}
            aria-label={next ? `Next: ${next.title}` : 'No next post'}
          >
            <svg width="14" height="12" viewBox="0 0 14 12" fill="currentColor" aria-hidden="true">
              <polygon points="0,1 10,6 0,11"/><rect x="12" y="1" width="2" height="10"/>
            </svg>
          </a>
        </div>
      </nav>
    </article>
  </div>
</div>

<style>
  .post-hero {
    padding: var(--spacing-12) 0;
    text-align: center;
  }
  .post-hero h1 {
    font-size: clamp(1.75rem, 5vw, 2.75rem);
    line-height: 1.15;
    color: white;
    margin: 0 auto;
    max-width: 48rem;
  }
  .post-hero-subtitle {
    font-size: 1.15rem;
    color: rgba(255,255,255,0.75);
    font-style: italic;
    margin-top: var(--spacing-3);
    margin-bottom: 0;
  }

  .blog-post {
    padding: var(--spacing-8) 0 var(--spacing-16);
    min-height: 60vh;
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2);
    color: var(--color-primary);
    text-decoration: none;
    font-weight: 600;
    margin-bottom: var(--spacing-8);
    padding: var(--spacing-2) var(--spacing-4);
    border: 2px solid var(--color-primary);
    border-radius: var(--border-radius-sticker);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    transition: all 0.2s ease;
    font-size: 0.9rem;
  }

  .back-link:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
  }

  .post-content {
    max-width: 48rem;
    margin: 0 auto;
  }

  .post-header {
    margin-bottom: var(--spacing-8);
    padding-bottom: var(--spacing-6);
    border-bottom: 2px solid var(--color-primary);
  }

  .post-header h1 {
    display: none;
  }

  .post-subtitle {
    font-size: 1.25rem;
    color: var(--color-primary);
    font-weight: 600;
    line-height: 1.4;
    margin-bottom: var(--spacing-4);
    font-style: italic;
  }

  .post-date {
    display: block;
    color: var(--color-text-light);
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: var(--spacing-4);
  }

  .post-description {
    font-size: 1.125rem;
    color: var(--color-text-light);
    line-height: 1.6;
    margin-bottom: var(--spacing-6);
  }

  .post-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-2);
  }

  .tag {
    padding: var(--spacing-1) var(--spacing-3);
    background: var(--color-primary);
    color: white;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    border: 2px solid rgba(0,0,0,0.4);
    border-radius: 0;
    box-shadow: 2px 2px 0 rgba(0,0,0,0.20);
  }

  .tag:nth-child(odd) {
    transform: rotate(-1.5deg);
  }

  .tag:nth-child(even) {
    transform: rotate(1.5deg);
  }

  .tag:nth-child(3n) {
    transform: rotate(0.5deg);
  }

  /* Prose Styles */
  .prose {
    color: var(--color-text);
    line-height: 1.8;
  }

  .prose :global(h2) {
    font-size: 2rem;
    margin-top: var(--spacing-12);
    margin-bottom: var(--spacing-4);
    color: var(--color-text);
    position: relative;
    padding-bottom: var(--spacing-2);
  }

  .prose :global(h2::after) {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 3rem;
    height: 4px;
    background: var(--color-primary);
    border-radius: 4px;
  }

  .prose :global(h3) {
    font-size: 1.5rem;
    margin-top: var(--spacing-8);
    margin-bottom: var(--spacing-4);
    color: var(--color-text);
  }

  .prose :global(h4) {
    font-size: 1.25rem;
    margin-top: var(--spacing-6);
    margin-bottom: var(--spacing-3);
    color: var(--color-text);
  }

  .prose :global(p) {
    margin-bottom: var(--spacing-6);
  }

  .prose :global(a) {
    color: var(--color-primary);
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 2px;
    transition: color 0.2s ease;
  }

  .prose :global(a:hover) {
    color: var(--color-secondary);
  }

  .prose :global(ul),
  .prose :global(ol) {
    margin-bottom: var(--spacing-6);
    padding-left: var(--spacing-8);
  }

  .prose :global(li) {
    margin-bottom: var(--spacing-2);
  }

  .prose :global(blockquote) {
    margin: var(--spacing-8) 0;
    font-style: normal;
    color: var(--ink);
    background: none;
    padding: var(--spacing-6) 0;
    border: 0;
    border-block: 2px solid var(--ink);
    border-radius: 0;
    box-shadow: none;
    font-family: var(--font-display);
    font-size: 1.2rem;
    line-height: 1.6;
  }

  .prose :global(blockquote p:last-child) {
    margin-bottom: 0;
  }

  /* Image credit line that follows an image */
  .prose :global(img + p) {
    margin: calc(-1 * var(--spacing-4)) 0 var(--spacing-8);
    text-align: center;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--ink-soft);
  }

  .prose :global(img + p em) {
    font-style: normal;
  }

  .prose :global(code) {
    background: rgba(0, 0, 0, 0.05);
    padding: 0.125rem 0.375rem;
    border-radius: 6px;
    font-family: 'Courier New', monospace;
    font-size: 0.875em;
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  .prose :global(pre) {
    background: rgba(0, 0, 0, 0.9);
    color: #f8f8f2;
    padding: var(--spacing-6);
    margin: var(--spacing-6) 0;
    overflow-x: auto;
    border-radius: 16px;
    border: 3px solid rgba(0, 0, 0, 0.8);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }

  .prose :global(pre code) {
    background: none;
    padding: 0;
    border: none;
    color: inherit;
  }

  .prose :global(img) {
    max-width: 100%;
    height: auto;
    margin: var(--spacing-8) 0;
    border: 2px solid var(--ink);
    border-radius: 8px;
    box-shadow: var(--shadow-sticker);
  }

  /* Image size classes */
  .prose :global(.img-small) {
    max-width: 300px;
  }

  .prose :global(.img-medium) {
    max-width: 500px;
  }

  .prose :global(.img-large) {
    max-width: 700px;
  }

  .prose :global(.img-full) {
    max-width: 100%;
  }

  .prose :global(hr) {
    border: none;
    border-top: 2px solid var(--color-primary);
    margin: var(--spacing-12) 0;
    border-radius: 2px;
    opacity: 0.5;
  }

  @media (max-width: 640px) {
    .post-header h1 {
      font-size: 2rem;
    }

    .prose :global(h2) {
      font-size: 1.5rem;
    }

    .prose :global(h3) {
      font-size: 1.25rem;
    }
  }

  .video-wrapper {
    position: relative;
    padding-bottom: 56.25%; /* 16:9 aspect ratio */
    height: 0;
    overflow: hidden;
    margin: var(--spacing-8) 0;
    border-radius: 16px;
    border: 5px solid white;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
  }

  .video-wrapper iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 12px;
  }

  /* Large video that breaks out of content width */
  .prose :global(.video-wrapper-large) {
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
    margin: var(--spacing-12) calc(-1 * var(--spacing-8));
    border-radius: 16px;
    border: 5px solid white;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08);
  }

  .prose :global(.video-wrapper-large iframe) {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 12px;
  }

  /* Centering utilities */
  .prose :global(.center-text) {
    text-align: center;
  }

  .prose :global(.center-image) {
    display: block;
    margin-left: auto;
    margin-right: auto;
  }

  .prose :global(.center) {
    text-align: center;
  }

  @media (max-width: 768px) {
    .prose :global(.video-wrapper-large) {
      margin-left: 0;
      margin-right: 0;
    }
  }

  /* Blog navigation: horizontal MP3 player */
  .mp3-player {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    max-width: 22rem;
    margin: var(--spacing-12) auto 0;
    padding: 1.25rem 0.75rem 0.75rem;
    background: var(--slate);
    border: 2px solid var(--ink);
    border-radius: 18px;
    box-shadow: var(--shadow-sticker);
  }

  .mp3-brand {
    position: absolute;
    top: 0.3rem;
    left: 0.75rem;
    font-family: var(--font-mono);
    font-size: 0.5rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ochre-light);
  }

  .mp3-screen {
    flex: 1;
    min-width: 0;
    padding: 0.4rem 0.6rem;
    background: #b9d3c3;
    border: 2px solid var(--ink);
    border-radius: 6px;
    color: #14301f;
    font-family: var(--font-mono);
  }

  .screen-header {
    display: flex;
    justify-content: space-between;
    font-size: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .screen-title {
    margin: 0.3rem 0 0.4rem;
    font-size: 0.65rem;
    font-weight: 700;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .progress-bar {
    height: 3px;
    background: rgba(20, 48, 31, 0.25);
  }

  .progress-fill {
    width: 37%;
    height: 100%;
    background: #14301f;
    animation: progress-pulse 3s ease-in-out infinite;
  }

  @keyframes progress-pulse {
    0%, 100% { width: 30%; }
    50% { width: 45%; }
  }

  .mp3-controls {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .ctl {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    background: var(--paper);
    color: var(--ink);
    border: 2px solid var(--ink);
    text-decoration: none;
    transition: transform 0.15s ease;
  }

  .ctl-main {
    width: 2.6rem;
    height: 2.6rem;
    background: var(--ochre);
  }

  .ctl:hover:not(.disabled) {
    transform: translateY(-2px);
  }

  .ctl:focus-visible {
    outline: 3px solid var(--cobalt);
    outline-offset: 2px;
  }

  .ctl.disabled {
    opacity: 0.4;
    pointer-events: none;
  }

  @media (max-width: 520px) {
    .mp3-player {
      flex-direction: column;
      align-items: stretch;
    }
    .mp3-controls {
      justify-content: center;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .progress-fill {
      animation: none;
    }
    .ctl {
      transition: none;
    }
  }

  /* Hero: plain paper instead of the dark slate band */
  .post-hero.ct-hero.ct-hero--dark {
    background: var(--paper);
    color: var(--ink);
    border-bottom: 1px solid var(--line);
  }
  .post-hero.ct-hero--dark h1 {
    color: var(--ink);
  }
  .post-hero .post-hero-subtitle {
    color: var(--ink-soft);
    font-style: normal;
  }
  /* ── Case study ─────────────────────────────────────── */
  .case-hero {
    padding: var(--spacing-16) 0 calc(var(--spacing-24) + var(--spacing-8));
  }
  .case-hero h1 {
    max-width: 22ch;
    margin: var(--spacing-4) 0;
    font-size: clamp(2.1rem, 5vw, 3.6rem);
    line-height: 1.05;
  }
  .case-hero .lead {
    max-width: 40rem;
    font-size: 1.2rem;
    margin: 0;
  }
  .case-eyebrow a {
    color: inherit;
    text-underline-offset: 3px;
  }

  /* The "case at a glance" sheet overlaps the bottom of the hero */
  .case-sheet-wrap {
    position: relative;
    z-index: 2;
    margin-top: calc(var(--spacing-24) * -1);
  }
  .case-sheet-wrap .container {
    display: grid;
    gap: var(--spacing-8);
    align-items: start;
  }
  @media (min-width: 900px) {
    .case-sheet-wrap .container {
      grid-template-columns: minmax(0, 1fr) 14rem;
      column-gap: var(--spacing-12);
    }
  }

  .case-sheet {
    position: relative;
    display: grid;
    gap: var(--spacing-6);
    padding: var(--spacing-8);
    background: var(--paper-card);
    background-image: var(--grain);
    border: 1px solid var(--line);
    border-top: 4px solid var(--accent);
    border-radius: var(--border-radius-card);
    box-shadow: var(--shadow-card);
  }
  .case-sheet .tape {
    top: -0.7rem;
    left: var(--spacing-8);
    transform: rotate(-3deg);
  }

  .facts,
  .case-stats {
    display: grid;
    gap: var(--spacing-4) var(--spacing-6);
    margin: 0;
  }
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .case-stats {
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    padding-top: var(--spacing-6);
    border-top: 1px dashed var(--line);
  }
  @media (min-width: 700px) {
    .facts {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  .facts div,
  .case-stats div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    gap: var(--spacing-1);
  }
  .facts dt {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }
  .facts dd {
    margin: 0;
    font-weight: 600;
  }
  .case-stats dd {
    margin: 0;
    align-self: flex-start;
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.75rem);
    line-height: 1;
    padding: 0 0.15rem;
    background: linear-gradient(transparent 58%, color-mix(in srgb, var(--ochre-light) 85%, transparent) 58%);
  }
  .case-stats dt {
    font-size: 0.9rem;
    color: var(--ink-soft);
  }

  /* On small screens the hero already shows the photo */
  .case-cut {
    display: none;
  }
  @media (min-width: 900px) {
    .case-cut {
      display: block;
      width: 100%;
      margin-top: calc(var(--spacing-12) * -1);
    }
  }

  /* Chapters in the write-up get a printed index chip: 01, 02, 03 */
  .post-content.case {
    counter-reset: chapter;
    padding-top: var(--spacing-8);
  }
  .case .prose :global(h2) {
    counter-increment: chapter;
    font-family: var(--font-display);
  }
  .case .prose :global(h2::before) {
    content: counter(chapter, decimal-leading-zero);
    display: block;
    width: fit-content;
    margin-bottom: var(--spacing-2);
    padding: 0.15rem 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--ink-soft);
    border: 1.5px solid currentColor;
    border-radius: var(--border-radius-sticker);
  }

  .case-quote {
    margin: var(--spacing-16) 0 var(--spacing-12);
  }

  .case-cta {
    position: relative;
    margin: var(--spacing-12) 0 var(--spacing-16);
    padding: var(--spacing-12) var(--spacing-8);
    text-align: center;
    border: 2px solid var(--ink);
    border-radius: var(--border-radius-card);
    box-shadow: var(--shadow-sticker);
    background: var(--paper-deep);
  }
  .case-cta h2 {
    max-width: 24ch;
    margin: 0 auto var(--spacing-8);
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 3vw, 2rem);
  }
  .case-cta-note {
    position: absolute;
    top: -1.1rem;
    left: var(--spacing-8);
    margin: 0;
    padding: 0 0.5rem;
    background: var(--paper);
    font-size: 1.6rem;
  }
  .case-cta-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--spacing-4);
  }
</style>
