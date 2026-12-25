import { dev } from '$app/environment';
import { error } from '@sveltejs/kit';

// Draft: only visible in `npm run dev`. To publish, delete this file and
// remove `draft: true` from the post in src/lib/data/posts.js.
export const prerender = dev;

export function load() {
  if (!dev) error(404, 'Not found');
}
