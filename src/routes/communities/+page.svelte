<script>
  import ServicePage from '$lib/components/ServicePage.svelte';

  const points = [
    {
      title: 'You have people around something you care about',
      text: 'We work out what kind of community this is, who it is for, and what it should give back to its members.'
    },
    {
      title: 'Your community is growing, not yet lasting',
      text: 'We help turn early members into a community that sustains itself.'
    },
    {
      title: 'Built from real gatherings',
      text: 'Everything comes from 8+ years of running real communities, not from a template.'
    }
  ];
</script>

<ServicePage
  track="communities"
  title="Communities"
  italic="that stay."
  lead="Building places people come back to, not just show up to."
  seoTitle="Community building for founders · Penélope Gonçalves"
  seoDescription="Penélope Gonçalves builds communities for founders and startups. Founder of local.foundation, behind Impact Hackers, Geek Sessions and Meetballs in Portugal."
  worksTitle="Communities I bring"
  worksItalic="to life."
  photo={{ src: '/images/gatherings/meetballs-mingling.jpg', position: 'center 40%' }}
  cut={{
    src: '/images/community-map/hands-on-the-map.jpg',
    shape: 'torn-tall',
    tilt: 2,
    caption: 'everyone points somewhere'
  }}
  {points}
/>
