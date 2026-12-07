<script>
  import { base } from '$lib/paths';
  import HeroPhoto from '$lib/components/HeroPhoto.svelte';
  import PhotoCut from '$lib/components/PhotoCut.svelte';
  import { BOOKING_URL } from '$lib/data/communitylab.js';

  const services = [
    {
      href: '/communities',
      title: 'Communities',
      text: 'Helping founders build places people come back to.',
      // Same photos as each service page's own cut, so the card and the page match.
      // Widths give every shape the same 9rem height, so the card titles line up.
      cut: { src: '/images/community-map/hands-on-the-map.jpg', shape: 'arch', tilt: 3, width: '7.2rem' }
    },
    {
      href: '/leaders',
      title: 'Leaders',
      text: 'Mentoring, so communities outlast the people who started them.',
      building: false,
      cut: { src: '/images/community-map/presenting-red-threads.jpg', shape: 'circle', tilt: -2, position: 'center 25%', width: '9rem' }
    },
    {
      href: '/events',
      title: 'Spaces',
      text: 'Events and formats where different people solve problems together.',
      cut: { src: '/images/gatherings/arched-hall-gathering.jpg', shape: 'torn', tilt: 2, width: '12rem' }
    }
  ];
</script>

<section class="ct-hero hero" aria-labelledby="hero-title">
  <HeroPhoto src="/images/gatherings/startup-weekend-audience.jpg" />
  <div class="container">
    <div class="copy">
      <h1 id="hero-title">
        Build impactful <span class="mark">communities</span> that last.
      </h1>
      <p class="lead">
        Community strategy, mentoring and events for founders and leaders who want places people come back to.
      </p>
      <div class="hero-actions">
        <a class="button button-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
          >Book a call<span class="visually-hidden"> (opens in a new tab)</span></a
        >
      </div>
    </div>
  </div>
</section>

<section id="services" class="services" aria-labelledby="services-title">
  <div class="container">
    <h2 id="services-title" class="tagline">
      We need to build more <span class="serif-italic">places people come back to.</span>
    </h2>
    <ul class:has-cuts={services.some((s) => s.cut)}>
      {#each services as s, i (s.href)}
        <li>
          <a href="{base}{s.href}" class="service">
            {#if s.cut}
              <span class="service-cut"><PhotoCut {...s.cut} seed={i + 2} /></span>
            {/if}
            {#if s.building}<span class="building">building…</span>{/if}
            <span class="name">{s.title}</span>
            <span class="text">{s.text}</span>
          </a>
        </li>
      {/each}
    </ul>
    <p class="quiz-link">
      Not sure which one fits? <a href="{base}/communitylab">Take the Community Lab quiz</a>
    </p>
  </div>
</section>

<style>
  .ct-hero .copy h1 {
    max-width: 18ch;
    font-size: clamp(2.6rem, 6vw, 4.6rem);
    line-height: 1.02;
    margin: 0 0 var(--spacing-6);
  }

  /* Highlighter stroke behind the key word. Ink text on ochre stays readable. */
  .mark {
    color: var(--ink);
    background: linear-gradient(transparent 55%, var(--ochre-light) 55% 92%, transparent 92%);
    padding: 0 0.15em;
  }

  .quiz-link {
    margin: var(--spacing-8) 0 0;
    font-size: 1.1rem;
  }

  .quiz-link a {
    color: var(--terracotta);
    font-weight: 600;
    text-underline-offset: 4px;
  }

  /* Sits on the card's top edge, outside the content flow */
  .building {
    position: absolute;
    top: -0.75rem;
    right: 1.25rem;
    padding: 0.15rem 0.7rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    background: var(--ochre);
    color: var(--ink);
    border: 1.5px solid var(--ink);
    border-radius: var(--border-radius-sticker);
    box-shadow: 2px 2px 0 var(--ink);
    transform: rotate(3deg);
  }

  .services {
    padding: var(--spacing-16) 0 var(--spacing-8);
  }
  .tagline {
    max-width: 24ch;
    margin: 0 auto var(--spacing-10, 2.5rem);
    text-align: center;
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 4.5vw, 3rem);
    line-height: 1.1;
  }

  .tagline .serif-italic {
    color: var(--terracotta);
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: var(--spacing-6);
  }
  @media (min-width: 900px) {
    ul {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  .service {
    position: relative;
    display: grid;
    gap: var(--spacing-3);
    height: 100%;
    padding: var(--spacing-8);
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: var(--border-radius-card);
    text-decoration: none;
    transition: var(--transition-base);
  }
  .service:hover,
  .service:focus-visible {
    transform: translateY(-3px) rotate(-0.5deg);
    box-shadow: var(--shadow-card);
  }
  @media (prefers-reduced-motion: reduce) {
    .service:hover,
    .service:focus-visible {
      transform: none;
    }
  }
  /* Big, heavy title sitting across the card's top edge, half outside, like a
     label on a box. The service's photo cut is taped to the bottom-right
     corner, sticking out below the card, so the top belongs to the title. */
  /* Bottom padding leaves room for the last photo, which hangs below its card */
  ul.has-cuts {
    padding: var(--spacing-8) 0 var(--spacing-16);
    row-gap: var(--spacing-24);
  }
  .has-cuts .service {
    display: block;
    padding-bottom: 6.5rem;
  }
  .has-cuts .name,
  .has-cuts .text {
    display: block;
  }
  .has-cuts .name {
    /* Pulled up so the card's top border runs through the letters' middle. A
       thin card-coloured band breaks the border line behind them, like a
       fieldset legend. */
    position: relative;
    z-index: 1;
    width: fit-content;
    max-width: 100%;
    margin: calc(var(--spacing-8) * -1 - 0.6em) 0 var(--spacing-4) -0.2em;
    padding: 0 0.15em 0 0.2em;
    font-size: clamp(2.5rem, 9vw, 3.4rem);
    font-weight: 800;
    font-variation-settings: 'opsz' 144, 'SOFT' 30;
    letter-spacing: -0.01em;
    line-height: 1.1;
    background: linear-gradient(
      to bottom,
      transparent calc(50% - 3px),
      var(--paper-card) calc(50% - 3px) calc(50% + 4px),
      transparent calc(50% + 4px)
    );
  }
  .service-cut {
    position: absolute;
    right: calc(var(--spacing-3) * -1);
    bottom: calc(var(--spacing-12) * -1);
  }
  .service-cut :global(figure) {
    margin: 0;
  }

  .name {
    font-family: var(--font-display);
    font-size: 1.8rem;
    font-weight: 600;
  }
  .text {
    color: var(--ink-soft);
  }
  .go {
    color: var(--terracotta);
    font-size: 1.4rem;
  }
</style>
