/**
 * Selected works, grouped into experience buckets.
 *
 * Images are paths relative to /static (prefix with `base` when rendering).
 * `note` is the raw, handwritten-style margin note revealed on hover.
 * `sketch` (optional) is a scanned sketch / raw-process image revealed on hover
 * instead of the plain paper note — drop files in /static/images/sketches/.
 *
 * @typedef {{
 *   title: string,
 *   role: string,
 *   description: string,
 *   image: string,
 *   url?: string,
 *   note: string,
 *   sketch?: string,
 *   tags: string[],
 *   building?: boolean
 * }} Work
 *
 * @typedef {{ id: string, index: string, title: string, blurb: string, color: string, works: Work[] }} Bucket
 */

/** @type {Bucket[]} */
export const buckets = [
  {
    id: "gathering",
    index: "01",
    title: "Experiences & Gathering",
    blurb:
      "Hackathons, retreats, meetups and the community systems that keep them alive after the lights go off.",
    color: "var(--terracotta)",
    works: [
      {
        title: "Geek Sessions",
        role: "Community lead",
        description:
          "Tech meetups across the Algarve for 15+ years, which I've helped lead since 2021: talks, workshops, a conference and very good conversations.",
        image: "/images/portfolio/geeksessionsbanner.jpg",
        url: "https://zez.am/GeekSessionsFaro",
        note: "the room where it all started",
        tags: ["community", "events", "tech"],
      },
      {
        title: "Impact Hackers",
        role: "Founder",
        description:
          "A community for hackers who want to build positive impact with technology, solving local challenges together.",
        image: "/images/portfolio/impact-hackers.jpg",
        url: "https://impacthackerscommunity.com",
        note: "next up: an RPG framework for it",
        tags: ["community", "tech", "events"],
      },
      {
        title: "Meetballs",
        role: "Informal gatherings",
        description:
          "Informal gatherings that work as an incubator of communities: no stage, no agenda, just the right people in a room.",
        image: "/images/events/meetballs.jpg",
        url: "https://meetballs.org",
        note: "where the best intros happen",
        tags: ["community", "events"],
      },
      {
        title: "351 Startups",
        role: "Secretary of the General Assembly board",
        description:
          "A Portuguese startup community connecting founders, builders and supporters. I'm secretary of its General Assembly board.",
        url: "https://351startups.com",
        note: "founders, backing each other",
        tags: ["community", "startups"],
      },
      {
        title: "Event facilitation",
        role: "Organiser & facilitator",
        description:
          "Techstars Startup Weekends, buildathons, leader retreats. When a problem needs solving, I design the format around it.",
        image: "/images/portfolio/facilitator.jpg",
        url: "/events",
        note: "Faro · Coimbra · Évora · Lagos · Loulé · Madeira…",
        tags: ["events", "community"],
      },
      {
        title: "Speaker & host",
        role: "On stage",
        description:
          "Sharing what I learn with the next wave of impact builders, mostly by yapping a considerable amount.",
        image: "/images/portfolio/speaker.jpg",
        url: "/speaker",
        note: "mic check, one two",
        tags: ["events", "community"],
      },
    ],
  },
  {
    id: "leadership",
    index: "02",
    title: "Founder & Tech Lead",
    blurb:
      "The work I do as a founder building community tooling, and as a tech lead guiding engineering teams.",
    color: "var(--slate)",
    works: [
      {
        title: "local.foundation",
        role: "Founder & Head of Signals",
        description:
          "Research and tooling to map and grow communities and regional ecosystems from the ground up.",
        image: "/images/portfolio/local-foundation-website.png",
        url: "https://local.foundation",
        note: "personal fav ♥",
        tags: ["tech", "community"],
      },
      {
        title: "Centric Software",
        role: "Tech team lead",
        description:
          "Leading engineering teams building next-gen PIM/DAM software.",
        image: "/images/portfolio/contentserv.jpg",
        url: "https://centricsoftware.com",
        note: "12 years of shipping software",
        tags: ["tech"],
      },
    ],
  },
  {
    id: "creative-tech",
    index: "03",
    title: "Creative Tech & Visuals",
    blurb:
      "Interactive tools, art installations, digital painting, transforming systems thinking into vision.",
    color: "var(--cobalt)",
    works: [
      {
        title: "Community Map",
        role: "Installation · IPDJ",
        description:
          "A physical exhibition mapping the connections between people and community initiatives, now living on as an interactive piece.",
        image: "/images/portfolio/community-map.jpg",
        url: "https://local.foundation/communitymap",
        note: "string, pins & a lot of post-its",
        tags: ["community", "art"],
      },
      {
        title: "L'asthena",
        role: "Label design · Nova Vida",
        description:
          "Label and character design for L'asthena, a beer by Nova Vida, inspired by the villain of a long D&D campaign I'm part of.",
        image: "/images/portfolio/lasthena-label.jpg",
        url: "https://www.instagram.com/p/DJJVpa5MTRm/",
        note: "a beer with my art on it",
        tags: ["art"],
      },
      {
        title: "Digital art",
        role: "Digital & traditional painting, collages, etc",
        description:
          "Dabbling through the arts, mostly digitally. Messy, joyful and very much a practice.",
        image: "/images/portfolio/art.png",
        url: "https://instagram.com/lepsies_art",
        note: "messy but fun",
        tags: ["art"],
      },
    ],
  },
  {
    id: "words",
    index: "04",
    title: "Words & Narrative",
    blurb:
      "Fiction, essays and diary entries. Storytelling as a way of making sense of the chaos.",
    color: "var(--olive)",
    works: [
      {
        title: "Chaos Theory",
        role: "Personal essays · blog",
        description:
          "Thoughts on life, community, culture and creative chaos.",
        image: "/images/portfolio/blog.jpg",
        url: "/blog",
        note: "beware, contains thoughts",
        tags: ["writing"],
      },
      {
        title: "Space opera (in progress)",
        role: "Fiction · first novel",
        description:
          "My first fiction book, in the works for ten years.",
        image: "/images/portfolio/writing-art.png",
        note: "ongoing… shhh",
        tags: ["writing"],
      },
    ],
  },
];

/** Resolve a work url against the site base path (external urls untouched). */
export function resolveUrl(url, base) {
  if (!url) return undefined;
  return url.startsWith("/") ? base + url : url;
}

export function isExternal(url) {
  return !!url && /^https?:\/\//.test(url);
}

/**
 * Which works appear on which service page. Titles must match `works` above.
 * @type {Record<'communities' | 'leaders' | 'spaces', string[]>}
 */
const trackTitles = {
  communities: ["Impact Hackers", "Geek Sessions", "Meetballs", "351 Startups", "local.foundation", "Community Map"],
  leaders: ["Event facilitation", "Speaker & host", "Centric Software"],
  spaces: ["Event facilitation", "Geek Sessions", "Meetballs", "Community Map"]
};

/**
 * Work in progress, shown only on service pages with a "building…" tag.
 * `image` is optional: without it the card shows its raw paper layer.
 * @type {Record<'communities' | 'leaders' | 'spaces', Work[]>}
 */
const buildingWorks = {
  communities: [],
  leaders: [
    {
      title: "Community Lab",
      role: "Programme · in progress",
      image: "/images/community-map/hand-on-shoulder.jpg",
      description: "Community leaders learning the craft from each other, so communities outlast their founders.",
      url: "/communitylab",
      note: "leaders teaching leaders",
      tags: ["community"],
      building: true
    }
  ],
  spaces: []
};

/**
 * Cards for a service page: finished work first, then what's still building.
 * @param {'communities' | 'leaders' | 'spaces'} track
 * @returns {{ work: Work, color: string }[]}
 */
export function worksFor(track) {
  const all = buckets.flatMap((b) => b.works.map((work) => ({ work, color: b.color })));
  const done = trackTitles[track].map((t) => all.find((w) => w.work.title === t)).filter((w) => !!w);
  const wip = buildingWorks[track].map((work) => ({ work, color: "var(--terracotta)" }));
  return [...done, ...wip];
}
