import { dev } from "$app/environment";

/**
 * Single source of truth for blog posts — used by the blog listing, the
 * homepage, the post navigation and the RSS feed. Newest first.
 *
 * Set `featured: true` on up to two posts to put them in the blog's spotlight
 * (by default the two newest essays are spotlighted).
 *
 * `draft: true` shows a post in `npm run dev` only. Its route also needs the
 * draft guard (`+page.js`, see blog/README.md); delete both to publish.
 *
 * A post with `caseStudy` is a case study: it gets the case-file header on
 * its page and its card shows on the homepage, its service page and /blog.
 * `badge` is the short name for its "penélopebuilds [badge]" lockup
 * (defaults to `client`).
 *
 * Other posts get the same terracotta header without the case sheet, and an
 * optional `image` goes behind it like a case study's photo: one of the
 * post's own photos when it has a good one (a full URL is fine), else a
 * photo from stock.js. Screenshots of text read as noise there, so skip those. Every badge
 * lives in the nav bar: a case study's `badge`/`client`, a post's `badge`,
 * else "chaos theory".
 *
 * @typedef {{
 *   track: import("./tracks.js").Track,
 *   client: string,
 *   year: string,
 *   role: string,
 *   format: string,
 *   image: string,
 *   imageAlt?: string,
 *   imagePosition?: string,
 *   stats: { value: string, label: string }[],
 *   note?: string,
 *   badge?: string
 * }} CaseStudy
 *
 * @typedef {{
 *   slug: string,
 *   title: string,
 *   subtitle?: string,
 *   description: string,
 *   date: string,
 *   tags: string[],
 *   featured?: boolean,
 *   badge?: string,
 *   image?: string,
 *   imagePosition?: string,
 *   draft?: boolean,
 *   caseStudy?: CaseStudy
 * }} Post
 * @type {Post[]}
 */
const allPosts = [
  // ── Case studies (drafts: fill in the TODOs in each +page.md, then publish) ──
  {
    slug: "case-impact-hackers",
    title: "Impact Hackers: a hackathon that raised €5k+ and started new communities",
    description:
      "How a social-impact hackathon in the Algarve turned into a community of its own, and the communities it spun out.",
    date: "2026-12-10",
    tags: ["case study", "community", "hackathons"],
    draft: true,
    caseStudy: {
      track: "communities",
      client: "Impact Hackers",
      year: "2024",
      role: "Founder",
      format: "Social-impact hackathons",
      image: "/images/events/impact-hackers.jpg",
      imageAlt: "Impact Hackers participants working together at a hackathon",
      stats: [
        { value: "€5k+", label: "raised for a local association" },
        { value: "TBC", label: "hackers in the first edition" },
        { value: "Junk Drawer", label: "a community born from it" },
      ],
      note: "where it all started",
    },
  },
  {
    slug: "case-shesapiens-retreat",
    title: "SheSapiens: a retreat where community leaders solved real problems together",
    description:
      "Hosting and facilitating the SheSapiens Community Leaders Retreat, with a co-created agenda and leaders working on their communities and on themselves.",
    date: "2026-12-09",
    tags: ["case study", "leaders", "retreats"],
    draft: true,
    caseStudy: {
      track: "leaders",
      client: "SheSapiens",
      year: "2026",
      role: "Host & facilitator",
      format: "Community Leaders Retreat",
      image: "/images/community-map/presenting-red-threads.jpg",
      imageAlt: "Penélope presenting in front of a map strung with red threads",
      imagePosition: "center 25%",
      stats: [
        { value: "TBC", label: "community leaders" },
        { value: "TBC", label: "days, co-created agenda" },
        { value: "TBC", label: "countries represented" },
      ],
      note: "leaders, not attendees",
    },
  },
  {
    slug: "case-meetballs",
    title: "Meetballs: no stage, no agenda, just the right people in a room",
    description:
      "Informal gatherings that work as an incubator of communities, where the community decides what to run.",
    date: "2026-12-08",
    tags: ["case study", "events", "spaces"],
    draft: true,
    caseStudy: {
      track: "spaces",
      client: "Meetballs by Geek Sessions",
      badge: "meetballs",
      year: "TBC",
      role: "TBC",
      format: "Informal gatherings",
      image: "/images/events/meetballs.jpg",
      imageAlt: "People talking around tables at a Meetballs gathering",
      stats: [
        { value: "Weekly", label: "the community decides what to run" },
        { value: "TBC", label: "people through the door" },
        { value: "TBC", label: "communities incubated" },
      ],
      note: "where the best intros happen",
    },
  },
  // ── Essays ──
  {
    slug: "inspired-by-1-community",
    image: "/images/community-map/threads-closeup-faro.jpg",
    title: "InspiredBy #1: Community",
    description:
      "A curated roundup of community builders, social impact projects, documentary picks, and inspiring founders from the Algarve ecosystem.",
    date: "2026-06-09",
    tags: ["community", "algarve", "startups", "newsletter"],
  },
  {
    slug: "face-of-suffering",
    image: "/images/community-map/hand-on-shoulder.jpg",
    title: "In the face of suffering you'll probably do jack shit",
    description:
      "On cowardice, solidarity, small acts of rebellion, and why building community before the emergency is the point.",
    date: "2026-03-02",
    tags: ["community", "personal", "society"],
  },
  {
    slug: "resolutions-fail-copycat",
    image: "https://substackcdn.com/image/fetch/$s_!qxVj!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1c66d6e9-a14d-46c4-87c4-47654b8b7617_1078x1105.jpeg",
    title: "Your resolutions fail because you're being a copycat",
    description:
      "Why blindly copying others' routines leads to failed resolutions, and how to adapt advice to your own circumstances.",
    date: "2026-01-09",
    tags: ["personal", "productivity", "growth"],
  },
  {
    slug: "in-defense-of-goblin-mode",
    image: "https://substackcdn.com/image/fetch/w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6d34dbdc-6acf-417c-9f2c-6c7e9942a902_624x658.jpeg",
    title: "In defense of Goblin Mode",
    description:
      "Embracing productive chaos and rejecting social perfectionism through intentionally unscripted living.",
    date: "2025-12-21",
    tags: ["personal", "productivity", "mental-health"],
  },
  {
    slug: "recognition-paradox",
    image: "https://substackcdn.com/image/fetch/w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb60337ae-e24a-4551-a01a-279904146a5f_6000x4000.jpeg",
    title: "The Recognition Paradox",
    description:
      "Thoughts on identity, networking, and the struggle between wanting recognition and being terrified of being seen.",
    date: "2025-09-24",
    tags: ["community", "networking", "personal"],
  },
  {
    slug: "drive-30",
    image: "https://substackcdn.com/image/fetch/w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5a9c3e33-1b72-440c-87c5-ba7fda3c2923_3072x2639.jpeg",
    title: "Learning how to drive at 30",
    description:
      "On learning to drive at 30, facing fears, and how avoiding things don't make them go away.",
    date: "2025-05-25",
    tags: ["personal", "growth", "community"],
  },
  {
    slug: "things-doomscrolling",
    image: "/images/tedx/tedx-full-stage.jpg",
    title: "Things to do instead of doomscrolling",
    description:
      "A chaotic list of productive procrastination and thoughts on escaping the digital doomscroll.",
    date: "2025-05-03",
    tags: ["personal", "writing", "productivity"],
  },
  {
    slug: "reason-365-consistency",
    image: "/images/tedx/tedx-backstage-hug.jpg",
    title: "Reason #365 why you shouldn't care about consistency",
    description:
      "Thoughts on how platform changes, rigid routines, and the pursuit of consistency can kill creativity and authenticity.",
    date: "2025-04-13",
    tags: ["personal", "writing", "productivity"],
  },
  {
    slug: "thoughts-on-decaf",
    image: "https://substackcdn.com/image/fetch/w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb784ca47-d174-48be-b24b-b04b846b04ee_3072x3242.jpeg",
    title: "Thoughts on decaf",
    description:
      "Personal reflections on caffeine, energy management, and whether society's obsession with coffee delivers on its promises.",
    date: "2025-03-29",
    tags: ["personal", "productivity"],
  },
  {
    slug: "untitled",
    image: "/images/community-map/tv-interview.jpg",
    title: "Untitled",
    description:
      "Reflections on the fear of titles, labels, and the struggle to share creative work without needing to be exceptional.",
    date: "2025-03-09",
    tags: ["personal", "writing", "creativity"],
  },
];

/**
 * Case studies are parked until the real write-ups are in: off hides them
 * everywhere (homepage, service pages, /blog, the feed), in dev too.
 * Set to true to bring them back.
 */
const showCaseStudies = false;

/** Published posts (drafts too while running `npm run dev`). */
export const posts = allPosts.filter((p) => (dev || !p.draft) && (showCaseStudies || !p.caseStudy));

/** Posts that are case studies, newest first. */
export const caseStudies = posts.filter((p) => p.caseStudy);

/** Everything that isn't a case study. */
export const essays = posts.filter((p) => !p.caseStudy);

/**
 * Case studies for one vertical.
 * @param {import("./tracks.js").Track} track
 */
export const caseStudiesFor = (track) => caseStudies.filter((p) => p.caseStudy?.track === track);

/** One case study per vertical (the newest of each), for the homepage. */
export const caseStudyPerTrack = /** @type {const} */ (["communities", "leaders", "spaces"])
  .map((t) => caseStudiesFor(t)[0])
  .filter(Boolean);

/** @param {string} dateString */
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
