/**
 * The three verticals. Case studies and testimonials are tagged with one of
 * these, so each service page can pick up its own proof.
 *
 * @typedef {'communities' | 'leaders' | 'spaces'} Track
 * @type {Record<Track, { label: string, href: string, color: string }>}
 */
export const tracks = {
  communities: { label: "Communities", href: "/communities", color: "var(--terracotta)" },
  leaders: { label: "Leaders", href: "/leaders", color: "var(--olive)" },
  spaces: { label: "Spaces", href: "/events", color: "var(--cobalt)" },
};
