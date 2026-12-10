import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n/ui';

export type Post = CollectionEntry<'blog'>;
export const postLang = (p: Post): Lang => (p.id.startsWith('id/') ? 'id' : 'en');
export const postSlug = (p: Post) => p.id.split('/').slice(1).join('/');
export const postUrl = (p: Post) => (postLang(p) === 'en' ? `/blog/${postSlug(p)}` : `/id/blog/${postSlug(p)}`);
export const readMinutes = (p: Post) => Math.max(1, Math.round((p.body ?? '').split(/\s+/).length / 220));

export async function posts(lang: Lang) {
  const all = await getCollection('blog', (p) => postLang(p) === lang && !p.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function translationOf(p: Post) {
  if (!p.data.translationKey) return undefined;
  const all = await getCollection('blog', (q) => !q.data.draft && q.data.translationKey === p.data.translationKey && postLang(q) !== postLang(p));
  return all[0];
}
export const fmtDate = (d: Date, lang: Lang) => d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
