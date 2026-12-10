<script>
  import { base } from '$lib/paths';
  import HeroPhoto from '$lib/components/HeroPhoto.svelte';
  import BuildsSwitcher from '$lib/components/brand/BuildsSwitcher.svelte';
  import { BOOKING_URL } from '$lib/data/communitylab.js';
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
    <BuildsSwitcher />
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

</style>
