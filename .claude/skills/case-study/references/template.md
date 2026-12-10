# Case study templates

## 1. Entry in `src/lib/data/posts.js`

Add at the top of `allPosts`, under `// ── Case studies`, newest first.

```js
  {
    slug: "case-<short-name>",
    title: "<Name>: <what happened, with the result>",
    description: "<one or two sentences>",
    date: "YYYY-MM-DD",
    tags: ["case study", "<topic>", "<topic>"],
    draft: true, // remove when publishing
    caseStudy: {
      track: "communities", // or "leaders" / "spaces"
      client: "<who it was for or with>",
      year: "<2024 or 2021–now>",
      role: "<her title>",
      format: "<two or three words>",
      image: "/images/<folder>/<file>.jpg", // ~1200px wide
      imageAlt: "<what's in the photo>",
      // imagePosition: "center 25%", // only if faces get cropped
      stats: [
        { value: "<number or short word>", label: "<lowercase fragment>" },
        { value: "...", label: "..." },
        { value: "...", label: "..." },
      ],
      note: "<2–5 word handwritten aside>",
    },
  },
```

## 2. `src/routes/blog/case-<short-name>/+page.md`

Frontmatter must match the posts.js entry. No `subtitle` needed: the case
hero shows the description.

```markdown
---
layout: blog
title: "<same as posts.js>"
date: "<same as posts.js>"
description: "<same as posts.js>"
tags: ["case study", "<topic>", "<topic>"]
---

<!-- DRAFT. The header and stats come from posts.js. Replace every TODO, then publish. -->

## The challenge

...

## What we did

...

## What changed

...

> <optional pull line>

## What I'd tell you

...
```

Keep the four `##` headings: the layout numbers them 01–04. Use `###` for
sub-points inside a chapter, never another `##`.

### Local photos inside the story

Only if needed. Add the script once, right after the frontmatter:

```markdown
<script>
  import { base } from '$lib/paths';
</script>
```

Then, where the photo goes:

```markdown
<img src="{base}/images/<folder>/<file>.jpg" alt="<what's in it>" />

_<caption or photo credit>_
```

## 3. Draft guard: `src/routes/blog/case-<short-name>/+page.js`

Keeps the page out of the production build. Delete it to publish.

```js
import { dev } from '$app/environment';
import { error } from '@sveltejs/kit';

// Draft: only visible in `npm run dev`. To publish, delete this file and
// remove `draft: true` from the post in src/lib/data/posts.js.
export const prerender = dev;

export function load() {
  if (!dev) error(404, 'Not found');
}
```
