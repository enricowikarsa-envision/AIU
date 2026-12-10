export type Lang = 'en' | 'id';

export const routes = {
  home: { en: '/', id: '/id' },
  services: { en: '/services', id: '/id/layanan' },
  industries: { en: '/industries', id: '/id/industri' },
  work: { en: '/work', id: '/id/studi-kasus' },
  about: { en: '/about', id: '/id/tentang' },
  blog: { en: '/blog', id: '/id/blog' },
  privacy: { en: '/privacy', id: '/id/privasi' },
  terms: { en: '/terms', id: '/id/ketentuan' },
} as const;

export type RouteKey = keyof typeof routes;

export const WA = 'https://wa.me/6285147280296';
export const WA_DISPLAY = '+62 851-4728-0296';

export const wa = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;

export const ui = {
  en: {
    nav: { services: 'Services', industries: 'Industries', work: 'Case studies', about: 'About', blog: 'Blog' },
    cta: 'Book a 20-minute call',
    ctaMsg: "Hi AIU, I'd like to book a 20-minute call.",
    menu: 'Menu',
    close: 'Close',
    switchTo: 'Bahasa Indonesia',
    switchShort: 'ID',
    skip: 'Skip to content',
    footer: {
      blurb: 'Forward-deployed AI systems for content, operations and growth. Jakarta, Indonesia.',
      services: 'Services',
      company: 'Company',
      legal: 'Legal',
      contact: 'Contact',
      privacy: 'Privacy policy',
      terms: 'Terms of use',
      rights: '© 2026 AI University & Agency',
    },
    band: {
      title: "Let's build AI that actually works.",
      body: 'Twenty minutes, free, in Bahasa Indonesia or English. Bring one workflow you want to fix.',
    },
    readMore: 'Read article',
    minRead: 'min read',
    allPosts: 'All articles',
    otherLang: 'Baca dalam Bahasa Indonesia',
  },
  id: {
    nav: { services: 'Layanan', industries: 'Industri', work: 'Studi kasus', about: 'Tentang', blog: 'Blog' },
    cta: 'Jadwalkan panggilan 20 menit',
    ctaMsg: 'Halo AIU, saya ingin menjadwalkan panggilan 20 menit.',
    menu: 'Menu',
    close: 'Tutup',
    switchTo: 'English',
    switchShort: 'EN',
    skip: 'Langsung ke konten',
    footer: {
      blurb: 'Sistem AI forward-deployed untuk konten, operasional, dan pertumbuhan. Jakarta, Indonesia.',
      services: 'Layanan',
      company: 'Perusahaan',
      legal: 'Legal',
      contact: 'Kontak',
      privacy: 'Kebijakan privasi',
      terms: 'Ketentuan penggunaan',
      rights: '© 2026 AI University & Agency',
    },
    band: {
      title: 'Mari bangun AI yang benar-benar berjalan.',
      body: 'Dua puluh menit, gratis, dalam Bahasa Indonesia atau Inggris. Bawa satu alur kerja yang ingin Anda perbaiki.',
    },
    readMore: 'Baca artikel',
    minRead: 'menit baca',
    allPosts: 'Semua artikel',
    otherLang: 'Read in English',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
export const r = (key: RouteKey, lang: Lang) => routes[key][lang];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'id' : 'en');
