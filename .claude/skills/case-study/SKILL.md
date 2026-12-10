---
name: case-study
description: Build a case study for Penélope's site (penelopebuilds). Interviews her with the case-study questions, then writes the posts.js entry, the blog post and the draft guard, checks it in the dev server, and publishes when she says so. Use when she wants to write, add, draft, update or publish a case study, or shares notes or a voice-note transcript about a project she wants to turn into one (Impact Hackers, SheSapiens, Meetballs or a new one).
---

# Case study builder

A case study on this site is a blog post whose entry in `src/lib/data/posts.js`
has a `caseStudy` object. `BlogLayout` turns that into the case-file hero, the
"at a glance" sheet, numbered chapters and a call to action, and
`CaseStudyCard` shows it on the homepage (one per vertical), its service page
and the "Case studies" shelf on `/blog`. Read the "Case studies &
testimonials" section of `CLAUDE.md` before starting.

Verticals (`src/lib/data/tracks.js`): `communities`, `leaders`, `spaces`.
Current set: Impact Hackers (communities), SheSapiens retreat (leaders),
Meetballs (spaces). Their drafts already exist under `src/routes/blog/case-*`.

## Ground rules

- **Never invent facts.** Every number, name, quote, date and role comes from
  Penélope. Anything she hasn't given is `TBC` in the facts and a `TODO:` line
  in the story, and you list it back to her at the end.
- **Quotes are not testimonials.** A line someone said can go in the story
  ("What changed"). Formal testimonials live in `testimonials.js`, only on the
  homepage and Community Lab for now, and only with the person's approval.
- **Consent.** Ask before using a photo where people are recognisable, and
  whether the client is OK being named and the numbers shared.
- **Her voice, not an agency's.** See "Voice" below.
- Work on the session's development branch; drafts stay drafts until she says
  publish.

## Workflow

### 1. Pick the case

Ask which case study (one of the three drafts, or a new one) if it isn't
clear. For an existing draft, read its `posts.js` entry and `+page.md` first
and only ask for what is still `TBC`/`TODO`.

**Coming from claude.ai?** The claude.ai version of this skill does the
interview there and hands over `posts-entry.js`, `+page.md`, `+page.js` and a
`handoff.md`. When she brings those, skip the interview: put the files in
place (step 4), check them against the template and the ground rules, then
continue from step 3 for the photo if it's `TBC`, and step 5.

### 2. Interview

Use the question bank in `references/questions.md`. Ask in rounds, not all at
once:

1. Facts (the table): one message.
2. The story, chapter by chapter: 01 challenge, 02 what we did, 03 what
   changed, 04 what I'd tell you.
3. Publishing checks: consent, photos, links.

Tell her she can answer in rough notes or paste a voice-note transcript. When
she dumps a transcript, extract what you can, map it to the questions, and
only ask the gaps. Push gently for specifics where answers are vague ("lots of
people" → "roughly how many?", "it went well" → "what told you it worked?").
If she doesn't know, it's `TBC`; move on.

### 3. Pick the photo

Look in `src/lib/data/stock.js` (labelled, with `people` consent hints and
`used`) and `static/images/`. Prefer people in action over stage shots, and
1200px-wide files over multi-megabyte originals (check with `file`); if only a
huge original exists, say so. Show her the options (Read the image to check
it) before choosing. Add the case study to that photo's `used` in `stock.js`.

### 4. Write it

Follow `references/template.md` exactly for:

- the `posts.js` entry (case studies sit at the top of `allPosts`, under the
  "Case studies" comment, newest first),
- `src/routes/blog/<slug>/+page.md` (slug: `case-<short-name>`),
- `src/routes/blog/<slug>/+page.js`, the draft guard, while it is a draft.

Keep the frontmatter `title`, `date`, `description` and `tags` identical to
the `posts.js` entry.

### 5. Check it

Run `npm run dev` (install with `npm ci` if `node_modules` is missing), open
`/blog/<slug>`, `/` and the service page (`/communities`, `/leaders` or
`/events`) with Playwright, and look at the screenshots: the title should fit
in about three lines on desktop, stat values should be short (they are big
serif numbers; 1–3 words max), and the card's note should not overlap the
photo badly. Show her the case study page screenshot (SendUserFile when
available). Then `npm run build` must pass.

### 6. Hand back

Summarise what is in, then list every remaining `TBC`/`TODO` as questions. Ask
whether to publish.

### 7. Publish (only when she says so)

1. Make sure no `TBC` or `TODO:` is left in the entry or the post, and the
   `<!-- DRAFT ... -->` comment is gone.
2. Delete `src/routes/blog/<slug>/+page.js`.
3. Remove `draft: true` from the `posts.js` entry and set `date` to the
   publish date (in both places).
4. `npm run build`, confirm `build/blog/<slug>` exists, commit and push.

## Voice

Read one of her essays in `src/routes/blog/` (e.g. `face-of-suffering`) before
writing. Match it:

- First person, direct, warm, a bit cheeky. Short paragraphs. Concrete scenes
  over abstractions ("forty people in a borrowed office on a Saturday" beats
  "a vibrant community").
- She can swear lightly in essays; in case studies keep it to the odd word,
  since clients read these.
- No corporate filler: no "leveraged", "synergies", "stakeholders",
  "empowered", "journey", "in today's fast-paced world". No humble-brag lists.
- British spelling as on the rest of the site (organise, programme).
- Credit others by name and link them (partners, volunteers, the community).
- Write about the people and what changed for them, not about deliverables.

Site rules that affect copy (from `CLAUDE.md`): no arrows (→ ↗) in labels or
links, no italics, and headings never end in an emphasised phrase.

## Field guide: what makes the parts work

- **Title**: what happened plus the result. "X: a hackathon that raised €5k+
  and started new communities". Under ~80 characters.
- **Description**: one or two sentences; used on the card, Google and RSS.
- **Stats**: three. Numbers first ("€5k+", "40", "3 years"); a short word is
  fine ("Weekly"). Labels are lowercase fragments that read after the number:
  "raised for a local association".
- **Note**: the handwritten aside on the card and photo, 2–5 words, said how
  she'd say it: "where it all started".
- **Chapters**: 1–3 short paragraphs each, 400–700 words in total. One
  optional `>` pull line in "What changed", the sentence a reader should
  remember.
- **Extra photos in the story** (optional): local images need the base path,
  so use the `<script>` + `<img src="{base}/images/...">` pattern in
  `references/template.md`, never a bare `/images/...` path. Put a short
  credit or caption line in `_underscores_` right after the image; the blog
  styles it as a mono caption.
