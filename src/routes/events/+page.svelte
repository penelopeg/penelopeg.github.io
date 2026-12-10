<script>
  import { base } from '$lib/paths';
  import FilterTags from '$lib/components/FilterTags.svelte';
  import { getTagStyle } from '$lib/utils/tagStyles';
  import HeroPhoto from '$lib/components/HeroPhoto.svelte';
  import PhotoCut from '$lib/components/PhotoCut.svelte';
  import VideoEmbed from '$lib/components/VideoEmbed.svelte';
  import ServiceProof from '$lib/components/proof/ServiceProof.svelte';
  import BuildsBadge from '$lib/components/brand/BuildsBadge.svelte';
  import { tracks } from '$lib/data/tracks.js';
  import { BOOKING_URL } from '$lib/data/communitylab.js';

  
  const tagColors = {
    'conference': { bg: '#2a44e0', text: 'white' },
    'hackathon': { bg: '#b4492b', text: 'white' },
    'talk': { bg: '#8a5a0c', text: 'white' },
    'workshop': { bg: '#4d5a2b', text: 'white' },
    'community': { bg: '#3f6b57', text: 'white' },
    'fireside chat': { bg: '#9b3a4a', text: 'white' },
    'lan party': { bg: '#2f3236', text: 'white' }
  };

  const events = [
    {
      title: 'Up! Impulso',
      description: 'Speed mentoring rounds for social innovation projects, part of Algarve up! Social, an initiative by ANJE.',
      locations: ['Algarve'],
      date: 'November 27, 2026',
      type: 'workshop',
      url: 'https://www.instagram.com/reel/DgSCsSws7Dd/?avpt=MXVhNGxlbnVhaDhpag=='
    },
    {
      title: 'SheSapiens Community Leaders Retreat',
      description: 'Retreat for SheSapiens community leaders to work on the future of their community and on themselves, hosted and facilitated in collaboration between local.foundation and flourish mode.',
      locations: ['Fonte do Palheiro, Algarve'],
      date: 'September 11-13, 2026',
      type: 'workshop',
      url: 'https://www.instagram.com/p/DdQ-dBWop0s/'
    },
    {
      title: 'Portugal Tech Week Palace',
      description: 'National tech event showcasing innovation and technology across Portugal.',
      locations: ['Lisbon'],
      date: 'November 2025, November 2026',
      type: 'conference',
      url: 'https://portugaltechweek.com'
    },
    {
      title: 'Geek Sessions',
      description: '15 years of monthly tech meetups in Algarve, featuring talks, workshops and networking.',
      locations: ['Faro', 'Portimão', 'Albufeira', 'Loulé', 'Online'],
      date: '2021 - Present',
      type: ['talk', 'fireside chat', 'workshop'],
      image: '/images/events/geek-sessions.jpg',
      url: 'https://geeksessions.io'
    },
    {
      title: 'Techstars Startup Weekend',
      description: 'Facilitated multiple Startup Weekend events across Portugal, helping entrepreneurs build their first MVP.',
      locations: ['Faro', 'Coimbra', 'Albufeira', 'Évora', 'Lagos', 'Loulé', 'Madeira'],
      date: '2023 - Present',
      type: 'hackathon',
      image: '/images/events/startup-weekend.jpg',
      url: 'https://techstars.com'
    },
    {
      title: 'Impact Hackers - Social Hackathon',
      description: 'A social impact hackathon focused on solving local community challenges through technology.',
      locations: ['Faro'],
      date: 'November 2024',
      type: 'hackathon',
      image: '/images/events/impact-hackers.jpg',
      video: 'qPCTfLvlO2E',
      url: 'https://impacthackerscommunity.com'
    },
    {
      title: 'Geek Sessions Conf',
      description: 'Tech conference in the Algarve region, bringing together developers, designers, and tech enthusiasts.',
      locations: ['Faro'],
      date: 'February 2025, March 2026',
      type: 'conference',
      image: '/images/events/geek-sessions-conf.jpg',
      url: 'https://geeksessionsconf.pt'
    },
    {
      title: 'Meetballs by Geek Sessions',
      description: 'Weekly sessions where the community decides what to run.',
      date: 'Weekly',
      type: 'community',
      image: '/images/events/meetballs.jpg',
      url: 'https://meetballs.org'
    },
    {
      title: 'Eléctrico Pitch',
      description: 'Startup pitch competition taking place in Lisbon\'s iconic trams.',
      locations: ['Lisbon'],
      date: 'November 2025',
      type: 'conference'
    },
    {
      title: 'Algarve Buildathon',
      description: 'Made with Algarve Evolution. Building solutions for the Algarve region using No-Code and AI technologies',
      locations: ['Algarve'],
      date: 'November 2025',
      type: 'hackathon'
    },
    {
      title: 'Geek Sessions x LOFT Summer Party',
      description: 'Summer tech and networking party by Geek Sessions and LOFT.',
      locations: ['Faro'],
      date: 'August 2025',
      type: 'community'
    },
    {
      title: 'Agile Connect',
      description: 'Online events connecting agile practitioners and enthusiasts.',
      date: '2020 - 2021',
      type: 'talk'
    },
    {
      title: 'Geek Girls Portugal',
      description: 'Building a supportive community for women in tech through events and mentorship.',
      date: '2018 - 2021',
      type: 'community',
      // image: '{base}/images/events/geekgirls.jpg',
      url: 'https://geekgirlsportugal.pt'
    },
    {
      title: 'Shift Faro',
      description: 'Shift Faro is an event consisting of a Hackathon, Workshops and Talks for beginners and experts alike created and sponsored by multiple entities of the Algarve region.',
      date: '2018',
      type: 'conference'
    },
    {
      title: 'TOPAS sul',
      description: 'TOPAS Sul is a programming Challenge to high school students',
      date: '2016',
      type: 'hackathon'
    },
    {
      title: 'NEI Lan Party',
      description: 'Gaming and technology event at University of Algarve.',
      date: '2016',
      type: 'lan party'
    }
  ];

  const types = [...new Set(events.flatMap(event => 
    Array.isArray(event.type) ? event.type : [event.type]
  ))].sort();
  
  let selectedType = '';

  $: filteredEvents = selectedType 
    ? events.filter(event => {
        const types = Array.isArray(event.type) ? event.type : [event.type];
        return types.includes(selectedType);
      })
    : events;

  function normalizeEventTypes(event) {
    return Array.isArray(event.type) ? event.type : [event.type];
  }

  function getEventTagStyle(tag) {
    return getTagStyle(tag, tagColors);
  }
</script>

<svelte:head>
  <title>Events and spaces for communities · Penélope Gonçalves</title>
  <meta name="description" content="Events, hackathons and formats by Penélope Gonçalves: Meetballs, Geek Sessions, Impact Hackers and the SheSapiens Leaders Retreat in Portugal." />
</svelte:head>

<div class="events-hero ct-hero">
  <HeroPhoto src="/images/community-map/exhibit-opening.jpg" position="center 45%" />
  <div class="container">
    <p class="hero-badge"><BuildsBadge thing="spaces" color={tracks.spaces.color} on="hero" /></p>
    <h1>Spaces <span class="serif-italic">to play in.</span></h1>
    <p class="lead">Events and formats where different people solve problems together, in venues that don't usually allow it.</p>
  </div>
</div>

<section class="service-call" aria-labelledby="service-call-title">
  <div class="container service-call-grid">
    <div class="service-call-cut">
      <PhotoCut
        src="/images/gatherings/arched-hall-gathering.jpg"
        shape="torn"
        tilt={-2}
        width="100%"
        seed={7}
      />
    </div>
    <div>
      <h2 id="service-call-title">Need a room that gets people talking?</h2>
      <p>
        I design and run events and formats around your problem: hackathons, retreats, meetups and speed mentoring.
        Tell me who needs to meet, and we'll build the room.
      </p>
    </div>
    <a class="button button-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
      >Book a call<span class="visually-hidden"> (opens in a new tab)</span></a
    >
  </div>
</section>

<ServiceProof track="spaces" />

<div class="events-content">
  <div class="container">
    <h2 class="events-intro">Curious about what formats I've run?</h2>
    <FilterTags 
      items={types}
      colors={tagColors}
      bind:selected={selectedType}
    />

    <div class="events-grid">
      {#each filteredEvents as event}
        <div class="event-card card" class:has-link={event.url}>
          {#if event.video}
            <div class="event-video">
              <VideoEmbed id={event.video} title="{event.title}, event footage" />
            </div>
          {:else if event.image}
            <div class="event-image">
              <img src="{base}{event.image}" alt={event.title} loading="lazy" />
            </div>
          {:else}
            <div class="event-placeholder" style={getEventTagStyle(event.type)}>
              <span>{event.type}</span>
            </div>
          {/if}
          <div class="event-info">
            <div class="title-row">
              <h3>{event.title}</h3>
              {#if event.url}
                <a href={event.url} class="external-link" target="_blank" rel="noopener noreferrer" aria-label="{event.title} (opens in a new tab)">
                  <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              {/if}
            </div>
            <div class="event-meta">
              <span class="event-date">{event.date}</span>
              <div class="event-types">
                {#each normalizeEventTypes(event) as type}
                  <span class="event-type" style={getEventTagStyle(type)}>{type}</span>
                {/each}
              </div>
            </div>
            <p>{event.description}</p>
            {#if event.locations}
              <div class="event-locations">
                {#each event.locations as location}
                  <span class="location-tag">{location}</span>
                {/each}
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .hero-badge {
    margin: 0 0 var(--spacing-6);
  }

  .service-call {
    padding: var(--spacing-12) 0 var(--spacing-4);
  }
  .service-call-grid {
    display: grid;
    gap: var(--spacing-6);
    align-items: center;
  }
  .service-call-cut {
    width: min(15rem, 70vw);
  }
  @media (min-width: 800px) {
    .service-call-grid {
      grid-template-columns: 15rem 1fr auto;
      gap: var(--spacing-12);
    }
    .service-call-cut {
      width: 100%;
    }
  }
  .service-call h2 {
    font-family: var(--font-display);
    font-size: clamp(1.7rem, 4vw, 2.4rem);
    margin: 0 0 var(--spacing-3);
  }
  .service-call p {
    margin: 0;
    max-width: 40rem;
    color: var(--ink-soft);
  }

  .events-hero {
    /* sunset hero via ct-hero class */
  }

  .lead {
    font-size: 1.25rem;
  }

  .events-intro {
    margin: 0 0 var(--spacing-6);
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 3vw, 2rem);
  }

  .events-content {
    padding: var(--spacing-16) 0;
  }

  .events-grid {
    display: grid;
    gap: var(--spacing-6);
    grid-template-columns: repeat(1, 1fr);
  }

  @media (min-width: 768px) {
    .events-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 1024px) {
    .events-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .event-card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    transition: transform 0.3s ease;
  }

  .event-card {
    position: relative;
  }

  .event-card:hover {
    transform: translateY(-4px);
  }

  .event-card.has-link:focus-within {
    outline: 3px solid var(--cobalt);
    outline-offset: 3px;
  }

  /* stretched link: the arrow link covers the whole card */
  .external-link::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  .external-link:focus-visible {
    outline: none;
  }

  .event-card.has-link {
    cursor: pointer;
  }

  .event-card:hover .external-link {
    opacity: 1;
  }

  .event-video :global(.video) {
    border-radius: 0;
    box-shadow: none;
    border-width: 0 0 2px;
  }

  .event-image {
    aspect-ratio: 16/9;
    overflow: hidden;
  }

  .event-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .event-placeholder {
    aspect-ratio: 16/9;
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: capitalize;
    font-weight: 500;
  }

  .event-info {
    padding: var(--spacing-4);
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

  .event-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
    margin-bottom: var(--spacing-4);
  }

  .event-types {
    display: flex;
    gap: var(--spacing-2);
    flex-wrap: wrap;
  }

  .event-type {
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

  .event-type:nth-child(odd) {
    transform: rotate(-0.5deg);
  }

  .event-type:nth-child(even) {
    transform: rotate(0.5deg);
  }

  .event-type:nth-child(3n) {
    transform: rotate(0deg) translateY(-1px);
  }

  .event-date {
    color: var(--color-text-light);
    font-size: 0.875rem;
  }

  .external-link {
    color: var(--color-text-light);
    opacity: 0.5;
    transition: opacity 0.3s ease;
  }

  .event-locations {
    margin-top: auto;
    padding-top: var(--spacing-4);
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-2);
  }

  .location-tag {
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

  .location-tag:nth-child(odd) {
    transform: rotate(-0.3deg);
  }

  .location-tag:nth-child(even) {
    transform: rotate(0.3deg);
  }
</style>
