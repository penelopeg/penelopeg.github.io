<script>
  import { base } from '$lib/paths';
  import { createEventDispatcher, tick } from 'svelte';
  import BuildsBadge from './BuildsBadge.svelte';
  import { tracks, trackKeys } from '$lib/data/tracks.js';

  /**
   * "penélopebuilds [communities ▾]": the badge's sticker is a dropdown.
   * mode 'select': picking a vertical changes `value` (bind:value) and fires `change`.
   * mode 'links': each vertical is a link to its page (service page heroes).
   */

  /** @type {import('$lib/data/tracks.js').Track} */
  export let value = 'communities';
  /** @type {'select' | 'links'} */
  export let mode = 'select';
  /** @type {'sm' | 'md' | 'lg'} */
  export let size = 'md';
  /** @type {'paper' | 'hero'} */
  export let on = 'paper';
  /** Accessible name for the button, e.g. "What I build". */
  export let label = 'What I build';

  const dispatch = createEventDispatcher();
  const id = `builds-picker-${Math.random().toString(36).slice(2, 8)}`;

  let open = false;
  /** @type {HTMLButtonElement} */
  let button;
  /** @type {HTMLElement} */
  let root;
  /** @type {HTMLElement[]} */
  const items = [];

  async function toggle(/** @type {boolean} */ next = !open) {
    open = next;
    if (open) {
      await tick();
      items[trackKeys.indexOf(value)]?.focus();
    }
  }

  function choose(/** @type {import('$lib/data/tracks.js').Track} */ key) {
    value = key;
    dispatch('change', key);
    open = false;
    button?.focus();
  }

  /** Arrow keys move through the list; Escape closes it. */
  function onListKey(/** @type {KeyboardEvent} */ e) {
    const i = items.indexOf(/** @type {HTMLElement} */ (document.activeElement));
    const n = trackKeys.length;
    let next = -1;
    if (e.key === 'ArrowDown') next = (i + 1) % n;
    if (e.key === 'ArrowUp') next = (i - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (e.key === 'Escape') {
      e.preventDefault();
      open = false;
      button.focus();
      return;
    }
    if (e.key === 'Tab') open = false;
    if (next < 0) return;
    e.preventDefault();
    items[next]?.focus();
  }

  function onButtonKey(/** @type {KeyboardEvent} */ e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      toggle(true);
    }
  }

  /** Close when clicking anywhere else */
  function onWindowClick(/** @type {MouseEvent} */ e) {
    if (open && root && !root.contains(/** @type {Node} */ (e.target))) open = false;
  }

  $: current = tracks[value];
</script>

<svelte:window on:click={onWindowClick} />

<span class="picker" class:open bind:this={root}>
  <BuildsBadge {size} {on}>
    <button
      bind:this={button}
      type="button"
      class="sticker trigger"
      style="--accent: {current.color}; --tilt: -2deg"
      aria-expanded={open}
      aria-controls={id}
      aria-label="{label}: {value}"
      on:click={() => toggle()}
      on:keydown={onButtonKey}
    >
      <span class="current">{value}</span>
      <svg class="caret" viewBox="0 0 12 8" aria-hidden="true" focusable="false"><path d="M1 1.5 6 6.5 11 1.5" /></svg>
    </button>
  </BuildsBadge>

  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <ul {id} class="menu" hidden={!open} on:keydown={onListKey}>
    {#each trackKeys as key, i (key)}
      {@const t = tracks[key]}
      <li>
        {#if mode === 'links'}
          <a
            bind:this={items[i]}
            href="{base}{t.href}"
            class="item"
            style="--accent: {t.color}"
            aria-current={key === value ? 'page' : undefined}
            on:click={() => (open = false)}
          >
            <span class="dot" aria-hidden="true"></span>{key}
          </a>
        {:else}
          <button
            bind:this={items[i]}
            type="button"
            class="item"
            style="--accent: {t.color}"
            aria-current={key === value ? 'true' : undefined}
            on:click={() => choose(key)}
          >
            <span class="dot" aria-hidden="true"></span>{key}
          </button>
        {/if}
      </li>
    {/each}
  </ul>
</span>

<style>
  .picker {
    position: relative;
    display: inline-block;
    justify-self: start;
    width: fit-content;
  }

  /* The sticker is the button: BuildsBadge gives it the sticker look */
  .picker .trigger {
    display: inline-flex;
    white-space: nowrap;
    align-items: center;
    gap: 0.35em;
    font: inherit;
    font-weight: 600;
    line-height: 1;
    cursor: pointer;
    transition:
      transform 0.2s var(--ease-out),
      box-shadow 0.2s var(--ease-out);
  }

  .trigger:hover {
    transform: rotate(-1deg) translate(-1px, -1px);
    box-shadow: 0.16em 0.16em 0 var(--ink);
  }

  .trigger:focus-visible {
    outline: 3px solid var(--cobalt);
    outline-offset: 4px;
  }

  .caret {
    flex: none;
    width: 0.45em;
    height: 0.45em;
    margin-top: 0.1em;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 0.2s var(--ease-out);
  }

  .open .caret {
    transform: rotate(180deg);
  }

  /* The menu: a paper card pinned under the sticker */
  .menu {
    position: absolute;
    z-index: 20;
    top: calc(100% + 0.6rem);
    right: 0;
    max-width: calc(100vw - 2rem);
    min-width: 13rem;
    margin: 0;
    padding: var(--spacing-2);
    list-style: none;
    background: var(--paper-card);
    border: 2px solid var(--ink);
    border-radius: var(--border-radius-card);
    box-shadow: 4px 4px 0 var(--ink);
    font-family: var(--font-display);
    font-size: 1.15rem;
    letter-spacing: -0.01em;
  }

  .menu:not([hidden]) {
    animation: drop 0.18s var(--ease-out);
  }

  @keyframes drop {
    from {
      opacity: 0;
      transform: translateY(-4px) rotate(-0.5deg);
    }
  }

  .item {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    width: 100%;
    padding: var(--spacing-2) var(--spacing-3);
    font: inherit;
    font-weight: 600;
    text-align: left;
    text-decoration: none;
    color: var(--ink);
    background: none;
    border: 0;
    border-radius: 4px;
    cursor: pointer;
  }

  .item:hover,
  .item:focus-visible {
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    outline: none;
  }

  .item:focus-visible {
    box-shadow: inset 0 0 0 2px var(--cobalt);
  }

  .item[aria-current] {
    color: var(--accent);
  }

  .dot {
    flex: none;
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 999px;
    background: var(--accent);
    border: 1.5px solid var(--ink);
  }

  .item[aria-current] .dot {
    box-shadow: 0 0 0 2px var(--paper-card), 0 0 0 3.5px var(--accent);
  }

  @media (prefers-reduced-motion: reduce) {
    .trigger,
    .caret {
      transition: none;
    }
    .trigger:hover {
      transform: rotate(-2deg);
    }
    .menu:not([hidden]) {
      animation: none;
    }
  }
</style>
