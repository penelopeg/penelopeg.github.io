<script>
  import ServiceHero from '$lib/components/home/ServiceHero.svelte';
  import HomeProof from '$lib/components/home/HomeProof.svelte';
  import HomeSections from '$lib/components/home/HomeSections.svelte';
  import HomeClosing from '$lib/components/home/HomeClosing.svelte';
</script>

<ServiceHero />
<HomeProof cases={false} />
<HomeSections lab={false} />
<HomeClosing />
