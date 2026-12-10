import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts, postUrl } from '../../lib';
export async function GET(context: APIContext) {
  const list = await posts('id');
  return rss({ title: 'Blog AIU', description: 'Catatan tentang menjalankan AI di perusahaan.', site: context.site!, items: list.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: postUrl(p) })) });
}
