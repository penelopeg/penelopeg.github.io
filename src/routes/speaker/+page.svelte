<script>
  import { base } from '$lib/paths';
  import GatheringPhoto from '$lib/components/GatheringPhoto.svelte';
  import HeroPhoto from '$lib/components/HeroPhoto.svelte';
  import FilterTags from '$lib/components/FilterTags.svelte';
  import { getTagStyle } from '$lib/utils/tagStyles';
  
  const tagColors = {
    // Palette colours, as on /events; white text passes 4.5:1 on each
    'tedx': { bg: '#b4492b', text: 'white' },
    'conference': { bg: '#2a44e0', text: 'white' },
    'meetup': { bg: '#3f6b57', text: 'white' },
    'workshop': { bg: '#4d5a2b', text: 'white' },
    'community': { bg: '#3f6b57', text: 'white' },
    'fireside chat': { bg: '#9b3a4a', text: 'white' },
    'keynote': { bg: '#8a5a0c', text: 'white' }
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
  <HeroPhoto src="/images/tedx/tedx-spotlight.jpg" position="center 40%" />
  <div class="container">
    <h1>Speaker</h1>
    <p class="lead">Sharing insights and experiences by yapping a considerate amount.</p>
    <div class="hero-actions">
      <a href="{base}/portfolio" class="button button-primary">What else?</a>
      <span class="handwritten hero-note" aria-hidden="true">more stuff!</span>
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
    <details class="bio-card card">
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
      {#each filteredTalks as talk, i (talk.title)}
        <div class="talk-card card" class:has-link={talk.url}>
          {#if talk.image}
            <img class="talk-image" src="{base}{talk.image}" alt="Penélope on the TEDx stage" width="799" height="533" loading="lazy" />
          {:else}
            <div class="talk-placeholder" style={getTalkTagStyle(talk.type)}>
              <span>{talk.type}</span>
            </div>
          {/if}
          <div class="talk-info">
            <div class="title-row">
              <h3>{talk.title}</h3>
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
          {#if i === 0 && !selectedType}<span class="handwritten first-note" aria-hidden="true">first one!</span>{/if}
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .speaker-hero .container {
    max-width: var(--container-max, 72rem);
  }

  .speaker-hero h1 {
    margin: 0 0 var(--spacing-4);
    font-size: clamp(2.6rem, 6vw, 4.6rem);
    line-height: 1.02;
  }

  .lead {
    font-size: 1.25rem;
    max-width: 40rem;
    margin: 0;
  }

  .speaker-content {
    padding: var(--spacing-12) 0 var(--spacing-16);
  }

  .talks-grid {
    display: grid;
    gap: var(--spacing-8) var(--spacing-6);
    margin-top: var(--spacing-8);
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

  /* Same card as /events: photo or coloured block on top, full bleed */
  .talk-card {
    display: flex;
    flex-direction: column;
    padding: 0;
    overflow: visible;
    color: inherit;
  }

  .talk-image,
  .talk-placeholder {
    border-radius: var(--border-radius-card) var(--border-radius-card) 0 0;
  }

  .talk-card.has-link:focus-within {
    outline: 3px solid var(--cobalt);
    outline-offset: 3px;
  }

  /* Stretched link: the corner icon covers the whole card */
  .external-link::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  .external-link:focus-visible {
    outline: none;
  }

  .first-note {
    position: absolute;
    top: -1.2rem;
    right: -0.5rem;
    z-index: 3;
    font-size: 1.5rem;
    transform: rotate(4deg);
  }

  .talk-info h3 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.3rem;
    line-height: 1.2;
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
    padding: var(--spacing-5, 1.25rem) var(--spacing-6) var(--spacing-6);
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
    border-radius: var(--border-radius-sticker);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    border: 1.5px solid var(--ink);
    box-shadow: 2px 2px 0 var(--ink);
    position: relative;
  }


  .talk-date {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--ink-soft);
  }

  .external-link {
    color: var(--ink-soft);
    opacity: 0.7;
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
    font-family: var(--font-mono);
    font-size: 0.7rem;
    padding: 0.15rem 0.55rem;
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: var(--border-radius-sticker);
    color: var(--ink-soft);
    letter-spacing: 0.04em;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
    margin-top: var(--spacing-8);
  }

  .hero-note {
    font-size: 1.6rem;
    color: var(--on-hero);
    transform: rotate(-4deg);
  }

  .speaker-bio {
    padding: var(--spacing-12) 0 0;
  }

  .bio-card {
    max-width: 52rem;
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