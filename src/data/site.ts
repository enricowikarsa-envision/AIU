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
    key: 'training', roman: 'I', color: COLORS.blue, statue: 'training',
    name: { en: 'Training', id: 'Pelatihan' },
    tag: { en: 'Build AI capability in your teams', id: 'Membangun kemampuan AI tim Anda' },
    title: { en: 'Teams that use AI every day, not once.', id: 'Tim yang memakai AI setiap hari, bukan sekali.' },
    desc: { en: 'Intensive programs built on your real workflows, from awareness to working competency, with advisory after the session.', id: 'Program intensif yang dibangun di atas alur kerja nyata Anda, dari pemahaman hingga kompetensi kerja, dengan pendampingan setelah sesi.' },
    items: { en: ['1 to 2 day corporate intensives', 'Leadership and board briefings', 'Department-specific use cases', 'Post-training advisory'], id: ['Program korporat intensif 1 sampai 2 hari', 'Briefing untuk pimpinan dan direksi', 'Kasus penggunaan per departemen', 'Pendampingan pascapelatihan'] },
    start: { en: 'A one-day intensive for one department.', id: 'Program intensif satu hari untuk satu departemen.' },
    forWho: { en: 'HR and L&D leads, department heads, and leadership teams who want AI used in daily work, not just tried.', id: 'Pimpinan HR dan L&D, kepala departemen, dan jajaran pimpinan yang ingin AI dipakai dalam pekerjaan harian, bukan sekadar dicoba.' },
    formats: { en: ['In-house, at your office', 'Bilingual delivery (Bahasa Indonesia and English)', 'Hands-on, on your own documents and tools', 'Post-training advisory sessions'], id: ['Di kantor Anda (in-house)', 'Disampaikan dua bahasa (Bahasa Indonesia dan Inggris)', 'Praktik langsung dengan dokumen dan alat Anda sendiri', 'Sesi pendampingan pascapelatihan'] },
  },
  {
    key: 'automation', roman: 'II', color: COLORS.green, statue: 'automation',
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
    key: 'content', roman: 'III', color: COLORS.amber, statue: 'content',
    name: { en: 'Content & Digital IP', id: 'Konten & Digital IP' },
    tag: { en: 'Scale what your brand can create', id: 'Memperbesar kapasitas konten brand Anda' },
    title: { en: 'More content, one consistent identity.', id: 'Lebih banyak konten, satu identitas yang konsisten.' },
    desc: { en: 'Repeatable AI content pipelines and owned digital IP that keep your brand consistent across every channel.', id: 'Alur produksi konten AI yang dapat diulang dan digital IP milik sendiri yang menjaga konsistensi brand Anda di setiap kanal.' },
    items: { en: ['AI avatars and digital IP', 'Personal and corporate branding', 'AI-generated UGC', 'Creative commercials'], id: ['Avatar AI dan digital IP', 'Personal dan corporate branding', 'UGC berbasis AI', 'Iklan kreatif'] },
    start: { en: 'One AI avatar and a monthly content pipeline.', id: 'Satu avatar AI dan alur konten bulanan.' },
    forWho: { en: 'Marketing teams, founders and professionals who need more content than their team can produce, without losing their identity.', id: 'Tim pemasaran, pendiri, dan profesional yang membutuhkan lebih banyak konten daripada kapasitas tim, tanpa kehilangan identitas.' },
    formats: { en: ['Setup fee plus monthly retainer', 'Persona and identity system', 'Channel-ready output for Reels, TikTok and LinkedIn', 'Quarterly review of what performs'], id: ['Biaya pengaturan awal ditambah retainer bulanan', 'Sistem persona dan identitas', 'Konten siap pakai untuk Reels, TikTok, dan LinkedIn', 'Evaluasi kinerja konten tiap kuartal'] },
  },
  {
    key: 'advisory', roman: 'IV', color: COLORS.coral, statue: 'advisory',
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

export const industries = [
  {
    key: 'manufacturing', color: COLORS.blue,
    name: { en: 'Manufacturing', id: 'Manufaktur' },
    sub: { en: 'Steel, fasteners, electronics', id: 'Baja, pengencang (fastener), elektronik' },
    lead: { en: 'Plants run on schedules that change every day. AI helps planners reschedule faster and gives the floor the answer it needs without a phone call.', id: 'Pabrik berjalan dengan jadwal yang berubah setiap hari. AI membantu perencana menyusun ulang jadwal lebih cepat dan memberi lantai produksi jawaban yang dibutuhkan tanpa harus menelepon.' },
    uses: { en: ['Production scheduling and rescheduling', 'Operational knowledge retrieval (SOPs, specs, past incidents)', 'Internal information systems', 'PPIC workflow automation'], id: ['Penjadwalan dan penjadwalan ulang produksi', 'Pencarian pengetahuan operasional (SOP, spesifikasi, insiden lampau)', 'Sistem informasi internal', 'Otomasi alur kerja PPIC'] },
  },
  {
    key: 'trading', color: COLORS.green,
    name: { en: 'Trading & Distribution', id: 'Perdagangan & Distribusi' },
    sub: { en: 'Chemicals, pulp and paper, commodities', id: 'Kimia, pulp dan kertas, komoditas' },
    lead: { en: 'Margins live in pricing, follow-up and paperwork. AI answers pricing questions, qualifies leads and drafts proposals so the sales team can sell.', id: 'Margin ada di penetapan harga, tindak lanjut, dan administrasi. AI menjawab pertanyaan harga, menyaring prospek, dan menyusun proposal sehingga tim penjualan bisa fokus berjualan.' },
    uses: { en: ['B2B pricing assistance', 'Lead qualification', 'CRM workflow automation', 'Proposal generation', 'Commercial information retrieval'], id: ['Asisten penetapan harga B2B', 'Kualifikasi prospek', 'Otomasi alur kerja CRM', 'Pembuatan proposal', 'Pencarian informasi komersial'] },
  },
  {
    key: 'healthcare', color: COLORS.coral,
    name: { en: 'Healthcare', id: 'Kesehatan' },
    sub: { en: 'Hospitals, dental and beauty clinics', id: 'Rumah sakit, klinik gigi, dan klinik kecantikan' },
    lead: { en: 'Patients expect quick answers and follow-up. AI handles appointments, reminders and routine questions, with staff reviewing anything clinical.', id: 'Pasien mengharapkan jawaban dan tindak lanjut yang cepat. AI menangani janji temu, pengingat, dan pertanyaan rutin, dengan staf meninjau semua hal yang bersifat klinis.' },
    uses: { en: ['Patient communication', 'Appointment workflows', 'Automated reminders', 'Post-treatment follow-up', 'Customer support'], id: ['Komunikasi pasien', 'Alur kerja janji temu', 'Pengingat otomatis', 'Tindak lanjut pascaperawatan', 'Layanan pelanggan'] },
  },
];

export const alsoServed: LL = {
  en: ['Consumer and retail brands', 'Professional services', 'Logistics', 'Automotive', 'Insurance', 'Fashion and beauty', 'Wellness', 'Commodities and B2B trading', 'SMEs and family businesses'],
  id: ['Brand konsumen dan ritel', 'Jasa profesional', 'Logistik', 'Otomotif', 'Asuransi', 'Fesyen dan kecantikan', 'Wellness', 'Komoditas dan perdagangan B2B', 'UKM dan bisnis keluarga'],
};

export const cases = [
  {
    n: '01', color: COLORS.blue,
    sector: { en: 'Manufacturing', id: 'Manufaktur' },
    title: { en: 'Production rescheduling automation', id: 'Otomasi penjadwalan ulang produksi' },
    env: { en: 'B2B automotive and electronics manufacturing', id: 'Manufaktur otomotif dan elektronik B2B' },
    challenge: { en: 'Planners rebuilt the production schedule by hand whenever an order, a machine or a material changed, across several lines at once.', id: 'Perencana menyusun ulang jadwal produksi secara manual setiap kali pesanan, mesin, atau material berubah, di beberapa lini sekaligus.' },
    built: { en: 'A rescheduling system that reads current orders, capacity and constraints, proposes a new plan per line, and shows which orders are at risk.', id: 'Sistem penjadwalan ulang yang membaca pesanan, kapasitas, dan batasan terkini, mengusulkan rencana baru per lini, dan menunjukkan pesanan yang berisiko.' },
    fn: { en: 'Supports PPIC rescheduling. The PPIC lead reviews and approves every plan before release.', id: 'Mendukung penjadwalan ulang PPIC. Kepala PPIC meninjau dan menyetujui setiap rencana sebelum dijalankan.' },
  },
  {
    n: '02', color: COLORS.green,
    sector: { en: 'Trading & Distribution', id: 'Perdagangan & Distribusi' },
    title: { en: 'AI chatbot for B2B sales pricing', id: 'Chatbot AI untuk harga penjualan B2B' },
    env: { en: 'Chemical trading and distribution', id: 'Perdagangan dan distribusi bahan kimia' },
    challenge: { en: 'Sales staff waited on a few senior people to answer pricing questions for products, destinations and delivery terms.', id: 'Staf penjualan harus menunggu segelintir senior untuk menjawab pertanyaan harga berdasarkan produk, tujuan, dan syarat pengiriman.' },
    built: { en: 'A pricing assistant that answers indicative prices by product, destination and incoterm from the company pricing library, and prepares a quote draft.', id: 'Asisten harga yang menjawab harga indikatif berdasarkan produk, tujuan, dan incoterm dari pustaka harga perusahaan, lalu menyiapkan draf penawaran.' },
    fn: { en: 'Supports complex commercial pricing inquiries. Final quotes stay with the sales team.', id: 'Mendukung pertanyaan harga komersial yang kompleks. Penawaran akhir tetap di tangan tim penjualan.' },
  },
  {
    n: '03', color: COLORS.amber,
    sector: { en: 'Precious metals', id: 'Logam mulia' },
    title: { en: 'Gold trading management system', id: 'Sistem manajemen perdagangan emas' },
    env: { en: 'B2B precious metal and gold trading', id: 'Perdagangan emas dan logam mulia B2B' },
    challenge: { en: 'Positions, counterparties and settlements were tracked across separate spreadsheets.', id: 'Posisi, pihak lawan transaksi, dan penyelesaian dicatat di spreadsheet yang terpisah-pisah.' },
    built: { en: 'One operational system for positions by product, trades, inventory, counterparties and settlements, with reporting.', id: 'Satu sistem operasional untuk posisi per produk, transaksi, inventaris, pihak lawan, dan penyelesaian, lengkap dengan pelaporan.' },
    fn: { en: 'Operational management infrastructure for the trading desk.', id: 'Infrastruktur manajemen operasional untuk meja perdagangan.' },
  },
  {
    n: '04', color: COLORS.coral,
    sector: { en: 'Insurance', id: 'Asuransi' },
    title: { en: 'Insurance agency gamification platform', id: 'Platform gamifikasi agensi asuransi' },
    env: { en: 'B2B SaaS for insurance distribution', id: 'SaaS B2B untuk distribusi asuransi' },
    challenge: { en: 'Agency leaders needed a way to keep a large agent force engaged between campaigns.', id: 'Pimpinan agensi membutuhkan cara untuk menjaga keterlibatan tenaga agen yang besar di antara kampanye.' },
    built: { en: 'Missions, points, leaderboards and progress tracking for agents, tied to the targets the agency already measures.', id: 'Misi, poin, papan peringkat, dan pelacakan progres untuk agen, terhubung dengan target yang sudah diukur agensi.' },
    fn: { en: 'Agent engagement and performance management.', id: 'Keterlibatan dan manajemen kinerja agen.' },
  },
];

export const team = [
  { i: 'ES', name: 'Edward Santoso', role: { en: 'Co-founder · AI Lead Practitioner', id: 'Co-founder · AI Lead Practitioner' }, color: COLORS.blue },
  { i: 'EW', name: 'Enrico Wikarsa', role: { en: 'Co-founder · AI Implementation Lead', id: 'Co-founder · AI Implementation Lead' }, color: COLORS.green },
  { i: 'ST', name: 'Sunil Tolani', role: { en: 'Senior Business Consultant', id: 'Senior Business Consultant' }, color: COLORS.coral },
  { i: 'RM', name: 'Rizki Malik', role: { en: 'AI Marketing Specialist', id: 'AI Marketing Specialist' }, color: COLORS.amber },
  { i: 'KE', name: 'Kristian Ekachandra', role: { en: 'AI Automation Specialist', id: 'AI Automation Specialist' }, color: COLORS.blue },
];

export const principles = [
  { n: 'I', t: { en: 'Business-first architecture', id: 'Arsitektur yang berangkat dari bisnis' }, d: { en: 'Technology follows operating requirements, not trends.', id: 'Teknologi mengikuti kebutuhan operasional, bukan tren.' } },
  { n: 'II', t: { en: 'Fit-for-purpose design', id: 'Desain sesuai kebutuhan' }, d: { en: 'As complex as the workflow needs. No more.', id: 'Serumit yang dibutuhkan alur kerja. Tidak lebih.' } },
  { n: 'III', t: { en: 'Human and AI together', id: 'Manusia dan AI bersama' }, d: { en: 'Review, approval and escalation points built in.', id: 'Titik tinjauan, persetujuan, dan eskalasi sudah dirancang sejak awal.' } },
  { n: 'IV', t: { en: 'Modular by design', id: 'Modular sejak awal' }, d: { en: 'Systems stay extensible as models change.', id: 'Sistem tetap dapat dikembangkan seiring perubahan model.' } },
  { n: 'V', t: { en: 'Production-oriented', id: 'Berorientasi produksi' }, d: { en: 'It has to work inside real workflows, not only in demos.', id: 'Harus berjalan di alur kerja nyata, bukan hanya di demo.' } },
  { n: 'VI', t: { en: 'Adoption-integrated', id: 'Adopsi menyatu dengan implementasi' }, d: { en: 'Deployment and adoption are treated as one system.', id: 'Implementasi dan adopsi diperlakukan sebagai satu sistem.' } },
];

export const clients = ['Top Coach Indonesia', 'Kayella', 'Dokter Mobil', 'Divine Oracular', 'Buteyko Indonesia', 'One Vision', 'Kluk', 'TRE Indonesia', 'CryptoGen'];

/* FAQ shared by Services and the homepage (answers to be reviewed by AIU) */
export const faqCore: Record<'en' | 'id', [string, string][]> = {
  en: [
      ['Do we need technical staff to work with you?', 'No. We work with the people who own the workflow. For systems that connect to your software, we coordinate with your IT team or vendor where needed.'],
      ['Can training be done in Bahasa Indonesia?', 'Yes. Every program is delivered in Bahasa Indonesia, English, or both, with examples from your own documents and tools.'],
      ['Which AI tools do you use?', 'We choose tools to fit your workflow, data and budget, not the other way round. That often includes Claude, ChatGPT and Gemini, plus automation and integration platforms.'],
      ['What happens to our data?', 'We define what data a system may use before building, keep human review where decisions matter, and follow your internal policies. See our privacy policy for how we handle personal data.'],
      ['How do engagements start?', 'With a free 20-minute call. We discuss one workflow, then propose a scoped first step: usually a one-day training, a mapping session, or a single automated workflow.'],
  ],
  id: [
      ['Apakah kami perlu staf teknis untuk bekerja sama?', 'Tidak. Kami bekerja dengan pemilik alur kerjanya. Untuk sistem yang terhubung ke perangkat lunak Anda, kami berkoordinasi dengan tim IT atau vendor Anda bila diperlukan.'],
      ['Apakah pelatihan bisa dalam Bahasa Indonesia?', 'Bisa. Setiap program dapat disampaikan dalam Bahasa Indonesia, Inggris, atau keduanya, dengan contoh dari dokumen dan alat Anda sendiri.'],
      ['Alat AI apa yang Anda gunakan?', 'Kami memilih alat yang sesuai dengan alur kerja, data, dan anggaran Anda, bukan sebaliknya. Biasanya termasuk Claude, ChatGPT, dan Gemini, ditambah platform otomasi dan integrasi.'],
      ['Bagaimana dengan data kami?', 'Kami menentukan data apa yang boleh digunakan sistem sebelum membangun, mempertahankan tinjauan manusia untuk keputusan penting, dan mengikuti kebijakan internal Anda. Lihat kebijakan privasi kami untuk cara kami menangani data pribadi.'],
      ['Bagaimana kerja sama dimulai?', 'Dengan panggilan gratis 20 menit. Kami membahas satu alur kerja, lalu mengusulkan langkah pertama yang terukur: biasanya pelatihan satu hari, sesi pemetaan, atau satu alur kerja yang diotomasi.'],
  ],
};
