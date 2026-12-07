<script>
  import ServicePage from '$lib/components/ServicePage.svelte';

  const points = [
    {
      title: 'Learn from each other',
      text: 'Community founders learn the craft from peers, not from a slide deck.'
    },
    {
      title: '1-1 mentoring',
      text: 'Space to think through your community with someone who has run several.'
    },
    {
      title: 'Communities that outlast you',
      text: 'So what you started keeps going after the people who started it step back.'
    }
  ];
</script>

<ServicePage
  track="leaders"
  title="Leaders"
  italic="who last."
  lead="Mentoring and programmes for the founders and leaders behind communities, so what they build outlasts them."
  seoTitle="Community leaders mentoring and retreats · Penélope Gonçalves"
  seoDescription="1-1 mentoring and retreats for community leaders by Penélope Gonçalves, facilitator of the SheSapiens Community Leaders Retreat."
  worksTitle="How leaders"
  worksItalic="show up."
  photo={{ src: '/images/tedx/tedx-stage-slide-crop.jpg', position: 'center' }}
  cut={{
    src: '/images/community-map/presenting-red-threads.jpg',
    shape: 'circle',
    tilt: -2,
    position: 'center 25%',
    caption: 'pulling the threads'
  }}
  {points}
/>
