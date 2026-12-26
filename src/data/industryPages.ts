// Dedicated industry pages (December 2026): insurance, legal, retail, automotive.
// EN at /industries/<slug>, ID at /id/industri/<slug-id>. Rendered by src/views/IndustryPage.astro.
// Facts only from src/data/site.ts, Enrico's speaker portfolio (enrico-website repo) and Enrico's own words.
// Photos in public/assets/industries (from enrico-website assets/speaker/portfolio and assets/logos/OC.jpeg).
import { COLORS } from './site';

type Pair = [string, string];
export type IndustryCopy = {
  title: string; desc: string; label: string; h1: string; lede: string;
  photos: { src: string; w: number; h: number; alt: string; cap: string }[];
  agenda?: { src: string; alt: string; cap: string; link: string };
  introH: string; intro: string[];
  painH: string; pain: string[];
  stepsH: string; stepsP?: string; steps: Pair[];
  groupsH?: string; groupsP?: string; groups?: { t: string; built?: string; uses: string[] }[];
  formatH?: string; format?: Pair[];
  sessH: string; sess: { who: string; t: string; meta: string; d: string }[];
  rulesH: string; rules: Pair[];
  startH: string; start: string;
  faqH: string; faq: Pair[];
};
export type IndustryPage = { key: string; en: string; id: string; color: string; statue: string; en_: IndustryCopy; id_: IndustryCopy };

const P = '/assets/industries/';

export const industryPages: IndustryPage[] = [
  /* ------------------------------------------------------------------ INSURANCE */
  {
    key: 'insurance', en: 'insurance', id: 'asuransi', color: COLORS.blue, statue: 'content',
    en_: {
      title: 'AI training for insurance agents and agencies in Indonesia | AIU',
      desc: 'AI personal-branding training for insurance agents: content, carousels, short videos, motion graphics and a personal landing page that brings in better prospects and recruits.',
      label: 'Insurance',
      h1: 'AI training for insurance agents, from first prompt to landing page.',
      lede: 'Agents learn to make their own educational content with AI and build a personal landing page, so prospects and recruits find them, trust them and get in touch.',
      photos: [
        { src: P + 'insurance-allstar-miracle.webp', w: 1000, h: 750, alt: 'A full room of Allstar Miracle agents at the end of an AIU session', cap: 'Allstar Miracle · Manulife, November 2026' },
        { src: P + 'insurance-one-vision-finansial.webp', w: 1200, h: 900, alt: 'One Vision Finansial agents of different generations posing together after a full-day AI session', cap: 'One Vision Finansial · Manulife, July 2026' },
        { src: P + 'insurance-team-gaspol-session.webp', w: 1000, h: 750, alt: 'An AIU trainer working on a laptop during the Team Gaspol session', cap: 'Team Gaspol · Manulife, August 2026' },
      ],
      introH: 'Why insurance agents need AI now',
      intro: [
        'People buy insurance from someone they trust, and today they check that person online first. An agent who posts clear, useful content and has a professional page looks credible before the first meeting.',
        'Many agents, especially senior agents who have sold for years, have never made content. In our sessions they make their first carousels and videos with AI, and many are surprised that they can build their own landing page in the same day.',
      ],
      painH: 'What gets in the way',
      pain: ['Agent activity drops after onboarding.', 'Agents struggle to build a personal brand and post consistently.', 'Leads arrive from everywhere, and there is no simple way to tell serious prospects and recruits from the rest.', 'Agency leaders lack visibility into how their agents perform.'],
      stepsH: 'The full cycle we teach, from content to conversion',
      stepsP: 'The order matters: learn to give instructions first, then make content, then build the digital home that collects the leads.',
      steps: [
        ['Prompting fundamentals.', 'Clear instructions so the content sounds like the agent, not like a machine.'],
        ['Audience and content ideas.', 'Content pillars and a calendar for a month.'],
        ['Educational carousels.', 'Protection explained simply in a few slides.'],
        ['Short videos.', 'Scripts with a hook, a clear message and a call to action.'],
        ['Motion graphics.', 'Numbers and complex ideas turned into short animations.'],
        ['A personal landing page, no coding.', 'One professional page for all links and contact details.'],
        ['Leads, then conversion.', 'The page filters quality leads for sales and for recruitment, so agents spend time on the right conversations.'],
      ],
      sessH: 'Programs for Manulife agencies',
      sess: [
        { who: 'Allstar Miracle · Manulife', t: 'The AI Branding Advantage', meta: 'On-site · 3.5 hours · 80+ participants · Nov 2026', d: 'AI for content marketing, carousels and video, and building a personal professional landing page.' },
        { who: 'Team Gaspol · Manulife', t: 'Claude 101, vibe coding and AI content for personal branding', meta: 'On-site · 4 to 5 hours · 10 participants · Aug 2026', d: 'AI video and carousel generation for personal branding, in a small group with closer guidance.' },
        { who: 'One Vision Finansial · Manulife', t: 'AI for Content Creation and Digital Branding', meta: 'On-site · 1 day · 80+ participants · Jul 2026', d: 'A full day on using AI for content creation and digital personal branding.' },
      ],
      rulesH: 'Ground rules before agents post AI content',
      rules: [
        ['Product content follows the rules.', 'Anything about a product follows the insurer’s and the regulator’s guidelines.'],
        ['Customer data never goes into AI tools.', 'Policy details and personal data stay out of prompts.'],
        ['The agent stays the author.', 'AI drafts; the agent checks every claim and posts under their own name.'],
      ],
      startH: 'Where to start',
      start: 'A 1-day agent program on AI personal branding, then an InsurAktif rollout for agency leaders. InsurAktif is the agent activation and gamification platform built by AIU’s founders, used by agencies at Allianz and Manulife, with 10x ROI for its first enterprise client.',
      faqH: 'Insurance AI training FAQ',
      faq: [
        ['Can senior agents who have never made content follow the training?', 'Yes. The program starts from prompting fundamentals before any content is made, and participants practise on their own phone or laptop. Many agents in our sessions made their first carousel and video there.'],
        ['What do agents leave with?', 'Content ideas and a calendar, carousels and short videos made with AI, and in longer formats a personal landing page they built without coding.'],
        ['How does a landing page help an insurance agent?', 'It gives prospects and recruits one professional place to learn about the agent and get in touch. Agents use it to filter serious prospects and recruitment candidates from casual enquiries.'],
        ['How many agents have you trained?', '400+ insurance agents have been trained on AI personal-branding systems, at agencies in the Allianz and Manulife networks. Sessions for Manulife agencies reach 80+ agents.'],
        ['Is it safe to use AI with customer data?', 'Customer and policy data never goes into AI tools in our programs. Content about products follows the insurer’s and the regulator’s guidelines.'],
      ],
    },
    id_: {
      title: 'Pelatihan AI untuk agen dan agency asuransi di Indonesia | AIU',
      desc: 'Pelatihan AI personal branding untuk agen asuransi: konten, carousel, short video, motion graphic, dan landing page pribadi yang mendatangkan prospek dan calon rekrutan yang lebih berkualitas.',
      label: 'Asuransi',
      h1: 'Pelatihan AI untuk agen asuransi, dari prompt pertama sampai landing page.',
      lede: 'Agen belajar membuat konten edukasi sendiri dengan AI dan membangun landing page pribadi, agar calon nasabah dan calon rekrutan menemukan, memercayai, dan menghubungi mereka.',
      photos: [
        { src: P + 'insurance-allstar-miracle.webp', w: 1000, h: 750, alt: 'Ruangan penuh agen Allstar Miracle di akhir sesi AIU', cap: 'Allstar Miracle · Manulife, November 2026' },
        { src: P + 'insurance-one-vision-finansial.webp', w: 1200, h: 900, alt: 'Agen One Vision Finansial dari berbagai generasi berfoto bersama setelah sesi AI sehari penuh', cap: 'One Vision Finansial · Manulife, Juli 2026' },
        { src: P + 'insurance-team-gaspol-session.webp', w: 1000, h: 750, alt: 'Trainer AIU bekerja di laptop saat sesi Team Gaspol', cap: 'Team Gaspol · Manulife, Agustus 2026' },
      ],
      introH: 'Kenapa agen asuransi perlu AI sekarang',
      intro: [
        'Orang membeli asuransi dari orang yang mereka percaya, dan sekarang mereka mengecek orang itu secara online terlebih dulu. Agen yang rutin membagikan konten yang jelas dan bermanfaat, serta punya halaman profesional, terlihat kredibel bahkan sebelum pertemuan pertama.',
        'Banyak agen, terutama agen senior yang sudah bertahun-tahun berjualan, belum pernah membuat konten. Di sesi kami, mereka membuat carousel dan video pertamanya dengan AI, dan banyak yang terkejut bisa membangun landing page sendiri di hari yang sama.',
      ],
      painH: 'Yang sering menghambat',
      pain: ['Keaktifan agen turun setelah onboarding.', 'Agen kesulitan membangun personal brand dan konsisten membuat konten.', 'Prospek datang dari mana-mana, dan tidak ada cara sederhana memisahkan calon nasabah dan calon rekrutan yang serius.', 'Pimpinan agensi sulit memantau kinerja agennya.'],
      stepsH: 'Siklus lengkap yang kami ajarkan, dari konten sampai closing',
      stepsP: 'Urutannya penting: kuasai cara memberi instruksi dulu, lalu buat konten, lalu bangun rumah digital yang mengumpulkan prospek.',
      steps: [
        ['Dasar prompting.', 'Instruksi yang jelas agar konten terdengar seperti agennya, bukan seperti mesin.'],
        ['Audiens dan ide konten.', 'Pilar konten dan kalender untuk satu bulan.'],
        ['Carousel edukasi.', 'Proteksi dijelaskan dengan sederhana dalam beberapa slide.'],
        ['Short video.', 'Naskah dengan hook, pesan yang jelas, dan ajakan bertindak.'],
        ['Motion graphic.', 'Angka dan konsep yang rumit menjadi animasi singkat.'],
        ['Landing page pribadi, tanpa coding.', 'Satu halaman profesional untuk semua tautan dan kontak.'],
        ['Prospek, lalu closing.', 'Halaman ini menyaring prospek berkualitas untuk penjualan dan rekrutmen, sehingga waktu agen dipakai untuk percakapan yang tepat.'],
      ],
      sessH: 'Program untuk agency Manulife',
      sess: [
        { who: 'Allstar Miracle · Manulife', t: 'The AI Branding Advantage', meta: 'On-site · 3,5 jam · 80+ peserta · Nov 2026', d: 'AI untuk content marketing, carousel, dan video, serta membangun landing page profesional pribadi.' },
        { who: 'Team Gaspol · Manulife', t: 'Claude 101, vibe coding, dan konten AI untuk personal branding', meta: 'On-site · 4 sampai 5 jam · 10 peserta · Agu 2026', d: 'Pembuatan video dan carousel dengan AI untuk personal branding, dalam kelompok kecil dengan pendampingan lebih dekat.' },
        { who: 'One Vision Finansial · Manulife', t: 'AI for Content Creation and Digital Branding', meta: 'On-site · 1 hari · 80+ peserta · Jul 2026', d: 'Sehari penuh tentang penggunaan AI untuk pembuatan konten dan personal branding digital.' },
      ],
      rulesH: 'Aturan dasar sebelum agen mengunggah konten AI',
      rules: [
        ['Konten produk mengikuti aturan.', 'Semua konten tentang produk mengikuti pedoman perusahaan asuransi dan regulator.'],
        ['Data nasabah tidak masuk ke tools AI.', 'Detail polis dan data pribadi tidak dimasukkan ke prompt.'],
        ['Agen tetap penulisnya.', 'AI membuat draf; agen memeriksa setiap klaim dan mengunggah atas namanya sendiri.'],
      ],
      startH: 'Mulai dari mana',
      start: 'Program 1 hari untuk agen tentang personal branding dengan AI, lalu rollout InsurAktif untuk pimpinan agensi. InsurAktif adalah platform aktivasi dan gamifikasi agen yang dibangun oleh pendiri AIU, dipakai agensi Allianz dan Manulife, dengan ROI 10x dari klien enterprise pertamanya.',
      faqH: 'FAQ pelatihan AI untuk asuransi',
      faq: [
        ['Apakah agen senior yang belum pernah membuat konten bisa mengikuti pelatihan ini?', 'Bisa. Program dimulai dari dasar prompting sebelum membuat konten apa pun, dan peserta berlatih langsung di ponsel atau laptopnya sendiri. Banyak agen di sesi kami membuat carousel dan video pertamanya di sana.'],
        ['Apa yang dibawa pulang agen?', 'Ide dan kalender konten, carousel dan short video yang dibuat dengan AI, dan pada format yang lebih panjang, landing page pribadi yang mereka bangun tanpa coding.'],
        ['Bagaimana landing page membantu agen asuransi?', 'Landing page memberi calon nasabah dan calon rekrutan satu tempat profesional untuk mengenal agen dan menghubunginya. Agen memakainya untuk memisahkan prospek dan kandidat rekrutan yang serius dari pertanyaan sambil lalu.'],
        ['Sudah berapa agen yang dilatih?', '400+ agen asuransi sudah dilatih sistem personal branding berbasis AI, dari agency di jaringan Allianz dan Manulife. Sesi untuk agency Manulife diikuti 80+ agen.'],
        ['Apakah aman memakai AI dengan data nasabah?', 'Dalam program kami, data nasabah dan polis tidak pernah dimasukkan ke tools AI. Konten tentang produk mengikuti pedoman perusahaan asuransi dan regulator.'],
      ],
    },
  },

  /* ------------------------------------------------------------------ LEGAL */
  {
    key: 'legal', en: 'legal', id: 'hukum', color: COLORS.coral, statue: 'advisory',
    en_: {
      title: 'AI training for law firms and legal teams in Indonesia | AIU',
      desc: 'Hands-on AI training for law firms and in-house legal teams: legal research, contract review, drafting and verifying AI output, with lawyers in control and confidentiality built in.',
      label: 'Legal and professional services',
      h1: 'AI training for law firms, with lawyers in control.',
      lede: 'Faster research, drafting and review for practice groups and in-house legal teams, built on one discipline: every article, decision and fact the AI cites must trace back to its official source.',
      photos: [
        { src: '/assets/programs/ahp.webp', w: 1400, h: 1050, alt: 'Lawyers from Assegaf Hamzah & Partners in an AIU workshop room in Lombok', cap: 'Assegaf Hamzah & Partners, Lombok, November 2026' },
      ],
      introH: 'Where AI helps a legal team',
      intro: [
        'AI is most useful to lawyers in the slow parts of the work: mapping an issue, gathering sources, producing a first draft and checking a document against a standard. The judgment, the advice and the responsibility stay with the lawyer.',
        'Confidentiality is usually the first concern, and access is often limited to one approved tool, such as Microsoft Copilot. The methods we teach do not depend on one tool, and we train on the platform your firm already uses.',
      ],
      painH: 'What slows legal teams down',
      pain: ['Hours spent on research, first drafts and document review.', 'Confidentiality concerns slow adoption.', 'Each practice group works differently, so generic training does not land.'],
      stepsH: 'What the training covers',
      stepsP: 'About 5 hours including a break, tailored from partner to associate, on Copilot, Claude or ChatGPT. Agent features depend on your licence.',
      steps: [
        ['Prompting like a lawyer.', 'Instructions with a clear role, context and limits.'],
        ['Client confidentiality and AI.', 'What data can and cannot go into an AI tool.'],
        ['Document review and due diligence.', 'Finding issues, risks and key clauses for the lawyer to verify.'],
        ['Research, drafting and translation.', 'From a legal question to a first draft.'],
        ['Verification before use.', 'Tracing every fact and citation to its official source.'],
        ['Build your firm’s agents.', 'Review and drafting agents, plus a Legal Council to test arguments.'],
      ],
      sessH: 'A recent legal program',
      sess: [
        { who: 'Assegaf Hamzah & Partners', t: 'AI for Legal Professionals', meta: 'Off-site, Lombok · 4 hours · 22+ participants · Nov 2026', d: 'Hands-on Claude training for the Real Estate Practice Group of AHP, ranked No. 1 in Hukumonline’s Top 100 Indonesian Law Firms 2026: legal research, contract review, drafting, verifying AI output and advanced workflows.' },
      ],
      rulesH: 'Built for confidentiality',
      rules: [
        ['NDA by default.', 'Every engagement is covered by an NDA.'],
        ['Client data is never used to train AI models.', 'Exercises use your own documents, anonymized where needed.'],
        ['Private or on-premise when needed.', 'For sensitive matters, systems can run privately or on your own servers.'],
        ['The lawyer signs off.', 'AI prepares; a lawyer checks every citation and owns the advice.'],
      ],
      startH: 'Where to start',
      start: 'A workshop of about 5 hours per practice group, using your own anonymized documents.',
      faqH: 'Legal AI training FAQ',
      faq: [
        ['Can AI be used safely with confidential legal documents?', 'Yes, with the right setup. Our engagements are under NDA, client data is never used to train AI models, and for sensitive matters systems can run privately or on your own servers. Exercises use anonymized documents.'],
        ['Our firm only allows Microsoft Copilot. Is the training still useful?', 'Yes. The research, review and verification methods do not depend on one tool, and we train on the platform your firm uses.'],
        ['How do lawyers avoid AI making up cases or articles?', 'By rule: every article, decision and fact the AI cites must trace to its official source, and statute text comes from a legal database rather than the model’s memory. Verifying AI output is part of the training.'],
        ['How long is a legal AI workshop?', 'About 5 hours including a break, per practice group. The AHP program for its Real Estate Practice Group ran 4 hours off-site.'],
      ],
    },
    id_: {
      title: 'Pelatihan AI untuk firma hukum dan tim legal di Indonesia | AIU',
      desc: 'Pelatihan AI praktik langsung untuk firma hukum dan tim legal perusahaan: riset hukum, review kontrak, drafting, dan verifikasi hasil AI, dengan lawyer tetap memegang kendali.',
      label: 'Hukum dan jasa profesional',
      h1: 'Pelatihan AI untuk firma hukum, dengan lawyer tetap memegang kendali.',
      lede: 'Riset, drafting, dan review yang lebih cepat untuk practice group dan tim legal perusahaan, dengan satu disiplin: setiap pasal, putusan, dan fakta yang dikutip AI harus bisa ditelusuri ke sumber resminya.',
      photos: [
        { src: '/assets/programs/ahp.webp', w: 1400, h: 1050, alt: 'Para lawyer Assegaf Hamzah & Partners di ruang workshop AIU di Lombok', cap: 'Assegaf Hamzah & Partners, Lombok, November 2026' },
      ],
      introH: 'Di mana AI membantu tim legal',
      intro: [
        'AI paling berguna bagi lawyer di bagian pekerjaan yang lambat: memetakan isu, mengumpulkan sumber, membuat draf awal, dan mencocokkan dokumen dengan standar. Penilaian, nasihat, dan tanggung jawab tetap ada di tangan lawyer.',
        'Kerahasiaan biasanya menjadi kekhawatiran pertama, dan akses sering dibatasi ke satu tools yang disetujui, misalnya Microsoft Copilot. Metode yang kami ajarkan tidak bergantung pada satu tools, dan kami melatih di platform yang sudah dipakai firma Anda.',
      ],
      painH: 'Yang memperlambat tim legal',
      pain: ['Waktu berjam-jam untuk riset, draf awal, dan review dokumen.', 'Kekhawatiran soal kerahasiaan memperlambat adopsi.', 'Setiap practice group punya cara kerja berbeda, sehingga pelatihan umum tidak mengena.'],
      stepsH: 'Materi pelatihan',
      stepsP: 'Sekitar 5 jam termasuk istirahat, disesuaikan untuk level partner sampai associate, dengan Copilot, Claude, atau ChatGPT. Fitur agent mengikuti lisensi firma Anda.',
      steps: [
        ['Prompting Like a Lawyer.', 'Instruksi dengan peran, konteks, dan batasan yang jelas.'],
        ['Kerahasiaan klien dan AI.', 'Data apa yang boleh dan tidak boleh dimasukkan ke tools AI.'],
        ['Review dokumen dan due diligence.', 'Menemukan isu, risiko, dan klausul penting untuk diverifikasi lawyer.'],
        ['Riset, drafting, dan penerjemahan.', 'Dari pertanyaan hukum sampai draf awal.'],
        ['Verifikasi sebelum dipakai.', 'Menelusuri setiap fakta dan kutipan ke sumber resminya.'],
        ['Bangun agent firma Anda.', 'Agent untuk review dan drafting, plus Legal Council untuk menguji argumen.'],
      ],
      sessH: 'Program hukum terbaru',
      sess: [
        { who: 'Assegaf Hamzah & Partners', t: 'AI for Legal Professionals', meta: 'Off-site, Lombok · 4 jam · 22+ peserta · Nov 2026', d: 'Pelatihan Claude langsung praktik untuk Real Estate Practice Group AHP, peringkat 1 di Hukumonline Top 100 Indonesian Law Firms 2026: riset hukum, review kontrak, drafting, verifikasi hasil AI, dan alur kerja lanjutan.' },
      ],
      rulesH: 'Dirancang untuk kerahasiaan',
      rules: [
        ['NDA sebagai standar.', 'Setiap kerja sama dilindungi NDA.'],
        ['Data klien tidak pernah dipakai melatih model AI.', 'Latihan memakai dokumen Anda sendiri, dianonimkan bila perlu.'],
        ['Private atau on-premise bila perlu.', 'Untuk perkara sensitif, sistem bisa dijalankan secara private atau di server Anda sendiri.'],
        ['Lawyer yang memberi persetujuan akhir.', 'AI menyiapkan; lawyer memeriksa setiap kutipan dan bertanggung jawab atas nasihatnya.'],
      ],
      startH: 'Mulai dari mana',
      start: 'Workshop sekitar 5 jam per practice group, memakai dokumen Anda sendiri yang sudah dianonimkan.',
      faqH: 'FAQ pelatihan AI untuk tim hukum',
      faq: [
        ['Apakah AI aman dipakai untuk dokumen hukum yang rahasia?', 'Aman, dengan pengaturan yang tepat. Kerja sama kami dilindungi NDA, data klien tidak pernah dipakai untuk melatih model AI, dan untuk perkara sensitif sistem bisa dijalankan secara private atau di server Anda sendiri. Latihan memakai dokumen yang sudah dianonimkan.'],
        ['Firma kami hanya mengizinkan Microsoft Copilot. Apakah pelatihan ini tetap berguna?', 'Ya. Metode riset, review, dan verifikasi tidak bergantung pada satu tools, dan kami melatih di platform yang dipakai firma Anda.'],
        ['Bagaimana lawyer mencegah AI mengarang putusan atau pasal?', 'Dengan aturan: setiap pasal, putusan, dan fakta yang dikutip AI harus bisa ditelusuri ke sumber resminya, dan teks pasal diambil dari database hukum, bukan dari ingatan model. Verifikasi hasil AI adalah bagian dari pelatihan.'],
        ['Berapa lama workshop AI untuk tim hukum?', 'Sekitar 5 jam termasuk istirahat, per practice group. Program AHP untuk Real Estate Practice Group berlangsung 4 jam secara off-site.'],
      ],
    },
  },

  /* ------------------------------------------------------------------ RETAIL */
  {
    key: 'retail', en: 'retail', id: 'ritel', color: COLORS.amber, statue: 'automation',
    en_: {
      title: 'AI training for retail companies in Indonesia | AIU',
      desc: 'AI training for retail teams in finance, procurement and merchandising, creative and IT. At MDS Retailing (Matahari), 30 participants across seven functions built 12 working prototypes in two days, using fictional data.',
      label: 'Retail and consumer',
      h1: 'AI training for retail teams that turns SOPs into working tools.',
      lede: 'Retail runs on many teams with many documents. We train each team on its own work, so finance, procurement, merchandising and creative leave with tools they built themselves.',
      photos: [
        { src: '/assets/programs/mds-retailing.webp', w: 1400, h: 788, alt: 'MDS Retailing participants working in groups during the 2-day program', cap: 'MDS Retailing (Matahari), December 2026' },
        { src: P + 'retail-mds-side.webp', w: 1000, h: 750, alt: 'Side view of participants working during the AI Transformation workshop at MDS Retailing', cap: 'AI Transformation for Leaders and Finance, MDS Retailing' },
      ],
      introH: 'From users to builders',
      intro: [
        'At MDS Retailing (Matahari), with Belajarlagi, 30 managers from Finance, Sales, Merchandising, Procurement, Consignment, Creative and HR spent 2 days turning their own SOPs into AI skills and agentic workflows. The groups built 12 working prototypes using fictional data.',
        'The exercises used SOPs and made-up data in the same format as real documents, so the apps are prototypes: thresholds need adjusting before production use. The workflows and the problems they solve are real.',
      ],
      painH: 'What slows retail teams down',
      pain: ['Fast-moving operations across many stores and teams.', 'Reports and checks still done by hand across Excel and PDF files.', 'Ideas that wait months in the IT queue.'],
      stepsH: 'How the program runs',
      steps: [
        ['Pick one SOP per group.', 'A real, repeated task that costs time or lets mistakes through.'],
        ['Turn it into a product brief.', 'What the tool checks, what it outputs and where a person decides.'],
        ['Build with AI, no coding.', 'Each group builds and tests its own tool.'],
        ['Add human control.', 'Review and approval points before anything is sent or paid.'],
        ['Demo and next steps.', 'Every group shows a working prototype and what it would take to use it for real.'],
      ],
      groupsH: 'Use cases by team',
      groupsP: 'What MDS teams built, and where AI helps each team in a retail company.',
      groups: [
        { t: 'Finance', built: 'Six of the twelve apps came from finance, five of them checks before money goes out: matching PR, PO and payment vouchers line by line (catching errors such as 10 boxes ordered but 10 pieces paid), validating CAPEX packages, flagging duplicate invoices, unfamiliar bank accounts and unregistered vendors before a payment run, and checking each payment request against the SOP.', uses: ['Three-way matching and exception reports', 'Pre-payment checks with PASS, WARN or FAIL', 'Sales and inventory reporting'] },
        { t: 'Procurement, merchandising and consignment', built: 'The consignment and space management team built a tool that scores each brand partner on a fixed formula, then drafts a one-page negotiation brief per brand, labelled as a proposal that needs a manager’s approval.', uses: ['Supplier research and shortlists', 'Specifications and RFQ documents', 'Comparing quotes on the same units, terms and tax', 'Contract and PO terms review'] },
        { t: 'Creative and design', uses: ['Marketing content at scale: image, video and copy', 'Carousels, short video and motion graphics with AI', 'Brand visibility in AI search (GEO)'] },
        { t: 'IT', uses: ['Choosing the approved AI tools for the company', 'Reviewing apps built by business teams before they reach production', 'Connecting tools to ERP and data with the right access controls'] },
      ],
      sessH: 'A recent retail program',
      sess: [
        { who: 'MDS Retailing (Matahari) · with Belajarlagi', t: 'From Users to Builders: Vibe Coding and Agentic Workflows', meta: 'On-site · 2 days · 30 participants · Dec 2026', d: 'Part of the AI Transformation for Leaders and Finance program. The groups built 12 working prototypes using fictional data.' },
      ],
      rulesH: 'People stay in control',
      rules: [
        ['Tools flag, people decide.', 'The finance checks do not block payments; the team reviews every exception.'],
        ['Approval before sending.', 'Emails to suppliers stay drafts until a manager approves.'],
        ['Every run is logged.', 'So finance and audit can see what was checked and when.'],
      ],
      startH: 'Where to start',
      start: 'A 2-day build program where each team ships a working tool from one of its own SOPs.',
      faqH: 'Retail AI training FAQ',
      faq: [
        ['Can non-technical retail teams build their own tools?', 'Yes. At MDS Retailing, 30 participants across seven functions built 12 working prototypes in two days, using their own SOPs and fictional data.'],
        ['Which teams should join a retail AI program?', 'Teams with repeated, document-heavy work benefit first: finance, procurement, merchandising and consignment. Creative teams join for content, and IT for tool choice and review.'],
        ['Are the apps ready for production?', 'They are working prototypes built on made-up data in the format of real documents. Moving one into daily use means adjusting thresholds, connecting real data with the right access, and review by IT, which AIU can help implement.'],
        ['What did participants say?', 'Finance analysts Dita and Devita: “We really loved the AI training. It helps us solve our daily bottlenecks so we can be more productive, with less repetitive and time-consuming work.”'],
      ],
    },
    id_: {
      title: 'Pelatihan AI untuk perusahaan ritel di Indonesia | AIU',
      desc: 'Pelatihan AI untuk tim ritel di finance, procurement dan merchandising, kreatif, serta IT. Di MDS Retailing (Matahari), 30 peserta dari tujuh fungsi membuat 12 prototipe yang berfungsi dalam dua hari dengan data fiktif.',
      label: 'Ritel dan consumer',
      h1: 'Pelatihan AI untuk tim ritel yang mengubah SOP menjadi tools yang berfungsi.',
      lede: 'Ritel dijalankan banyak tim dengan banyak dokumen. Kami melatih setiap tim dengan pekerjaannya sendiri, sehingga finance, procurement, merchandising, dan kreatif pulang membawa tools yang mereka buat sendiri.',
      photos: [
        { src: '/assets/programs/mds-retailing.webp', w: 1400, h: 788, alt: 'Peserta MDS Retailing bekerja dalam kelompok selama program 2 hari', cap: 'MDS Retailing (Matahari), Desember 2026' },
        { src: P + 'retail-mds-side.webp', w: 1000, h: 750, alt: 'Peserta workshop AI Transformation di MDS Retailing, difoto dari sudut samping', cap: 'AI Transformation for Leaders and Finance, MDS Retailing' },
      ],
      introH: 'Dari pengguna menjadi pembuat',
      intro: [
        'Di MDS Retailing (Matahari), bersama Belajarlagi, 30 manager dari Finance, Sales, Merchandising, Procurement, Consignment, Creative, dan HR selama 2 hari mengubah SOP mereka sendiri menjadi AI skill dan alur kerja agentik. Tim menghasilkan 12 prototipe yang berfungsi dengan data fiktif.',
        'Latihan memakai SOP dan data fiktif dengan format seperti dokumen asli, sehingga aplikasinya berupa prototipe: ambang angka perlu disesuaikan sebelum dipakai di produksi. Alur kerja dan masalah yang diselesaikan nyata.',
      ],
      painH: 'Yang memperlambat tim ritel',
      pain: ['Operasional cepat di banyak toko dan tim.', 'Laporan dan pengecekan masih manual di file Excel dan PDF.', 'Ide yang menunggu berbulan-bulan di antrean IT.'],
      stepsH: 'Alur program',
      steps: [
        ['Pilih satu SOP per kelompok.', 'Tugas nyata dan berulang yang menyita waktu atau rawan kesalahan.'],
        ['Ubah menjadi brief produk.', 'Apa yang dicek alatnya, apa hasilnya, dan di mana manusia mengambil keputusan.'],
        ['Bangun dengan AI, tanpa coding.', 'Setiap kelompok membangun dan menguji alatnya sendiri.'],
        ['Tambahkan kontrol manusia.', 'Titik review dan persetujuan sebelum apa pun dikirim atau dibayar.'],
        ['Demo dan langkah berikutnya.', 'Setiap kelompok menunjukkan prototipe yang berfungsi dan apa yang dibutuhkan untuk memakainya sungguhan.'],
      ],
      groupsH: 'Use case per tim',
      groupsP: 'Apa yang dibangun tim MDS, dan di mana AI membantu setiap tim di perusahaan ritel.',
      groups: [
        { t: 'Finance', built: 'Enam dari dua belas aplikasi berasal dari tim finance, lima di antaranya kontrol sebelum uang keluar: mencocokkan PR, PO, dan payment voucher per baris (menangkap kesalahan seperti dipesan 10 box tetapi dibayar 10 pcs), memvalidasi paket CAPEX, menandai invoice ganda, rekening tujuan yang tidak dikenal, dan vendor yang tidak terdaftar sebelum pembayaran diproses, serta mengecek setiap pengajuan pembayaran terhadap SOP.', uses: ['Three-way match dan laporan exception', 'Pengecekan pra-pembayaran dengan hasil PASS, WARN, atau FAIL', 'Pelaporan penjualan dan stok'] },
        { t: 'Procurement, merchandising, dan consignment', built: 'Tim consignment dan space management membangun alat yang menghitung kinerja setiap mitra brand dengan rumus tetap, lalu menyusun brief negosiasi satu halaman per brand, diberi label usulan yang perlu persetujuan atasan.', uses: ['Riset dan shortlist supplier', 'Spesifikasi dan dokumen RFQ', 'Membandingkan penawaran dengan satuan, termin, dan pajak yang disamakan', 'Review syarat kontrak dan PO'] },
        { t: 'Kreatif dan desain', uses: ['Konten marketing dalam skala besar: gambar, video, dan copy', 'Carousel, short video, dan motion graphic dengan AI', 'Visibilitas brand di AI search (GEO)'] },
        { t: 'IT', uses: ['Menentukan tools AI resmi perusahaan', 'Mereview aplikasi buatan tim bisnis sebelum masuk produksi', 'Menghubungkan tools ke ERP dan data dengan kontrol akses yang tepat'] },
      ],
      sessH: 'Program ritel terbaru',
      sess: [
        { who: 'MDS Retailing (Matahari) · bersama Belajarlagi', t: 'From Users to Builders: Vibe Coding and Agentic Workflows', meta: 'On-site · 2 hari · 30 peserta · Des 2026', d: 'Bagian dari program AI Transformation for Leaders and Finance. Tim menghasilkan 12 prototipe yang berfungsi dengan data fiktif.' },
      ],
      rulesH: 'Manusia tetap memegang kendali',
      rules: [
        ['Alat menandai, manusia memutuskan.', 'Pengecekan finance tidak memblokir pembayaran; tim mereview setiap exception.'],
        ['Persetujuan sebelum dikirim.', 'Email ke supplier tetap berupa draf sampai atasan menyetujui.'],
        ['Setiap proses tercatat.', 'Agar finance dan audit bisa melihat apa yang dicek dan kapan.'],
      ],
      startH: 'Mulai dari mana',
      start: 'Program 2 hari di mana setiap tim menyelesaikan satu tool yang berfungsi dari salah satu SOP-nya sendiri.',
      faqH: 'FAQ pelatihan AI untuk ritel',
      faq: [
        ['Apakah tim ritel non-teknis bisa membuat tools sendiri?', 'Bisa. Di MDS Retailing, 30 peserta dari tujuh fungsi membuat 12 prototipe yang berfungsi dalam dua hari, menggunakan SOP mereka sendiri dan data fiktif.'],
        ['Tim mana yang sebaiknya ikut program AI ritel?', 'Tim dengan pekerjaan berulang yang penuh dokumen paling cepat merasakan manfaatnya: finance, procurement, merchandising, dan consignment. Tim kreatif ikut untuk konten, dan IT untuk pemilihan tools dan review.'],
        ['Apakah aplikasinya siap dipakai di produksi?', 'Aplikasinya berupa prototipe yang berfungsi, dibangun dengan data fiktif berformat dokumen asli. Untuk dipakai harian, ambang angka perlu disesuaikan, data asli dihubungkan dengan akses yang tepat, dan direview IT. AIU bisa membantu implementasinya.'],
        ['Apa kata peserta?', 'Finance Analyst Dita dan Devita: “Suka banget dengan training AI yang dibawakan, dan ini bisa bantu solve daily bottleneck kita agar lebih produktif, reducing pekerjaan repetitif dan time consuming.”'],
      ],
    },
  },

  /* ------------------------------------------------------------------ AUTOMOTIVE */
  {
    key: 'automotive', en: 'automotive', id: 'otomotif', color: COLORS.green, statue: 'automation',
    en_: {
      title: 'AI for automotive service businesses in Indonesia | AIU',
      desc: 'AI for workshops, car services and dealers: marketing content and daily reporting that runs itself. At Dokter Mobil, daily sales data is processed automatically and the recap lands in Google Drive every day.',
      label: 'Automotive services',
      h1: 'AI for automotive services, from the marketing desk to the workshop floor.',
      lede: 'Car service is hands-on, offline work, and that is exactly why AI fits: the content that brings customers in and the reporting that keeps the business running can largely run on their own.',
      photos: [
        { src: P + 'automotive-dokter-mobil-training.webp', w: 1200, h: 900, alt: 'The Dokter Mobil team working on laptops around a meeting table during an AIU session, with workflow sketches on the whiteboard behind them', cap: 'Dokter Mobil · AI training session' },
      ],
      agenda: { src: P + 'dokter-mobil-august-2026-agenda.jpg', alt: 'AIU and DOMO August 2026 agenda: four planned sessions on SEO and GEO practice, AI video creation, and evaluation', cap: 'Consulting program agenda excerpt · August 2026', link: 'View full-size agenda' },
      introH: 'A traditional industry with more AI use cases than it thinks',
      intro: [
        'Workshops and car services rarely see themselves as AI businesses. The work happens on the floor, with tools and cars, not on screens. But around that work sit two heavy jobs that AI handles well: marketing content, and the daily reporting that tells the owner how the business is doing.',
        'At Dokter Mobil, AIU set up marketing content use cases and streamlined internal reporting. Daily sales data is processed automatically, repeat customers are tagged as members, and the recap report lands in Google Drive every day.',
      ],
      painH: 'What gets in the way',
      pain: ['Sales data spread across daily exports.', 'No clear view of repeat customers.', 'Time-consuming manual reporting.', 'Content that depends on whoever has time that week.'],
      stepsH: 'What the Dokter Mobil team learned, step by step',
      stepsP: 'The program followed one learning journey, from the basics to systems the team runs itself.',
      steps: [
        ['AI basics and the frontier models.', 'What AI can and cannot do, and how the leading models differ.'],
        ['A prompting framework: RCTOR.', 'Role, Context, Task, Output and References, so every instruction gets a usable answer.'],
        ['Ad creatives with AI.', 'The business relies on ads, so the team learned to make carousels and short videos for them.'],
        ['AI for managing ads.', 'Using AI to help plan, review and improve ad campaigns.'],
        ['A website with vibe coding.', 'Building web pages with AI, without a developer.'],
        ['Internal systems for operations.', 'Streamlining reporting: daily sales recaps and member tagging that run on their own.'],
        ['Visibility in AI search.', 'SEO and GEO, so the business shows up when customers ask ChatGPT, Gemini or Perplexity.'],
      ],
      formatH: 'The format: a 3-month consultation, not a one-off class',
      format: [
        ['About 3 months.', 'Long enough to learn, apply and build, one topic at a time.'],
        ['4 to 5 weekly sessions a month.', 'Hybrid: some offline at the business, some online.'],
        ['A monthly evaluation task.', 'At the end of each month the team completes a task that shows whether what was taught has been learned and understood.'],
      ],
      sessH: 'Proof from the industry',
      sess: [
        { who: 'Dokter Mobil', t: 'AI for content and internal reporting', meta: 'Consultation program · about 3 months · hybrid', d: 'With AI, the Dokter Mobil team saved an estimated 40–50 hours per month across its content workflow, from planning to production. Separately, AIU helped streamline internal reporting. Daily sales data is processed automatically, repeat customers are tagged as members, and the recap report lands in Google Drive every day.' },
        { who: 'Fathan Mobil Sunter', t: 'Consultation', meta: 'One session', d: '“Honestly, I was skeptical at first because the rate is above average. After just one consultation, I’d learned so much, and even got results with a direct impact on the business.” Indika, Fathan Mobil Sunter.' },
      ],
      rulesH: 'How we keep it practical',
      rules: [
        ['Start from the data you already export.', 'No new system needed to get the first daily report.'],
        ['One use case per side.', 'One for marketing, one for operations, so results show quickly.'],
        ['Your team keeps the result.', 'Reports land where you already work, such as Google Drive.'],
      ],
      startH: 'Where to start',
      start: 'A consultation program over about 3 months: weekly hybrid sessions, a monthly evaluation task, and one marketing and one internal reporting use case built along the way.',
      faqH: 'Automotive AI FAQ',
      faq: [
        ['Is AI useful for a workshop or car service business?', 'Yes. The work on the floor stays hands-on, but marketing content and daily reporting around it are well suited to AI. At Dokter Mobil, the daily sales recap now runs automatically.'],
        ['Do we need a new system or software?', 'Not to start. The first use cases work from data you already export and deliver reports to places you already use, such as Google Drive.'],
        ['How is the Dokter Mobil program run?', 'As a consultation over about 3 months, with 4 to 5 weekly hybrid sessions a month, offline and online, and an evaluation task at the end of each month to check what the team has learned.'],
      ],
    },
    id_: {
      title: 'AI untuk bisnis layanan otomotif di Indonesia | AIU',
      desc: 'AI untuk bengkel, layanan mobil, dan dealer: konten marketing dan laporan harian yang berjalan sendiri. Di Dokter Mobil, data penjualan harian diolah otomatis dan rekapnya masuk ke Google Drive setiap hari.',
      label: 'Layanan otomotif',
      h1: 'AI untuk layanan otomotif, dari meja marketing sampai lantai bengkel.',
      lede: 'Layanan mobil adalah pekerjaan offline yang serba manual, dan justru karena itu AI cocok: konten yang mendatangkan pelanggan dan laporan yang menjaga bisnis tetap berjalan sebagian besar bisa berjalan sendiri.',
      photos: [
        { src: P + 'automotive-dokter-mobil-training.webp', w: 1200, h: 900, alt: 'Tim Dokter Mobil bekerja dengan laptop di meja rapat saat sesi AIU, dengan sketsa alur kerja di whiteboard di belakang mereka', cap: 'Dokter Mobil · Sesi pelatihan AI' },
      ],
      agenda: { src: P + 'dokter-mobil-august-2026-agenda.jpg', alt: 'Agenda AIU dan DOMO Agustus 2026: empat sesi yang dijadwalkan mencakup praktik SEO dan GEO, pembuatan video AI, dan evaluasi', cap: 'Cuplikan agenda pendampingan · Agustus 2026', link: 'Lihat agenda ukuran penuh' },
      introH: 'Industri tradisional dengan lebih banyak peluang AI dari yang dikira',
      intro: [
        'Bengkel dan layanan mobil jarang melihat dirinya sebagai bisnis yang butuh AI. Pekerjaannya ada di lantai bengkel, dengan alat dan mobil, bukan di layar. Tetapi di sekitar pekerjaan itu ada dua tugas berat yang cocok untuk AI: konten marketing, dan laporan harian yang memberi tahu pemilik bagaimana kondisi bisnisnya.',
        'Di Dokter Mobil, AIU menyiapkan use case konten marketing dan merapikan pelaporan internal. Data penjualan harian diolah otomatis, pelanggan yang kembali ditandai sebagai member, dan laporan rekap masuk ke Google Drive setiap hari.',
      ],
      painH: 'Yang sering menghambat',
      pain: ['Data penjualan tersebar di ekspor harian.', 'Tidak ada gambaran jelas soal pelanggan yang kembali.', 'Pelaporan manual yang memakan waktu.', 'Konten bergantung pada siapa yang sempat minggu itu.'],
      stepsH: 'Yang dipelajari tim Dokter Mobil, langkah demi langkah',
      stepsP: 'Program ini mengikuti satu alur belajar, dari dasar sampai sistem yang dijalankan tim sendiri.',
      steps: [
        ['Dasar AI dan model-model terdepan.', 'Apa yang bisa dan tidak bisa dilakukan AI, dan apa beda model-model terdepan.'],
        ['Framework prompting: RCTOR.', 'Role, Context, Task, Output, dan References, agar setiap instruksi menghasilkan jawaban yang bisa dipakai.'],
        ['Materi iklan dengan AI.', 'Bisnisnya banyak mengandalkan iklan, jadi tim belajar membuat carousel dan short video untuk iklan.'],
        ['AI untuk mengelola iklan.', 'Memakai AI untuk membantu merencanakan, mengevaluasi, dan memperbaiki kampanye iklan.'],
        ['Website dengan vibe coding.', 'Membangun halaman web dengan AI, tanpa developer.'],
        ['Sistem internal untuk operasional.', 'Merapikan pelaporan: rekap penjualan harian dan penandaan member yang berjalan sendiri.'],
        ['Visibilitas di AI search.', 'SEO dan GEO, agar bisnis muncul saat pelanggan bertanya ke ChatGPT, Gemini, atau Perplexity.'],
      ],
      formatH: 'Formatnya: konsultasi 3 bulan, bukan kelas sekali jalan',
      format: [
        ['Sekitar 3 bulan.', 'Cukup panjang untuk belajar, menerapkan, dan membangun, satu topik demi satu topik.'],
        ['4 sampai 5 sesi mingguan per bulan.', 'Hybrid: sebagian offline di lokasi bisnis, sebagian online.'],
        ['Tugas evaluasi setiap bulan.', 'Di akhir setiap bulan, tim mengerjakan tugas untuk melihat apakah materi yang diajarkan benar-benar dipelajari dan dipahami.'],
      ],
      sessH: 'Bukti dari industri',
      sess: [
        { who: 'Dokter Mobil', t: 'AI untuk konten dan pelaporan internal', meta: 'Program konsultasi · sekitar 3 bulan · hybrid', d: 'Dengan AI, tim Dokter Mobil menghemat sekitar 40–50 jam per bulan dalam alur kerja konten, dari perencanaan hingga produksi. Secara terpisah, AIU membantu merapikan pelaporan internal. Data penjualan harian diolah otomatis, pelanggan yang kembali ditandai sebagai member, dan laporan rekap masuk ke Google Drive setiap hari.' },
        { who: 'Fathan Mobil Sunter', t: 'Konsultasi', meta: 'Satu sesi', d: '“Jujur, awalnya saya skeptis karena tarifnya di atas rata-rata. Setelah satu kali konsultasi, saya belajar banyak, bahkan langsung dapat hasil yang berdampak ke bisnis.” Indika, Fathan Mobil Sunter.' },
      ],
      rulesH: 'Cara kami menjaganya tetap praktis',
      rules: [
        ['Mulai dari data yang sudah Anda ekspor.', 'Tidak perlu sistem baru untuk mendapat laporan harian pertama.'],
        ['Satu use case per sisi.', 'Satu untuk marketing, satu untuk operasional, agar hasilnya cepat terlihat.'],
        ['Hasilnya tetap di tangan tim Anda.', 'Laporan masuk ke tempat yang sudah Anda pakai, misalnya Google Drive.'],
      ],
      startH: 'Mulai dari mana',
      start: 'Program konsultasi sekitar 3 bulan: sesi hybrid mingguan, tugas evaluasi bulanan, dan satu use case konten marketing serta satu use case pelaporan internal yang dibangun di sepanjang program.',
      faqH: 'FAQ AI untuk otomotif',
      faq: [
        ['Apakah AI berguna untuk bisnis bengkel atau layanan mobil?', 'Berguna. Pekerjaan di bengkel tetap manual, tetapi konten marketing dan laporan harian di sekitarnya sangat cocok untuk AI. Di Dokter Mobil, rekap penjualan harian kini berjalan otomatis.'],
        ['Apakah kami perlu sistem atau software baru?', 'Tidak untuk memulai. Use case pertama memakai data yang sudah Anda ekspor dan mengirim laporan ke tempat yang sudah Anda pakai, misalnya Google Drive.'],
        ['Bagaimana program Dokter Mobil dijalankan?', 'Sebagai konsultasi sekitar 3 bulan, dengan 4 sampai 5 sesi hybrid mingguan per bulan, offline dan online, serta tugas evaluasi di akhir setiap bulan untuk mengecek apa yang sudah dipelajari tim.'],
      ],
    },
  },
];

/* Link helpers (December 2026): where an industry has its own page, the Industries selector, its proof names and
   the client logos link to it. */
// First photo of an industry page, shown in that industry's panel on the Industries page.
export const industryPhoto = (key: string, lang: 'en' | 'id') => {
  const p = industryPages.find((x) => x.key === key);
  return p ? (lang === 'en' ? p.en_ : p.id_).photos[0] ?? null : null;
};
export const industryHref = (key: string, lang: 'en' | 'id'): string | null => {
  const p = industryPages.find((x) => x.key === key);
  return p ? (lang === 'en' ? `/industries/${p.en}` : `/id/industri/${p.id}`) : null;
};
// Clients whose work is told on an industry page: logo file -> industry key, and proof name -> industry key.
export const CASE_LOGOS: Record<string, string> = { 'dokter-mobil.webp': 'automotive', 'ahp.webp': 'legal', 'mds-retailing.webp': 'retail', 'one-vision.webp': 'insurance' };
export const CASE_NAMES: Record<string, string> = { 'Dokter Mobil': 'automotive', 'Assegaf Hamzah & Partners': 'legal', 'MDS Retailing (Matahari)': 'retail', 'Manulife agencies (Allstar Miracle, One Vision, Team Gaspol)': 'insurance', 'Agensi Manulife (Allstar Miracle, One Vision, Team Gaspol)': 'insurance' };
