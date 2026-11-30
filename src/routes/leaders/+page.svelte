<script>
  import ServicePage from '$lib/components/ServicePage.svelte';

  const points = [
    {
      title: 'Learn from each other',
      text: 'Community leaders learn the craft from peers, not from a slide deck.'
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
  lead="Mentoring and programmes so communities outlast the people who started them."
  seoTitle="Community leaders mentoring and retreats · Penélope Gonçalves"
  seoDescription="1-1 mentoring and retreats for community leaders by Penélope Gonçalves, facilitator of the SheSapiens Community Leaders Retreat."
  worksTitle="How leaders"
  worksItalic="show up."
  {points}
/>
