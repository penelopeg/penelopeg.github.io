/**
 * The three verticals. Case studies and testimonials are tagged with one of
 * these, so each service page can pick up its own proof. The homepage
 * switcher ("penélopebuilds [communities | leaders | spaces]") reads
 * `pitch` and `cut` from here; the cuts match each service page's own.
 *
 * @typedef {'communities' | 'leaders' | 'spaces'} Track
 * @typedef {{ src: string, shape: 'arch' | 'circle' | 'pill' | 'zigzag' | 'torn', tilt?: number, position?: string }} Cut
 * @type {Record<Track, { label: string, href: string, color: string, pitch: string, cta: string, cut: Cut }>}
 */
export const tracks = {
  communities: {
    label: "Communities",
    href: "/communities",
    color: "var(--terracotta)",
    pitch: "Helping founders build places people come back to.",
    cta: "How I build communities",
    cut: { src: "/images/community-map/hands-on-the-map.jpg", shape: "arch", tilt: 3 },
  },
  leaders: {
    label: "Leaders",
    href: "/leaders",
    color: "var(--olive)",
    pitch: "Mentoring, so communities outlast the people who started them.",
    cta: "How I work with leaders",
    cut: { src: "/images/community-map/presenting-red-threads.jpg", shape: "circle", tilt: -2, position: "center 25%" },
  },
  spaces: {
    label: "Spaces",
    href: "/events",
    color: "var(--cobalt)",
    pitch: "Events and formats where different people solve problems together.",
    cta: "How I build spaces",
    cut: { src: "/images/gatherings/arched-hall-gathering.jpg", shape: "torn", tilt: 2 },
  },
};

/** @type {Track[]} */
export const trackKeys = ["communities", "leaders", "spaces"];
