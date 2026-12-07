<script>
  import { base } from '$lib/paths';

  /** Path under /static, e.g. /images/community-map/hands-on-the-map.jpg */
  export let src;
  /** Leave empty when the cut is decorative. */
  export let alt = '';
  /** @type {'arch' | 'circle' | 'pill' | 'zigzag' | 'torn'} */
  export let shape = 'arch';
  /** Small rotation in degrees (keep within ±3). */
  export let tilt = 0;
  /** CSS width of the cut, e.g. '14rem'. */
  export let width = '14rem';
  /** object-position for the photo inside the shape. */
  export let position = 'center';
  /** Handwritten note under the cut. */
  export let caption = '';
  /** Greyscale photo for a quieter cut. */
  export let mono = false;
  /** Seed for the torn edge, so two torn cuts on one page look different. */
  export let seed = 1;

  const ratios = { arch: '4 / 5', circle: '1 / 1', pill: '3 / 5', zigzag: '5 / 4', torn: '4 / 3' };

  // Deterministic jitter so SSR and the browser draw the same edge.
  function rand(n) {
    const x = Math.sin(n * 9301 + seed * 49297) * 233280;
    return x - Math.floor(x);
  }

  // Pinking-shears edge: teeth on all four sides.
  function zigzag(teeth = 14, depth = 2.4) {
    const pts = [];
    const step = 100 / teeth;
    for (let i = 0; i < teeth; i++) pts.push([i * step, 0], [i * step + step / 2, depth]);
    for (let i = 0; i < teeth; i++) pts.push([100, i * step], [100 - depth, i * step + step / 2]);
    for (let i = 0; i < teeth; i++) pts.push([100 - i * step, 100], [100 - i * step - step / 2, 100 - depth]);
    for (let i = 0; i < teeth; i++) pts.push([0, 100 - i * step], [depth, 100 - i * step - step / 2]);
    return pts;
  }

  // Hand-torn paper: straight-ish top and sides, ragged bottom and right.
  function torn() {
    const pts = [[0.5, 1], [99, 0], [99.5, 30]];
    let k = 0;
    for (let y = 34; y < 96; y += 6) pts.push([97 + rand(k++) * 3, y]);
    for (let x = 98; x > 1; x -= 4) pts.push([x, 95 + rand(k++) * 5]);
    pts.push([0, 70]);
    return pts;
  }

  const poly = (pts) => `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(', ')})`;

  $: clip = shape === 'zigzag' ? poly(zigzag()) : shape === 'torn' ? poly(torn()) : 'none';
</script>

<figure class="cut cut--{shape}" class:mono style="--w: {width}; --tilt: {tilt}deg">
  <div class="cut-frame">
    <div class="paper" style="clip-path: {clip}; aspect-ratio: {ratios[shape]}">
      <img
        src="{base}{src}"
        {alt}
        loading="lazy"
        decoding="async"
        style="clip-path: {clip}; object-position: {position}"
        aria-hidden={alt ? undefined : 'true'}
      />
    </div>
  </div>
  {#if caption}<figcaption class="handwritten">{caption}</figcaption>{/if}
</figure>

<style>
  /* A photo cut out of a magazine and stuck on the page: paper rim + printed offset shadow */
  .cut {
    width: var(--w);
    max-width: 100%;
    margin: 0;
    transform: rotate(var(--tilt));
    transition: transform var(--transition-base, 0.2s ease);
  }

  .cut:hover {
    transform: rotate(calc(var(--tilt) * -1)) translate(-2px, -2px);
  }

  .paper {
    position: relative;
    padding: 0.4rem;
    background: var(--paper-card);
    box-shadow: 3px 3px 0 var(--ink);
  }

  /* clip-path cuts off box-shadow, so clipped shapes get a drop-shadow on the
     unclipped wrapper instead (not on the figure, or the caption would get one). */
  .cut--zigzag .cut-frame,
  .cut--torn .cut-frame {
    filter: drop-shadow(3px 3px 0 var(--ink));
  }
  .cut--zigzag .paper,
  .cut--torn .paper {
    box-shadow: none;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: contrast(1.05) saturate(0.9);
  }

  .mono img {
    filter: grayscale(1) contrast(1.15);
  }

  .cut--arch .paper,
  .cut--arch img {
    border-radius: 999px 999px 0.4rem 0.4rem;
  }
  .cut--circle .paper,
  .cut--circle img,
  .cut--pill .paper,
  .cut--pill img {
    border-radius: 999px;
  }

  figcaption {
    margin-top: var(--spacing-2);
    font-size: 1.35rem;
    line-height: 1.1;
    text-align: center;
    color: var(--ink);
  }

  @media (prefers-reduced-motion: reduce) {
    .cut,
    .cut:hover {
      transform: none;
      transition: none;
    }
  }
</style>
