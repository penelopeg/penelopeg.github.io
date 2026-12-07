/**
 * Talks, interviews, event footage and articles about or by Penélope, hosted elsewhere.
 * Powers the TEDx highlight and "On video & in print" on /blog, plus the
 * Impact Hackers footage on /events. Add new items at the top of each list.
 *
 * @typedef {{
 *   id: string,          // YouTube video id
 *   title: string,
 *   source: string,      // channel or publication
 *   date?: string,       // YYYY-MM-DD
 *   summary: string,
 *   lang?: string        // spoken language, when not English
 * }} Video
 *
 * @typedef {{
 *   title: string,
 *   source: string,
 *   date?: string,
 *   url: string,
 *   kind: 'opinion' | 'feature',  // written by Penélope, or about/quoting her
 *   summary?: string
 * }} Article
 */

/** @type {Video} */
export const tedx = {
  id: 'ntKrac2ySy8',
  title: 'Informal Communities Will Save Humanity',
  source: 'TEDxPraça Gil Eanes',
  date: '2025-06-23',
  summary:
    "How everyday people create real impact through small intentional actions, by connecting and collaborating in informal communities. On loneliness, self-doubt, and why you don't need to be completely selfless to start helping others."
};

/** @type {Video[]} */
export const interviews = [
  {
    id: 'Awwa_qvSWbI',
    title: 'Why ADI?',
    source: 'Algarve Digital Innovators',
    summary:
      'A mini interview for Algarve Digital Innovators, the network connecting entrepreneurs, investors, remote workers and institutions in the region.'
  },
  {
    id: 'qPCTfLvlO2E',
    title: 'Impact Hackers, the social hackathon',
    source: 'Flow Productions',
    date: '2026-02-02',
    summary:
      'Footage from Impact Hackers: volunteers building tech solutions with AIPAR, a Faro charity supporting young girls and their families.',
    lang: 'Portuguese'
  }
];

/** Published articles, in Portuguese unless noted. */
/** @type {Article[]} */
export const articles = [
  {
    title: 'O papel da comunidade informal na inovação',
    source: 'Observador',
    url: 'https://observador.pt/opiniao/o-papel-da-comunidade-informal-na-inovacao/',
    kind: 'opinion'
  },
  {
    title: 'Conectar dois mundos: tecnologia e youth work unidos para moldar o futuro da IA reúnem-se em Faro',
    source: 'Postal do Algarve · Europe Direct Algarve',
    url: 'https://postal.pt/europedirectalgarve/conectar-dois-mundos-tecnologia-e-youth-work-unidos-para-moldar-o-futuro-da-ia-reunem-se-em-faro/',
    kind: 'feature'
  }
];
