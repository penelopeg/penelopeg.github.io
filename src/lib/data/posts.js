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
 *   testimonial?: string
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
      testimonial: "sample-communities",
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
      testimonial: "sample-leaders",
    },
  },
  {
    slug: "case-portugal-tech-week",
    title: "Portugal Tech Week: turning a palace into a place people wanted to be",
    description:
      "Bringing a heritage venue to life for Portugal Tech Week, a decentralised festival of 500+ events across 15 cities.",
    date: "2026-12-08",
    tags: ["case study", "events", "spaces"],
    draft: true,
    caseStudy: {
      track: "spaces",
      client: "Portugal Tech Week",
      year: "2026",
      role: "TBC",
      format: "Decentralised tech festival",
      image: "/images/gatherings/arched-hall-gathering.jpg",
      imageAlt: "People gathered in a white arched heritage hall, listening to a speaker on the stairs",
      stats: [
        { value: "8k", label: "registrations at the palace venue" },
        { value: "500+", label: "events across the festival" },
        { value: "15", label: "Portuguese cities" },
      ],
      note: "institutional, but fun",
      testimonial: "sample-spaces",
    },
  },
  // ── Essays ──
  {
    slug: "inspired-by-1-community",
    title: "InspiredBy #1: Community",
    description:
      "A curated roundup of community builders, social impact projects, documentary picks, and inspiring founders from the Algarve ecosystem.",
    date: "2026-06-09",
    tags: ["community", "algarve", "startups", "newsletter"],
  },
  {
    slug: "face-of-suffering",
    title: "In the face of suffering you'll probably do jack shit",
    description:
      "On cowardice, solidarity, small acts of rebellion, and why building community before the emergency is the point.",
    date: "2026-03-02",
    tags: ["community", "personal", "society"],
  },
  {
    slug: "resolutions-fail-copycat",
    title: "Your resolutions fail because you're being a copycat",
    description:
      "Why blindly copying others' routines leads to failed resolutions, and how to adapt advice to your own circumstances.",
    date: "2026-01-09",
    tags: ["personal", "productivity", "growth"],
  },
  {
    slug: "in-defense-of-goblin-mode",
    title: "In defense of Goblin Mode",
    description:
      "Embracing productive chaos and rejecting social perfectionism through intentionally unscripted living.",
    date: "2025-12-21",
    tags: ["personal", "productivity", "mental-health"],
  },
  {
    slug: "recognition-paradox",
    title: "The Recognition Paradox",
    description:
      "Thoughts on identity, networking, and the struggle between wanting recognition and being terrified of being seen.",
    date: "2025-09-24",
    tags: ["community", "networking", "personal"],
  },
  {
    slug: "drive-30",
    title: "Learning how to drive at 30",
    description:
      "On learning to drive at 30, facing fears, and how avoiding things don't make them go away.",
    date: "2025-05-25",
    tags: ["personal", "growth", "community"],
  },
  {
    slug: "things-doomscrolling",
    title: "Things to do instead of doomscrolling",
    description:
      "A chaotic list of productive procrastination and thoughts on escaping the digital doomscroll.",
    date: "2025-05-03",
    tags: ["personal", "writing", "productivity"],
  },
  {
    slug: "reason-365-consistency",
    title: "Reason #365 why you shouldn't care about consistency",
    description:
      "Thoughts on how platform changes, rigid routines, and the pursuit of consistency can kill creativity and authenticity.",
    date: "2025-04-13",
    tags: ["personal", "writing", "productivity"],
  },
  {
    slug: "thoughts-on-decaf",
    title: "Thoughts on decaf",
    description:
      "Personal reflections on caffeine, energy management, and whether society's obsession with coffee delivers on its promises.",
    date: "2025-03-29",
    tags: ["personal", "productivity"],
  },
  {
    slug: "untitled",
    title: "Untitled",
    description:
      "Reflections on the fear of titles, labels, and the struggle to share creative work without needing to be exceptional.",
    date: "2025-03-09",
    tags: ["personal", "writing", "creativity"],
  },
];

/** Published posts (drafts too while running `npm run dev`). */
export const posts = allPosts.filter((p) => dev || !p.draft);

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
