<script>
  import ServicePage from '$lib/components/ServicePage.svelte';

  const points = [
    {
      title: 'You have a product and people around it',
      text: 'We work out whether you need a community, what kind, and what it should give back to your product.'
    },
    {
      title: 'You are growing, not yet scaling',
      text: 'I help founders turn early users into a community that sustains itself.'
    },
    {
      title: 'Built from real gatherings',
      text: 'Everything comes from 8+ years running communities, not from a template.'
    }
  ];
</script>

<ServicePage
  track="communities"
  title="Communities"
  italic="that stay."
  lead="I help founders build places people come back to, not just show up to."
  seoTitle="Community building for founders · Penélope Gonçalves"
  seoDescription="Penélope Gonçalves builds communities for founders and startups. Founder of local.foundation, behind Impact Hackers, Geek Sessions and Meetballs in Portugal."
  worksTitle="Communities I bring"
  worksItalic="to life."
  photo={{ src: '/images/gatherings/meetballs-mingling.jpg', position: 'center 40%' }}
  {points}
/>
