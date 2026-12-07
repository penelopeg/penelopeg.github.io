<script>
  import { base } from '$lib/paths';
  import RoadTrip from '$lib/components/retreat/RoadTrip.svelte';
  import { roadStops } from '$lib/data/communitylab.js';

  const BOOKING_URL = 'https://calendly.com/penelope-builds/';

  const principles = [
    {
      title: 'Keep moving and connecting',
      text: 'The world is a good place. Create spaces where different kinds of people can solve problems together and find their humanity in each other.'
    },
    {
      title: 'Plan for the chaos',
      text: 'Proving that you can be organized in the chaos of a multi-passion life. Planning is essential, but magic happens in the spontaneous moments.'
    },
    {
      title: 'Embrace the joy of trying',
      text: "Life's not that serious. I'd rather be remembered as someone who enjoyed trying than someone who played it safe."
    },
    {
      title: 'Do it scared',
      text: 'Being fearless is misunderstood. You need fear in order to be brave. You just need to do it while scared.'
    }
  ];

  const facts = [
    ['Location', 'Algarve, Portugal'],
    ['Tech experience', '12 years'],
    ['Community experience', '8+ years'],
    ['Languages', "English, Portuguese, Spanish if you're very patient"],
    ['Education', 'Software Engineer, UALG, EPBJC']
  ];
</script>

<!-- 2. Who is she -->
<section class="story-section" aria-labelledby="who-title">
  <div class="container story-grid">
    <aside class="side">
      <figure class="portrait">
        <span class="tape" aria-hidden="true"></span>
        <img
          src="{base}/images/tedx/tedx-stage-portrait.jpg"
          alt="Penélope speaking on the red circle of the TEDx Praça Gil Eanes stage"
          width="533"
          height="799"
        />
        <figcaption class="handwritten">that's me, on the red circle!</figcaption>
      </figure>
    </aside>
    <div class="story">
      <h1 id="who-title" class="who">Hi, I'm <span class="serif-italic">Penélope.</span></h1>
      <p class="story-lead">A community builder, co-founder and engineering leader based in Faro, Portugal, working where tech, community and regional development meet.</p>
      <p>I'm genuinely curious about what makes communities tick. Since 2021 I've been part of the team behind Geek Sessions Faro, a grassroots community that brings the Algarve's tech scene together through talks, workshops and meetups (beer optional), often hosted in cultural spaces to break the "nerds in the basement" stereotype.</p>
      <p>In 2024 I co-founded local.foundation, where I'm Head of Signals. It's a research and tooling organisation studying how communities shape resilient regions.</p>
      <p>Over the years I've organised, facilitated and spoken at events like Techstars Startup Weekend, Geek Girls Portugal and Portugal Tech Week, and I was a TEDx Praça Gil Eanes speaker in 2025.</p>
      <p>I've got the brain of a software engineer and the restless heart of an artist. The rest of that story lives in <a href="{base}/personlab">Personlab</a>.</p>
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

<!-- Road so far -->
<section class="road" aria-labelledby="road-title">
  <div class="container narrow">
    <h2 id="road-title">Why me? <span class="serif-italic">Come along for the ride.</span></h2>
    <p class="road-intro">
      I've been the tired leader and the instinctive one, and I've run every type of room. Here's the road so far.
      local.foundation studies the systems and builds the tools; <a href="{base}/communitylab">Community Lab</a> develops the people.
    </p>
    <RoadTrip
      stops={roadStops}
      nextText="Tell me about your community and we'll plan the stop together."
      nextHref="{base}/communitylab"
      nextLabel="Explore Community Lab"
    />
    <p class="road-more">
      Want to see other formats I've run? <a href="{base}/events/">Events and gatherings</a>
    </p>
  </div>
</section>

<!-- 3. Pinned principles -->
<section class="pinboard" aria-labelledby="pin-title">
  <div class="container">
    <h2 id="pin-title" class="pin-title">You can count on me to…</h2>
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

<!-- 5. Let's talk -->
<section class="closer">
  <div class="container">
    <h2>Let's talk.</h2>
    <p>Say hi, ask about a project, or just tell me what you're building.</p>
    <div class="contact-links">
      <a href="https://zez.am/lepsies" class="button">Check socials</a>
      <a href={BOOKING_URL} class="button button-primary" target="_blank" rel="noopener noreferrer"
        >Schedule a call<span class="visually-hidden"> (opens in a new tab)</span></a
      >
    </div>
  </div>
</section>

<style>
  section {
    padding: var(--spacing-16) 0;
  }

  .tape {
    top: -0.7rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-3deg);
  }

  .story-section {
    background: var(--paper-deep);
  }

  .story-grid {
    display: grid;
    gap: var(--spacing-8);
  }

  @media (min-width: 900px) {
    .story-grid {
      grid-template-columns: 18rem minmax(0, 1fr);
      gap: var(--spacing-12);
      align-items: start;
    }
    .story-grid .spec {
      grid-column: 1 / -1;
      grid-template-columns: repeat(5, 1fr);
    }
  }

  .portrait {
    position: relative;
    width: 14rem;
    margin: 0 0 var(--spacing-6);
    transform: rotate(-2.5deg);
  }

  .portrait img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: center bottom;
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
    max-width: 48rem;
    font-size: 1.1rem;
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

  .narrow {
    max-width: 52rem;
  }

  .road h2,
  .pin-title {
    max-width: 30ch;
    margin: 0 0 var(--spacing-8);
  }

  .road-intro {
    max-width: 42rem;
    margin: 0 0 var(--spacing-8);
    color: var(--ink-soft);
  }

  .road-more {
    margin: var(--spacing-12) 0 0;
    color: var(--ink-soft);
  }

  .road a,
  .story a {
    color: var(--terracotta);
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

  /* ---- Spec sheet ---- */
  .side {
    display: grid;
    gap: var(--spacing-8);
    align-content: start;
  }

  .who {
    margin: 0 0 var(--spacing-6);
  }

  /* A wide strip under the story, so it doesn't stack under the portrait */
  .spec {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
    column-gap: var(--spacing-6);
    margin: 0;
    padding: var(--spacing-6);
    background: var(--paper-card);
    border: 2px dashed var(--ink);
    border-radius: 6px;
    transform: rotate(-0.5deg);
  }

  .spec-title {
    grid-column: 1 / -1;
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

  @media (min-width: 900px) {
    .spec div {
      border-bottom: none;
    }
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
    .portrait,
    .note,
    .spec {
      transform: none !important;
      transition: none;
    }
  }
</style>
