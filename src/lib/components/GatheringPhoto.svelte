<script>
  import { base } from '$lib/paths';

  /** Path under /static, e.g. /images/gatherings/x.jpg */
  export let src;
  export let alt;
  export let caption = '';
  export let width = 1024;
  export let height = 683;
</script>

<section class="photo-section">
  <div class="container">
    <figure>
      <span class="tape" aria-hidden="true"></span>
      <img src="{base}{src}" {alt} {width} {height} loading="lazy" />
      {#if caption}<figcaption class="handwritten">{caption}</figcaption>{/if}
    </figure>
  </div>
</section>

<style>
  .photo-section {
    padding: var(--spacing-8) 0 var(--spacing-12);
  }

  figure {
    position: relative;
    max-width: 48rem;
    margin: 0 auto;
    padding: 0.7rem 0.7rem 0.4rem;
    background: var(--paper-card);
    border: 1px solid var(--line);
    box-shadow: var(--shadow-card);
    transform: rotate(-1deg);
  }

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  .tape {
    top: -0.7rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-3deg);
  }

  figcaption {
    padding-top: var(--spacing-2);
    font-size: 1.5rem;
    text-align: center;
    color: var(--ink);
  }

  @media (prefers-reduced-motion: reduce) {
    figure {
      transform: none;
    }
  }
</style>
