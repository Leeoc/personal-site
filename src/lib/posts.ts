import { getCollection } from 'astro:content';

/** Newest first. Drafts show in `npm run dev` but are never built. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getTils() {
  const tils = await getCollection('til', ({ data }) => import.meta.env.DEV || !data.draft);
  return tils.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// UTC, because a date without a time in frontmatter is parsed as midnight UTC.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
