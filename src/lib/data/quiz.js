/**
 * Community Lab diagnostic. One question per screen; each answer adds weight
 * to a service (communities / leaders / spaces). The highest total wins, and
 * the "who" answer also preselects the door in the format finder.
 *
 * Questions follow the discovery conversation: why a community, what
 * "community" means, paid or unpaid, online or in person, how involved, and
 * what it should give back to the product.
 *
 * @typedef {'communities' | 'leaders' | 'spaces'} Service
 * @typedef {{ id: string, label: string, door?: 'leader' | 'org', weight: Partial<Record<Service, number>> }} Answer
 * @typedef {{ id: string, question: string, short: string, hint?: string, answers: Answer[] }} Question
 */

/** @type {Question[]} */
export const questions = [
  {
    id: 'who',
    question: 'Where are you right now?',
    short: 'Starting point',
    answers: [
      { id: 'founder', label: "I'm building a product and want a community around it", weight: { communities: 3 } },
      { id: 'leader', label: 'I already lead a community', door: 'leader', weight: { leaders: 3 } },
      { id: 'org', label: 'I run a programme or a team that depends on community leaders', door: 'org', weight: { leaders: 2, spaces: 1 } }
    ]
  },
  {
    id: 'why',
    question: 'Why do you think you need a community?',
    short: 'Why',
    answers: [
      { id: 'feedback', label: 'To hear from the people who use what I build', weight: { communities: 2 } },
      { id: 'room', label: 'To get the right people into the same room', weight: { spaces: 2 } },
      { id: 'burnout', label: 'It exists, but it all runs on me', weight: { leaders: 2 } },
      { id: 'unsure', label: "I'm not sure yet", weight: { communities: 1 } }
    ]
  },
  {
    id: 'meaning',
    question: 'When you say "community", what do you mean?',
    short: 'What "community" means',
    answers: [
      { id: 'customers', label: 'People who love my product', weight: { communities: 2 } },
      { id: 'peers', label: 'Peers who learn from each other', weight: { leaders: 2 } },
      { id: 'irl', label: 'People who meet in real life', weight: { spaces: 2 } },
      { id: 'unsure', label: "I'm not sure, that's partly why I'm here", weight: { communities: 1 } }
    ]
  },
  {
    id: 'paid',
    question: 'Paid or unpaid?',
    short: 'Paid or unpaid',
    hint: 'Is it free to join, or do members pay?',
    answers: [
      { id: 'free', label: 'Free to join', weight: { communities: 1, spaces: 1 } },
      { id: 'paid', label: 'Members pay', weight: { communities: 1 } },
      { id: 'unsure', label: 'Not decided', weight: {} }
    ]
  },
  {
    id: 'where',
    question: 'Online or in person?',
    short: 'Where',
    answers: [
      { id: 'online', label: 'Online', weight: { communities: 1, leaders: 1 } },
      { id: 'in-person', label: 'In person', weight: { spaces: 2 } },
      { id: 'both', label: 'A bit of both', weight: { leaders: 1, spaces: 1 } }
    ]
  },
  {
    id: 'involved',
    question: 'How involved do you want to be?',
    short: 'Your involvement',
    answers: [
      { id: 'hands-on', label: 'Hands-on, I want to run it', weight: { leaders: 1 } },
      { id: 'guiding', label: "I'd guide it and others run it", weight: { leaders: 2 } },
      { id: 'hands-off', label: 'Hands-off, please set it up for me', weight: { communities: 1, spaces: 1 } }
    ]
  },
  {
    id: 'back',
    question: 'What should the community give back to your product or organisation?',
    short: 'What it gives back',
    answers: [
      { id: 'feedback', label: 'Feedback and ideas', weight: { communities: 2 } },
      { id: 'advocates', label: 'People who spread the word', weight: { communities: 1, spaces: 1 } },
      { id: 'talent', label: 'Contributors and new leaders', weight: { leaders: 2 } },
      { id: 'nothing', label: "Nothing, it's for the people in it", weight: { leaders: 1, spaces: 1 } }
    ]
  }
];

/** @type {Record<Service, { title: string, text: string, href: string, cta: string }>} */
export const results = {
  communities: {
    title: 'Communities',
    text: "You're at the stage where the shape of the community matters most: who it's for, what it gives back, and how it grows. Let's design that with you.",
    href: '/communities',
    cta: 'See how I build communities'
  },
  leaders: {
    title: 'Leaders',
    text: 'Your community needs people who can carry it, so it keeps going without burning anyone out. Mentoring and formats for leaders fit best.',
    href: '/leaders',
    cta: 'See how I work with leaders'
  },
  spaces: {
    title: 'Spaces',
    text: 'The room is the product here. An event or format built around who needs to meet will do more than another plan on paper.',
    href: '/events',
    cta: 'See spaces and formats'
  }
};

/**
 * @param {Record<string, string>} picked question id → answer id
 * @returns {{ winner: Service, scores: Record<Service, number>, door: 'leader' | 'org' | null }}
 */
export function score(picked) {
  /** @type {Record<Service, number>} */
  const scores = { communities: 0, leaders: 0, spaces: 0 };
  /** @type {'leader' | 'org' | null} */
  let door = null;
  for (const q of questions) {
    const a = q.answers.find((x) => x.id === picked[q.id]);
    if (!a) continue;
    for (const [k, v] of Object.entries(a.weight)) scores[/** @type {Service} */ (k)] += v;
    if (a.door) door = a.door;
  }
  // Ties go to the starting point question, then communities → leaders → spaces
  const order = /** @type {Service[]} */ (['communities', 'leaders', 'spaces']);
  const winner = order.reduce((best, k) => (scores[k] > scores[best] ? k : best), order[0]);
  return { winner, scores, door };
}
