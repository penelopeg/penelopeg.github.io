<script>
  import { base } from '$lib/paths';

  const BOOKING_URL = 'https://calendly.com/penelope-builds/';

  const builds = [
    {
      word: 'Communities',
      line: 'Places people come back to, not just show up to.',
      proof: ['Geek Sessions Faro', 'Impact Hackers', 'Techstars Startup Weekend', 'Portugal Tech Week']
    },
    {
      word: 'Leaders',
      line: 'So communities outlast the people who started them.',
      proof: ['Community Lab', 'SheSapiens Leaders Retreat', 'Geek Girls Portugal mentoring', 'A dev team at Centric']
    },
    {
      word: 'Spaces',
      line: 'Rooms, formats and tools where different people solve problems together.',
      proof: ['Talks in cultural venues, not basements', 'Social impact hackathons', 'Up! Impulso speed mentoring', 'local.foundation research']
    }
  ];

  const principles = [
    {
      title: 'Always moving and connecting',
      text: 'The world is a good place. Create spaces where different kinds of people can solve problems together and find their humanity in each other.'
    },
    {
      title: 'Chaos Theory',
      text: 'Proving that you can be organized in the chaos of a multi-passion life. Planning is essential, but magic happens in the spontaneous moments.'
    },
    {
      title: 'The joy of trying',
      text: "Life's not that serious. I'd rather be remembered as someone who enjoyed trying than someone who played it safe."
    },
    {
      title: 'Do it scared',
      text: 'Being fearless is misunderstood. You need fear in order to be brave. You just need to do it while scared.'
    }
  ];

  const focus = [
    'Creating reports for social impact, youth and women in tech for local.foundation collaborations',
    'Designing team building exercises that promote critical thinking',
    'Developing a task wheel & personal pokedex app for neurodivergent folk',
    'Brainstorming an RPG framework for Impact Hackers',
    'Prepping a new format for future-led people',
    'Finishing my first draft for a space opera book'
  ];

  const facts = [
    ['Location', 'Algarve, Portugal'],
    ['Tech experience', '12 years'],
    ['Community experience', '8+ years'],
    ['Languages', "English, Portuguese, Spanish if you're very patient"],
    ['Education', 'Software Engineer, UALG, EPBJC']
  ];
</script>

<div class="about-hero ct-hero">
  <div class="container">
    <h1 class="chaos-rotate-1">About Me</h1>
    <p class="lead chaos-spacing">Creative explorer on a mission to make the most with whatever we have.</p>
    <div class="hero-actions">
      <a href="{base}/portfolio" class="button button-secondary chaos-rotate-2">What?</a>
    </div>
  </div>
</div>

<!-- 1. The workbench: what I build -->
<section class="bench" aria-labelledby="bench-title">
  <div class="container">
    <h2 id="bench-title" class="bench-title">I build…</h2>
    <ul class="slips">
      {#each builds as b, i (b.word)}
        <li class="slip slip-{i + 1}">
          <span class="tape" aria-hidden="true"></span>
          <article tabindex="0">
            <div class="slip-stack">
              <div class="slip-front">
                <h3>{b.word}</h3>
                <p>{b.line}</p>
              </div>
              <ul class="slip-back">
                {#each b.proof as item (item)}<li>{item}</li>{/each}
              </ul>
            </div>
          </article>
        </li>
      {/each}
    </ul>
  </div>
</section>

<!-- 2. Who is she -->
<section class="story-section" aria-labelledby="who-title">
  <div class="container story-grid">
    <figure class="portrait">
      <span class="tape" aria-hidden="true"></span>
      <img src="{base}/images/profile/me_alternative.jpg" alt="Penélope, smiling" />
      <figcaption class="handwritten">that's me!</figcaption>
    </figure>
    <div class="story">
      <h2 id="who-title" class="visually-hidden">Who is Penélope?</h2>
      <p class="story-lead">I'm Penélope: a community builder, co-founder and engineering leader based in Faro, Portugal, working where tech, community and regional development meet. I'm genuinely curious about what makes communities tick.</p>
      <p>Since 2021 I've been part of the team behind Geek Sessions Faro, a grassroots community that brings the Algarve's tech scene together through talks, workshops and meetups (beer optional), often hosted in cultural spaces to break the "nerds in the basement" stereotype.</p>
      <p>In 2024 I co-founded local.foundation, where I'm Head of Signals. It's a research and tooling organisation studying how communities shape resilient regions.</p>
      <p>By day, I lead a development team at Centric Software, building PIM software that actually brings something new to the field. I'm also Secretary of the General Assembly of 351 Portuguese Startup Association.</p>
      <p>Over the years I've organised, facilitated and spoken at events like Techstars Startup Weekend, Geek Girls Portugal and Portugal Tech Week, and I was a TEDx Praça Gil Eanes speaker in 2025.</p>
      <p>I've got the brain of a software engineer but the restless heart of an artist and I can't stick to just one thing. And why should anyone? So I write, draw, paint, and have accumulated an absolutely unreasonable number of music playlists (90+ and counting... it's a problem). I'm still working on that whole "sleep is important" concept, but hey: life's too interesting to waste time being tired. And being "the impostor" is just proof you're brave enough to try something new.</p>
    </div>
  </div>
</section>

<!-- 3. Pinned principles -->
<section class="pinboard" aria-labelledby="pin-title">
  <div class="container">
    <h2 id="pin-title" class="visually-hidden">Principles</h2>
    <ul class="notes">
      {#each principles as p, i (p.title)}
        <li class="note note-{i + 1}">
          <span class="tape" aria-hidden="true"></span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      {/each}
    </ul>
  </div>
</section>

<!-- 4. On the bench right now + spec sheet -->
<section class="now" aria-labelledby="now-title">
  <div class="container now-grid">
    <div>
      <h2 id="now-title" class="now-title">Work in progress</h2>
      <ul class="checklist">
        {#each focus as item (item)}<li>{item}</li>{/each}
      </ul>
    </div>
    <dl class="spec">
      <p class="spec-title">Spec sheet</p>
      {#each facts as [label, value] (label)}
        <div>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>

<!-- 5. Let's talk -->
<section class="closer">
  <div class="container">
    <h2>Let's talk.</h2>
    <p>Say hi, ask about a project, or just tell me what you're building.</p>
    <div class="contact-links">
      <a href="https://zez.am/lepsies" class="button">Check socials</a>
      <a href={BOOKING_URL} class="button button-primary" target="_blank" rel="noopener noreferrer"
        >Schedule a call ↗<span class="visually-hidden"> (opens in a new tab)</span></a
      >
    </div>
  </div>
</section>

<style>
  .about-hero h1 {
    margin-bottom: var(--spacing-4);
  }

  .lead {
    font-size: 1.25rem;
    max-width: 48rem;
    margin: 0;
  }

  section {
    padding: var(--spacing-16) 0;
  }

  .tape {
    top: -0.7rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-3deg);
  }

  /* ---- Workbench slips ---- */
  .bench-title,
  .now-title {
    margin: var(--spacing-2) 0 var(--spacing-10, 2.5rem);
  }

  .slips {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: var(--spacing-8);
  }

  @media (min-width: 900px) {
    .slips {
      grid-template-columns: repeat(3, 1fr);
      align-items: start;
    }
    .slip-1 { transform: rotate(-2deg); }
    .slip-2 { transform: rotate(1.5deg) translateY(1.5rem); }
    .slip-3 { transform: rotate(-1deg); }
  }

  .slip {
    position: relative;
  }

  .slip article {
    position: relative;
    min-height: 14rem;
    padding: var(--spacing-6);
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: 6px;
    box-shadow: var(--shadow-card);
    transition: var(--transition-base);
  }

  .slip article:hover,
  .slip article:focus-visible {
    box-shadow: var(--shadow-card-hover);
    transform: translateY(-4px);
  }

  .slip-stack {
    display: grid;
  }

  .slip-front,
  .slip-back {
    grid-area: 1 / 1;
    transition: opacity 0.25s var(--ease-out), transform 0.25s var(--ease-out);
  }

  .slip-back {
    list-style: none;
    margin: 0;
    padding: 0;
    align-self: center;
    font-family: var(--font-mono);
    font-size: 0.85rem;
  }

  .slip-back li {
    padding: var(--spacing-2) 0;
    border-bottom: 1px dashed var(--line);
  }

  /* Raw-layer reveal where hover exists; static stack otherwise */
  @media (hover: hover) {
    .slip-back {
      opacity: 0;
      transform: translateY(6px);
      pointer-events: none;
    }
    .slip article:hover .slip-front,
    .slip article:focus-visible .slip-front {
      opacity: 0;
      transform: translateY(-6px);
    }
    .slip article:hover .slip-back,
    .slip article:focus-visible .slip-back {
      opacity: 1;
      transform: none;
    }
  }

  @media (hover: none) {
    .slip-stack {
      gap: var(--spacing-4);
    }
    .slip-front,
    .slip-back {
      grid-area: auto;
    }
  }

  .slip h3 {
    margin: var(--spacing-2) 0 var(--spacing-3, 0.75rem);
    font-size: clamp(2rem, 4vw, 2.6rem);
    line-height: 1;
  }

  .slip p {
    margin: 0;
    color: var(--ink-soft);
  }

  /* ---- Story ---- */
  .story-section {
    background: var(--paper-deep);
  }

  .story-grid {
    display: grid;
    gap: var(--spacing-8);
  }

  @media (min-width: 900px) {
    .story-grid {
      grid-template-columns: 16rem 1fr;
      gap: var(--spacing-12);
      align-items: start;
    }
    .portrait {
      position: sticky;
      top: 6rem;
    }
  }

  .portrait {
    position: relative;
    width: 14rem;
    margin: 0;
    transform: rotate(-2.5deg);
  }

  .portrait img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border: 2px solid var(--ink);
    border-radius: 8px;
    box-shadow: var(--shadow-sticker);
  }

  .portrait figcaption {
    position: absolute;
    right: -1rem;
    bottom: -2rem;
    font-size: 1.5rem;
    transform: rotate(5deg);
  }

  .story {
    max-width: 40rem;
  }

  .story p {
    margin: 0 0 var(--spacing-4);
    color: var(--ink-soft);
  }

  .story .story-lead {
    margin: var(--spacing-2) 0 var(--spacing-6);
    font-family: var(--font-display);
    font-size: 1.6rem;
    line-height: 1.3;
    color: var(--ink);
  }

  /* ---- Pinned notes ---- */
  .notes {
    list-style: none;
    margin: var(--spacing-8) 0 0;
    padding: 0;
    display: grid;
    gap: var(--spacing-8);
  }

  @media (min-width: 640px) {
    .notes {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (min-width: 1000px) {
    .notes {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  .note {
    position: relative;
    padding: var(--spacing-6) var(--spacing-4) var(--spacing-4);
    border: 1px solid var(--line);
    border-radius: 4px;
    box-shadow: var(--shadow-card);
    color: var(--ink);
  }

  .note-1 { background: var(--paper-card); transform: rotate(-1.5deg); }
  .note-2 { background: var(--ochre-light); transform: rotate(1.5deg); }
  .note-3 { background: var(--paper-card); transform: rotate(1deg); }
  .note-4 { background: var(--ochre-light); transform: rotate(-1deg); }

  .note h3 {
    margin: 0 0 var(--spacing-2);
    font-size: 1.2rem;
  }

  .note p {
    margin: 0;
    font-size: 0.92rem;
  }

  /* ---- Now + spec ---- */
  .now {
    background: var(--paper-deep);
  }

  .now-grid {
    display: grid;
    gap: var(--spacing-12);
  }

  @media (min-width: 900px) {
    .now-grid {
      grid-template-columns: 1.4fr 1fr;
      align-items: start;
    }
  }

  .checklist {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .checklist li {
    position: relative;
    padding: var(--spacing-3, 0.75rem) 0 var(--spacing-3, 0.75rem) 2.25rem;
    border-bottom: 1px dashed var(--line);
    color: var(--ink);
  }

  .checklist li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 1rem;
    width: 1.1rem;
    height: 1.1rem;
    border: 2px solid var(--ink);
    border-radius: 3px;
    background: var(--paper-card);
    transform: rotate(-4deg);
  }

  .spec {
    margin: 0;
    padding: var(--spacing-6);
    background: var(--paper-card);
    border: 2px dashed var(--ink);
    border-radius: 6px;
    transform: rotate(1deg);
  }

  .spec-title {
    margin: 0 0 var(--spacing-4);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--terracotta);
  }

  .spec div {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--spacing-2) 0;
    border-bottom: 1px solid var(--line);
  }

  .spec div:last-child {
    border-bottom: none;
  }

  .spec dt {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--ink-soft);
  }

  .spec dd {
    margin: 0;
    font-weight: 600;
  }

  /* ---- Closer ---- */
  .closer {
    text-align: center;
  }

  .closer h2 {
    font-size: clamp(2.5rem, 8vw, 5rem);
    margin: 0 0 var(--spacing-4);
  }

  .closer p {
    margin: 0 auto var(--spacing-8);
    max-width: 34rem;
    color: var(--ink-soft);
  }

  .contact-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--spacing-4);
  }

  @media (prefers-reduced-motion: reduce) {
    .slip,
    .slip article,
    .portrait,
    .note,
    .spec {
      transform: none !important;
      transition: none;
    }
  }
</style>
