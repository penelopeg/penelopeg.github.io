<script>
  import PhotoCut from '$lib/components/PhotoCut.svelte';

  /** A loose row of photo cuts, like clippings stuck along a page. */
  const cuts = [
    {
      src: '/images/community-map/hands-on-the-map.jpg',
      alt: 'Hands pointing at places on the Algarve community map',
      shape: 'circle',
      tilt: -3,
      caption: 'mapping who’s here'
    },
    {
      src: '/images/community-map/presenting-red-threads.jpg',
      alt: 'Penélope presenting beside the red threads of the Community Map',
      shape: 'arch',
      tilt: 2,
      position: 'center 30%'
    },
    {
      src: '/images/gatherings/arched-hall-gathering.jpg',
      alt: 'People gathered in a white arched heritage hall',
      shape: 'torn',
      tilt: -1.5,
      caption: 'rooms that don’t usually allow it'
    },
    {
      src: '/images/community-map/threads-closeup-faro.jpg',
      alt: 'Red threads pinned over Faro on the map',
      shape: 'zigzag',
      tilt: 3
    }
  ];
</script>

<section class="cut-strip" aria-label="Moments from past gatherings">
  <ul class="container">
    {#each cuts as cut, i (cut.src)}
      <li class="slot slot-{i + 1}">
        <PhotoCut {...cut} width="100%" seed={i + 3} />
      </li>
    {/each}
  </ul>
</section>

<style>
  .cut-strip {
    padding: var(--spacing-8) 0 var(--spacing-4);
    overflow: hidden;
  }

  ul {
    list-style: none;
    margin: 0 auto;
    padding-top: var(--spacing-4);
    padding-bottom: var(--spacing-4);
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-8) var(--spacing-6);
    align-items: start;
  }

  /* Uneven heights so the row reads as stuck-on clippings, not a gallery grid */
  .slot-2 {
    margin-top: var(--spacing-8);
  }
  .slot-4 {
    margin-top: calc(var(--spacing-8) * -1);
  }

  @media (min-width: 900px) {
    ul {
      grid-template-columns: 0.9fr 0.8fr 1.25fr 1fr;
      gap: var(--spacing-8);
      align-items: center;
    }
    .slot-1 {
      margin-top: var(--spacing-12);
    }
    .slot-2 {
      margin-top: 0;
    }
    .slot-3 {
      margin-top: var(--spacing-16);
    }
    .slot-4 {
      margin-top: 0;
    }
  }
</style>
