<script>
  import { base } from '$lib/paths';
  import { BOOKING_URL } from '$lib/data/communitylab.js';
</script>

<section class="closing" aria-label="Get in touch">
  <div class="container">
    <a class="button button-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
      >Not sure where to start? Book a call ↗<span class="visually-hidden"> (opens in a new tab)</span></a
    >
    <a class="who" href="{base}/about">Who's behind this? <span aria-hidden="true">→</span></a>
  </div>
</section>

<style>
  .closing {
    padding: var(--spacing-16) 0;
  }

  .container {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-8);
  }

  .who {
    font-family: var(--font-handwritten);
    font-size: 1.7rem;
    color: var(--terracotta);
    text-underline-offset: 4px;
    transform: rotate(-2deg);
  }
</style>
