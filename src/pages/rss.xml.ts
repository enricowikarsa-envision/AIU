import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts, postUrl } from '../lib';
export async function GET(context: APIContext) {
  const list = await posts('en');
  return rss({ title: 'AIU Blog', description: 'Notes on making AI work inside companies.', site: context.site!, items: list.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: postUrl(p) })) });
}
