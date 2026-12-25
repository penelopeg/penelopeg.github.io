<script>
  import { base } from '$lib/paths';
  import { page } from '$app/state';
  import { afterNavigate } from '$app/navigation';
  import '../app.css';
  import Seo from '$lib/components/Seo.svelte';
  import BuildsBadge from '$lib/components/brand/BuildsBadge.svelte';
  import BuildsPicker from '$lib/components/brand/BuildsPicker.svelte';
  import { tracks, trackKeys } from '$lib/data/tracks.js';
  import { posts } from '$lib/data/posts.js';

  const links = [
    { href: '/', label: 'Home', icon: true },
    { href: '/communities', label: 'Communities' },
    { href: '/leaders', label: 'Leaders' },
    { href: '/events', label: 'Spaces' },
    { href: '/blog', label: 'Blog' },
    { href: '/about', label: 'About' }
    // Community Lab (diagnostic quiz) isn't part of the nav yet:
    // { href: '/communitylab', label: 'Community Lab', bolt: true }
  ];

  let isMenuOpen = false;

  // The nav wordmark is the "penélopebuilds [thing]" badge, naming the section
  // you're in. Home and the other pages show the bare wordmark.
  /** @type {{ prefix: string, thing: string, color: string }[]} */
  const sections = [
    { prefix: '/communities', thing: 'communities', color: tracks.communities.color },
    { prefix: '/leaders', thing: 'leaders', color: tracks.leaders.color },
    { prefix: '/events', thing: 'spaces', color: tracks.spaces.color },
    { prefix: '/blog', thing: 'chaos theory', color: 'var(--ink)' },
    { prefix: '/speaker', thing: 'talks', color: 'var(--ink)' },
    { prefix: '/communitylab', thing: 'community lab', color: 'var(--terracotta)' }
  ];
  // A case study names its own project instead, in its vertical's colour
  // (its hero then leaves the badge out, so it isn't shown twice)
  // `$:` doesn't re-run when `page` (from $app/state) changes, so keep the
  // path in a variable that afterNavigate updates on every navigation
  let pathname = page.url.pathname;
  $: slug = pathname.split('/').filter(Boolean).pop();
  // A blog post can name its own badge too (`badge` in posts.js); else "chaos theory"
  $: post = pathname.includes('/blog/') ? posts.find((p) => p.slug === slug) : null;
  $: cs = post?.caseStudy;
  $: section = cs
    ? { prefix: '', thing: cs.badge ?? cs.client, color: tracks[cs.track].color }
    : post?.badge
      ? { prefix: '', thing: post.badge, color: 'var(--ink)' }
      : sections.find((s) => isCurrent(s.prefix, pathname));
  // On a service page the sticker is the dropdown to the other verticals
  /** @type {import('$lib/data/tracks.js').Track | undefined} */
  $: pickTrack = !cs ? /** @type {any} */ (trackKeys.find((k) => k === section?.thing)) : undefined;

  /**
   * @param {string} href
   * @param {string} pathname
   */
  function isCurrent(href, pathname) {
    const path = pathname.replace(/\/$/, '');
    if (href === '/') return path === base;
    return path.startsWith(base + href);
  }

  // Close the mobile menu after navigating
  afterNavigate(() => {
    pathname = page.url.pathname;
    isMenuOpen = false;
  });
</script>

<Seo />

<a href="#main" class="skip-link">Skip to content</a>

<div class="app">
  <nav class="nav" aria-label="Main">
    <div class="container nav-container">
      <!-- Logo parked for now: <img src="{base}/images/logo.png" alt="" width="32" height="32" /> -->
      {#if pickTrack}
        <!-- The wordmark links home; the sticker opens the other verticals -->
        <div class="wordmark">
          <BuildsPicker value={pickTrack} mode="links" on="hero" size="sm" home="{base}/" nav label="More of what I build" />
        </div>
      {:else}
        <a href="{base}/" class="wordmark" aria-label="Penélope Builds, home">
          <BuildsBadge thing={section?.thing ?? ''} color={section?.color} on="hero" size="sm" tilt={-3} />
        </a>
      {/if}

      <ul class="nav-links">
        {#each links as link (link.href)}
          <li>
            <a
              href="{base}{link.href}"
              class="nav-link"
              aria-current={isCurrent(link.href, page.url.pathname) ? 'page' : undefined}
              >{#if link.icon}<svg class="home-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v9.5h13V10" /><path d="M10 19.5v-5h4v5" /></svg><span class="visually-hidden">{link.label}</span>{:else}{link.label}{#if link.bolt}<svg class="bolt" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M13.5 1.5 4 13.5h6.2L8.8 22.5 20 9.5h-6.6z" /></svg>{/if}{/if}</a
            >
          </li>
        {/each}
      </ul>

      <button
        class="menu-button"
        on:click={() => (isMenuOpen = !isMenuOpen)}
        aria-label="Toggle menu"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-nav"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          {#if isMenuOpen}
            <path d="M6 18L18 6M6 6l12 12" />
          {:else}
            <path d="M4 7h16M4 12h10M4 17h16" />
          {/if}
        </svg>
      </button>
    </div>

    {#if isMenuOpen}
      <ul id="mobile-nav" class="mobile-nav animate-fade-in">
        {#each links as link (link.href)}
          <li>
            <a
              href="{base}{link.href}"
              class="mobile-nav-link"
              aria-current={isCurrent(link.href, page.url.pathname) ? 'page' : undefined}
              >{#if link.icon}<svg class="home-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v9.5h13V10" /><path d="M10 19.5v-5h4v5" /></svg>{/if}{link.label}</a
            >
          </li>
        {/each}
      </ul>
    {/if}
  </nav>

  <main id="main">
    <slot />
  </main>

  <footer class="footer">
    <div class="container">
      <p class="footer-statement">
        Let’s build rooms full of community, together.
      </p>
      <div class="footer-grid">
        <div>
          <p class="footer-subtitle">
            Community builder · founder · tech lead · writer · agent of (good) chaos. Based in the Algarve, Portugal.
          </p>
        </div>
        <div>
          <p class="eyebrow footer-label">Elsewhere</p>
          <p class="footer-personlab"><a href="{base}/personlab">Personlab: my personal corner</a></p>
          <ul class="social-links">
            <li>
              <a href="https://linkedin.com/in/penelopeg" class="social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </li>
            <li>
              <a href="https://instagram.com/lepsies_art" class="social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
            </li>
            <li>
              <a href="{base}/feed" class="social-link" aria-label="RSS feed">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 11a9 9 0 0 1 9 9" />
                  <path d="M4 4a16 16 0 0 1 16 16" />
                  <circle cx="5" cy="19" r="1" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p class="footer-copyright">
        © {new Date().getFullYear()} Penélope Gonçalves. Made with decaf and good chaos.
      </p>
    </div>
  </footer>
</div>

<style>
  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  main {
    flex: 1;
  }

  .wordmark {
    display: flex;
    align-items: center;
    gap: var(--spacing-2);
    text-decoration: none;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.3rem;
    letter-spacing: -0.02em;
    color: var(--on-hero);
  }

  /* Nav-sized badge; the sticker stays on one line with the wordmark */
  .wordmark :global(.builds) {
    --fs: 1.3rem;
    flex-wrap: nowrap;
  }
  .wordmark :global(.sticker) {
    font-size: 0.8em;
  }

  .nav-links {
    list-style: none;
  }

  .menu-button {
    display: block;
    padding: 0.5rem;
    background: none;
    border: none;
    color: var(--on-hero);
    cursor: pointer;
  }

  @media (min-width: 768px) {
    .menu-button {
      display: none;
    }
  }

  .mobile-nav {
    list-style: none;
    padding: var(--spacing-2) var(--spacing-4) var(--spacing-4);
    border-top: 1px solid rgba(243, 235, 221, 0.2);
  }

  @media (min-width: 768px) {
    .mobile-nav {
      display: none;
    }
  }

  .mobile-nav-link {
    display: flex;
    gap: var(--spacing-3);
    align-items: baseline;
    padding: var(--spacing-3) 0;
    color: var(--on-hero);
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 1.5rem;
    border-bottom: 1px solid rgba(243, 235, 221, 0.2);
  }

  .home-icon {
    display: block;
  }

  .nav-link:has(.home-icon) {
    display: inline-flex;
    align-items: center;
  }

  .mobile-nav-link .home-icon {
    align-self: center;
  }

  /* the storm ray: a little bolt that zaps in beside "Experiment" on hover or focus */
  .nav-link:has(.bolt) {
    position: relative;
  }

  .bolt {
    position: absolute;
    top: -0.55rem;
    right: -1rem;
    fill: var(--ochre-light);
    stroke: var(--ink);
    stroke-width: 1.2;
    stroke-linejoin: round;
    opacity: 0;
    transform: translateY(4px) rotate(8deg) scale(0.6);
    transform-origin: 50% 100%;
    pointer-events: none;
    transition:
      opacity 0.15s var(--ease-out),
      transform 0.25s var(--ease-out);
  }

  .nav-link:hover .bolt,
  .nav-link:focus-visible .bolt {
    opacity: 1;
    transform: translateY(0) rotate(8deg) scale(1);
    animation: zap 0.5s steps(2, end) 1;
  }

  @keyframes zap {
    0%,
    40% {
      filter: brightness(1.6);
    }
    20%,
    60%,
    100% {
      filter: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bolt {
      transition: opacity 0.15s linear;
      transform: rotate(8deg);
    }

    .nav-link:hover .bolt,
    .nav-link:focus-visible .bolt {
      animation: none;
    }
  }

  .mobile-nav-link[aria-current='page'] {
    color: var(--ochre-light);
  }

  .footer {
    background-color: var(--ink);
    background-image: var(--grain);
    color: var(--paper);
    padding: var(--spacing-16) 0 var(--spacing-8);
  }

  .footer-statement {
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 4vw, 3rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
    max-width: 22ch;
    margin-bottom: var(--spacing-12);
  }

  .footer-statement .serif-italic {
    color: var(--coral);
  }

  .footer-grid {
    display: grid;
    gap: var(--spacing-8);
    grid-template-columns: 1fr;
    padding-top: var(--spacing-8);
    border-top: 1px solid rgba(243, 235, 221, 0.2);
  }

  @media (min-width: 768px) {
    .footer-grid {
      grid-template-columns: 2fr 1fr;
    }
  }

  .footer-personlab {
    margin: 0 0 var(--spacing-4);
  }

  .footer-personlab a {
    color: inherit;
    text-underline-offset: 4px;
  }

  .footer-label {
    color: var(--ochre);
    margin-bottom: var(--spacing-3);
  }

  .footer-subtitle {
    color: rgba(243, 235, 221, 0.8);
    max-width: 36rem;
  }

  .footer-copyright {
    margin: var(--spacing-12) 0 0;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: rgba(243, 235, 221, 0.6);
  }

  .social-links {
    display: flex;
    gap: var(--spacing-4);
    list-style: none;
  }

  .social-link {
    display: inline-flex;
    padding: var(--spacing-2);
    border: 1.5px solid rgba(243, 235, 221, 0.35);
    border-radius: 50%;
    color: var(--paper);
    transition: var(--transition-fast);
  }

  .social-link:hover {
    color: var(--ink);
    background: var(--coral);
    border-color: var(--coral);
    transform: var(--lift-hover);
  }

  .social-link svg {
    width: 20px;
    height: 20px;
  }
</style>
