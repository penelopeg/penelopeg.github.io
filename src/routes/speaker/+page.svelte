<script>
  import { base } from '$lib/paths';
  import GatheringPhoto from '$lib/components/GatheringPhoto.svelte';
  import FilterTags from '$lib/components/FilterTags.svelte';
  import { getTagStyle } from '$lib/utils/tagStyles';
  
  const tagColors = {
    'tedx': { bg: '#e62b1e', text: 'white' },
    'conference': { bg: '#ff66b3', text: 'white' },
    'meetup': { bg: '#06b6d4', text: 'white' },
    'workshop': { bg: '#f59e0b', text: 'white' },
    'community': { bg: '#10b981', text: 'white' },
    'fireside chat': { bg: '#3b82f6', text: 'white' },
    'keynote': { bg: '#7c3aed', text: 'white' }
  };

  const talks = [
    {
      title: 'Informal Communities Will Save Humanity',
      description: 'A TEDx talk sharing a vision for how everyday individuals can create real impact through small intentional actions, simply by connecting and collaborating in informal communities.',
      location: 'Lagos',
      event: 'TedXPraça Gil Eanes',
      date: 'May 2025',
      type: 'tedx',
      image: '/images/tedx/tedx-stage-letters.jpg',
      url: 'https://www.youtube.com/watch?v=ntKrac2ySy8',
      duration: '15 min',
      language: 'English'
    },
    {
      title: 'Women of Impact - Community Driven Leadership',
      description: 'Women of Impact panel discussion on building and leading communities with purpose and authenticity.',
      location: 'Online',
      event: 'Women of Impact',
      date: 'November 2025',
      type: 'fireside chat',
      url: 'https://www.youtube.com/watch?v=FYHDGzG_rdE',
    },
    {
      title: 'The Power of Community',
      description: 'Closing Keynote in Geek Sessions Conf 2025. Some of the Org members come to stage to talk about the 15 years of GeekSessions and the road that led to the conference through the power of community.',
      location: 'Geek Sessions Conf',
      event: 'Geek Sessions Conf',
      date: 'February 2025',
      type: ['keynote', 'conference'],
      url: 'https://www.youtube.com/watch?v=yAP5cPrmO-I',
    },
    {
      title: 'Fireside chat - Remote work and how it\'s changing',
      description: 'We sat 5 people around a coffee table and had a relaxed chat about remote work.',
      location: 'Gimnasio Clube de Faro',
      event: 'Geek Sessions',
      date: 'November 2022',
      type: 'fireside chat',
      url: 'https://www.youtube.com/watch?v=xgZSvVOZhoM',
    },
    {
      title: 'Get hooked on React: How to use React Hooks',
      description: 'Get immersed into a cheeky explanation of how react hooks work, including how to code a booty counter if you\'re Captain Hook',
      location: 'Gimnasio Clube de Faro',
      event: 'Geek Girls Portugal',
      date: 'February 2020',
      type: 'meetup',
    }
  ];

  const types = [...new Set(talks.flatMap(talk => 
    Array.isArray(talk.type) ? talk.type : [talk.type]
  ))].sort();
  
  let selectedType = '';

  $: filteredTalks = selectedType 
    ? talks.filter(talk => {
        const types = Array.isArray(talk.type) ? talk.type : [talk.type];
        return types.includes(selectedType);
      })
    : talks;

  function normalizeTalkTypes(talk) {
    return Array.isArray(talk.type) ? talk.type : [talk.type];
  }

  const bio = [
    "Penélope Gonçalves is a community builder, co-founder and engineering leader based in Faro, Portugal, working where tech, community and regional development meet.",
    "Since 2021 she has been part of the team behind Geek Sessions Faro, a grassroots community that brings the Algarve's tech scene together through talks, workshops and meetups. In 2024 she co-founded local.foundation, where she is Head of Signals, researching how communities shape resilient regions and building tools for ecosystem builders. She also leads a development team at Centric Software and is Secretary of the General Assembly of 351 Portuguese Startup Association.",
    "She has organised, facilitated and spoken at events including Techstars Startup Weekend, Impact Hackers, Shift Faro, Geek Girls Portugal, Agile Connect, Portugal Tech Week and Algarve Buildathon, and was a TEDx Praça Gil Eanes speaker in 2025. Her work has been recognised with a Top 3 Developers distinction at the Portuguese Women in Tech Awards (2018), a Top 5 Best Community Leads ranking, and a Top 10 finalist place at the Rising Female Awards.",
    "A software engineer by training, she also writes, draws and paints, and believes being \"the impostor\" is just proof you're brave enough to try something new."
  ];

  let copied = false;

  async function copyBio() {
    try {
      await navigator.clipboard.writeText(bio.join('\n\n'));
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }

  function getTalkTagStyle(tag) {
    return getTagStyle(tag, tagColors);
  }
</script>

<div class="speaker-hero ct-hero">
  <div class="container">
    <h1 class="chaos-rotate-1">Speaker</h1>
    <div class="handwritten" style="position: absolute; top: 20px; right: 20px; z-index: 100;">
      yapping!
    </div>
    <p class="lead chaos-spacing">Sharing insights and experiences by yapping a considerate amount</p>
    <div class="hero-actions" style="position: relative;">
      <a href="{base}/portfolio" class="button button-secondary chaos-rotate-2">What else?</a>
      <div class="handwritten" style="position: absolute; bottom: -20px; left: 50%; transform: translateX(-50%); z-index: 100;">
        more stuff!
      </div>
    </div>
  </div>
</div>

<GatheringPhoto
  src="/images/tedx/tedx-stage-talk.jpg"
  alt="Penélope on the TEDx Praça Gil Eanes stage in front of a slide reading Selfish, Self-centered, Self-doubt"
  caption="TEDx Praça Gil Eanes, 2025"
  width={799}
  height={533}
/>

<section class="speaker-bio" aria-labelledby="bio-title">
  <div class="container">
    <details class="bio-card wonky-border">
      <summary><h2 id="bio-title">Bio</h2></summary>
      <div class="bio-body">
        {#each bio as paragraph}
          <p>{paragraph}</p>
        {/each}
        <button type="button" class="button" on:click={copyBio}>{copied ? 'Copied' : 'Copy bio'}</button>
      </div>
    </details>
  </div>
</section>

<div class="speaker-content">
  <div class="container">
    <FilterTags 
      items={types}
      colors={tagColors}
      bind:selected={selectedType}
    />

    <div class="talks-grid">
      {#each filteredTalks as talk}
        <div class="talk-card wonky-border chaos-rotate-1">
          {#if talk.image}
            <img class="talk-image" src="{base}{talk.image}" alt="Penélope on the TEDx stage" width="799" height="533" loading="lazy" />
          {:else}
            <div class="talk-placeholder" style={getTalkTagStyle(talk.type)}>
              <span>{talk.type}</span>
            </div>
          {/if}
          <div class="talk-info">
            <div class="title-row">
              <h3 class="scribble-underline">{talk.title}</h3>
              {#if talk.url}
                <a href={talk.url} class="external-link" target="_blank" rel="noopener noreferrer" aria-label="{talk.title} (opens in a new tab)">
                  <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true" focusable="false">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              {/if}
            </div>
            <div class="talk-meta">
              <span class="talk-date">{talk.date}</span>
              <div class="talk-types">
                {#each normalizeTalkTypes(talk) as type}
                  <span class="talk-type" style={getTalkTagStyle(type)}>{type}</span>
                {/each}
              </div>
            </div>
            <p>{talk.description}</p>
            <div class="talk-details">
              {#if talk.event}
                <span class="detail-tag">{talk.event}</span>
              {/if}
              {#if talk.location}
                <span class="detail-tag">{talk.location}</span>
              {/if}
              {#if talk.duration}
                <span class="detail-tag">{talk.duration}</span>
              {/if}
              {#if talk.language}
                <span class="detail-tag">{talk.language}</span>
              {/if}
            </div>
          </div>
          <div class="handwritten" style="position: absolute; top: -15px; right: -25px; z-index: 100;">
            first one!
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .speaker-hero {
    /* sunset hero via ct-hero class */
  }

  .lead {
    font-size: 1.25rem;
    max-width: 48rem;
    margin: 0 auto;
  }

  .speaker-content {
    padding: var(--spacing-8) 0;

  }

  .talks-grid {
    display: grid;
    gap: var(--spacing-4);
    grid-template-columns: repeat(1, 1fr);
  }

  @media (min-width: 768px) {
    .talks-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 1024px) {
    .talks-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .talk-card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    transition: transform 0.3s ease;
    position: relative;
  }

  .talk-card:hover {
    transform: translateY(-4px) rotate(1deg);
  }

  .talk-card:hover .external-link {
    opacity: 1;
  }

  .talk-image {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  .talk-placeholder {
    aspect-ratio: 16/9;
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: capitalize;
    font-weight: 500;
    font-size: 1.2rem;
  }

  .talk-info {
    padding: var(--spacing-3);
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .title-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--spacing-2);
    margin-bottom: var(--spacing-2);
  }

  .talk-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
    margin-bottom: var(--spacing-4);
    flex-wrap: wrap;
  }

  .talk-types {
    display: flex;
    gap: var(--spacing-2);
    flex-wrap: wrap;
  }

  .talk-type {
    padding: var(--spacing-1) var(--spacing-3);
    border-radius: 0;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    border: 2px solid rgba(0, 0, 0, 0.4);
    box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
    position: relative;
  }

  .talk-type:nth-child(odd) {
    transform: rotate(-0.5deg);
  }

  .talk-type:nth-child(even) {
    transform: rotate(0.5deg);
  }

  .talk-type:nth-child(3n) {
    transform: rotate(0deg) translateY(-1px);
  }

  .talk-date {
    color: var(--color-text-light);
    font-size: 0.875rem;
  }

  .external-link {
    color: var(--color-text-light);
    opacity: 0.5;
    transition: opacity 0.3s ease;
  }

  .talk-details {
    margin-top: auto;
    padding-top: var(--spacing-4);
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-2);
  }

  .detail-tag {
    font-size: 0.7rem;
    padding: var(--spacing-1) var(--spacing-2);
    background: var(--color-background);
    border: 2px solid var(--color-text-light);
    border-radius: 0;
    color: var(--color-text-light);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.2px;
    box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.15);
  }

  .detail-tag:nth-child(odd) {
    transform: rotate(-0.3deg);
  }

  .detail-tag:nth-child(even) {
    transform: rotate(0.3deg);
  }

  .hero-actions {
    display: flex;
    gap: var(--spacing-4);
    justify-content: center;
    margin-top: var(--spacing-6);
    position: relative;
  }

  /* Sticker-style Button Overrides */
  .hero-actions .button {
    font-size: 1rem;
    transform: rotate(-1.5deg);
    --hover-rotate: -1.5deg;
  }

  .hero-actions .button:hover {
    transform: translateY(-4px) rotate(calc(var(--hover-rotate) * 1.5));
  }

  .speaker-bio {
    padding: var(--spacing-12) 0 0;
  }

  .bio-card {
    max-width: 52rem;
    padding: var(--spacing-6);
    background: var(--paper-card);
  }

  .bio-card summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-4);
    cursor: pointer;
    list-style: none;
  }

  .bio-card summary::-webkit-details-marker {
    display: none;
  }

  .bio-card summary::after {
    content: '+';
    font-family: var(--font-mono);
    font-size: 1.5rem;
    color: var(--terracotta);
  }

  .bio-card[open] summary::after {
    content: '−';
  }

  .bio-card summary:focus-visible {
    outline: 3px solid var(--cobalt);
    outline-offset: 4px;
  }

  .bio-card summary h2 {
    margin: 0;
  }

  .bio-body {
    margin-top: var(--spacing-4);
  }

  .bio-card p {
    color: var(--ink-soft);
  }

  .bio-card p:last-child {
    margin-bottom: 0;
  }
</style>