import { dev } from "$app/environment";

/**
 * What people say, in their own words. Used on the homepage, the service
 * pages (filtered by `track`), the case studies (by `id`) and Community Lab.
 *
 * Only real, approved quotes go live. Entries marked `sample: true` are
 * placeholders for the design and only show in `npm run dev`: replace them,
 * don't publish them.
 *
 * `photo`: optional path under /static for a small circular cut. Check
 * consent first. `note`: optional handwritten margin note.
 *
 * @typedef {{
 *   id: string,
 *   quote: string,
 *   name: string,
 *   role: string,
 *   track: import("./tracks.js").Track,
 *   photo?: string,
 *   note?: string,
 *   sample?: boolean
 * }} Testimonial
 * @type {Testimonial[]}
 */
const allTestimonials = [
  {
    id: "sample-communities",
    quote:
      "Sample quote. She didn't hand us a playbook. She sat with us until we knew what our community was actually for, and people started coming back without being asked.",
    name: "Sample Name",
    role: "Founder, sample community",
    track: "communities",
    note: "sample",
    sample: true,
  },
  {
    id: "sample-leaders",
    quote:
      "Sample quote. For the first time in years I left a room with more energy than I came in with, and a plan I could hand to someone else.",
    name: "Sample Name",
    role: "Community leader, sample org",
    track: "leaders",
    sample: true,
  },
  {
    id: "sample-spaces",
    quote:
      "Sample quote. Our venue had hosted a hundred panels. This was the first time people stayed after the last talk.",
    name: "Sample Name",
    role: "Programme lead, sample venue",
    track: "spaces",
    sample: true,
  },
  {
    id: "sample-leaders-2",
    quote: "Sample quote. Short and sharp works too.",
    name: "Sample Name",
    role: "Tech lead & meetup organiser",
    track: "leaders",
    sample: true,
  },
];

export const testimonials = allTestimonials.filter((t) => dev || !t.sample);

/** @param {import("./tracks.js").Track} track */
export const testimonialsFor = (track) => testimonials.filter((t) => t.track === track);

/** @param {string | undefined} id */
export const testimonialById = (id) => testimonials.find((t) => t.id === id);
