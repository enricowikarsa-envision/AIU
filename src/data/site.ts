// All bilingual content in one place. Edit copy here, not in the page files.
export type L = { en: string; id: string };
export type LL = { en: string[]; id: string[] };

export const COLORS = {
  blue: '#2f56d9', green: '#2e8a57', amber: '#e2a72e', coral: '#d9533f',
};
export const PILLAR_RGB = ['47 86 217', '46 138 87', '226 167 46', '217 83 63'];

export const statues = {
  hero: { src: '/assets/aiu-hero.webp', w: 1122, h: 1402, alt: { en: 'Marble bust wearing clear safety glasses and a white earbud, looking up', id: 'Patung marmer berkacamata pelindung bening dan earbud putih, menatap ke atas' } },
  training: { src: '/assets/aiu-training.webp', w: 1122, h: 1402, alt: { en: 'Marble philosopher holding a tablet, mid-explanation', id: 'Patung filsuf marmer memegang tablet sambil menjelaskan' } },
  automation: { src: '/assets/aiu-automation.webp', w: 1312, h: 1199, alt: { en: 'Marble figure in safety glasses stacking clear glass cubes', id: 'Patung marmer berkacamata pelindung menyusun kubus kaca bening' } },
  content: { src: '/assets/aiu-content.webp', w: 1312, h: 1199, alt: { en: 'Marble bust wearing brushed-silver over-ear headphones, eyes closed', id: 'Patung marmer mengenakan headphone perak, mata terpejam' } },
  advisory: { src: '/assets/aiu-advisory.webp', w: 1312, h: 1199, alt: { en: 'Seated marble thinker in glasses and a smartwatch, chin on hand', id: 'Patung pemikir marmer berkacamata dan jam pintar, bertopang dagu' } },
} as const;

export const pillars = [
  {
    key: 'training', brand: 'AIU for Business', roman: 'I', color: COLORS.blue, statue: 'training',
    name: { en: 'Training', id: 'Pelatihan' },
    tag: { en: 'Build AI capability in your teams', id: 'Membangun kemampuan AI tim Anda' },
    title: { en: 'Teams that use AI every day, not once.', id: 'Tim yang memakai AI setiap hari, bukan sekali.' },
    desc: { en: 'Intensive programs built on your real workflows, from awareness to working competency, with advisory after the session.', id: 'Program intensif yang dibangun di atas alur kerja nyata Anda, dari pemahaman hingga kompetensi kerja, dengan pendampingan setelah sesi.' },
    items: { en: ['1 to 2 day corporate intensives', 'Leadership and board briefings', 'Department-specific use cases', 'Post-training advisory'], id: ['Program korporat intensif 1 sampai 2 hari', 'Briefing untuk pimpinan dan direksi', 'Kasus penggunaan per departemen', 'Pendampingan pascapelatihan'] },
    start: { en: 'A one-day intensive for one department.', id: 'Program intensif satu hari untuk satu departemen.' },
    forWho: { en: 'Founders, CEOs and management, department heads and leadership teams who want AI used in daily work, not just tried.', id: 'Founder, CEO, dan jajaran manajemen, kepala departemen, serta tim pimpinan yang ingin AI dipakai dalam pekerjaan harian, bukan sekadar dicoba.' },
    formats: { en: ['In-house, at your office', 'Bilingual delivery (Bahasa Indonesia and English)', 'Hands-on, on your own documents and tools', 'Post-training advisory sessions'], id: ['Di kantor Anda (in-house)', 'Disampaikan dua bahasa (Bahasa Indonesia dan Inggris)', 'Praktik langsung dengan dokumen dan alat Anda sendiri', 'Sesi pendampingan pascapelatihan'] },
  },
  {
    key: 'automation', brand: 'AIU Labs', roman: 'II', color: COLORS.green, statue: 'automation',
    name: { en: 'Automation & Systems', id: 'Otomasi & Sistem' },
    tag: { en: 'Build the systems your teams run', id: 'Membangun sistem yang dijalankan tim Anda' },
    title: { en: 'Systems that run inside your operations.', id: 'Sistem yang berjalan di dalam operasional Anda.' },
    desc: { en: 'Agentic workflows, integrations and internal tools wired into the software and data you already have, with human review built in.', id: 'Alur kerja agentik, integrasi, dan alat internal yang terhubung ke perangkat lunak dan data yang sudah Anda miliki, dengan tinjauan manusia di dalamnya.' },
    items: { en: ['Agentic workflows', 'AI integration and orchestration', 'Internal tools and AI-native apps', 'AI assistants and chatbots'], id: ['Alur kerja agentik', 'Integrasi dan orkestrasi AI', 'Alat internal dan aplikasi berbasis AI', 'Asisten AI dan chatbot'] },
    start: { en: 'One workflow, automated end to end.', id: 'Satu alur kerja, diotomasi dari awal sampai akhir.' },
    forWho: { en: 'Operations, sales and finance teams with repetitive, rules-heavy work that lives across documents, spreadsheets and systems.', id: 'Tim operasional, penjualan, dan keuangan dengan pekerjaan berulang dan penuh aturan yang tersebar di dokumen, spreadsheet, dan sistem.' },
    formats: { en: ['Scoped build for one workflow', 'Integration with your ERP, CRM or SaaS', 'Human-in-the-loop review points', 'Handover, documentation and support'], id: ['Pembangunan terukur untuk satu alur kerja', 'Integrasi dengan ERP, CRM, atau SaaS Anda', 'Titik tinjauan manusia (human-in-the-loop)', 'Serah terima, dokumentasi, dan dukungan'] },
  },
  {
    key: 'content', brand: 'AIU Studio', roman: 'III', color: COLORS.amber, statue: 'content',
    name: { en: 'Content & Digital IP', id: 'Konten & Digital IP' },
    tag: { en: 'Scale what your brand can create', id: 'Memperbesar kapasitas konten brand Anda' },
    title: { en: 'More content, one consistent identity.', id: 'Lebih banyak konten, satu identitas yang konsisten.' },
    desc: { en: 'Repeatable AI content pipelines and owned digital IP that keep your brand consistent across every channel, including AI search.', id: 'Alur produksi konten AI yang dapat diulang dan digital IP milik sendiri yang menjaga konsistensi brand Anda di setiap kanal, termasuk AI search.' },
    items: { en: ['AI avatars and digital IP', 'Personal and corporate branding', 'Content strategy and calendar', 'AI-generated UGC and creative commercials', 'Visibility in AI search (GEO)'], id: ['Avatar AI dan digital IP', 'Personal dan corporate branding', 'Strategi dan kalender konten', 'UGC berbasis AI dan iklan kreatif', 'Visibilitas di AI search (GEO)'] },
    start: { en: 'One AI avatar and a monthly content pipeline.', id: 'Satu avatar AI dan alur konten bulanan.' },
    forWho: { en: 'Marketing teams, founders and professionals who need more content than their team can produce, without losing their identity.', id: 'Tim pemasaran, pendiri, dan profesional yang membutuhkan lebih banyak konten daripada kapasitas tim, tanpa kehilangan identitas.' },
    formats: { en: ['Setup fee plus monthly retainer', 'Persona and identity system', 'Channel-ready output for Reels, TikTok and LinkedIn', 'Quarterly review of what performs'], id: ['Biaya pengaturan awal ditambah retainer bulanan', 'Sistem persona dan identitas', 'Konten siap pakai untuk Reels, TikTok, dan LinkedIn', 'Evaluasi kinerja konten tiap kuartal'] },
  },
  {
    key: 'advisory', brand: 'AIU Advisory', roman: 'IV', color: COLORS.coral, statue: 'advisory',
    name: { en: 'Advisory', id: 'Konsultasi' },
    tag: { en: 'Decide where AI pays off first', id: 'Menentukan di mana AI paling berdampak' },
    title: { en: 'A partner for the decisions before the build.', id: 'Mitra untuk keputusan sebelum membangun.' },
    desc: { en: 'Opportunity mapping, roadmaps and governance, and an ongoing advisor as models and priorities change.', id: 'Pemetaan peluang, peta jalan dan tata kelola, serta penasihat berkelanjutan seiring perubahan model dan prioritas.' },
    items: { en: ['AI opportunity mapping', 'Roadmaps and governance', 'Use-case prioritization', 'Monthly consultation retainer'], id: ['Pemetaan peluang AI', 'Peta jalan dan tata kelola', 'Prioritas kasus penggunaan', 'Retainer konsultasi bulanan'] },
    start: { en: 'An opportunity mapping session with leadership.', id: 'Sesi pemetaan peluang bersama pimpinan.' },
    forWho: { en: 'Owners, directors and family-business leaders who want a clear, staged AI plan before committing budget.', id: 'Pemilik, direktur, dan pimpinan bisnis keluarga yang ingin rencana AI yang jelas dan bertahap sebelum mengalokasikan anggaran.' },
    formats: { en: ['Opportunity mapping session with leadership', 'Scored shortlist of use cases', 'Staged roadmap and governance notes', 'Monthly advisory retainer'], id: ['Sesi pemetaan peluang bersama pimpinan', 'Daftar prioritas kasus penggunaan dengan skor', 'Peta jalan bertahap dan catatan tata kelola', 'Retainer pendampingan bulanan'] },
  },
] as const;

export const steps = [
  { n: '01', t: { en: 'Discover', id: 'Temukan' }, d: { en: 'We map your workflows, people, constraints, systems and bottlenecks, with the people who do the work.', id: 'Kami memetakan alur kerja, orang, batasan, sistem, dan hambatan, bersama orang yang menjalankan pekerjaannya.' }, out: { en: 'A map of where time and money are lost, and a shortlist of AI opportunities.', id: 'Peta di mana waktu dan biaya terbuang, serta daftar pendek peluang AI.' } },
  { n: '02', t: { en: 'Architect', id: 'Rancang' }, d: { en: 'We turn business requirements into a solution architecture and a clear deployment scope.', id: 'Kami menerjemahkan kebutuhan bisnis menjadi arsitektur solusi dan ruang lingkup implementasi yang jelas.' }, out: { en: 'An architecture, a scope and a plan you can approve.', id: 'Arsitektur, ruang lingkup, dan rencana yang dapat Anda setujui.' } },
  { n: '03', t: { en: 'Build', id: 'Bangun' }, d: { en: 'We develop the workflows, agents, internal tools or AI-native applications.', id: 'Kami mengembangkan alur kerja, agen, alat internal, atau aplikasi berbasis AI.' }, out: { en: 'A working system, tested on your real cases.', id: 'Sistem yang berjalan dan sudah diuji pada kasus nyata Anda.' } },
  { n: '04', t: { en: 'Integrate', id: 'Integrasikan' }, d: { en: 'We connect models, software, APIs, data and your business logic.', id: 'Kami menghubungkan model, perangkat lunak, API, data, dan logika bisnis Anda.' }, out: { en: 'A system that lives inside the tools your team already uses.', id: 'Sistem yang hidup di dalam alat yang sudah dipakai tim Anda.' } },
  { n: '05', t: { en: 'Operationalize', id: 'Operasionalkan' }, d: { en: 'We introduce testing, adoption, human oversight and iteration with your team.', id: 'Kami menjalankan pengujian, adopsi, pengawasan manusia, dan iterasi bersama tim Anda.' }, out: { en: 'People who use it daily, with review and approval points defined.', id: 'Tim yang memakainya setiap hari, dengan titik tinjauan dan persetujuan yang jelas.' } },
  { n: '06', t: { en: 'Scale', id: 'Kembangkan' }, d: { en: 'We extend what works to more departments and new use cases.', id: 'Kami memperluas yang berhasil ke departemen dan kasus penggunaan lain.' }, out: { en: 'A repeatable pattern for the next team and the next workflow.', id: 'Pola yang dapat diulang untuk tim dan alur kerja berikutnya.' } },
];

export const levels = [
  { t: { en: 'AI awareness', id: 'Pemahaman AI' }, d: { en: 'What AI can and cannot do for your function.', id: 'Apa yang bisa dan tidak bisa dilakukan AI untuk fungsi Anda.' } },
  { t: { en: 'AI application', id: 'Penerapan AI' }, d: { en: 'Applied to your own departmental workflows.', id: 'Diterapkan pada alur kerja departemen Anda sendiri.' } },
  { t: { en: 'AI competency', id: 'Kompetensi AI' }, d: { en: 'Teams run and improve AI-enabled processes on their own.', id: 'Tim menjalankan dan menyempurnakan proses berbasis AI secara mandiri.' } },
  { t: { en: 'Implementation support', id: 'Dukungan implementasi' }, d: { en: 'Advisory after training, until it sticks.', id: 'Pendampingan setelah pelatihan, sampai benar-benar melekat.' } },
];

export const principles = [
  { n: 'I', t: { en: 'Business-first architecture', id: 'Arsitektur yang berangkat dari bisnis' }, d: { en: 'Technology follows operating requirements, not trends.', id: 'Teknologi mengikuti kebutuhan operasional, bukan tren.' } },
  { n: 'II', t: { en: 'Fit-for-purpose design', id: 'Desain sesuai kebutuhan' }, d: { en: 'As complex as the workflow needs. No more.', id: 'Serumit yang dibutuhkan alur kerja. Tidak lebih.' } },
  { n: 'III', t: { en: 'Human and AI together', id: 'Manusia dan AI bersama' }, d: { en: 'Review, approval and escalation points built in.', id: 'Titik tinjauan, persetujuan, dan eskalasi sudah dirancang sejak awal.' } },
  { n: 'IV', t: { en: 'Modular by design', id: 'Modular sejak awal' }, d: { en: 'Systems stay extensible as models change.', id: 'Sistem tetap dapat dikembangkan seiring perubahan model.' } },
  { n: 'V', t: { en: 'Production-oriented', id: 'Berorientasi produksi' }, d: { en: 'It has to work inside real workflows, not only in demos.', id: 'Harus berjalan di alur kerja nyata, bukan hanya di demo.' } },
  { n: 'VI', t: { en: 'Adoption-integrated', id: 'Adopsi menyatu dengan implementasi' }, d: { en: 'Deployment and adoption are treated as one system.', id: 'Implementasi dan adopsi diperlakukan sebagai satu sistem.' } },
];

/* ---------------------------------------------------------------------------
   Content adopted from the AIU website draft (December 2026). Facts here are
   AIU's own; edit them here and every page that uses them updates.
--------------------------------------------------------------------------- */

export const stats = [
  { n: { en: '300+', id: '300+' }, l: { en: 'companies trained and advised', id: 'perusahaan dilatih dan didampingi' } },
  { n: { en: '1,000+', id: '1.000+' }, l: { en: 'professionals trained', id: 'profesional dilatih' } },
  { n: { en: '59+', id: '59+' }, l: { en: 'sessions delivered', id: 'sesi pelatihan' } },
  { n: { en: '7', id: '7' }, l: { en: 'cities across Indonesia', id: 'kota di Indonesia' } },
];
export const statsNote: L = { en: 'Updated December 2026', id: 'Diperbarui Desember 2026' };

/* The four stages. AIU usually starts with training. */
export const stages = [
  {
    n: '01', key: 'training', color: COLORS.blue,
    t: { en: 'Training', id: 'Pelatihan' },
    d: { en: 'Hands-on 1 to 2 day programs built around your team’s real work, not generic demos.', id: 'Program praktik 1 sampai 2 hari, dibangun dari pekerjaan nyata tim Anda, bukan demo umum.' },
    out: { en: 'People who can use AI in their own jobs, plus 14 days of WhatsApp support.', id: 'Tim yang bisa memakai AI di pekerjaannya sendiri, plus 14 hari pendampingan via WhatsApp.' },
  },
  {
    n: '02', key: 'consultation', color: COLORS.coral,
    t: { en: 'Consultation', id: 'Konsultasi' },
    d: { en: 'We map your workflows, bottlenecks and data to find where AI creates the most value.', id: 'Kami memetakan alur kerja, hambatan, dan data untuk menemukan di mana AI paling berdampak.' },
    out: { en: 'A prioritised list of AI opportunities and a rollout plan. The first consultation is free.', id: 'Daftar prioritas peluang AI dan rencana implementasi. Konsultasi pertama gratis.' },
  },
  {
    n: '03', key: 'implementation', color: COLORS.green,
    t: { en: 'Implementation', id: 'Implementasi' },
    d: { en: 'We build and connect the systems: AI agents, chatbots, automations, internal tools and ERP integrations.', id: 'Kami membangun dan menghubungkan sistemnya: AI agent, chatbot, otomasi, tools internal, dan integrasi ERP.' },
    out: { en: 'Working systems running inside your operations, not prototypes.', id: 'Sistem yang benar-benar berjalan dalam operasional, bukan sekadar prototipe.' },
  },
  {
    n: '04', key: 'adoption', color: COLORS.amber,
    t: { en: 'Adoption', id: 'Adopsi' },
    d: { en: 'We stay alongside your team to measure, refine and hand over.', id: 'Kami tetap mendampingi tim untuk mengukur, menyempurnakan, lalu menyerahkan.' },
    out: { en: 'A team that owns and improves its AI systems on its own.', id: 'Tim yang mampu mengelola dan mengembangkan sistem AI-nya sendiri.' },
  },
];

/* Consultation: the six criteria every opportunity is scored on (same as the AI opportunity score) */
export const criteria = [
  { t: { en: 'Business impact', id: 'Dampak bisnis' }, q: { en: 'Will it move revenue, cost, speed, quality or customer experience?', id: 'Apakah berpengaruh ke pendapatan, biaya, kecepatan, kualitas, atau pengalaman pelanggan?' } },
  { t: { en: 'Process readiness', id: 'Kesiapan proses' }, q: { en: 'Is the workflow clear, repeated and standardized?', id: 'Apakah alur kerjanya jelas, berulang, dan terstandar?' } },
  { t: { en: 'Data readiness', id: 'Kesiapan data' }, q: { en: 'Is the needed information available and accessible?', id: 'Apakah informasi yang dibutuhkan tersedia dan mudah diakses?' } },
  { t: { en: 'Integration complexity', id: 'Kompleksitas integrasi' }, q: { en: 'Which systems, APIs and security constraints are involved?', id: 'Sistem, API, dan batasan keamanan apa yang terlibat?' } },
  { t: { en: 'Human oversight', id: 'Pengawasan manusia' }, q: { en: 'Where are review, approval and escalation needed?', id: 'Di mana review, persetujuan, dan eskalasi dibutuhkan?' } },
  { t: { en: 'Deployment feasibility', id: 'Kelayakan implementasi' }, q: { en: 'What effort, risk and time-to-value are involved?', id: 'Berapa usaha, risiko, dan waktu sampai terasa manfaatnya?' } },
];

export const buildList = [
  { t: { en: 'AI agents and agentic workflows', id: 'AI agent dan alur kerja agentik' }, d: { en: 'Automate complex, multi-step tasks.', id: 'Otomasi tugas multi-langkah yang kompleks.' } },
  { t: { en: 'AI chatbots and assistants', id: 'Chatbot dan asisten AI' }, d: { en: 'For sales, service and internal knowledge.', id: 'Untuk penjualan, layanan, dan akses pengetahuan internal.' } },
  { t: { en: 'Automations and integrations', id: 'Otomasi dan integrasi' }, d: { en: 'Connect AI with your ERP, CRM, spreadsheets and apps.', id: 'Menghubungkan AI dengan ERP, CRM, spreadsheet, dan aplikasi Anda.' } },
  { t: { en: 'Internal tools and custom applications', id: 'Tools internal dan aplikasi khusus' }, d: { en: 'Dashboards, operating systems and portals.', id: 'Dashboard, sistem operasional, dan portal.' } },
  { t: { en: 'Content and digital IP systems', id: 'Sistem konten dan digital IP' }, d: { en: 'AI-powered content, avatars and brand assets.', id: 'Konten, avatar, dan aset brand berbasis AI.' } },
];

export const ownership: LL = { en: ['AIU-led', 'Co-built', 'Fully yours'], id: ['Dipimpin AIU', 'Dibangun bersama', 'Sepenuhnya milik Anda'] };

export const engage = [
  { t: { en: 'Training program', id: 'Program pelatihan' }, d: { en: 'Building team-wide AI capability first', id: 'Membangun kemampuan AI di seluruh tim terlebih dulu' } },
  { t: { en: 'Free consultation', id: 'Konsultasi gratis' }, d: { en: 'Not sure where to start', id: 'Belum tahu harus mulai dari mana' } },
  { t: { en: 'Implementation project', id: 'Proyek implementasi' }, d: { en: 'A specific workflow you want automated or built', id: 'Ada alur kerja spesifik yang ingin diotomasi atau dibangun' } },
  { t: { en: 'Ongoing AI partnership', id: 'Kemitraan AI berkelanjutan' }, d: { en: 'Continuous improvement across use cases', id: 'Penyempurnaan terus-menerus di berbagai kebutuhan' } },
];

export const paths = [
  { t: { en: 'For corporates and institutions', id: 'Untuk korporasi dan institusi' }, d: { en: 'Company-wide AI capability across departments. Programs for leadership and teams, custom systems for operations, and a rollout that fits your governance.', id: 'Kapabilitas AI di seluruh departemen: program untuk pimpinan dan tim, sistem khusus untuk operasional, dan rollout yang sesuai tata kelola perusahaan.' } },
  { t: { en: 'For founders and growing businesses', id: 'Untuk founder dan bisnis yang sedang bertumbuh' }, d: { en: 'AI that pays for itself quickly: chatbots that close sales, automations that save hours, and content systems that scale your brand.', id: 'AI yang cepat balik modal: chatbot yang membantu closing, otomasi yang menghemat waktu, dan sistem konten untuk membesarkan brand.' } },
];

/* Trust and data security */
export const trust = [
  { t: { en: 'People stay in control.', id: 'Manusia tetap memegang kendali.' }, d: { en: 'Every system we build has a human review point where decisions matter. We don’t remove human override.', id: 'Setiap sistem yang kami bangun punya titik review manusia di keputusan penting. Kami tidak menghilangkan kendali manusia.' } },
  { t: { en: 'NDA by default.', id: 'NDA sebagai standar.' }, d: { en: 'Every engagement is covered by an NDA.', id: 'Setiap kerja sama dilindungi NDA.' } },
  { t: { en: 'Your data is never used to train AI models.', id: 'Data Anda tidak pernah dipakai untuk melatih model AI.' }, d: { en: 'Client data stays client data.', id: 'Data klien tetap milik klien.' } },
  { t: { en: 'Personal data under UU PDP.', id: 'Data pribadi sesuai UU PDP.' }, d: { en: 'Personal data is handled in line with Indonesia’s Personal Data Protection Law (UU No. 27 Tahun 2022).', id: 'Data pribadi dikelola sesuai UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022).' } },
  { t: { en: 'Private or on-premise when needed.', id: 'Private atau on-premise bila perlu.' }, d: { en: 'For sensitive data, we can deploy privately or on your own servers.', id: 'Untuk data sensitif, sistem bisa dijalankan secara private atau di server Anda sendiri.' } },
  { t: { en: 'You own what we build.', id: 'Yang kami bangun menjadi milik Anda.' }, d: { en: 'Systems, prompts and documentation are handed over to your team.', id: 'Sistem, prompt, dan dokumentasi diserahkan ke tim Anda.' } },
];

/* Training */
export const formats = [
  { t: { en: 'Keynote / talk', id: 'Keynote / talk' }, dur: { en: '1 to 2 hours', id: '1 sampai 2 jam' }, d: { en: 'Town halls, leadership offsites and conferences: building awareness and urgency.', id: 'Town hall, offsite pimpinan, dan konferensi: membangun kesadaran dan urgensi.' } },
  { t: { en: 'Half-day workshop', id: 'Workshop setengah hari' }, dur: { en: 'About 4 hours', id: 'Sekitar 4 jam' }, d: { en: 'One team or one topic, with hands-on practice.', id: 'Satu tim atau satu topik, dengan praktik langsung.' } },
  { t: { en: '1-day intensive', id: 'Intensif 1 hari' }, dur: { en: 'About 6 to 7 hours', id: 'Sekitar 6 sampai 7 jam' }, d: { en: 'A department that needs to adopt AI in its daily work.', id: 'Departemen yang perlu memakai AI dalam kerja harian.' } },
  { t: { en: '2-day intensive program', id: 'Program intensif 2 hari' }, dur: { en: '2 days', id: '2 hari' }, d: { en: 'Teams who should leave with something built and working.', id: 'Tim yang harus pulang dengan sesuatu yang sudah jadi dan berfungsi.' } },
];

export const modules = [
  { n: '01', t: { en: 'AI, Generative AI and LLM Fundamentals', id: 'Dasar AI, Generative AI, dan LLM' }, d: { en: 'How AI works, what it can and can’t do, prompting and context.', id: 'Cara kerja AI, kemampuan dan batasannya, prompting dan konteks.' }, lv: { en: 'Beginner', id: 'Pemula' } },
  { n: '02', t: { en: 'AI for Research, Thinking and Strategy', id: 'AI untuk Riset, Berpikir, dan Strategi' }, d: { en: 'Analysis, decision support, market research.', id: 'Analisis, pendukung keputusan, riset pasar.' }, lv: { en: 'Beginner', id: 'Pemula' } },
  { n: '03', t: { en: 'AI for Administration, Documents and Data Analysis', id: 'AI untuk Administrasi, Dokumen, dan Analisis Data' }, d: { en: 'Reports, documents, spreadsheets, summaries.', id: 'Laporan, dokumen, spreadsheet, ringkasan.' }, lv: { en: 'Beginner', id: 'Pemula' } },
  { n: '04', t: { en: 'Build Automations, Websites and Dashboards with AI (No Coding)', id: 'Membuat Otomasi, Website, dan Dashboard dengan AI (Tanpa Coding)' }, d: { en: 'From idea to prototype with vibe coding.', id: 'Dari ide ke prototipe dengan vibe coding.' }, lv: { en: 'Intermediate', id: 'Menengah' } },
  { n: '05', t: { en: 'Setting Up an AI Agent (Hermes Agent, OpenClaw)', id: 'Menyiapkan AI Agent (Hermes Agent, OpenClaw)' }, d: { en: 'Agents that complete multi-step tasks.', id: 'Agent yang menyelesaikan tugas multi-langkah.' }, lv: { en: 'Advanced', id: 'Lanjutan' } },
  { n: '06', t: { en: 'AI Assistants for Work (Claude, ChatGPT, Microsoft Copilot)', id: 'AI Assistant untuk Kerja (Claude, ChatGPT, Microsoft Copilot)' }, d: { en: 'Chat, code, design and docs, plus skills and connectors (plugins), on the platform your company uses.', id: 'Chat, code, design, dan docs, ditambah skills dan connector (plugin), di platform yang dipakai perusahaan Anda.' }, lv: { en: 'Beginner to intermediate', id: 'Pemula sampai menengah' } },
  { n: '07', t: { en: 'Brand Visibility in AI Search (GEO)', id: 'Visibilitas Brand di AI Search (GEO)' }, d: { en: 'Getting found in ChatGPT, Gemini and Perplexity.', id: 'Agar brand muncul di ChatGPT, Gemini, dan Perplexity.' }, lv: { en: 'Intermediate', id: 'Menengah' } },
  { n: '08', t: { en: 'AI for Content Marketing', id: 'AI untuk Konten Marketing' }, d: { en: 'Image generation (carousels), video generation, motion graphics and AI video editing.', id: 'Pembuatan gambar (carousel), pembuatan video, motion graphics, dan editing video dengan AI.' }, lv: { en: 'Beginner to intermediate', id: 'Pemula sampai menengah' } },
];

export const includes: LL = {
  en: ['A pre-session briefing to understand your team, tools and goals', 'Materials tailored to your industry', 'Hands-on exercises using your real use cases', 'A 14-day WhatsApp support group after the session', 'An implementation roadmap: what to automate or build next'],
  id: ['Briefing sebelum sesi untuk memahami tim, tools, dan tujuan Anda', 'Materi yang disesuaikan dengan industri Anda', 'Latihan praktik dari kasus nyata Anda', 'Grup pendampingan WhatsApp 14 hari setelah sesi', 'Roadmap implementasi: apa yang perlu diotomasi atau dibangun berikutnya'],
};

/* Training page "Recent programs": stacked cards, in this order (confirmed by Enrico, December 2026).
   Facts from Enrico's speaker portfolio; photos in /public/assets/programs (from enrico-website assets/speaker/portfolio).
   pos: CSS object-position for the photo crop. */
export const programs = [
  { c: 'Assegaf Hamzah & Partners', photo: '/assets/programs/ahp.webp', w: 1400, h: 1050, pos: '50% 60%', color: COLORS.blue,
    tag: { en: 'Ranked No. 1 in Hukumonline’s Top 100 Indonesian Law Firms 2026', id: 'Peringkat 1 di Hukumonline Top 100 Indonesian Law Firms 2026' },
    t: { en: 'AI for Legal Professionals', id: 'AI untuk Profesional Hukum' },
    d: { en: 'Hands-on Claude training for the Real Estate Practice Group: legal research, contract review, drafting, verifying AI output and advanced workflows.', id: 'Pelatihan Claude langsung praktik untuk Real Estate Practice Group: riset hukum, review kontrak, drafting, verifikasi hasil AI, dan alur kerja lanjutan.' },
    out: { en: 'An AI playbook for the Real Estate Practice Group, plus an LLM Council skill as an extra verification layer', id: 'AI playbook untuk Real Estate Practice Group, ditambah skill LLM Council sebagai lapisan verifikasi tambahan' },
    meta: { en: ['Off-site, Lombok', '4 hours', '22+ participants', 'Nov 2026'], id: ['Off-site, Lombok', '4 jam', '22+ peserta', 'Nov 2026'] },
    alt: { en: 'Lawyers from Assegaf Hamzah & Partners in an AIU workshop room in Lombok', id: 'Para lawyer Assegaf Hamzah & Partners di ruang workshop AIU di Lombok' } },
  { c: 'PT Pertamina (Persero) · Asset Infrastructure', photo: '/assets/programs/pertamina.webp', w: 1400, h: 935, pos: '50% 50%', color: COLORS.green,
    tag: { en: 'One of Indonesia’s largest state-owned enterprises (SOEs)', id: 'Salah satu BUMN terbesar di Indonesia' },
    t: { en: 'AI for Productivity and Smart Working', id: 'AI untuk Produktivitas dan Smart Working' },
    d: { en: 'Part of AI-LEARN, the Asset Infrastructure Learning Day. ChatGPT and Claude for document analysis, weekly reporting and monitoring construction and renovation projects.', id: 'Bagian dari AI-LEARN, Learning Day Asset Infrastructure. ChatGPT dan Claude untuk analisis dokumen, laporan mingguan, dan monitoring proyek pembangunan serta renovasi gedung.' },
    out: { en: 'Two AI skills: one drafts the weekly project brief, the other turns it into slides in the division’s own design', id: 'Dua AI skill: satu menyusun weekly project brief, satu lagi mengubahnya menjadi slide dengan desain divisi sendiri' },
    meta: { en: ['Off-site', 'Morning session', '60+ participants', 'Dec 2026'], id: ['Off-site', 'Sesi pagi', '60+ peserta', 'Des 2026'] },
    alt: { en: 'A full room of Pertamina participants raising their hands during the session', id: 'Ruangan penuh peserta Pertamina mengangkat tangan saat sesi' } },
  { c: 'Top Coach Indonesia', photo: '/assets/programs/top-coach.webp', w: 960, h: 1280, pos: '50% 55%', color: COLORS.amber,
    tag: { en: 'Founded by Tom MC Ifle, Indonesia’s #1 Business Coach', id: 'Didirikan oleh Tom MC Ifle, Business Coach #1 Indonesia' },
    t: { en: '2-day corporate AI training', id: 'Pelatihan AI korporat 2 hari' },
    d: { en: 'Introduction to AI and automation workflows, plus AI marketing and GEO. After the program, AIU became Top Coach Indonesia’s official partner.', id: 'Pengenalan AI dan alur kerja otomasi, ditambah AI marketing dan GEO. Setelah program ini, AIU menjadi partner resmi Top Coach Indonesia.' },
    out: { en: 'Up to 15x team productivity', id: 'Produktivitas tim hingga 15x' },
    meta: { en: ['On-site', '2 days', '12 participants', 'Feb 2026'], id: ['Di lokasi klien', '2 hari', '12 peserta', 'Feb 2026'] },
    alt: { en: 'The Top Coach Indonesia team with AIU trainers after the program', id: 'Tim Top Coach Indonesia bersama trainer AIU setelah program' } },
  { c: 'MDS Retailing (Matahari)', photo: '/assets/programs/mds-retailing.webp', w: 1400, h: 788, pos: '52% 60%', color: COLORS.coral,
    tag: { en: 'A major Indonesian department store chain', id: 'Jaringan department store besar di Indonesia' },
    t: { en: 'From Users to Builders: Vibe Coding and Agentic Workflows', id: 'From Users to Builders: Vibe Coding dan Agentic Workflow' },
    d: { en: 'Part of the AI Transformation for Leaders and Finance program. Managers from Finance, Sales, Merchandising, Procurement, Consignment, Creative and HR turned their own SOPs into AI skills and agentic workflows.', id: 'Bagian dari program AI Transformation for Leaders and Finance. Manajer dari Finance, Sales, Merchandising, Procurement, Consignment, Creative, dan HR mengubah SOP mereka sendiri menjadi AI skill dan agentic workflow.' },
    out: { en: 'All 12 teams shipped a working prototype', id: 'Ke-12 tim berhasil membuat prototipe yang berfungsi' },
    meta: { en: ['On-site', '2 days', '30 participants', 'Dec 2026'], id: ['Di lokasi klien', '2 hari', '30 peserta', 'Des 2026'] },
    alt: { en: 'An AIU trainer leading the AI Transformation session for MDS Retailing managers in Tangerang', id: 'Trainer AIU memandu sesi AI Transformation untuk para manajer MDS Retailing di Tangerang' } },
  { c: 'Sweef Capital', photo: '/assets/programs/sweef-capital.webp', w: 1400, h: 934, pos: '50% 50%', color: COLORS.blue,
    tag: { en: 'Coaching clinics for 10+ portfolio companies in green and sustainability sectors', id: 'Coaching clinic untuk 10+ perusahaan portofolio di sektor hijau dan keberlanjutan' },
    t: { en: 'AI for Marketing, Operations and Agentic Workflows', id: 'AI untuk Marketing, Operasional, dan Agentic Workflow' },
    d: { en: 'A practical AI session for the founders of Sweef Capital’s portfolio companies, paired with one-on-one coaching clinics for each company.', id: 'Sesi AI praktis untuk para founder perusahaan portofolio Sweef Capital, disertai coaching clinic satu per satu untuk setiap perusahaan.' },
    out: { en: 'An AI strategy playbook for each portfolio company, covering what’s possible in its industry and where to start', id: 'AI strategy playbook untuk setiap perusahaan portofolio, berisi apa yang bisa dilakukan di industrinya dan dari mana memulai' },
    meta: { en: ['On-site', '4 hours', '10+ portfolio companies', 'Oct 2026'], id: ['Di lokasi klien', '4 jam', '10+ perusahaan portofolio', 'Okt 2026'] },
    alt: { en: 'Sweef Capital portfolio founders in an AIU session on AI for marketing and operations', id: 'Para founder portofolio Sweef Capital dalam sesi AIU tentang AI untuk marketing dan operasional' } },
];

export const beyond = [
  { t: 'AIU Masterclass', d: { en: 'Online course for individuals.', id: 'Kursus online untuk individu.' }, url: 'https://aiumasterclass.web.id', link: 'aiumasterclass.web.id' },
  { t: 'AI Boss Camp', d: { en: '2-day public workshop in Jakarta for business owners, max 30 participants.', id: 'Workshop publik 2 hari di Jakarta untuk pemilik bisnis, maksimal 30 peserta.' }, url: 'https://aibosscamp.com', link: 'aibosscamp.com' },
  { t: 'KidsPreneur', d: { en: 'AI and entrepreneurship for ages 9 to 15, ending in a Mini Shark Tank pitch.', id: 'AI dan kewirausahaan untuk usia 9 sampai 15 tahun, diakhiri dengan pitching ala Mini Shark Tank.' }, url: 'https://www.kidspreneur.id', link: 'kidspreneur.id' },
];

export const trainingFaq: Record<'en' | 'id', [string, string][]> = {
  en: [
    ['Do participants need technical skills?', 'No. Most modules require no coding.'],
    ['Can you customize for our industry?', 'Yes. Every program is tailored after a briefing call.'],
    ['How many participants per session?', 'From small leadership groups (6 to 10) to town halls (140+). Hands-on intensives work best with up to 30 people.'],
    ['Do you train outside Jakarta?', 'Yes. We’ve delivered on-site programs in Jakarta, Tangerang, Bogor, Bandung, Surabaya, Lombok and Timika.'],
  ],
  id: [
    ['Apakah peserta perlu kemampuan teknis?', 'Tidak. Sebagian besar modul tidak butuh coding.'],
    ['Bisa disesuaikan dengan industri kami?', 'Bisa. Setiap program disesuaikan setelah sesi briefing.'],
    ['Berapa jumlah peserta per sesi?', 'Mulai dari kelompok pimpinan kecil (6 sampai 10 orang) sampai town hall (140+). Untuk sesi intensif praktik, idealnya maksimal 30 peserta.'],
    ['Bisa pelatihan di luar Jakarta?', 'Bisa. Kami sudah mengadakan program on-site di Jakarta, Tangerang, Bogor, Bandung, Surabaya, Lombok, dan Timika.'],
  ],
};

/* Results */
// Homepage testimonials ("Production systems, not demonstrations"). Quotes as given by Enrico (December 2026);
// the MDS quote was written in Indonesian, the English is a translation.
export const testimonials = [
  { big: '15x', label: { en: 'employee productivity', id: 'produktivitas karyawan' }, color: COLORS.blue,
    q: { en: 'Our employees became up to 15x more productive after training with the AIU team.', id: 'Karyawan kami jadi hingga 15x lebih produktif setelah pelatihan bersama tim AIU.' },
    name: 'Tom MC Ifle', org: 'Top Coach Indonesia', photo: '/assets/testimonials/tom-mc-ifle.webp', tag: { en: 'Corporate training', id: 'Pelatihan korporat' } },
  { big: '1', label: { en: 'session to see direct business impact', id: 'sesi untuk melihat dampak langsung ke bisnis' }, color: COLORS.coral,
    q: { en: 'Honestly, I was skeptical at first because the rate is above average. After just one consultation, I’d learned so much, and even got results with a direct impact on the business.', id: 'Jujur, awalnya saya skeptis karena tarifnya di atas rata-rata. Setelah satu kali konsultasi, saya belajar banyak, bahkan langsung dapat hasil yang berdampak ke bisnis.' },
    name: 'Indika', org: 'Fathan Mobil Sunter', photo: '/assets/testimonials/indika.webp', tag: { en: 'Consultation', id: 'Konsultasi' } },
  { big: '80%', label: { en: 'of closings handled by AI', id: 'closing ditangani AI' }, color: COLORS.green,
    q: { en: 'I was surprised to find that 80% of our closings were already handled by the AI chatbot CRM that the AIU team built.', id: 'Saya kaget ternyata 80% closing kami sudah ditangani oleh chatbot CRM berbasis AI yang dibangun tim AIU.' },
    name: 'Reynold', org: 'Chirobone Wellness', photo: '/assets/testimonials/reynold.webp', tag: { en: 'AI chatbot CRM', id: 'Chatbot CRM AI' } },
  { big: '12/12', label: { en: 'teams shipped a working prototype', id: 'tim berhasil membuat prototipe' }, color: COLORS.amber,
    q: { en: 'We really loved the AI training. It helps us solve our daily bottlenecks so we can be more productive, with less repetitive and time-consuming work, because manual work can be automated with AI. The trainer’s message was great too: not every task needs to depend on AI.', id: 'Suka banget dengan training AI yang dibawakan, dan ini bisa bantu solve daily bottleneck kita agar lebih produktif, reducing pekerjaan repetitif dan time consuming. Kerjaan manual bisa di-automate dengan AI. Pesan dari trainer juga sangat bagus, bahwa enggak semua pekerjaan perlu depends on AI.' },
    name: 'Dita & Devita', role: { en: 'Finance Analysts', id: 'Finance Analyst' }, org: 'MDS Retailing', photo: '', photos: ['/assets/testimonials/dita.webp', '/assets/testimonials/devita.webp'], initials: 'DD', tag: { en: 'Corporate training', id: 'Pelatihan korporat' } },
];
export const cases = [
  {
    n: '01', big: { en: '80%', id: '80%' }, color: COLORS.coral, h: { en: '80% of sales closings handled by AI', id: '80% closing penjualan ditangani AI' },
    who: 'Chirobone Wellness', sector: { en: 'Healthcare and wellness', id: 'Kesehatan dan wellness' }, kind: { en: 'AI chatbot CRM', id: 'Chatbot CRM berbasis AI' },
    challenge: { en: 'More WhatsApp inquiries than the team could answer and follow up on quickly.', id: 'Chat WhatsApp yang masuk lebih banyak daripada yang bisa dijawab dan di-follow-up tim dengan cepat.' },
    built: { en: 'An AI chatbot CRM that handles inquiries, follows up and closes sales.', id: 'Chatbot CRM berbasis AI yang menangani pertanyaan, melakukan follow-up, dan membantu closing.' },
    result: { en: '80% of closings handled by the AI chatbot.', id: '80% closing ditangani oleh chatbot AI.' },
    q: { en: '80% of our closings are now handled by the AI chatbot CRM that the AIU team built.', id: '80% closing kami sekarang ditangani oleh chatbot CRM berbasis AI yang dibangun tim AIU.' }, by: 'Reynold, Chirobone Wellness',
  },
  {
    n: '02', big: { en: '10x', id: '10x' }, color: COLORS.green, h: { en: '10x ROI with the first enterprise client', id: 'ROI 10x dari klien enterprise pertama' },
    who: 'InsurAktif', sector: { en: 'Insurance', id: 'Asuransi' }, kind: { en: 'Agent activation and gamification platform', id: 'Platform aktivasi dan gamifikasi agen' },
    challenge: { en: 'Agency leaders struggle to keep agents active and track performance.', id: 'Pimpinan agensi kesulitan menjaga agen tetap aktif dan memantau kinerja.' },
    built: { en: 'A SaaS platform for agent activation, missions, leaderboards and performance management, based on research by Bain & Company.', id: 'Platform SaaS untuk aktivasi agen, misi, leaderboard, dan manajemen kinerja, berbasis riset Bain & Company.' },
    result: { en: '10x ROI with the first enterprise client. Used by agencies at Allianz and Manulife.', id: 'ROI 10x dari klien enterprise pertama. Dipakai agensi Allianz dan Manulife.' },
    q: null, by: '',
  },
  {
    n: '03', big: { en: 'Automated', id: 'Otomatis' }, color: COLORS.blue, h: { en: 'Production rescheduling, automated', id: 'Penjadwalan ulang produksi, otomatis' },
    who: { en: 'B2B automotive and electronics manufacturer', id: 'Manufaktur B2B otomotif dan elektronik' }, sector: { en: 'Manufacturing', id: 'Manufaktur' }, kind: { en: 'PPIC rescheduling system', id: 'Sistem rescheduling PPIC' },
    challenge: { en: 'Rescheduling production took hours of manual spreadsheet work.', id: 'Penjadwalan ulang produksi memakan waktu berjam-jam di spreadsheet.' },
    built: { en: 'A rescheduling automation system for the PPIC team.', id: 'Sistem otomasi rescheduling untuk tim PPIC.' },
    result: { en: 'Rescheduling now runs automatically in one system.', id: 'Penjadwalan ulang kini berjalan otomatis dalam satu sistem.' },
    q: null, by: '',
  },
  {
    n: '04', big: { en: 'Seconds', id: 'Hitungan detik' }, color: COLORS.amber, h: { en: 'Complex B2B pricing, answered in seconds', id: 'Harga B2B yang rumit, terjawab dalam hitungan detik' },
    who: 'PT Adimitra Prima Lestari', sector: { en: 'Trading and distribution', id: 'Perdagangan dan distribusi' }, kind: { en: 'AI sales pricing assistant', id: 'Asisten AI untuk penawaran harga' },
    challenge: { en: 'Sales teams waited on back-office checks to answer pricing questions.', id: 'Tim sales harus menunggu pengecekan back office untuk menjawab pertanyaan harga.' },
    built: { en: 'An AI assistant for complex B2B pricing inquiries, plus warehouse and inventory systems.', id: 'Asisten AI untuk pertanyaan harga B2B yang kompleks, plus sistem gudang dan inventaris.' },
    result: { en: 'Sales teams answer complex pricing questions in seconds.', id: 'Tim sales menjawab pertanyaan harga yang rumit dalam hitungan detik.' },
    q: null, by: '',
  },
  {
    n: '05', big: { en: 'One system', id: 'Satu sistem' }, color: COLORS.blue, h: { en: 'Gold trading management system', id: 'Sistem manajemen perdagangan emas' },
    who: { en: 'Precious metals trading company', id: 'Perusahaan perdagangan logam mulia' }, sector: { en: 'Trading', id: 'Perdagangan' }, kind: { en: 'Operations platform', id: 'Platform operasional' },
    challenge: { en: 'Positions, trades and settlements were tracked across scattered spreadsheets.', id: 'Posisi, transaksi, dan settlement tercatat di banyak spreadsheet yang terpisah.' },
    built: { en: 'A system managing positions, trades, counterparties and settlements.', id: 'Sistem untuk mengelola posisi, transaksi, counterparty, dan settlement.' },
    result: { en: 'Positions, trades and settlements managed in one system instead of scattered spreadsheets.', id: 'Posisi, transaksi, dan settlement dikelola dalam satu sistem, tidak lagi tersebar di banyak spreadsheet.' },
    q: null, by: '',
  },
  {
    n: '06', big: { en: 'Every day', id: 'Setiap hari' }, color: COLORS.coral, h: { en: 'AI for content and internal reporting', id: 'AI untuk konten dan pelaporan internal' },
    who: 'Dokter Mobil', sector: { en: 'Automotive services', id: 'Layanan otomotif' }, kind: { en: 'AI implementation project', id: 'Proyek implementasi AI' },
    challenge: { en: 'Sales data spread across daily exports, with no clear view of repeat customers.', id: 'Data penjualan tersebar di ekspor harian, tanpa gambaran jelas soal pelanggan yang kembali.' },
    built: { en: 'Marketing use cases for creating content, and operational use cases that streamline internal reporting.', id: 'Use case marketing untuk membuat konten, dan use case operasional untuk merapikan pelaporan internal.' },
    result: { en: 'Daily sales data is processed automatically, repeat customers are tagged as members, and the recap report lands in Google Drive every day.', id: 'Data penjualan harian diolah otomatis, pelanggan yang kembali ditandai sebagai member, dan laporan rekap masuk ke Google Drive setiap hari.' },
    q: null, by: '',
  },
];

export const trainingResults = [
  { h: { en: 'Up to 15x more productive', id: 'Produktivitas hingga 15x' }, who: { en: 'Top Coach Indonesia · 2-day corporate training, 12 participants', id: 'Top Coach Indonesia · Pelatihan korporat 2 hari, 12 peserta' }, q: { en: 'After AIU’s training, our team became up to 15 times more productive.', id: 'Setelah pelatihan dari AIU, tim kami jadi hingga 15 kali lebih produktif.' }, by: 'Tom MC Ifle, Founder, Top Coach Indonesia' },
  { h: { en: '12 of 12 teams shipped a working prototype in 2 days', id: '12 dari 12 tim berhasil membuat prototipe dalam 2 hari' }, who: { en: 'MDS Retailing (Matahari) · 2-day intensive, 30 participants', id: 'MDS Retailing (Matahari) · Program intensif 2 hari, 30 peserta' }, q: null, by: '' },
  { h: { en: 'Company-wide AI kickoff for 140+ employees', id: 'Kickoff AI untuk 140+ karyawan' }, who: { en: 'PT Istana Karang Laut · Hybrid town hall', id: 'PT Istana Karang Laut · Town hall hybrid' }, q: null, by: '' },
];
export const trainedAcross: LL = {
  en: ['Pertamina International Shipping (96 participants)', 'Assegaf Hamzah & Partners (Claude for legal professionals)', 'Manulife agencies (80+ agents per session)', 'Sweef Capital (10 portfolio companies)', 'Indevco', 'Adimitra Prima Lestari', 'CV Jaring Mas Papua', 'Teras Consulting, Trihita Alam Eco School and Yayasan Sisi Baik'],
  id: ['Pertamina International Shipping (96 peserta)', 'Assegaf Hamzah & Partners (Claude untuk profesional hukum)', 'Agensi Manulife (80+ agen per sesi)', 'Sweef Capital (10 perusahaan portofolio)', 'Indevco', 'Adimitra Prima Lestari', 'CV Jaring Mas Papua', 'Teras Consulting, Trihita Alam Eco School, dan Yayasan Sisi Baik'],
};

export const ownProof = {
  stats: [{ n: '294K', l: { en: 'Instagram followers', id: 'followers Instagram' } }, { n: '500K+', l: { en: 'followers across platforms', id: 'followers di semua platform' } }, { n: '10M+', l: { en: 'profile visits per month', id: 'kunjungan profil per bulan' } }],
  text: { en: '@the7percent.co, the AI-first business media company founded by Edward Santoso, runs on a multi-agent system. AI agents set priorities, prepare content and handle operations, with humans reviewing the output. The audience it builds converts into sales of its own digital products. We use the same methods we teach.', id: '@the7percent.co, perusahaan media bisnis AI-first yang didirikan Edward Santoso, dijalankan oleh sistem multi-agent. AI agent menyusun prioritas, menyiapkan konten, dan menangani operasional, sementara manusia me-review hasilnya. Audiens yang dibangunnya terkonversi menjadi penjualan produk digital miliknya sendiri. Kami memakai metode yang sama dengan yang kami ajarkan.' },
};

/* Industries: eleven sectors, each with challenges, uses, proof and a recommended start */
export const industries = [
  { key: 'insurance', color: COLORS.blue, name: { en: 'Insurance', id: 'Asuransi' }, tag: { en: 'Keep agents active, visible and selling.', id: 'Agen tetap aktif, dikenal, dan terus menjual.' },
    short: { en: 'Agent activation, personal branding and lead follow-up', id: 'Aktivasi agen, personal branding, dan follow-up prospek' },
    challenges: { en: ['Agent activity drops after onboarding', 'Agency leaders lack visibility into performance', 'Agents struggle to build a personal brand and follow up with leads consistently'], id: ['Keaktifan agen turun setelah onboarding', 'Pimpinan agensi sulit memantau kinerja', 'Agen kesulitan membangun personal brand dan konsisten follow-up prospek'] },
    uses: { en: ['Agent activation, missions and leaderboards', 'AI personal-branding systems for agents (content, profiles, posts)', 'Lead follow-up and prospect communication', 'Proposal and policy explanation support', 'Agency performance dashboards'], id: ['Aktivasi agen, misi, dan leaderboard', 'Sistem personal branding berbasis AI untuk agen (konten, profil, postingan)', 'Follow-up prospek dan komunikasi dengan calon nasabah', 'Bantuan menjelaskan proposal dan polis', 'Dashboard kinerja agensi'] },
    proof: { en: [['InsurAktif', 'agent activation and gamification platform built by AIU’s founders, used by agencies at Allianz and Manulife. 10x ROI with the first enterprise client.'], ['400+ insurance agents', 'trained on AI personal-branding systems.'], ['Manulife agencies (Allstar Miracle, One Vision, Team Gaspol)', '80+ agents per session.']], id: [['InsurAktif', 'platform aktivasi dan gamifikasi agen yang dibangun oleh pendiri AIU, dipakai agensi Allianz dan Manulife. ROI 10x dari klien enterprise pertama.'], ['400+ agen asuransi', 'dilatih sistem personal branding berbasis AI.'], ['Agensi Manulife (Allstar Miracle, One Vision, Team Gaspol)', '80+ agen per sesi.']] },
    start: { en: 'A 1-day agent program on AI personal branding, then an InsurAktif rollout for agency leaders.', id: 'Program 1 hari untuk agen tentang personal branding dengan AI, lalu rollout InsurAktif untuk pimpinan agensi.' } },
  { key: 'finance', color: COLORS.amber, name: { en: 'Financial services and investment', id: 'Jasa keuangan dan investasi' }, tag: { en: 'Faster research, sharper deal and portfolio synthesis, lighter internal reporting.', id: 'Riset lebih cepat, sintesis deal dan portofolio lebih tajam, pelaporan internal lebih ringan.' },
    short: { en: 'Deal research, reporting and knowledge retrieval', id: 'Riset deal, pelaporan, dan pencarian pengetahuan internal' },
    challenges: { en: ['Analysts spend hours gathering and summarizing information for every deal', 'Portfolio updates arrive in a different format from every company', 'Strict confidentiality and compliance requirements'], id: ['Analis menghabiskan berjam-jam mengumpulkan dan merangkum informasi untuk setiap deal', 'Update portofolio datang dalam format berbeda dari setiap perusahaan', 'Persyaratan kerahasiaan dan kepatuhan yang ketat'] },
    uses: { en: ['Company, market and deal research with summarized sources', 'First drafts of investment memos and committee decks', 'Portfolio and fund reporting from scattered updates', 'Knowledge retrieval across past deals, reports and policies', 'AI training for portfolio companies'], id: ['Riset perusahaan, pasar, dan deal dengan ringkasan sumber', 'Draf awal memo investasi dan materi komite', 'Pelaporan portofolio dan fund dari update yang tersebar', 'Pencarian pengetahuan dari deal, laporan, dan kebijakan sebelumnya', 'Pelatihan AI untuk perusahaan portofolio'] },
    proof: { en: [['Sweef Capital', '4-hour AI workshop for 10 of its portfolio companies.'], ['Kayella Consumer Partners', 'website and owned-media content work.']], id: [['Sweef Capital', 'workshop AI 4 jam untuk 10 perusahaan portofolionya.'], ['Kayella Consumer Partners', 'pekerjaan website dan konten owned-media.']] },
    start: { en: 'A half-day workshop for the investment team on research and memo drafting, using your own (anonymized) materials.', id: 'Workshop setengah hari untuk tim investasi tentang riset dan penyusunan memo, memakai materi Anda sendiri (yang sudah dianonimkan).' } },
  { key: 'legal', color: COLORS.coral, name: { en: 'Legal and professional services', id: 'Hukum dan jasa profesional' }, tag: { en: 'Faster research, drafting and review, with lawyers in control.', id: 'Riset, drafting, dan review lebih cepat, dengan lawyer tetap memegang kendali.' },
    short: { en: 'Research, drafting and document review', id: 'Riset, drafting, dan review dokumen' },
    challenges: { en: ['Hours spent on research, first drafts and document review', 'Confidentiality concerns slow adoption', 'Each practice group works differently'], id: ['Waktu berjam-jam untuk riset, draf awal, dan review dokumen', 'Kekhawatiran soal kerahasiaan memperlambat adopsi', 'Setiap practice group punya cara kerja berbeda'] },
    uses: { en: ['Legal research and summarization', 'First drafts of memos, letters and clauses', 'Document and contract review checklists', 'Knowledge retrieval across precedents and internal files', 'Client-update and proposal writing'], id: ['Riset hukum dan ringkasan', 'Draf awal memo, surat, dan klausul', 'Checklist review dokumen dan kontrak', 'Pencarian pengetahuan dari preseden dan dokumen internal', 'Penulisan update klien dan proposal'] },
    proof: { en: [['Assegaf Hamzah & Partners', 'Claude for Legal Professionals, a 4-hour off-site workshop in Lombok for the Real Estate Practice Group (22+ participants).']], id: [['Assegaf Hamzah & Partners', 'Claude untuk Profesional Hukum, workshop off-site 4 jam di Lombok untuk Real Estate Practice Group (22+ peserta).']] },
    note: { en: 'Built for confidentiality: NDA by default, client data never used to train AI models, private or on-premise options for sensitive matters.', id: 'Dirancang untuk kerahasiaan: NDA sebagai standar, data klien tidak pernah dipakai untuk melatih model AI, opsi private atau on-premise untuk perkara sensitif.' },
    start: { en: 'A half-day practice-group workshop using your own (anonymized) documents.', id: 'Workshop setengah hari per practice group, memakai dokumen Anda sendiri (yang sudah dianonimkan).' } },
  { key: 'energy', color: COLORS.green, name: { en: 'Energy, shipping and industrial', id: 'Energi, pelayaran, dan industri' }, tag: { en: 'Put operational knowledge at everyone’s fingertips.', id: 'Pengetahuan operasional dalam genggaman semua orang.' },
    short: { en: 'Knowledge retrieval and operational reporting', id: 'Pencarian pengetahuan internal dan pelaporan operasional' },
    challenges: { en: ['Large, distributed workforces', 'Knowledge locked in manuals, reports and senior staff', 'Heavy reporting and compliance workloads'], id: ['Tenaga kerja yang besar dan tersebar', 'Pengetahuan terkunci di manual, laporan, dan kepala staf senior', 'Beban pelaporan dan kepatuhan yang berat'] },
    uses: { en: ['Internal knowledge assistants for procedures and manuals', 'Operational report drafting and summarization', 'Data analysis for operations and safety reporting', 'Workforce-wide AI literacy at scale'], id: ['Asisten pengetahuan internal untuk prosedur dan manual', 'Penyusunan dan ringkasan laporan operasional', 'Analisis data untuk pelaporan operasional dan keselamatan', 'Literasi AI untuk seluruh karyawan dalam skala besar'] },
    proof: { en: [['Pertamina International Shipping', 'AI session for 96 participants.'], ['PT Istana Karang Laut', 'company-wide AI town hall for 140+ employees (hybrid).']], id: [['Pertamina International Shipping', 'sesi AI untuk 96 peserta.'], ['PT Istana Karang Laut', 'town hall AI untuk 140+ karyawan (hybrid).']] },
    start: { en: 'A company-wide keynote or town hall, then targeted 1-day intensives per department.', id: 'Keynote atau town hall untuk seluruh perusahaan, lalu intensif 1 hari per departemen.' } },
  { key: 'real-estate', color: COLORS.blue, name: { en: 'Real estate, property and construction', id: 'Real estate, properti, dan konstruksi' }, tag: { en: 'Tighter project coordination, faster sales follow-up, smoother property operations.', id: 'Koordinasi proyek lebih rapi, follow-up penjualan lebih cepat, operasional properti lebih lancar.' },
    short: { en: 'Project tracking, lead follow-up and reporting', id: 'Pemantauan proyek, follow-up prospek, dan pelaporan' },
    challenges: { en: ['Project progress scattered across site reports, chats and spreadsheets', 'Buyer and tenant leads go cold before anyone follows up', 'Reporting to owners and management takes hours every week'], id: ['Progres proyek tersebar di laporan lapangan, chat, dan spreadsheet', 'Prospek pembeli dan penyewa keburu dingin sebelum di-follow-up', 'Pelaporan ke pemilik dan manajemen memakan waktu berjam-jam setiap minggu'] },
    uses: { en: ['Project progress tracking and weekly report drafting', 'Lead qualification and follow-up for sales teams', 'Tenant and building-management inquiries on WhatsApp', 'Proposal, brochure and listing content', 'AI literacy for office and site teams'], id: ['Pemantauan progres proyek dan penyusunan laporan mingguan', 'Kualifikasi dan follow-up prospek untuk tim sales', 'Pertanyaan penyewa dan pengelolaan gedung lewat WhatsApp', 'Konten proposal, brosur, dan listing', 'Literasi AI untuk tim kantor dan lapangan'] },
    proof: { en: [['PT Istana Karang Laut', 'company-wide AI town hall for 140+ employees (hybrid).'], ['Menara Santosa', 'AIU client.'], ['Pertamina', 'AIU client.']], id: [['PT Istana Karang Laut', 'town hall AI untuk 140+ karyawan (hybrid).'], ['Menara Santosa', 'klien AIU.'], ['Pertamina', 'klien AIU.']] },
    start: { en: 'A company-wide keynote, then a consultation to map project reporting and sales follow-up.', id: 'Keynote untuk seluruh perusahaan, lalu konsultasi untuk memetakan pelaporan proyek dan follow-up penjualan.' } },
  { key: 'retail', color: COLORS.amber, name: { en: 'Retail and consumer', id: 'Ritel dan consumer' }, tag: { en: 'Turn every team into a team that builds.', id: 'Jadikan setiap tim mampu membangun sendiri.' },
    short: { en: 'Team productivity and internal apps', id: 'Produktivitas tim dan aplikasi internal' },
    challenges: { en: ['Fast-moving operations across many stores and teams', 'Manual reporting', 'Ideas that wait months in the IT queue'], id: ['Operasional cepat di banyak toko dan tim', 'Pelaporan masih manual', 'Ide yang menunggu berbulan-bulan di antrean IT'] },
    uses: { en: ['No-code internal apps and dashboards built by business teams', 'Sales and inventory reporting', 'Marketing content at scale (image, video, copy)', 'Brand visibility in AI search (GEO)'], id: ['Aplikasi internal dan dashboard tanpa coding, dibuat oleh tim bisnis', 'Pelaporan penjualan dan stok', 'Konten marketing dalam skala besar (gambar, video, copy)', 'Visibilitas brand di AI search (GEO)'] },
    proof: { en: [['MDS Retailing (Matahari)', '2-day intensive, 30 participants. All 12 teams shipped a working prototype.'], ['Kayella Consumer Partners and IT’s Buah', 'website and owned-media content work.']], id: [['MDS Retailing (Matahari)', 'program intensif 2 hari, 30 peserta. Ke-12 tim berhasil membuat prototipe yang berfungsi.'], ['Kayella Consumer Partners dan IT’s Buah', 'pekerjaan website dan konten owned-media.']] },
    start: { en: 'A 2-day build program where each team ships a working tool.', id: 'Program 2 hari di mana setiap tim menyelesaikan satu tool yang berfungsi.' } },
  { key: 'media', color: COLORS.green, name: { en: 'Media, marketing and creative agencies', id: 'Media, marketing, dan agensi kreatif' }, tag: { en: 'Scale client delivery, pitches and production without burning out your creatives.', id: 'Perbanyak delivery klien, pitch, dan produksi tanpa membuat tim kreatif kelelahan.' },
    short: { en: 'Campaign reporting, content pipelines and pitch workflows', id: 'Laporan kampanye, pipeline konten, dan alur kerja pitch' },
    challenges: { en: ['More clients, channels and formats with the same team', 'Campaign reports rebuilt by hand every month', 'Pitches and proposals written from scratch on tight deadlines'], id: ['Lebih banyak klien, kanal, dan format dengan tim yang sama', 'Laporan kampanye disusun ulang secara manual setiap bulan', 'Pitch dan proposal ditulis dari nol dengan tenggat yang ketat'] },
    uses: { en: ['Content pipelines for image, video and copy, with human review', 'Automated campaign and performance reporting', 'Pitch research, decks and proposal drafts', 'Brand visibility in AI search (GEO) for clients', 'AI training for creative and account teams'], id: ['Pipeline konten untuk gambar, video, dan copy, dengan review manusia', 'Laporan kampanye dan performa otomatis', 'Riset pitch, deck, dan draf proposal', 'Visibilitas brand klien di AI search (GEO)', 'Pelatihan AI untuk tim kreatif dan account'] },
    proof: { en: [['Lumino Kreativ (PT Folago Global Nusantara Tbk)', 'AIU client.'], ['SYCA (Start Your Content Academy)', 'a custom AI tool that builds an AI storytelling calendar.']], id: [['Lumino Kreativ (PT Folago Global Nusantara Tbk)', 'klien AIU.'], ['SYCA (Start Your Content Academy)', 'tool AI khusus untuk menyusun kalender storytelling dengan AI.']] },
    start: { en: 'A half-day workshop for creative and account teams, then a content pipeline built around your review process.', id: 'Workshop setengah hari untuk tim kreatif dan account, lalu pipeline konten yang dibangun sesuai proses review Anda.' } },
  { key: 'manufacturing', color: COLORS.blue, name: { en: 'Manufacturing', id: 'Manufaktur' }, tag: { en: 'Production planning that keeps up with change.', id: 'Perencanaan produksi yang mampu mengikuti perubahan.' },
    short: { en: 'Production scheduling and PPIC automation', id: 'Penjadwalan produksi dan otomasi PPIC' },
    challenges: { en: ['Frequent schedule changes', 'PPIC teams working in spreadsheets', 'Operational knowledge scattered across people and systems'], id: ['Jadwal sering berubah', 'Tim PPIC bekerja di spreadsheet', 'Pengetahuan operasional tersebar di orang dan sistem'] },
    uses: { en: ['Production scheduling and rescheduling automation', 'PPIC workflow automation', 'Operational knowledge retrieval', 'Internal information systems and ERP integration'], id: ['Otomasi penjadwalan dan penjadwalan ulang produksi', 'Otomasi alur kerja PPIC', 'Pencarian pengetahuan operasional', 'Sistem informasi internal dan integrasi ERP'] },
    proof: { en: [['B2B automotive and electronics manufacturer', 'rescheduling that used to take hours of manual spreadsheet work now runs automatically in one system.'], ['5+ custom ERP and AI systems', 'built for manufacturing, chemical and logistics clients.']], id: [['Manufaktur B2B otomotif dan elektronik', 'penjadwalan ulang yang dulu memakan waktu berjam-jam di spreadsheet kini berjalan otomatis dalam satu sistem.'], ['5+ sistem ERP dan AI khusus', 'untuk klien manufaktur, kimia, dan logistik.']] },
    start: { en: 'A free consultation to map the PPIC workflow, then an implementation pilot.', id: 'Konsultasi gratis untuk memetakan alur kerja PPIC, lalu pilot implementasi.' } },
  { key: 'trading', color: COLORS.green, name: { en: 'Trading and distribution', id: 'Perdagangan dan distribusi' }, tag: { en: 'Answer customers faster and close more deals.', id: 'Jawab pelanggan lebih cepat, closing lebih banyak.' },
    short: { en: 'Pricing assistants, CRM automation and proposal generation', id: 'Asisten harga, otomasi CRM, dan pembuatan proposal' },
    challenges: { en: ['Complex B2B pricing that depends on product, volume and market', 'Slow quotes', 'Leads and follow-ups lost in WhatsApp and spreadsheets'], id: ['Harga B2B yang rumit, tergantung produk, volume, dan pasar', 'Penawaran harga lambat', 'Prospek dan follow-up hilang di WhatsApp dan spreadsheet'] },
    uses: { en: ['AI pricing assistants for sales teams', 'Lead qualification and CRM workflow automation', 'Proposal and quotation generation', 'Call scheduling and follow-up', 'Warehouse and inventory systems'], id: ['Asisten harga berbasis AI untuk tim sales', 'Kualifikasi prospek dan otomasi alur kerja CRM', 'Pembuatan proposal dan penawaran harga', 'Penjadwalan telepon dan follow-up', 'Sistem gudang dan inventaris'] },
    proof: { en: [['PT Adimitra Prima Lestari (chemical trading and distribution)', 'sales teams answer complex B2B pricing questions in seconds instead of waiting on back-office checks.'], ['Precious-metals trading company', 'positions, trades and settlements managed in one system instead of scattered spreadsheets.']], id: [['PT Adimitra Prima Lestari (distribusi dan perdagangan kimia)', 'tim sales menjawab pertanyaan harga B2B yang rumit dalam hitungan detik, tanpa menunggu pengecekan back office.'], ['Perusahaan perdagangan logam mulia', 'posisi, transaksi, dan settlement dikelola dalam satu sistem, tidak lagi tersebar di banyak spreadsheet.']] },
    start: { en: 'A consultation on the quote-to-close process, then an AI sales assistant.', id: 'Konsultasi proses dari penawaran sampai closing, lalu asisten sales berbasis AI.' } },
  { key: 'healthcare', color: COLORS.coral, name: { en: 'Healthcare and wellness', id: 'Kesehatan dan wellness' }, tag: { en: 'More patients served, without more admin.', id: 'Melayani lebih banyak pasien, tanpa menambah beban admin.' },
    short: { en: 'Patient communication, reminders and AI sales chat', id: 'Komunikasi pasien, pengingat, dan chat penjualan berbasis AI' },
    challenges: { en: ['High WhatsApp inquiry volume', 'Missed follow-ups and appointment no-shows', 'Front-desk teams stretched thin'], id: ['Chat WhatsApp yang masuk sangat banyak', 'Follow-up terlewat dan pasien tidak datang sesuai jadwal', 'Tim front desk kewalahan'] },
    uses: { en: ['AI chatbot CRM for inquiries, booking and closing', 'Appointment workflows and automated reminders', 'Post-treatment follow-up', 'Customer support and operational information access'], id: ['Chatbot CRM berbasis AI untuk pertanyaan, booking, dan closing', 'Alur janji temu dan pengingat otomatis', 'Follow-up setelah perawatan', 'Layanan pelanggan dan akses informasi operasional'] },
    proof: { en: [['Chirobone Wellness', 'AI chatbot CRM. 80% of sales closings handled by AI.'], ['Buteyko Indonesia', 'partner.']], id: [['Chirobone Wellness', 'chatbot CRM berbasis AI. 80% closing penjualan ditangani AI.'], ['Buteyko Indonesia', 'partner.']] },
    start: { en: 'An AI chatbot CRM implementation, plus training for the front-desk team.', id: 'Implementasi chatbot CRM berbasis AI, plus pelatihan untuk tim front desk.' } },
  { key: 'automotive', color: COLORS.amber, name: { en: 'Automotive services', id: 'Layanan otomotif' }, tag: { en: 'Daily operations that report themselves.', id: 'Operasional harian yang membuat laporannya sendiri.' },
    short: { en: 'AI for content and reporting', id: 'AI untuk konten dan pelaporan' },
    challenges: { en: ['Sales data spread across daily exports', 'No clear view of repeat customers', 'Time-consuming manual reporting'], id: ['Data penjualan tersebar di ekspor harian', 'Tidak ada gambaran jelas soal pelanggan yang kembali', 'Pelaporan manual yang memakan waktu'] },
    uses: { en: ['Automated daily sales recaps and reports', 'Customer and member identification', 'Service reminders and customer follow-up', 'Marketing content created with AI'], id: ['Rekap dan laporan penjualan harian otomatis', 'Identifikasi pelanggan dan member', 'Pengingat servis dan follow-up pelanggan', 'Konten marketing yang dibuat dengan AI'] },
    proof: { en: [['Dokter Mobil', 'marketing content use cases and streamlined internal reporting. Daily sales data is processed automatically, repeat customers are tagged as members, and the recap report lands in Google Drive every day.'], ['Fathan Mobil Sunter', 'one consultation session to see direct business impact.']], id: [['Dokter Mobil', 'use case konten marketing dan pelaporan internal yang lebih rapi. Data penjualan harian diolah otomatis, pelanggan yang kembali ditandai sebagai member, dan laporan rekap masuk ke Google Drive setiap hari.'], ['Fathan Mobil Sunter', 'cukup satu sesi konsultasi untuk melihat dampak langsung ke bisnis.']] },
    start: { en: 'A project covering one marketing content use case and one internal reporting use case.', id: 'Proyek dengan satu use case konten marketing dan satu use case pelaporan internal.' } },
];

export const alsoWorking: LL = {
  en: ['Coaching and education: Top Coach Indonesia (up to 15x productivity), Teras Consulting, Trihita Alam Eco School', 'Non-profits: Yayasan Sisi Baik'],
  id: ['Coaching dan pendidikan: Top Coach Indonesia (produktivitas hingga 15x), Teras Consulting, Trihita Alam Eco School', 'Organisasi nirlaba: Yayasan Sisi Baik'],
};

/* Client strip: logo files in public/assets/clients, then names that have no logo yet.
   height: display height in px on desktop (smaller on mobile). Clients are sized so every logo covers about the same
   visual area: height = 58 / sqrt(width / height), nudged by ink density (thin wordmarks a little taller, solid ones
   a little shorter), clamped to 18 to 52 (Menara Santosa, a narrow mark, 58). Recompute with the same rule when a logo is added or replaced.
   color: true = full-colour logo shown as is; otherwise a white file, shown grey via CSS until a colour version arrives. */
export type Client = { name: string; logo?: string; w?: number; h?: number; height?: number; color?: boolean };
export const clients: Client[] = [
  { name: 'Pertamina', logo: 'pertamina.webp', w: 514, h: 120, height: 30, color: true },
  { name: 'Pertamina International Shipping', logo: 'pertamina-international-shipping.webp', w: 602, h: 120, height: 29, color: true },
  { name: 'MDS Retailing (Matahari)', logo: 'mds-retailing.webp', w: 182, h: 120, height: 44, color: true },
  { name: 'Manulife', logo: 'manulife.webp', w: 600, h: 110, height: 25, color: true },
  { name: 'Allianz', logo: 'allianz.webp', w: 462, h: 120, height: 29, color: true },
  { name: 'Coursera', logo: 'coursera.webp', w: 294, h: 42, height: 18, color: true },
  { name: 'Assegaf Hamzah & Partners', logo: 'ahp.webp', w: 374, h: 120, height: 36, color: true },
  { name: 'Sweef Capital', logo: 'sweef-capital.webp', w: 156, h: 120, height: 50, color: true },
  { name: 'Menara Santosa', logo: 'menara-santosa.webp', w: 50, h: 120, height: 58, color: true },
  { name: 'Dokter Mobil', logo: 'dokter-mobil.webp', w: 255, h: 120, height: 40, color: true },
  { name: 'Top Coach Indonesia', logo: 'top-coach-indonesia.webp', w: 600, h: 116, height: 23, color: true },
  { name: 'Buteyko Indonesia', logo: 'buteyko-indonesia.webp', w: 113, h: 120, height: 52, color: true },
  { name: 'Indevco', logo: 'indevco.webp', w: 196, h: 58, height: 34, color: true },
  { name: 'Kayella Consumer Partners', logo: 'kayella.webp', w: 220, h: 120, height: 51, color: true },
  { name: 'SYCA (Start Your Content Academy)', logo: 'syca.webp', w: 202, h: 120, height: 46, color: true },
  { name: 'PT Adimitra Prima Lestari', logo: 'adimitra.webp', w: 396, h: 120, height: 31, color: true },
  { name: 'PT Sagateknindo Sejati', logo: 'sagateknindo.webp', w: 121, h: 120, height: 52, color: true },
  { name: 'PT Istana Karang Laut', logo: 'istana-karang-laut.webp', w: 200, h: 93, height: 40, color: true },
  { name: 'Folago', logo: 'folago.webp', w: 478, h: 120, height: 28, color: true },
  { name: 'InsurAktif', logo: 'insuraktif.webp', w: 338, h: 73, height: 28, color: true },
  { name: 'CryptoGen', logo: 'cryptogen.webp', w: 491, h: 120, height: 32, color: true },
  { name: 'IT’s Buah', logo: 'its-buah.webp', w: 113, h: 120, height: 52, color: true },
  { name: 'One Vision', logo: 'one-vision.webp', w: 110, h: 120, height: 52, color: true },
];

/* Ecosystem partners (About page), not clients. Same shape and sizing rule as Client. IDMC's white-on-black logo is shown with dark letters and the colour svo.ai mark. */
export const partners: Client[] = [
  { name: 'Exabytes', logo: 'exabytes.webp', w: 557, h: 120, height: 28, color: true },
  { name: 'Hostinger', logo: 'hostinger.webp', w: 214, h: 120, height: 48, color: true },
  { name: 'IDMC (powered by svo.ai)', logo: 'idmc.webp', w: 267, h: 120, height: 36, color: true },
  { name: 'Denka Robotics', logo: 'denka-robotics.webp', w: 116, h: 120, height: 52, color: true },
];

/* Founding partners. social: personal Instagram and LinkedIn URLs; an empty string shows the icon without a link until the URL is filled in. */
export const team = [
  { i: 'ES', photo: '/assets/team/edward-santoso.webp', name: 'Edward Santoso', color: COLORS.blue,
    role: { en: 'Founding Partner · Chief AI Officer', id: 'Founding Partner · Chief AI Officer' },
    short: { en: 'Founder of <a href="https://www.instagram.com/the7percent.co/" target="_blank" rel="noopener">The Seven Percent</a> (500K+ community) and host of the Game of Life podcast. Has trained and advised 300+ companies on bringing AI into their work.', id: 'Founder <a href="https://www.instagram.com/the7percent.co/" target="_blank" rel="noopener">The Seven Percent</a> (komunitas 500K+) dan host podcast Game of Life. Telah melatih dan mendampingi 300+ perusahaan dalam membawa AI ke pekerjaan sehari-hari.' },
    bio: { en: ['Founder of <a href="https://www.instagram.com/the7percent.co/" target="_blank" rel="noopener">The Seven Percent</a> (500K+ community) and host of the Game of Life podcast (586K+ YouTube views).', 'Edward has trained and advised 300+ companies on bringing AI into their work, and speaks at events such as Top Coach Indonesia and BrainBoost. He runs his own media business on a team of AI agents.'], id: ['Founder <a href="https://www.instagram.com/the7percent.co/" target="_blank" rel="noopener">The Seven Percent</a> (komunitas 500K+) dan host podcast Game of Life (586K+ views di YouTube).', 'Edward telah melatih dan mendampingi 300+ perusahaan dalam membawa AI ke pekerjaan sehari-hari, dan menjadi pembicara di berbagai acara seperti Top Coach Indonesia dan BrainBoost. Ia menjalankan bisnis medianya sendiri dengan tim AI agent.'] },
    links: [['edvvardsantoso.com', 'https://edvvardsantoso.com']],
    social: { instagram: 'https://www.instagram.com/edvvardsantoso/', linkedin: 'https://www.linkedin.com/in/edward-santoso/' } },
  { i: 'EW', photo: '/assets/team/enrico-wikarsa.webp', name: 'Enrico Wikarsa', color: COLORS.green,
    role: { en: 'Founding Partner · AI-Ready System Architect', id: 'Founding Partner · AI-Ready System Architect' },
    // short is shown on the homepage and may contain links (rendered as HTML)
    short: { en: 'Former tech investment banker ($100M+ in APAC growth-stage deals) turned serial product builder. Has shipped custom ERP and operational systems for manufacturing, <a href="https://insuraktif.site" target="_blank" rel="noopener">InsurAktif</a> and <a href="https://geoready.id" target="_blank" rel="noopener">GEOReady</a>, backed by Anthropic Academy certifications.', id: 'Mantan tech investment banker ($100M+ dalam transaksi growth-stage di APAC) yang kini menjadi serial product builder. Telah membangun sistem ERP dan operasional khusus untuk manufaktur, <a href="https://insuraktif.site" target="_blank" rel="noopener">InsurAktif</a> dan <a href="https://geoready.id" target="_blank" rel="noopener">GEOReady</a>, didukung sertifikasi Anthropic Academy.' },
    bio: { en: ['Former tech investment banker at Favour Capital ($115M+ in Series B and C transactions across Southeast Asia).', 'Enrico builds AI systems, ERP integrations and SaaS platforms for manufacturing, distribution and insurance, including InsurAktif. He holds Anthropic Academy certifications and studied Finance at CUHK-Shenzhen.'], id: ['Mantan tech investment banker di Favour Capital (transaksi Series B dan C senilai $115M+ di Asia Tenggara).', 'Enrico membangun sistem AI, integrasi ERP, dan platform SaaS untuk manufaktur, distribusi, dan asuransi, termasuk InsurAktif. Bersertifikasi Anthropic Academy, lulusan Finance dari CUHK-Shenzhen.'] },
    links: [['enricowikarsa.com', 'https://enricowikarsa.com']],
    social: { instagram: 'https://www.instagram.com/enricowikarsa/', linkedin: 'https://www.linkedin.com/in/enricowikarsa/' } },
  { i: 'KE', photo: '/assets/team/kristian-ekachandra.webp', name: 'Kristian Ekachandra', color: COLORS.amber,
    role: { en: 'Founding Partner · AI Automation & Agents', id: 'Founding Partner · AI Automation & Agents' },
    short: { en: 'AI solutions builder and creator of @aichandre (49K+ audience). Builds AI automations, WhatsApp chatbots and AI agents; founder of <a href="https://sambungan.com" target="_blank" rel="noopener">Sambungan</a>.', id: 'AI solutions builder dan kreator @aichandre (audiens 49K+). Membangun otomasi AI, chatbot WhatsApp, dan AI agent; pendiri <a href="https://sambungan.com" target="_blank" rel="noopener">Sambungan</a>.' },
    bio: { en: ['AI solutions builder, trainer and creator of @aichandre (49K+ audience, 105+ tutorial videos).', 'Kristian builds AI automations, WhatsApp chatbots and AI agents, and founded <a href="https://sambungan.com" target="_blank" rel="noopener">Sambungan</a>, a WhatsApp Business API and Instagram DM platform. As a Bangkit Academy mentor, he guided 50+ students to a graduation rate above 90%.'], id: ['AI solutions builder, trainer, dan kreator @aichandre (audiens 49K+, 105+ video tutorial).', 'Kristian membangun otomasi AI, chatbot WhatsApp, dan AI agent, serta mendirikan <a href="https://sambungan.com" target="_blank" rel="noopener">Sambungan</a>, platform WhatsApp Business API dan Instagram DM. Sebagai mentor Bangkit Academy, ia membimbing 50+ mahasiswa dengan tingkat kelulusan di atas 90%.'] },
    links: [['aichandre.com', 'https://aichandre.com']],
    social: { instagram: 'https://www.instagram.com/aichandre/', linkedin: 'https://www.linkedin.com/in/kristian-ekachandra/' } },
  { i: 'RM', photo: '/assets/team/rizki-malik.webp', name: 'Rizki Malik', color: COLORS.coral,
    role: { en: 'Founding Partner · AI Creative & Marketing Specialist', id: 'Founding Partner · AI Creative & Marketing Specialist' },
    short: { en: 'AI trainer and creator known as Malikustik. Has produced AI content and product videos for 21 clients and brands, and builds AI agents for business teams.', id: 'AI trainer dan kreator yang dikenal sebagai Malikustik. Telah memproduksi konten dan video produk berbasis AI untuk 21 klien dan brand, serta membangun AI agent untuk tim bisnis.' },
    bio: { en: ['AI trainer, coach and creator behind Malikustik (14K+ Instagram followers).', 'Rizki has made AI content for 21 clients, including Top Coach Indonesia and IT’s Buah, and built a five-agent AI virtual office for MOC Group. He created a Kuncie e-course and helped run AIU’s Claude for Legal Professionals workshop at Assegaf Hamzah & Partners.'], id: ['AI trainer, coach, dan kreator di balik Malikustik (14K+ followers Instagram).', 'Rizki telah membuat konten AI untuk 21 klien, termasuk Top Coach Indonesia dan IT’s Buah, serta membangun AI virtual office lima agent untuk MOC Group. Ia membuat e-course di Kuncie dan turut membawakan workshop Claude untuk Profesional Hukum dari AIU di Assegaf Hamzah & Partners.'] },
    links: [['malikustik.id', 'https://malikustik.id']],
    social: { instagram: 'https://www.instagram.com/malikustik/', linkedin: 'https://www.linkedin.com/in/malikustik/' } },
];
export const teamLine: L = { en: 'Four partners, one job: make AI matter to your business, and make sure it works.', id: 'Empat mitra, satu tugas: memastikan AI berdampak bagi bisnis Anda, dan benar-benar berjalan.' };

/* About timeline (confirmed by Enrico, December 2026). y: big label, h: chapter title, t: text. */
export const story = [
  { y: '2025', h: { en: 'Four specialties, one team', id: 'Empat keahlian, satu tim' },
    t: { en: 'Edward and Enrico met at a global AI conference in Bali and began building projects together. Kristian and Rizki joined through their work teaching AI online. AIU, founded as AI University & Agency, has focused on AI full time since day one.', id: 'Edward dan Enrico bertemu di sebuah konferensi AI global di Bali, lalu mulai mengerjakan proyek bersama. Kristian dan Rizki bergabung lewat karya mereka mengajarkan AI secara online. AIU, yang didirikan dengan nama AI University & Agency, fokus penuh pada AI sejak hari pertama.' } },
  { y: 'Year one', yid: 'Tahun pertama', h: { en: 'Building for clients', id: 'Membangun untuk klien' },
    t: { en: 'Our first year was hands-on implementation: AI marketing and digital products, automation workflows, and custom CRM and software for manufacturing, automotive and wellness businesses.', id: 'Tahun pertama kami berisi implementasi langsung: AI marketing dan produk digital, workflow otomasi, serta CRM dan software khusus untuk bisnis manufaktur, otomotif, dan wellness.' } },
  { y: '2026', h: { en: 'Clients asked us to teach', id: 'Klien meminta kami mengajar' },
    t: { en: 'Clients then asked us to train their own teams. Top Coach Indonesia was our first major program, and AIU became its official partner. Our training has since reached 300+ companies, alongside the AIU Masterclass online course and AI Boss Camp public workshops.', id: 'Klien kemudian meminta kami melatih tim mereka sendiri. Top Coach Indonesia menjadi program besar pertama kami, dan AIU menjadi partner resminya. Pelatihan kami kini telah menjangkau 300+ perusahaan, didukung kursus online AIU Masterclass dan workshop publik AI Boss Camp.' } },
  { y: 'Today', yid: 'Hari ini', h: { en: 'Forward Deployed AI', id: 'Forward Deployed AI' },
    t: { en: 'Since the second half of 2026 we work as a forward deployed team: we start with leadership, train from the top down, set the strategy, then build it with you.', id: 'Sejak paruh kedua 2026 kami bekerja sebagai tim forward deployed: dimulai dari pimpinan, melatih dari atas ke bawah, menyusun strategi, lalu membangunnya bersama Anda.' } },
];

export const beliefs: LL = {
  en: ['Strategy is not deployment. A prototype is not production.', 'The goal isn’t tool familiarity. It’s operational competency.', 'The underlying AI may be similar. The workflow never is.', 'People stay in control. Every system has a human review point where it matters.'],
  id: ['Strategi bukan implementasi. Prototipe bukan produksi.', 'Tujuannya bukan sekadar kenal tool, tapi mampu menjalankan operasional dengan AI.', 'AI-nya mirip. Alur kerjanya selalu berbeda.', 'Manusia tetap memegang kendali. Setiap sistem punya titik review manusia di keputusan penting.'],
};

/* AIU's own products and ventures (About, Ecosystem row). logo: path under /public; height uses the same sizing rule
   as Client. Without a logo the name shows as text. */
export type Eco = { t: string; url: string; logo?: string; w?: number; h?: number; height?: number };
export const ecosystem: Eco[] = [
  { t: 'AIU Masterclass', url: 'https://aiumasterclass.web.id', logo: '/assets/ecosystem/aiu-masterclass.png', w: 900, h: 98, height: 17 },
  { t: 'AI Boss Camp', url: 'https://aibosscamp.com', logo: '/assets/ecosystem/ai-boss-camp.png', w: 704, h: 208, height: 37 },
  { t: 'KidsPreneur', url: 'https://www.kidspreneur.id', logo: '/assets/ecosystem/kidspreneur.png', w: 900, h: 229, height: 32 },
];

export const EMAIL = 'aiuniversity2025@gmail.com';

/* FAQ shared by Services and the homepage */
export const faqCore: Record<'en' | 'id', [string, string][]> = {
  en: [
    ['Do we need technical staff to work with you?', 'No. Most training modules require no coding, and we work with the people who own the workflow. For systems that connect to your software, we coordinate with your IT team or vendor where needed.'],
    ['Can training be done in Bahasa Indonesia?', 'Yes. Every program is delivered in Bahasa Indonesia, English, or both, on-site anywhere in Indonesia or online, with exercises built on your own documents and tools.'],
    ['Which AI tools do you use?', 'We pick tools for your workflow, data and budget, not for the latest headline. That often includes Claude, ChatGPT and Gemini, plus automation and integration platforms.'],
    ['What happens to our data?', 'Every engagement is covered by an NDA, and your data is never used to train AI models. Personal data is handled in line with Indonesia’s Personal Data Protection Law (UU PDP), and for sensitive data we can deploy privately or on your own servers.'],
    ['How do engagements start?', 'With a training proposal or a free consultation. Tell us about your team and we send a tailored proposal within 2 working days, or we map one workflow with you first.'],
  ],
  id: [
    ['Apakah kami perlu staf teknis untuk bekerja sama?', 'Tidak. Sebagian besar modul pelatihan tidak butuh coding, dan kami bekerja dengan pemilik alur kerjanya. Untuk sistem yang terhubung ke perangkat lunak Anda, kami berkoordinasi dengan tim IT atau vendor Anda bila diperlukan.'],
    ['Apakah pelatihan bisa dalam Bahasa Indonesia?', 'Bisa. Setiap program disampaikan dalam Bahasa Indonesia, Inggris, atau keduanya, on-site di seluruh Indonesia atau online, dengan latihan dari dokumen dan tools Anda sendiri.'],
    ['Alat AI apa yang Anda gunakan?', 'Kami memilih tools sesuai alur kerja, data, dan anggaran Anda, bukan karena sedang ramai. Biasanya termasuk Claude, ChatGPT, dan Gemini, ditambah platform otomasi dan integrasi.'],
    ['Bagaimana dengan data kami?', 'Setiap kerja sama dilindungi NDA, dan data Anda tidak pernah dipakai untuk melatih model AI. Data pribadi dikelola sesuai UU Pelindungan Data Pribadi (UU PDP), dan untuk data sensitif sistem bisa dijalankan secara private atau di server Anda sendiri.'],
    ['Bagaimana kerja sama dimulai?', 'Dengan proposal pelatihan atau konsultasi gratis. Ceritakan tentang tim Anda dan kami kirimkan proposal yang disesuaikan dalam 2 hari kerja, atau kami petakan satu alur kerja bersama Anda terlebih dulu.'],
  ],
};

// Stable schema.org @id for AIU, shared with enricowikarsa.com so both sites describe one organisation. An identifier, not a link: keep it unchanged if the AIU domain moves.
export const ORG_ID = 'https://www.enricowikarsa.com/id/aiu/#organization';

// AIU company social accounts (confirmed by Enrico, December 2026)
export const SOCIAL = {
  instagram: 'https://www.instagram.com/aiuna.co/',
  linkedin: 'https://www.linkedin.com/company/aiuniversity-agency/',
};
