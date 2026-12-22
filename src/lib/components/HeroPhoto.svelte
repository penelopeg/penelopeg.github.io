<script>
  import { base } from '$lib/paths';

  /** Path under /static, or a full URL (e.g. a blog post's own Substack image). Decorative: describe the photo elsewhere if it carries meaning. */
  export let src;
  export let position = 'center 60%';

  $: url = /^https?:\/\//.test(src) ? src : `${base}${src}`;
</script>

<!-- Greyscale photo multiplied into the terracotta hero. Put it first inside `.ct-hero`. -->
<div
  class="hero-photo"
  aria-hidden="true"
  style="background-image: url('{url}'); background-position: {position}"
></div>

<style>
  /* Child selector beats `.ct-hero > *` (position: relative) from app.css */
  :global(.ct-hero) > .hero-photo {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-size: cover;
    background-repeat: no-repeat;
    filter: grayscale(1) contrast(1.15);
    mix-blend-mode: multiply;
    opacity: 0.45;
    pointer-events: none;
  }
</style>
