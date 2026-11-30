<script>
  import { tick } from 'svelte';
  import { base } from '$lib/paths';
  import { BOOKING_URL } from '$lib/data/communitylab.js';
  import { questions, results, score } from '$lib/data/quiz.js';

  import { createEventDispatcher } from 'svelte';

  /** Fires `done` with the outcome (so the page can open the format finder) and `reset`. */
  const dispatch = createEventDispatcher();

  /** @type {Record<string, string>} */
  let picked = {};
  let step = 0;
  let finished = false;
  /** @type {HTMLElement} */ let root;

  $: q = questions[step];
  $: outcome = finished ? score(picked) : null;
  $: result = outcome ? results[outcome.winner] : null;

  /** @param {string} id */
  async function choose(id) {
    picked = { ...picked, [q.id]: id };
    if (step === questions.length - 1) {
      finished = true;
      dispatch('done', score(picked));
    } else {
      step += 1;
    }
    await tick();
    root?.querySelector('[data-focus]')?.focus({ preventScroll: true });
  }

  async function back() {
    if (finished) finished = false;
    else step = Math.max(0, step - 1);
    await tick();
    root?.querySelector('[data-focus]')?.focus({ preventScroll: true });
  }

  function restart() {
    picked = {};
    step = 0;
    finished = false;
    dispatch('reset');
  }

  /** The recap, so Penélope and the visitor can start the call from it. */
  $: recap = questions
    .map((x) => ({ label: x.short, answer: x.answers.find((a) => a.id === picked[x.id])?.label }))
    .filter((r) => r.answer);
</script>

<div class="quiz" bind:this={root}>
  {#if !finished}
    <p class="progress" aria-live="polite">Question {step + 1} of {questions.length}</p>
    <div class="bar" aria-hidden="true"><span style="width: {((step + 1) / questions.length) * 100}%"></span></div>

    <h3 class="q" data-focus tabindex="-1">{q.question}</h3>
    {#if q.hint}<p class="hint">{q.hint}</p>{/if}

    <div class="choices" role="group" aria-label={q.question}>
      {#each q.answers as a, i (a.id)}
        <button
          type="button"
          class="choice"
          style="--tilt: {i % 2 === 0 ? -0.8 : 0.8}deg"
          aria-pressed={picked[q.id] === a.id}
          on:click={() => choose(a.id)}
        >
          {a.label}
        </button>
      {/each}
    </div>

    {#if step > 0}<button type="button" class="link" on:click={back}>← Back</button>{/if}
  {:else if result && outcome}
    <p class="progress">Your answer</p>
    <h3 class="q" data-focus tabindex="-1">
      Start with <span class="serif-italic">{result.title}.</span>
    </h3>
    <p class="result-text">{result.text}</p>
    <div class="actions">
      <a class="button button-primary" href="{base}{result.href}">{result.cta} →</a>
      <a class="button" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
        >Book a call ↗<span class="visually-hidden"> (opens in a new tab)</span></a
      >
    </div>

    <details class="recap">
      <summary>Your answers</summary>
      <dl>
        {#each recap as r (r.label)}
          <div><dt>{r.label}</dt><dd>{r.answer}</dd></div>
        {/each}
      </dl>
    </details>

    <div class="small-actions">
      <button type="button" class="link" on:click={back}>← Change last answer</button>
      <button type="button" class="link" on:click={restart}>Start over</button>
    </div>
  {/if}
</div>

<style>
  .progress {
    margin: 0 0 var(--spacing-2);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  .bar {
    height: 6px;
    margin-bottom: var(--spacing-8);
    background: var(--line);
    border-radius: 3px;
  }

  .bar span {
    display: block;
    height: 100%;
    background: var(--terracotta);
    border-radius: 3px;
    transition: width 0.3s var(--ease-out);
  }

  .q {
    font-size: clamp(1.6rem, 3.5vw, 2.2rem);
    margin: 0 0 var(--spacing-4);
    max-width: 30ch;
  }

  .q:focus {
    outline: none;
  }

  .hint {
    margin: 0 0 var(--spacing-4);
    color: var(--ink-soft);
  }

  .choices {
    display: grid;
    gap: var(--spacing-4);
    margin-top: var(--spacing-6);
  }

  @media (min-width: 640px) {
    .choices {
      grid-template-columns: 1fr 1fr;
    }
  }

  .choice {
    padding: var(--spacing-5, 1.25rem) var(--spacing-6);
    text-align: left;
    font: inherit;
    font-size: 1.1rem;
    cursor: pointer;
    color: var(--ink);
    background: var(--paper-card);
    border: 2px solid var(--ink);
    border-radius: 12px;
    box-shadow: var(--shadow-sticker);
    transform: rotate(var(--tilt));
    transition:
      transform 0.25s var(--ease-out),
      box-shadow 0.25s var(--ease-out),
      background-color 0.25s var(--ease-out);
  }

  .choice:hover,
  .choice:focus-visible {
    transform: rotate(0deg) translate(-2px, -2px);
    box-shadow: var(--shadow-sticker-hover);
  }

  .choice[aria-pressed='true'] {
    transform: rotate(0deg);
    background: var(--ink);
    color: var(--paper);
    box-shadow: 4px 4px 0 var(--terracotta);
  }

  .result-text {
    max-width: 40rem;
    margin: 0 0 var(--spacing-6);
    color: var(--ink-soft);
    font-size: 1.1rem;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-4);
  }

  .recap {
    margin-top: var(--spacing-8);
    padding: var(--spacing-4) var(--spacing-6);
    background: var(--paper-card);
    border: 1px dashed var(--ink);
    border-radius: 8px;
  }

  .recap summary {
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: 0.85rem;
  }

  .recap dl {
    margin: var(--spacing-4) 0 0;
    display: grid;
    gap: var(--spacing-3);
  }

  .recap dt {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-soft);
  }

  .recap dd {
    margin: 0;
  }

  .small-actions {
    display: flex;
    gap: var(--spacing-6);
    margin-top: var(--spacing-6);
  }

  .link {
    margin-top: var(--spacing-6);
    padding: 0;
    font: inherit;
    color: var(--terracotta);
    text-decoration: underline;
    text-underline-offset: 4px;
    background: none;
    border: 0;
    cursor: pointer;
  }

  .small-actions .link {
    margin-top: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .choice,
    .choice:hover,
    .choice:focus-visible {
      transform: none;
      transition: none;
    }
    .bar span {
      transition: none;
    }
  }
</style>
