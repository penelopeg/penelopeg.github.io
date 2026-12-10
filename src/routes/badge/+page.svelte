<script>
  import { onMount } from 'svelte';
  import { tracks, trackKeys } from '$lib/data/tracks.js';
  import { caseStudies } from '$lib/data/posts.js';
  import { drawBadge, loadBadgeFonts } from '$lib/components/brand/drawBadge.js';

  // Badge maker: "penélopebuilds [thing]" as a PNG for social media.
  // Not linked from the nav and kept out of search.

  const colors = [
    { token: '--terracotta', label: 'Terracotta' },
    { token: '--olive', label: 'Olive' },
    { token: '--cobalt', label: 'Cobalt' },
    { token: '--ink', label: 'Ink' }
  ];
  const trackToken = { communities: '--terracotta', leaders: '--olive', spaces: '--cobalt' };

  const backgrounds = [
    { value: 'transparent', label: 'None' },
    { value: 'paper', label: 'Paper' },
    { value: 'terracotta', label: 'Terracotta' },
    { value: 'ink', label: 'Ink' }
  ];
  const formats = [
    { value: 'badge', label: 'Badge only' },
    { value: 'square', label: 'Square post (1080×1080)' },
    { value: 'story', label: 'Story (1080×1920)' }
  ];

  // Quick picks: the verticals and the case studies
  const presets = [
    ...trackKeys.map((k) => ({ thing: k, color: trackToken[k] })),
    ...caseStudies.map((p) => ({
      thing: (p.caseStudy?.badge ?? p.caseStudy?.client ?? '').toLowerCase(),
      color: trackToken[p.caseStudy?.track ?? 'communities']
    }))
  ];

  let thing = 'impact hackers';
  let color = '--terracotta';
  /** @type {import('$lib/components/brand/drawBadge.js').Background} */
  let background = 'transparent';
  /** @type {'badge' | 'square' | 'story'} */
  let format = 'badge';

  /** @type {HTMLCanvasElement} */
  let canvas;
  let ready = false;

  onMount(async () => {
    await loadBadgeFonts();
    ready = true;
  });

  // A post or story needs a background
  $: if (format !== 'badge' && background === 'transparent') background = 'paper';
  $: if (ready && canvas) drawBadge(canvas, { thing, color, background, format });

  $: filename = `penelopebuilds-${thing.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'badge'}${format === 'badge' ? '' : '-' + format}.png`;

  function download() {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, 'image/png');
  }
</script>

<svelte:head>
  <title>Badge maker · Penélope Gonçalves</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="ct-hero">
  <div class="container">
    <h1>Badge maker</h1>
    <p class="lead">penélopebuilds, plus whatever you're building. Download it as a PNG for social media.</p>
  </div>
</section>

<section class="maker">
  <div class="container grid">
    <form class="controls" on:submit|preventDefault={download}>
      <label class="field">
        <span class="eyebrow">What are you building?</span>
        <input type="text" bind:value={thing} maxlength="32" autocomplete="off" />
      </label>

      <div class="field">
        <span class="eyebrow" id="presets-label">Quick picks</span>
        <div class="presets" role="group" aria-labelledby="presets-label">
          {#each presets as p (p.thing)}
            <button
              type="button"
              class="preset"
              style="--accent: var({p.color})"
              on:click={() => {
                thing = p.thing;
                color = p.color;
              }}>{p.thing}</button
            >
          {/each}
        </div>
      </div>

      <fieldset class="field">
        <legend class="eyebrow">Sticker colour</legend>
        <div class="swatches">
          {#each colors as c (c.token)}
            <label class="swatch" style="--sw: var({c.token})">
              <input type="radio" bind:group={color} value={c.token} />
              <span class="dot" aria-hidden="true"></span>
              {c.label}
            </label>
          {/each}
        </div>
      </fieldset>

      <fieldset class="field">
        <legend class="eyebrow">Background</legend>
        <div class="swatches">
          {#each backgrounds as b (b.value)}
            <label class="swatch">
              <input type="radio" bind:group={background} value={b.value} disabled={b.value === 'transparent' && format !== 'badge'} />
              {b.label}
            </label>
          {/each}
        </div>
      </fieldset>

      <fieldset class="field">
        <legend class="eyebrow">Format</legend>
        <div class="swatches">
          {#each formats as f (f.value)}
            <label class="swatch">
              <input type="radio" bind:group={format} value={f.value} />
              {f.label}
            </label>
          {/each}
        </div>
      </fieldset>

      <button class="button button-primary" type="submit" disabled={!ready}>Download PNG</button>
      <p class="filename">{filename}</p>
    </form>

    <div class="preview" class:checker={background === 'transparent'}>
      <canvas bind:this={canvas} aria-label="Preview: penélopebuilds {thing}" role="img"></canvas>
    </div>
  </div>
</section>

<style>
  .maker {
    padding: var(--spacing-16) 0 var(--spacing-24);
  }

  .grid {
    display: grid;
    gap: var(--spacing-12);
    align-items: start;
  }
  @media (min-width: 900px) {
    .grid {
      grid-template-columns: 22rem 1fr;
    }
    .preview {
      position: sticky;
      top: 6rem;
    }
  }

  .controls {
    display: grid;
    gap: var(--spacing-8);
  }

  .field {
    display: grid;
    gap: var(--spacing-3);
    margin: 0;
    padding: 0;
    border: 0;
    min-width: 0;
  }

  legend {
    padding: 0;
    margin-bottom: var(--spacing-3);
  }

  input[type='text'] {
    font: inherit;
    font-family: var(--font-display);
    font-size: 1.3rem;
    padding: var(--spacing-3) var(--spacing-4);
    background: var(--paper-card);
    border: 2px solid var(--ink);
    border-radius: var(--border-radius-card);
    color: var(--ink);
  }
  input[type='text']:focus-visible {
    outline: 3px solid var(--cobalt);
    outline-offset: 2px;
  }

  .presets,
  .swatches {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-2);
  }

  .preset {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.3rem 0.8rem;
    color: var(--paper);
    background: var(--accent);
    border: 1.5px solid var(--ink);
    border-radius: var(--border-radius-sticker);
    box-shadow: 2px 2px 0 var(--ink);
    cursor: pointer;
    transition: var(--transition-fast);
  }
  .preset:hover {
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--ink);
  }

  .swatch {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2);
    padding: 0.35rem 0.75rem;
    font-size: 0.9rem;
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: var(--border-radius-sticker);
    cursor: pointer;
  }
  .swatch:has(input:checked) {
    border-color: var(--ink);
    box-shadow: 2px 2px 0 var(--ink);
  }
  .swatch:has(input:disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .swatch:has(input:focus-visible) {
    outline: 3px solid var(--cobalt);
    outline-offset: 2px;
  }
  .swatch input {
    margin: 0;
    accent-color: var(--ink);
  }
  .dot {
    width: 0.9rem;
    height: 0.9rem;
    border-radius: 999px;
    background: var(--sw);
    border: 1.5px solid var(--ink);
  }

  .filename {
    margin: calc(var(--spacing-6) * -1) 0 0;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--ink-soft);
    overflow-wrap: anywhere;
  }

  .preview {
    display: grid;
    place-items: center;
    min-height: 16rem;
    padding: var(--spacing-8);
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: var(--border-radius-card);
    box-shadow: var(--shadow-card);
  }

  /* Checkerboard behind a transparent badge */
  .checker {
    background-color: #fff;
    background-image:
      linear-gradient(45deg, #e8e2d6 25%, transparent 25%),
      linear-gradient(-45deg, #e8e2d6 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #e8e2d6 75%),
      linear-gradient(-45deg, transparent 75%, #e8e2d6 75%);
    background-size: 20px 20px;
    background-position: 0 0, 0 10px, 10px -10px, -10px 0;
  }

  canvas {
    display: block;
    max-width: 100%;
    max-height: 70vh;
    height: auto;
  }
</style>
