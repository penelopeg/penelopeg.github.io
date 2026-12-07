/**
 * Photo and video credits, shown on /credits.
 * One entry per photographer, studio or channel. `items` are the pieces of
 * theirs used on the site: local images (`src` under /static) get a
 * thumbnail, outside pieces (`href`) are listed as links.
 *
 * @typedef {{
 *   title: string,
 *   src?: string,     // local image under /static
 *   href?: string,    // where the piece lives (post, video, ...)
 *   where?: string    // where it appears on this site
 * }} CreditItem
 *
 * @typedef {{
 *   name: string,
 *   kind: 'photography' | 'video',
 *   url?: string,     // their site or profile
 *   handle?: string,  // e.g. @calliope.pt_
 *   items: CreditItem[]
 * }} Credit
 */

import { stock } from '$lib/data/stock.js';

// stock.js `used` notes ("speaker TEDx card") -> page names ("Speaker")
const pages = (used) =>
  [...new Set(used.map((u) => u.split(' ')[0]))].map((w) => w[0].toUpperCase() + w.slice(1)).join(', ');

const tedxPhotos = [
  ...stock
    .filter((p) => p.tags.includes('tedx') && p.used.length)
    .map((p) => ({ title: p.title, src: p.src, where: pages(p.used) })),
  // Not in the stock library, used as the Leaders header photo
  { title: 'TEDx, slide close-up', src: '/images/tedx/tedx-stage-slide-crop.jpg', where: 'Leaders' }
];

/** @type {Credit[]} */
export const credits = [
  {
    name: 'Calliope',
    kind: 'photography',
    handle: '@calliope.pt_',
    url: 'https://www.instagram.com/calliope.pt_/',
    items: [
      {
        title: 'Checking the time, mic in hand',
        href: '/blog/recognition-paradox',
        where: 'The Recognition Paradox (blog)'
      }
    ]
  },
  {
    name: 'TEDx Praça Gil Eanes photographers',
    kind: 'photography',
    items: tedxPhotos
  },
  {
    name: 'TEDx Talks',
    kind: 'video',
    url: 'https://www.youtube.com/@TEDx',
    items: [
      {
        title: 'Informal Communities Will Save Humanity',
        href: 'https://www.youtube.com/watch?v=ntKrac2ySy8',
        where: 'Blog, Speaker'
      }
    ]
  },
  {
    name: 'Flow Productions',
    kind: 'video',
    url: 'https://www.youtube.com/@flowproductions1370',
    items: [
      {
        title: 'Impact Hackers',
        href: 'https://www.youtube.com/watch?v=qPCTfLvlO2E',
        where: 'Blog, Events'
      }
    ]
  },
  {
    name: 'Algarve Evolution',
    kind: 'video',
    url: 'https://www.youtube.com/@AlgarveEvolution',
    items: [
      {
        title: 'Why ADI? Penélope Gonçalves, Geek Sessions',
        href: 'https://www.youtube.com/watch?v=Awwa_qvSWbI',
        where: 'Blog'
      }
    ]
  }
];
