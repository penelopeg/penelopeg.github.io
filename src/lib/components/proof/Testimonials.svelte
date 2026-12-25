<script>
  import TestimonialNote from './TestimonialNote.svelte';

  /** @type {import('$lib/data/testimonials.js').Testimonial[]} */
  export let items = [];
</script>

<!-- A wall of pinned notes. Renders nothing when there are no quotes yet. -->
{#if items.length}
  <div class="wall" class:single={items.length === 1}>
    {#each items as t, i (t.id)}
      <TestimonialNote testimonial={t} {i} />
    {/each}
  </div>
{/if}

<style>
  .wall {
    display: grid;
    gap: var(--spacing-12) var(--spacing-8);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
    align-items: start;
  }

  .single {
    max-width: 40rem;
  }
</style>
