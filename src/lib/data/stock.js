/**
 * Photo library: labelled images ready to drop into pages later.
 * Files live under /static/images/. Add new ones at the end.
 *
 * `people`: who is recognisable, so you can check consent before using one.
 *   'none' | 'obscured' (faces turned away or hidden) | 'visible'
 * `used`: where it already appears on the site (empty = available).
 *
 * @typedef {{
 *   src: string,
 *   title: string,
 *   alt: string,
 *   tags: string[],
 *   people: 'none' | 'obscured' | 'visible',
 *   used: string[],
 *   note?: string
 * }} StockPhoto
 */

/** @type {StockPhoto[]} */
export const stock = [
  // ── Gatherings ──
  { src: '/images/gatherings/startup-weekend-audience.jpg', title: 'Startup Weekend audience', alt: 'Audience seen from behind in white chairs facing a screen, red tinsel curtain on the right', tags: ['gathering', 'startup-weekend', 'audience'], people: 'obscured', used: ['home hero'] },
  { src: '/images/gatherings/meetballs-mingling.jpg', title: 'Mingling in a vaulted room', alt: 'A warm, crowded room of people mingling with drinks under vaulted ceilings', tags: ['gathering', 'meetballs', 'informal'], people: 'visible', used: ['communities', 'blog thoughts-on-decaf'] },
  { src: '/images/gatherings/arched-hall-gathering.jpg', title: 'Arched hall gathering', alt: 'People gathered in a white arched heritage hall, listening to a speaker on the stairs', tags: ['gathering', 'venue', 'heritage'], people: 'visible', used: ['home Spaces card', 'events cut'], note: 'Good for the "institutional spaces having fun" case study' },
  // ── Community Map ──
  { src: '/images/community-map/exhibit-opening.jpg', title: 'Community Map opening', alt: 'People standing around a table-sized map of the Algarve strung with red threads, in a white gallery', tags: ['community-map', 'exhibit', 'crowd'], people: 'visible', used: ['events'] },
  { src: '/images/community-map/hand-on-shoulder.jpg', title: 'Hand on a shoulder', alt: 'Penélope smiling with a hand on the shoulder of a woman seen from behind', tags: ['community-map', 'connection', 'leaders'], people: 'obscured', used: ['Community Lab card', 'blog face-of-suffering'] },
  { src: '/images/community-map/hands-on-the-map.jpg', title: 'Hands on the map', alt: 'Hands pointing at places on the Algarve map under a curtain of red threads', tags: ['community-map', 'detail', 'no-faces'], people: 'none', used: ['home Communities card', 'communities cut'] },
  { src: '/images/community-map/threads-closeup-faro.jpg', title: 'Threads over Faro', alt: 'Close-up of red threads pinned over Faro and the Ria Formosa on the map', tags: ['community-map', 'detail', 'no-faces'], people: 'none', used: ['blog inspired-by-1-community'] },
  { src: '/images/community-map/map-label.jpg', title: 'Map credit label', alt: 'The Community Map table credit: curated and designed by Geek Sessions and local.foundation', tags: ['community-map', 'detail', 'no-faces', 'local-foundation'], people: 'none', used: [] },
  { src: '/images/community-map/presenting-red-threads.jpg', title: 'Presenting beside the threads', alt: 'Penélope gesturing with open hands beside red threads of the Community Map', tags: ['community-map', 'portrait', 'speaking'], people: 'visible', used: ['home Leaders card', 'leaders cut'], note: 'Solo portrait of Penélope, usable as an About or Personlab image' },
  { src: '/images/community-map/chatting-at-the-exhibit.jpg', title: 'Chatting at the exhibit', alt: 'Penélope laughing in conversation with two people, one seen from behind', tags: ['community-map', 'informal', 'conversation'], people: 'visible', used: ['blog in-defense-of-goblin-mode'], note: 'A man in the background is recognisable' },
  { src: '/images/community-map/tv-interview.jpg', title: 'TV interview', alt: 'Penélope being interviewed with a microphone while a camera operator films', tags: ['community-map', 'press', 'portrait'], people: 'visible', used: ['blog untitled'] },
  // ── TEDx ──
  { src: '/images/tedx/tedx-stage-portrait.jpg', title: 'TEDx, standing on the red dot', alt: 'Penélope on the red circle in front of the red TEDx letters', tags: ['tedx', 'portrait', 'speaking'], people: 'visible', used: ['about'] },
  { src: '/images/tedx/tedx-stage-talk.jpg', title: 'TEDx, "Selfish, self-centered, self-doubt"', alt: 'Penélope on stage in front of a slide reading Selfish, Self-centered, Self-doubt', tags: ['tedx', 'speaking', 'wide'], people: 'visible', used: ['speaker'] },
  { src: '/images/tedx/tedx-stage-letters.jpg', title: 'TEDx, by the letters', alt: 'Penélope on the red TEDx circle with the TEDx letters behind', tags: ['tedx', 'speaking', 'wide'], people: 'visible', used: ['speaker TEDx card'] },
  { src: '/images/tedx/tedx-stage-walk.jpg', title: 'TEDx, mid-talk', alt: 'Penélope in a spotlight on the red circle, turned to the side', tags: ['tedx', 'speaking', 'portrait'], people: 'visible', used: ['blog drive-30'] },
  { src: '/images/tedx/tedx-spotlight.jpg', title: 'TEDx, through the audience', alt: 'Penélope lit on stage, framed between dark silhouettes of the audience', tags: ['tedx', 'speaking', 'audience'], people: 'visible', used: ['blog recognition-paradox', 'speaker hero'], note: 'Moody; works dark or as a hero background' },
  { src: '/images/tedx/tedx-slide-toxic.jpg', title: 'TEDx, "Don\'t you know that you\'re toxic?"', alt: 'Penélope on stage with a slide quoting a pop song lyric', tags: ['tedx', 'speaking', 'wide'], people: 'visible', used: ['blog resolutions-fail-copycat'] },
  { src: '/images/tedx/tedx-full-stage.jpg', title: 'TEDx, full stage with the Lego slide', alt: 'The full TEDx Praça Gil Eanes stage, a slide reading steps to save humanity above a small Penélope', tags: ['tedx', 'stage', 'wide'], people: 'visible', used: ['blog things-doomscrolling'] },
  { src: '/images/tedx/tedx-backstage-hug.jpg', title: 'TEDx, a hug on stage', alt: 'Penélope seen from behind hugging two other women on stage', tags: ['tedx', 'connection'], people: 'visible', used: ['blog reason-365-consistency'], note: 'Other people clearly visible, so check consent before use' }
];

/** @param {string} tag */
export const byTag = (tag) => stock.filter((p) => p.tags.includes(tag));

/** Photos not used anywhere yet, with no recognisable faces or obscured ones first. */
export const available = () =>
  stock.filter((p) => p.used.length === 0).sort((a, b) => ['none', 'obscured', 'visible'].indexOf(a.people) - ['none', 'obscured', 'visible'].indexOf(b.people));
