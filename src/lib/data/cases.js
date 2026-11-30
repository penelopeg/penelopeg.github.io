/**
 * Case studies: one per "I build…" track. Format: brief → reasoning → outcome.
 * Fill in the empty strings; while `draft` is true the card shows a "Draft"
 * chip, so it's obvious what still needs real content.
 *
 * @typedef {{
 *   id: string,
 *   track: 'communities' | 'leaders' | 'spaces',
 *   title: string,
 *   tagline: string,
 *   brief: string,
 *   reasoning: string,
 *   outcome: string,
 *   links?: { label: string, href: string }[],
 *   draft: boolean
 * }} CaseStudy
 */

/** @type {CaseStudy[]} */
export const cases = [
  {
    id: 'connection-journey',
    track: 'communities',
    title: 'How an informal gathering like Meetballs created real world impact',
    tagline: 'How informal gatherings become an incubator for communities.',
    brief: '',
    reasoning: '',
    outcome: '',
    links: [],
    draft: true
  },
  {
    id: 'leaders-retreat',
    track: 'leaders',
    title: 'SheSapiens Leaders Retreat',
    tagline: 'A retreat shaped with the leaders, not for them.',
    brief: '',
    reasoning: '',
    outcome: '',
    links: [],
    draft: true
  },
  {
    id: 'serious-spaces-fun',
    track: 'spaces',
    title: 'Institutional spaces that learned to have fun',
    tagline: 'Getting serious venues to host playful formats.',
    brief: '',
    reasoning: '',
    outcome: '',
    links: [],
    draft: true
  }
];

/** @param {CaseStudy['track']} track */
export const casesFor = (track) => cases.filter((c) => c.track === track);
