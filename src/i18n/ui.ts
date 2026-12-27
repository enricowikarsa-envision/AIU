export type Lang = 'en' | 'id';

export const routes = {
  home: { en: '/', id: '/id' },
  training: { en: '/training', id: '/id/pelatihan' },
  services: { en: '/services', id: '/id/layanan' },
  industries: { en: '/industries', id: '/id/industri' },
  proposal: { en: '/proposal', id: '/id/proposal' },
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
    nav: { training: 'Training', services: 'Services', industries: 'Industries', blog: 'Blog', about: 'About', proposal: 'Request a proposal' },
    cta: 'Book a free consultation',
    ctaMsg: "Hi AIU, I'd like to book a free consultation.",
    proposal: 'Request a training proposal',
    proposalShort: 'Request a proposal',
    menu: 'Menu',
    close: 'Close',
    switchTo: 'Bahasa Indonesia',
    switchShort: 'ID',
    skip: 'Skip to content',
    footer: {
      blurb: 'AI for You. AI training, consultation, implementation and adoption for Indonesian companies. Jakarta, Indonesia.',
      services: 'Services',
      programs: 'Programs',
      company: 'Company',
      legal: 'Legal',
      contact: 'Contact',
      privacy: 'Privacy policy',
      terms: 'Terms of use',
      rights: '© 2026 AIU (formerly AI University & Agency)',
    },
    band: {
      title: "Let's build AI your team actually uses.",
      body: "Tell us about your team, and we'll send a training proposal tailored to your workflows within 2 working days. Or start with a free consultation.",
    },
    readMore: 'Read article',
    minRead: 'min read',
    allPosts: 'All articles',
    otherLang: 'Baca dalam Bahasa Indonesia',
    updated: 'Updated',
    onPage: 'On this page',
    shortAnswer: 'Short answer',
    intro: 'Introduction',
    faqH: 'Frequently asked questions',
    home: 'Home',
  },
  id: {
    nav: { training: 'Pelatihan', services: 'Layanan', industries: 'Industri', blog: 'Blog', about: 'Tentang', proposal: 'Minta proposal' },
    cta: 'Jadwalkan konsultasi gratis',
    ctaMsg: 'Halo AIU, saya ingin menjadwalkan konsultasi gratis.',
    proposal: 'Minta proposal pelatihan',
    proposalShort: 'Minta proposal',
    menu: 'Menu',
    close: 'Tutup',
    switchTo: 'English',
    switchShort: 'EN',
    skip: 'Langsung ke konten',
    footer: {
      blurb: 'AI for You. Pelatihan, konsultasi, implementasi, dan adopsi AI untuk perusahaan Indonesia. Jakarta, Indonesia.',
      services: 'Layanan',
      programs: 'Program',
      company: 'Perusahaan',
      legal: 'Legal',
      contact: 'Kontak',
      privacy: 'Kebijakan privasi',
      terms: 'Ketentuan penggunaan',
      rights: '© 2026 AIU (sebelumnya AI University & Agency)',
    },
    band: {
      title: 'Mari bangun AI yang benar-benar dipakai tim Anda.',
      body: 'Ceritakan tentang tim Anda, dan kami kirimkan proposal pelatihan yang disesuaikan dengan alur kerja Anda dalam 2 hari kerja. Atau mulai dengan konsultasi gratis.',
    },
    readMore: 'Baca artikel',
    minRead: 'menit baca',
    allPosts: 'Semua artikel',
    otherLang: 'Read in English',
    updated: 'Diperbarui',
    onPage: 'Di halaman ini',
    shortAnswer: 'Jawaban singkat',
    intro: 'Pendahuluan',
    faqH: 'Pertanyaan yang sering diajukan',
    home: 'Beranda',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
export const r = (key: RouteKey, lang: Lang) => routes[key][lang];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'id' : 'en');
