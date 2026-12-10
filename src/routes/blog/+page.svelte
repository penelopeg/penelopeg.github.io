<script>
  import { base } from '$lib/paths';
  import { posts, essays, caseStudies, formatDate } from '$lib/data/posts.js';
  import CaseStudyCard from '$lib/components/proof/CaseStudyCard.svelte';
  import { tedx, interviews, articles } from '$lib/data/press.js';
  import VideoEmbed from '$lib/components/VideoEmbed.svelte';

  // Spotlight: posts flagged `featured` (max 2), otherwise the two newest
  // Case studies have their own shelf below, so the spotlight is for essays.
  const flagged = essays.filter((p) => p.featured).slice(0, 2);
  const spotlight = flagged.length ? flagged : essays.slice(0, 2);
  const rest = essays.filter((p) => !spotlight.includes(p));
</script>

<svelte:head>
  <title>Chaos Theory, the blog · Penélope Gonçalves</title>
  <meta
    name="description"
    content="Chaos Theory: Penélope Gonçalves writes about building communities, creative chaos, tech leadership and culture."
  />
</svelte:head>

<section class="ct-hero">
  <div class="container">
    <h1>Chaos <span class="serif-italic">Theory</span></h1>
    <p class="lead">Notes on building communities, culture and creative chaos.</p>
    <div class="hero-actions">
      <a href="{base}/feed" class="button button-secondary">RSS feed</a>
    </div>
  </div>
</section>

<section class="blog">
  <div class="container">
    <!-- TEDx highlight -->
    <article class="talk" aria-labelledby="talk-title">
      <div class="talk-video">
        <span class="tape" aria-hidden="true"></span>
        <VideoEmbed id={tedx.id} title="{tedx.title}, {tedx.source}" thumb="max" />
      </div>
      <div class="talk-copy">
        <p class="eyebrow">Watch the TEDx talk</p>
        <h2 id="talk-title">{tedx.title}</h2>
        <p>{tedx.summary}</p>
        <p class="talk-meta">{tedx.source} · <time datetime={tedx.date}>{formatDate(tedx.date)}</time></p>
      </div>
    </article>

    {#if posts.length === 0}
      <p class="empty">Coming soon: articles on community building, tech leadership and creative adventures.</p>
    {:else}
      <h2 class="label">In the spotlight</h2>
      <div class="spotlight" class:single={spotlight.length === 1}>
        {#each spotlight as post, i (post.slug)}
          <a href="{base}/blog/{post.slug}" class="feature" class:lead-feature={i === 0}>
            <time datetime={post.date}>{formatDate(post.date)}</time>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
            {#if post.tags.length}
              <ul class="tags" aria-label="Tags">
                {#each post.tags as tag (tag)}<li>{tag}</li>{/each}
              </ul>
            {/if}
            <span class="more" aria-hidden="true">Read the post</span>
          </a>
        {/each}
      </div>

      {#if caseStudies.length}
        <h2 class="label all">Case studies</h2>
        <div class="case-grid">
          {#each caseStudies as post, i (post.slug)}
            <CaseStudyCard {post} {i} />
          {/each}
        </div>
      {/if}

      <h2 class="label all">On video & in print</h2>
      <div class="press">
        {#each interviews as video (video.id)}
          <article class="press-item">
            <VideoEmbed id={video.id} title={video.title} />
            <p class="press-meta">{video.source}{#if video.lang}{' · '}in {video.lang}{/if}</p>
            <h3>{video.title}</h3>
            <p>{video.summary}</p>
          </article>
        {/each}
        {#if articles.length}
          <ul class="articles" aria-label="Articles">
            {#each articles as article (article.url)}
              <li>
                <a href={article.url} target="_blank" rel="noopener noreferrer" class="article">
                  <span class="press-meta">{article.kind === 'opinion' ? 'Opinion' : 'Feature'} · {article.source}</span>
                  <span class="article-title" lang="pt">{article.title}</span>
                  <span class="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            {/each}
          </ul>
        {/if}
      </div>

      {#if rest.length}
        <h2 class="label all">All posts</h2>
        <div class="posts-grid">
          {#each rest as post, i (post.slug)}
            <a href="{base}/blog/{post.slug}" class="post-card wonky-border chaos-rotate-{(i % 4) + 1}">
              <div class="post-info">
                <time class="post-date" datetime={post.date}>{formatDate(post.date)}</time>
                <h3 class="scribble-underline">{post.title}</h3>
                <p>{post.description}</p>
                {#if post.tags.length > 0}
                  <div class="post-tags">
                    {#each post.tags as tag (tag)}
                      <span class="tag">{tag}</span>
                    {/each}
                  </div>
                {/if}
              </div>
              <div class="read-more">Read more</div>
            </a>
          {/each}
        </div>
      {/if}
    {/if}
  </div>
</section>

<style>
  .blog {
    padding: var(--spacing-16) 0 var(--spacing-24);
  }

  .empty {
    font-size: 1.2rem;
    color: var(--ink-soft);
  }

  .label {
    margin: 0 0 var(--spacing-6);
    padding-bottom: var(--spacing-3);
    border-bottom: 2px solid var(--ink);
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .label.all {
    margin-top: var(--spacing-16);
  }

  /* ── TEDx highlight ── */
  .talk {
    display: grid;
    gap: var(--spacing-8);
    align-items: center;
    margin-bottom: var(--spacing-16);
  }
  @media (min-width: 900px) {
    .talk {
      grid-template-columns: 1.4fr 1fr;
      gap: var(--spacing-12);
    }
  }
  .talk-video {
    position: relative;
    transform: rotate(-1deg);
  }
  .talk-video .tape {
    top: -0.7rem;
    left: 50%;
    margin-left: -2.75rem;
    transform: rotate(-3deg);
  }
  .talk-copy h2 {
    margin: var(--spacing-2) 0 var(--spacing-4);
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 3.5vw, 2.6rem);
    line-height: 1.08;
  }
  .talk-copy p {
    margin: 0 0 var(--spacing-4);
    color: var(--ink-soft);
  }
  .talk-meta,
  .press-meta {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.04em;
    color: var(--ink-soft);
  }

  /* ── On video & in print ── */
  .press {
    display: grid;
    gap: var(--spacing-8);
  }
  @media (min-width: 768px) {
    .press {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media (min-width: 1024px) {
    .press {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  .press-item .press-meta {
    margin: var(--spacing-4) 0 var(--spacing-1);
  }
  .press-item h3 {
    margin: 0 0 var(--spacing-2);
    font-size: 1.35rem;
  }
  .press-item p:last-child {
    margin: 0;
    color: var(--ink-soft);
    font-size: 0.95rem;
  }
  .articles {
    display: grid;
    gap: var(--spacing-4);
    align-content: start;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .article {
    display: grid;
    gap: var(--spacing-2);
    padding: var(--spacing-6);
    color: inherit;
    text-decoration: none;
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: var(--border-radius-card);
    box-shadow: var(--shadow-card);
    transition: var(--transition-base);
  }
  .article:hover,
  .article:focus-visible {
    transform: translateY(-3px);
    box-shadow: var(--shadow-card-hover);
  }
  .article-title {
    font-family: var(--font-display);
    font-size: 1.2rem;
    line-height: 1.2;
  }
  .article:hover .article-title {
    color: var(--terracotta);
  }

  /* ── Spotlight ── */
  .spotlight {
    display: grid;
    gap: var(--spacing-6);
  }

  @media (min-width: 900px) {
    .spotlight:not(.single) {
      grid-template-columns: 1.6fr 1fr;
    }
  }

  .feature {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-3);
    padding: var(--spacing-8);
    color: inherit;
    text-decoration: none;
    background: var(--paper-card);
    border: 1px solid var(--line);
    border-radius: var(--border-radius-card);
    box-shadow: var(--shadow-card);
    transition: var(--transition-base);
  }

  /* The first spotlight post is the hero card: slate, large type */
  .lead-feature {
    background: var(--slate);
    color: var(--paper);
    border-color: var(--slate);
    padding: var(--spacing-10, 2.5rem);
    justify-content: flex-end;
    min-height: 20rem;
  }

  .feature:hover,
  .feature:focus-visible {
    transform: translateY(-4px);
    box-shadow: var(--shadow-card-hover);
  }

  .feature time {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    letter-spacing: 0.04em;
  }

  .feature:not(.lead-feature) time {
    color: var(--ink-soft);
  }

  .feature h3 {
    margin: 0;
    font-size: clamp(1.5rem, 2.5vw, 2rem);
    line-height: 1.15;
  }

  .lead-feature h3 {
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.05;
  }

  .feature p {
    margin: 0;
    max-width: 44rem;
  }

  .feature:not(.lead-feature) p {
    color: var(--ink-soft);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-2);
    margin: var(--spacing-2) 0 0;
    padding: 0;
    list-style: none;
  }

  .tags li {
    padding: 0.1rem 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    border: 1.5px solid currentColor;
    border-radius: var(--border-radius-sticker);
  }

  .more {
    margin-top: var(--spacing-3);
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--terracotta);
  }

  .lead-feature .more {
    color: var(--ochre-light);
  }

  /* ── Cards (the original blog cards) ── */
  .case-grid {
    display: grid;
    gap: var(--spacing-12) var(--spacing-8);
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
    margin-bottom: var(--spacing-16);
  }

  .posts-grid {
    display: grid;
    gap: var(--spacing-8);
    grid-template-columns: 1fr;
  }

  @media (min-width: 768px) {
    .posts-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 1024px) {
    .posts-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .post-card {
    display: flex;
    flex-direction: column;
    position: relative;
    padding: var(--spacing-6);
    text-decoration: none;
    color: inherit;
    transition: transform 0.3s ease;
  }

  .post-card:hover,
  .post-card:focus-visible {
    transform: translateY(-4px) rotate(0deg) !important;
  }

  .post-info {
    flex: 1;
  }

  .post-date {
    display: block;
    margin-bottom: var(--spacing-3);
    color: var(--ink-soft);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .post-card h3 {
    margin: 0 0 var(--spacing-3);
    font-size: 1.5rem;
  }

  .post-card p {
    margin: 0 0 var(--spacing-4);
    color: var(--ink-soft);
    font-size: 0.875rem;
    line-height: 1.6;
  }

  .post-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-2);
    margin-bottom: var(--spacing-4);
  }

  .tag {
    padding: var(--spacing-1) var(--spacing-3);
    background: var(--terracotta);
    color: var(--paper);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    border: 2px solid rgba(0, 0, 0, 0.4);
    box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
  }

  .tag:nth-child(odd) {
    transform: rotate(-0.5deg);
  }

  .tag:nth-child(even) {
    transform: rotate(0.5deg);
  }

  .read-more {
    margin-top: auto;
    padding-top: var(--spacing-4);
    border-top: 2px solid rgba(0, 0, 0, 0.1);
    color: var(--terracotta);
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .post-card:hover .read-more {
    text-decoration: underline;
    text-decoration-thickness: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    .feature:hover,
    .feature:focus-visible,
    .post-card:hover,
    .post-card:focus-visible,
    .article:hover,
    .article:focus-visible {
      transform: none !important;
    }
    .talk-video {
      transform: none;
    }
  }
</style>
