<script>
  /**
   * Click-to-play YouTube embed. Shows the thumbnail only and loads nothing
   * from YouTube's player (no cookies, no scripts) until someone presses play.
   */

  /** YouTube video id */
  export let id;
  export let title;
  /** Thumbnail size: 'hq' (480px, fine for cards) or 'max' (1280px, for big slots) */
  export let thumb = 'hq';

  let playing = false;
  let fallback = false;
  let failed = false;

  $: poster = `https://i.ytimg.com/vi/${id}/${thumb === 'max' && !fallback ? 'maxresdefault' : 'hqdefault'}.jpg`;

  // Not every video has a maxres thumbnail: drop to hq, then to the plain slate box.
  function onError() {
    if (thumb === 'max' && !fallback) fallback = true;
    else failed = true;
  }
</script>

<div class="video">
  {#if playing}
    <iframe
      src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0"
      {title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></iframe>
  {:else}
    <button type="button" class="play" on:click={() => (playing = true)}>
      {#if !failed}<img src={poster} alt="" loading="lazy" decoding="async" on:error={onError} />{/if}
      <span class="badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
      </span>
      <span class="visually-hidden">Play video: {title}</span>
    </button>
  {/if}
</div>

<style>
  .video {
    position: relative;
    aspect-ratio: 16 / 9;
    background: var(--slate);
    border: 2px solid var(--ink);
    border-radius: var(--border-radius-card);
    box-shadow: var(--shadow-sticker);
    overflow: hidden;
  }

  iframe,
  .play {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }

  .play {
    padding: 0;
    background: none;
    cursor: pointer;
  }

  .play img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--transition-base, 0.2s ease);
  }

  /* Pill "sticker" play button, same language as .button */
  .badge {
    position: absolute;
    left: 50%;
    top: 50%;
    display: grid;
    place-items: center;
    width: 4rem;
    height: 2.8rem;
    translate: -50% -50%;
    background: var(--terracotta);
    color: var(--paper);
    border: 2px solid var(--ink);
    border-radius: var(--border-radius-sticker);
    box-shadow: var(--shadow-sticker);
    transition: var(--transition-base, 0.2s ease);
  }

  .play:hover .badge,
  .play:focus-visible .badge {
    translate: calc(-50% - 2px) calc(-50% - 2px);
    box-shadow: var(--shadow-sticker-hover);
  }

  .play:hover img,
  .play:focus-visible img {
    transform: scale(1.02);
  }

  .play:focus-visible {
    outline: 3px solid var(--cobalt);
    outline-offset: -3px;
  }

  @media (prefers-reduced-motion: reduce) {
    .play img,
    .badge {
      transition: none;
    }
    .play:hover img,
    .play:focus-visible img {
      transform: none;
    }
  }
</style>
