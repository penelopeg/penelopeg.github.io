# Claude Guidelines for Penélope's Portfolio Website

## Technical Stack

- **Framework**: SvelteKit
- **Styling**: Tailwind CSS
- **Deployment**: GitHub Actions to GitHub Pages (static)
- **Base Path**: Use `base` variable to prefix all asset paths for GitHub Pages deployment

## Development Guidelines

### Code Quality

- Follow Svelte best practices and conventions
- Avoid code duplication - create reusable components
- Use TypeScript where applicable
- Maintain responsive design principles
- Implement accessibility best practices (WCAG guidelines)

### SEO Optimization

- Optimize for the keyword "Penélope Gonçalves" (the "lepsies" name is no longer used in titles, descriptions or structured data)
- Use proper meta tags and structured data
- Implement semantic HTML structure
- Ensure fast loading times

### Component Architecture

- Create reusable components when patterns emerge
- Use Svelte stores for state management when needed
- Follow existing component patterns in the codebase
- Keep components focused and single-purpose

## Design System: "Digital Warmth"

High-tech meets craft. Grounded earth tones with electric pops, an editorial
serif against a functional sans/mono, paper grain and handwritten margin notes.
It should feel raw, elevated and human, never like a sterile corporate portfolio.
Full reference: `DESIGN_SYSTEM.md`. Tokens live in `src/app.css`.

### Color Palette

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | `#f3ebdd` | page background |
| `--paper-deep` | `#e9dcc5` | lab section |
| `--paper-card` | `#fbf6ec` | cards, frames |
| `--ink` | `#26211c` | body text, borders, footer |
| `--ink-soft` | `#5d5348` | secondary text |
| `--terracotta` | `#b4492b` | primary: links, CTAs, accents |
| `--olive` | `#4d5a2b` | "Limited Run" section, workshop tags |
| `--slate` | `#2f3236` | dark sections (presence) |
| `--cobalt` | `#2a44e0` | electric pop, focus ring |
| `--coral` | `#ff6a4d` | electric pop: highlights, ticker label |
| `--ochre` | `#d4962a` | tape, underlines, status pills |
| `--ochre-light` | `#f7cf7a` | accent words on the header (large text only) |

Legacy aliases (`--color-primary`, `--color-secondary`, `--color-text`, …) map
onto these, so prefer the named tokens in new code. Coral and ochre are
backgrounds/decoration only; don't use them for text on paper (contrast).

### Typography

- **Display**: Fraunces (`--font-display`), upright. No italics anywhere: `.serif-italic` is kept as a plain emphasis hook (it only gets the accent colour in the header). Never end headings with an italic phrase
- **Body**: Instrument Sans (`--font-sans`)
- **Labels / meta / nav**: JetBrains Mono (`--font-mono`, `.eyebrow`)
- **Margin notes**: Caveat (`--font-handwritten`, `.handwritten`)

### Header

The nav and every page hero (`.ct-hero` and the homepage `StrikeHero`) are flat
terracotta with paper grain. No dots, no smooth gradients in the header.
Text on it is `--on-hero` (paper); accent emphasis is `--on-hero-accent`
(ochre-light, large text only). Primary buttons on the header are ink, not
terracotta. Don't dim header text with opacity: paper on terracotta is only
4.5:1. Blog posts use the same terracotta header as case studies (title, lead, date and tags; its badge is in the nav, "chaos theory" unless the post sets `badge`), without the case sheet. Each post has an `image` faded behind its header: one of the post's own photos when it has a good one (full Substack URLs work), else one from `stock.js`; skip screenshots of text. The nav wordmark is the badge too: bare on home, then communities / leaders / spaces on their pages and "chaos theory" on the blog, "talks" on /speaker, "community lab" on /communitylab (`sections` in `+layout.svelte`); the logo image is parked.

### Patterns

- **Buttons**: no arrows (→ ↗) in labels or links; pill shape, 2px ink border, printed offset shadow (`3px 3px 0 var(--ink)`); hover nudges up-left
- **Cards / frames**: paper card, 1px `--line` border, soft warm shadow, `.tape` strips for a pinned-up feel
- **Photo cuts**: `PhotoCut` clips a photo into a sticker shape (arch, circle, pill, zigzag, torn, torn-tall) held on with a `.tape` strip and a soft warm shadow, like the work cards. Each homepage service card (`ServiceHero`) carries the same cut as its service page, so they read as one: Communities, Leaders (`ServicePage` `cut` prop, overlapping the hero) and Spaces (`/events`). Pick photos from `src/lib/data/stock.js` and update their `used` field
- **"penélopebuilds [thing]" badge**: `BuildsBadge` (`src/lib/components/brand/`) is the wordmark plus a pill sticker naming what's being built, lowercase, in the vertical's colour. On case study pages it's in the nav bar, not the hero (`caseStudy.badge`, else `client`, in the vertical's colour). `BuildsPicker` turns the sticker into a dropdown ("penélopebuilds [communities]", no caret): it's the nav bar wordmark on the service pages (mode `links`, `nav`): the word links home, the sticker opens the other verticals. Badges only ever appear in the nav, never in a page hero. Not on the homepage, which keeps the three service cards. From 900px it opens to the side as a row of stickers (the current one hidden); below that it drops down. `/badge` (noindex, not in the nav) draws it to a canvas (`drawBadge.js`) and downloads a PNG (badge, square post or story) for social media
- **Raw-layer reveal**: work thumbnails peel back on hover/focus to show a sketch or handwritten note (`WorkCard`)
- **Section headings**: mono eyebrow + optional index chip + Fraunces title (`SectionHeading`)
- **Motion**: subtle lifts and small rotations (≤3deg) only; everything respects `prefers-reduced-motion`
- Keep 4.5:1 contrast, visible `:focus-visible` states, and semantic landmarks

### Homepage structure ("The Lab & The Story")

Strike hero → works link → Live from the Lab (lab log + latest posts) →
Limited Runs (offline; currently parked behind `showLimitedRuns` in
`HomeSections.svelte`). All content is data-driven from `src/lib/data/`:

- `works.js`: buckets and works (also powers `/portfolio`); add `sketch` for a scanned sketch reveal
- `lab.js`: work-in-progress experiments, newest first
- `offline.js`: limited-run gatherings
- `media.js` / `MediaClip`: audio/video clips; currently not shown on the homepage

Everything below the hero lives in `src/lib/components/home/HomeSections.svelte`
so alternative heroes can reuse it.

**Hero: `StrikeHero`** shows the headline and portrait, then the struck-through
roles ending in "agent of (good) chaos". On large screens (and only without
reduced motion) the section pins while scrolling and each marker strike flies
off its word and morphs into that role's card; on mobile and reduced motion it
renders statically (struck roles + card grid). Role content:
`src/lib/data/roles.js`. The work buckets only appear on `/portfolio`.

## Blog System

### Adding Blog Posts

1. Create directory: `/src/routes/blog/post-slug/`
2. Create `+page.md` with frontmatter:
   ```markdown
   ---
   layout: blog
   title: "Post Title"
   subtitle: "Optional subtitle"
   date: "YYYY-MM-DD"
   description: "Brief description"
   tags: ["tag1", "tag2"]
   ---
   ```
3. Add the post to the top of `/src/lib/data/posts.js`

### RSS Feed

- **Location**: `/src/routes/feed/+server.js`
- **Format**: RSS 2.0 with proper XML escaping
- **Auto-discovery**: Meta tag in `Seo.svelte` component

### Case studies & testimonials

A case study is a blog post whose `posts.js` entry has a `caseStudy` object
(`track`, client, year, role, format, image, stats, note). `BlogLayout` then
renders the case-file hero, the "at a glance" sheet, numbered chapters and a
call to action. Its `CaseStudyCard` shows on the homepage (one per vertical,
`HomeProof`), on its service page (`ServiceProof`, also on `/events`) and in the
"Case studies" shelf on `/blog`. One per vertical (`src/lib/data/tracks.js`):
Impact Hackers (communities), SheSapiens retreat (leaders), Meetballs (spaces).

Testimonials live in `src/lib/data/testimonials.js`, tagged by `track`, and
render as pinned notes (`Testimonials` / `TestimonialNote`) on the homepage's
olive board and on Community Lab. Not next to case studies for now. Both sections are commented out (`HomeProof.svelte`, `communitylab/+page.svelte`) until there are real quotes; uncomment to bring them back. Each can
have a small client `photo`; without one it shows their initial in a circle in
the vertical's colour. Only real, approved quotes go live: `sample: true`
entries show in `npm run dev` only.

All case studies are currently parked behind `showCaseStudies` in `posts.js` (hidden everywhere, dev included); set it to true to bring them back.

Drafts: `draft: true` in `posts.js` plus the guard `+page.js` in the post's
folder keep a post out of the build; delete both to publish.

To write one, use the `case-study` skill (`.claude/skills/case-study/`): it
interviews Penélope, writes the files, checks them and publishes on request.

### Talks, interviews & press

`src/lib/data/press.js` holds the TEDx talk (highlight at the top of `/blog`),
video interviews/footage and published articles ("On video & in print" on
`/blog`).
Videos use `VideoEmbed`: a click-to-play thumbnail that loads the
youtube-nocookie player only after a click.

`src/lib/data/posts.js` is the single source of truth for the blog listing,
the homepage and the RSS feed. Don't duplicate the posts array elsewhere.

## File Structure Guidelines

- Components in `/src/lib/components/`
- Pages in `/src/routes/`
- Blog posts in `/src/routes/blog/[post-slug]/+page.md`
- Styles use Tailwind classes
- Assets referenced with `{base}/` prefix

## Testing & Quality

- Test responsive design across breakpoints
- Verify accessibility with screen readers
- Check SEO meta tags and structured data
- Validate HTML and ensure semantic markup

## Deployment Considerations

- All asset paths must use `{base}` variable
- Static site generation compatible code only
- No server-side dependencies
- Optimize for fast loading and good Core Web Vitals
