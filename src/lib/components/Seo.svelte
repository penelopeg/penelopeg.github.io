<script>
  import { base } from '$lib/paths';
  import { page } from '$app/state';

  const siteURL = 'https://penelopebuilds.me';

  export let title = 'Penélope Gonçalves · Building spaces & communities that co-create the future';
  export let description =
    'Penélope Gonçalves: community builder, founder of local.foundation, tech lead and writer in the Algarve. Hackathons, creative tech, interactive installations and stories.';
  export let keywords =
    'Penélope Gonçalves, penelopeg, penelopebuilds, Community Builder, Tech Lead, local.foundation, Geek Sessions Faro, Impact Hackers, Algarve tech, Portuguese Women in Tech';
  export let image = siteURL + '/images/profile/penelope.jpeg';

  // Route ids are base-independent; every route is static, with trailing slashes
  const canonicalFor = (routeId) => siteURL + (routeId ?? '/').replace(/\/?$/, '/');

  const personId = siteURL + '/#penelope';

  /** Communities and organisations Penélope is part of. `founder` only where she founded it. */
  const orgs = [
    { name: 'local.foundation', url: 'https://local.foundation', founder: true, description: 'Research and tooling organisation studying how communities shape resilient regions.' },
    { name: 'Impact Hackers', url: 'https://impacthackerscommunity.com', description: 'Social impact hackathon community.' },
    { name: 'Geek Sessions', url: 'https://geeksessions.io', description: 'Tech community in Faro and the Algarve, Portugal.' },
    { name: 'Meetballs', url: 'https://meetballs.org', description: 'Informal gatherings that grow communities.' },
    { name: '351 Startups', url: 'https://351startups.com', description: 'Portuguese startup community; Penélope is secretary of its General Assembly board.' }
  ];

  const orgLd = orgs.map((o) => ({
    '@type': 'Organization',
    '@id': o.url + '/#org',
    name: o.name,
    url: o.url,
    description: o.description,
    ...(o.founder ? { founder: { '@id': personId } } : { member: { '@id': personId } })
  }));

  const personLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': siteURL + '/#website',
        url: siteURL,
        name: 'Penélope Builds',
        publisher: { '@id': personId }
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Penélope Gonçalves',
        alternateName: ['penelopeg', 'Penélope Builds'],
        url: siteURL,
        image: siteURL + '/images/profile/penelope.jpeg',
        jobTitle: 'Community Builder, Founder & Tech Lead',
        description: 'Community builder helping founders and leaders build communities and the spaces where they meet.',
        knowsAbout: ['Community building', 'Community leadership', 'Event design', 'Social impact hackathons'],
        address: { '@type': 'PostalAddress', addressRegion: 'Algarve', addressCountry: 'PT' },
        worksFor: [{ '@id': orgs[0].url + '/#org' }],
        memberOf: orgs.slice(1).map((o) => ({ '@id': o.url + '/#org' })),
        sameAs: ['https://linkedin.com/in/penelopeg', 'https://lepsies.substack.com', 'https://instagram.com/lepsies_art']
      },
      ...orgLd
    ]
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="keywords" content={keywords} />
  <meta name="theme-color" content="#b4492b" />

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonicalFor(page.route.id)} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />

  <meta name="author" content="Penélope Gonçalves" />
  <link rel="canonical" href={canonicalFor(page.route.id)} />

  <!-- RSS Feed -->
  <link rel="alternate" type="application/rss+xml" title="Penélope Gonçalves - Blog" href="{base}/feed" />

  {@html `<script type="application/ld+json">${personLd}</script>`}
</svelte:head>
