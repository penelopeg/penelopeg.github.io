/**
 * The three verticals. Case studies and testimonials are tagged with one of
 * these, so each service page can pick up its own proof. `proofTitle`
 * replaces the "The case file." heading on that service page.
 *
 * @typedef {'communities' | 'leaders' | 'spaces'} Track
 * @type {Record<Track, { label: string, href: string, color: string, proofTitle?: string }>}
 */
export const tracks = {
  communities: { label: "Communities", href: "/communities", color: "var(--terracotta)", proofTitle: "What does community success look like?" },
  leaders: { label: "Leaders", href: "/leaders", color: "var(--olive)", proofTitle: "What can great leaders build?" },
  spaces: { label: "Spaces", href: "/events", color: "var(--cobalt)", proofTitle: "What outcomes can you reach by gathering like-minded people?" },
};

/** @type {Track[]} */
export const trackKeys = ["communities", "leaders", "spaces"];
