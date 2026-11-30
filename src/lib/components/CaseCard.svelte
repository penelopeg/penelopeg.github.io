<script>
  /** @type {import('$lib/data/cases.js').CaseStudy} */
  export let study;

  const steps = /** @type {const} */ ([
    ['Brief', 'brief'],
    ['Reasoning', 'reasoning'],
    ['Outcome', 'outcome']
  ]);
</script>

<article class="case card">
  <header>
    <p class="eyebrow">Case study{#if study.draft} · <span class="draft">Draft</span>{/if}</p>
    <h3>{study.title}</h3>
    <p class="tagline">{study.tagline}</p>
  </header>

  <dl>
    {#each steps as [label, key] (key)}
      <div class="step">
        <dt>{label}</dt>
        <dd>{study[key] || 'Coming soon.'}</dd>
      </div>
    {/each}
  </dl>

  {#if study.links?.length}
    <ul class="links">
      {#each study.links as link (link.href)}
        <li>
          <a href={link.href} target="_blank" rel="noopener noreferrer"
            >{link.label} ↗<span class="visually-hidden"> (opens in a new tab)</span></a
          >
        </li>
      {/each}
    </ul>
  {/if}
</article>

<style>
  .case {
    padding: var(--spacing-8);
    display: grid;
    gap: var(--spacing-6);
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: 0.75rem;
  }
  h3 {
    font-family: var(--font-display);
    font-size: 1.6rem;
    margin: var(--spacing-2) 0;
  }
  .tagline {
    color: var(--ink-soft);
    margin: 0;
  }
  .draft {
    color: var(--terracotta);
  }
  dl {
    display: grid;
    gap: var(--spacing-4);
    margin: 0;
  }
  dt {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }
  dd {
    margin: var(--spacing-1) 0 0;
  }
  .links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-4);
  }
  .links a {
    color: var(--terracotta);
    font-weight: 600;
  }
</style>
