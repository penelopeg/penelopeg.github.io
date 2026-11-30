<script>
  import { base } from '$lib/paths';
  import CommunityQuiz from '$lib/components/retreat/CommunityQuiz.svelte';
  import FormatFinder from '$lib/components/retreat/FormatFinder.svelte';
  import { BOOKING_URL, testimonials, problems } from '$lib/data/communitylab.js';

  /** @type {{ winner: string, door: 'leader' | 'org' | null } | null} */
  let outcome = null;
  let showFinder = false;
</script>

<svelte:head>
  <title>Community Lab — Penélope Gonçalves</title>
  <meta
    name="description"
    content="Formats where community leaders learn the craft from each other, so communities outlast the people who started them. 1-1 mentoring and programmes for organisations, online or in person, worldwide."
  />
</svelte:head>

<div class="ct-hero">
  <div class="container">
    <h1>Community <span class="serif-italic">Lab</span></h1>
    <p class="lead">
      Not sure what your community needs? Answer a few questions and I'll point you to the right next step.
      Online or in person, wherever your community is.
    </p>
    <div class="hero-actions">
      <a class="button" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
        >Book a call ↗<span class="visually-hidden"> (opens in a new tab)</span></a
      >
      <a class="button button-primary" href="#quiz">Take the quiz</a>
    </div>
  </div>
</div>

<section class="why">
  <div class="container narrow">
    <h2>We have enough events. It's time to build leaders who last.</h2>
    <p class="pull">
      Plenty of people can put together an institutional event that follows the same tired patterns.
      Few can actually grasp what creates connection long term.
    </p>
    <ul class="problems">
      {#each problems as p (p.title)}
        <li>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      {/each}
    </ul>
  </div>
</section>

<section id="quiz" class="offers" aria-labelledby="quiz-title">
  <div class="container narrow">
    <h2 id="quiz-title">Let's find your <span class="serif-italic">fit.</span></h2>
    <p class="quiz-intro">Seven short questions about your community. No right answers, and nothing is stored.</p>
    <CommunityQuiz
      on:done={(e) => {
        outcome = e.detail;
        showFinder = !!e.detail.door;
      }}
      on:reset={() => {
        outcome = null;
        showFinder = false;
      }}
    />
  </div>
</section>

<section id="offers" class="formats" aria-labelledby="formats-title">
  <div class="container narrow">
    <h2 id="formats-title">
      {showFinder ? 'Formats that fit you.' : 'Or go straight to the formats.'}
    </h2>
    <p class="quiz-intro">
      {showFinder
        ? 'Based on your answers, we start from here. Change it if it is not quite right.'
        : 'Already know you want to work with community leaders? Pick what you need.'}
    </p>
    {#key outcome?.door}
      <FormatFinder initialDoor={outcome?.door ?? null} />
    {/key}
  </div>
</section>

{#if testimonials.length > 0}
  <section class="voices">
    <div class="container narrow">
      <h2>What people say.</h2>
      <div class="quotes">
        {#each testimonials as t (t.name)}
          <figure>
            <blockquote>{t.quote}</blockquote>
            <figcaption><strong>{t.name}</strong>, {t.role}</figcaption>
          </figure>
        {/each}
      </div>
    </div>
  </section>
{/if}


<style>
  .lead {
    font-size: 1.25rem;
    max-width: 42rem;
    margin: 0;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-4);
    margin-top: var(--spacing-8);
  }

  .narrow {
    max-width: 52rem;
  }

  .why,
  .offers,
  .formats,
  .voices {
    padding: var(--spacing-16) 0;
  }

  .offers {
    background: var(--paper-deep);
  }

  .quiz-intro {
    max-width: 42rem;
    margin: 0 0 var(--spacing-8);
    color: var(--ink-soft);
  }

  h2 {
    max-width: 30ch;
    margin-bottom: var(--spacing-8);
  }

  .pull {
    max-width: 42rem;
    margin: calc(var(--spacing-4) * -1) 0 var(--spacing-8);
    font-family: var(--font-display);
    font-size: 1.5rem;
    line-height: 1.35;
  }

  .problems {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: var(--spacing-8);
  }

  @media (min-width: 768px) {
    .problems {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .problems h3 {
    font-size: 1.25rem;
    margin-bottom: var(--spacing-2);
  }

  .problems p {
    margin: 0;
    color: var(--ink-soft);
  }

  .quotes {
    display: grid;
    gap: var(--spacing-8);
  }

  @media (min-width: 768px) {
    .quotes {
      grid-template-columns: 1fr 1fr;
    }
  }

  figure {
    margin: 0;
    padding: var(--spacing-6);
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: 12px;
  }

  blockquote {
    margin: 0 0 var(--spacing-4);
    font-family: var(--font-display);
    font-size: 1.25rem;
    line-height: 1.35;
  }

  figcaption {
    color: var(--ink-soft);
    font-size: 0.9rem;
  }

</style>
