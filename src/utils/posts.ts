import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All diary posts, newest first (highest number first on the same day). */
export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort(
    (a, b) =>
      b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
      b.data.number - a.data.number,
  );
}

/** 1 -> "#01" */
export function formatNumber(number: number): string {
  return `#${String(number).padStart(2, '0')}`;
}

/** 2026-12-14 -> "dec 14, 2026" */
export function formatDate(date: Date): string {
  return date
    .toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
    .toLowerCase();
}
