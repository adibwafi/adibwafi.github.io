/* ─── All static data for the portfolio ──────────────────────────────────── */

export const SITE_EMAIL = 'hello@adibwafi.com';
export const SITE_MAILTO = `mailto:${SITE_EMAIL}`;

export interface Metric {
  value: string;
  en: {
    label: string;
    detail: string;
  };
  id: {
    label: string;
    detail: string;
  };
}

export const metrics: Metric[] = [
  {
    value: '40%',
    en: {
      label: 'Faster load times',
      detail: 'via backend query optimization at Startup Campus LMS.',
    },
    id: {
      label: 'Waktu Muat Lebih Cepat',
      detail: 'Hasil dari optimasi kueri database pada platform LMS Startup Campus.',
    },
  },
  {
    value: '10k+',
    en: {
      label: 'Active learners served',
      detail: 'at 98% uptime across the LMS platform infrastructure.',
    },
    id: {
      label: 'Pengguna Aktif Terlayani',
      detail: 'Diakses dengan tingkat uptime 98% di seluruh infrastruktur platform LMS.',
    },
  },
  {
    value: '5k+',
    en: {
      label: 'Daily data points',
      detail: 'processed reliably via FastAPI and Google Cloud Platform.',
    },
    id: {
      label: 'Data Diproses Harian',
      detail: 'Diproses secara real-time dan andal menggunakan FastAPI dan Google Cloud Platform.',
    },
  },
];

export interface ProjectPreview {
  title: string;
  /** Slug of the matching /work/[slug] case study, when one exists. */
  slug?: string;
  en: {
    /** Short punchy lead shown as the slide headline in the highlights gallery. */
    lead: string;
    blurb: string;
  };
  id: {
    lead: string;
    blurb: string;
  };
  tags: string[];
  imageSrc: string;
  link: string;
}

export const projectPreviews: ProjectPreview[] = [
  {
    title: 'Kinghouse Management',
    slug: 'kinghouse-management',
    en: {
      lead: 'Hospitality ERP. Zero hosting bill.',
      blurb: 'Editorial short-stay property management & 100% free-tier hospitality ERP platform.',
    },
    id: {
      lead: 'ERP hospitality. Tanpa biaya hosting.',
      blurb: 'Platform manajemen vila & hospitality ERP 100% free-tier berstandar editorial.',
    },
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Tailwind v4'],
    imageSrc: '/work/kinghouse-management.webp',
    link: 'https://www.kinghousemanagement.com/',
  },
  {
    title: 'Lotus Semarang',
    slug: 'lotus-semarang',
    en: {
      lead: 'Booking therapy in four taps.',
      blurb: 'Modern wellness clinic web app with Turborepo monorepo & 4-step WhatsApp booking wizard.',
    },
    id: {
      lead: 'Reservasi terapi dalam empat ketukan.',
      blurb: 'Web app klinik terapi terpadu dengan Turborepo monorepo & wizard reservasi WhatsApp 4 langkah.',
    },
    tags: ['Next.js 14', 'Turborepo', 'TypeScript', 'Tailwind CSS'],
    imageSrc: '/work/lotus-semarang.webp',
    link: 'https://www.lotussemarang.com/',
  },
  {
    title: 'Amana Care Website',
    slug: 'amana-care',
    en: {
      lead: 'Silky 60fps. Built for parents.',
      blurb: 'High-end profile & booking platform for Bintaro daycare & parents working space.',
    },
    id: {
      lead: 'Mulus 60fps. Dibuat untuk orang tua.',
      blurb: 'Platform profil & pendaftaran eksklusif untuk daycare & parents working space di Bintaro.',
    },
    tags: ['Next.js 15', 'TypeScript', 'Supabase', 'Lenis'],
    imageSrc: '/work/amana-care.webp',
    link: 'https://www.amanacare.id/',
  },
  {
    title: 'Serasa Kreatif Platform',
    slug: 'serasa-kreatif',
    en: {
      lead: 'A storefront that scales with the studio.',
      blurb: 'Full-stack storefront for a Bintaro creative agency.',
    },
    id: {
      lead: 'Storefront yang tumbuh bersama studio.',
      blurb: 'Platform storefront full-stack yang dikembangkan khusus untuk agensi kreatif di Bintaro.',
    },
    tags: ['Next.js', 'CMS', 'Agency'],
    imageSrc: '/work/serasa-kreatif.webp',
    link: 'https://serasakreatif.id/',
  },
  {
    title: 'Livecode Logic Trainer',
    slug: 'livecode-logic-trainer',
    en: {
      lead: 'Thirty minutes. One shot. Practice it.',
      blurb: 'Timed web app for live-code technical interview practice under 30-min constraints.',
    },
    id: {
      lead: 'Tiga puluh menit. Satu kesempatan. Latih di sini.',
      blurb: 'Aplikasi web interaktif berdurasi terbatas untuk simulasi wawancara live-coding.',
    },
    tags: ['JavaScript', 'REST API', 'Vercel'],
    imageSrc: '/work/livecode-logic-trainer.webp',
    link: 'https://github.com/adibwafi/livecode-logic-trainer',
  },
  {
    title: 'Enterprise LMS Architecture',
    slug: 'enterprise-lms-architecture',
    en: {
      lead: '10,000 learners. 40% faster.',
      blurb: 'Production-ready LMS blueprint with 40% load time reduction & live demo.',
    },
    id: {
      lead: '10.000 pengguna. 40% lebih cepat.',
      blurb: 'Cetak biru LMS skala produksi dengan optimasi load time 40% & demo langsung.',
    },
    tags: ['Laravel 8', 'Vue.js 2', 'MySQL'],
    imageSrc: '/work/lms-blueprint.webp',
    link: 'https://github.com/adibwafi/laravel-vue-lms-blueprint',
  },
];

export type RoleType = 'primary' | 'previous';

export interface Role {
  type: RoleType;
  company: string;
  period: string;
  location: string;
  tags: string[];
  en: {
    role: string;
    bullets: string[];
  };
  id: {
    role: string;
    bullets: string[];
  };
}

export const roles: Role[] = [
  {
    type: 'primary',
    company: 'Fortu Digital',
    period: 'Oct 2026 – Present',
    location: 'Jakarta, Indonesia',
    tags: ['Next.js', 'PostgreSQL', 'FastAPI', 'Vue 3', 'Kotlin', 'Jetpack Compose', 'MQTT', 'Sanity CMS', 'Railway'],
    en: {
      role: 'Full Stack Engineer',
      bullets: [
        'Two-person engineering team reporting to the CTO.',
        'Built Fortu CRM (Next.js, PostgreSQL): sales pipeline, leads from Meta Ads, WhatsApp and the website, stock from Accurate. Used daily by sales, management and finance. Business rules and permissions are enforced in the database and covered by 600+ automated tests.',
        'Now adding operations to the CRM (v2.0): QC by serial number, delivery scheduling, offline phone screens for technicians, BAST handover PDFs, warranty cards.',
        'Co-develop Marien, a cloud digital signage platform (Vue 3, FastAPI, Kotlin/Jetpack Compose): screen groups, sub-account approvals, support tickets, offline playlist prefetch.',
        'Co-maintain fortu.co.id (Vue 3, Sanity): WhatsApp lead form that feeds the CRM with campaign attribution, case studies, SEO checks in CI.',
      ],
    },
    id: {
      role: 'Full Stack Engineer',
      bullets: [
        'Tim engineering beranggotakan dua orang, melapor langsung ke CTO.',
        'Membangun Fortu CRM (Next.js, PostgreSQL): pipeline penjualan, lead dari Meta Ads, WhatsApp, dan website, serta stok dari Accurate. Dipakai setiap hari oleh sales, manajemen, dan finance. Aturan bisnis dan hak akses dijaga di database dan diuji dengan 600+ tes otomatis.',
        'Sedang menambahkan modul operasional ke CRM (v2.0): QC per nomor seri, penjadwalan pengiriman, layar HP offline untuk teknisi, PDF serah terima BAST, dan kartu garansi.',
        'Ikut mengembangkan Marien, platform digital signage berbasis cloud (Vue 3, FastAPI, Kotlin/Jetpack Compose): grup layar, persetujuan sub-akun, tiket bantuan, dan prefetch playlist untuk pemutaran offline.',
        'Ikut memelihara fortu.co.id (Vue 3, Sanity): form lead WhatsApp yang masuk ke CRM beserta atribusi kampanye, studi kasus, dan pengecekan SEO di CI.',
      ],
    },
  },
  {
    type: 'primary',
    company: 'Startup Campus',
    period: 'Jan 2023 – Dec 2025',
    location: 'Jakarta, Indonesia',
    tags: ['FastAPI', 'GCP', 'PostgreSQL', 'React', 'Redis', 'Docker', 'CI/CD'],
    en: {
      role: 'Full Stack Developer',
      bullets: [
        'Scaled an interactive LMS to 10,000+ learners with adaptive video streaming and 98% uptime.',
        'Reduced system load times by 40% through targeted database query optimization.',
        'Accelerated feature delivery by 25% via async Agile workflows and CI/CD automation.',
        'Built a 5,000+ daily data-point processing pipeline on GCP using FastAPI.',
      ],
    },
    id: {
      role: 'Full Stack Developer',
      bullets: [
        'Meningkatkan skala platform LMS interaktif untuk 10.000+ pengguna aktif dengan fitur video streaming adaptif dan tingkat uptime 98%.',
        'Mengurangi waktu muat (load time) sistem hingga 40% melalui optimasi kueri database.',
        'Mempercepat waktu rilis fitur sebesar 25% melalui penerapan alur kerja Agile asinkron dan otomatisasi CI/CD.',
        'Merancang pipeline pengolahan data berskala 5.000+ transaksi harian di GCP menggunakan FastAPI.',
      ],
    },
  },
  {
    type: 'primary',
    company: 'Politeknik Digital Indonesia',
    period: 'Jul 2025 – Dec 2025',
    location: 'Serang, Indonesia',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'CMS'],
    en: {
      role: 'Full Stack Developer',
      bullets: [
        'Implemented a responsive News & Blog system with dynamic tagging and structured CMS.',
        'Integrated secure content pipelines enabling independent editorial control.',
      ],
    },
    id: {
      role: 'Full Stack Developer',
      bullets: [
        'Mengembangkan sistem portal berita & blog yang responsif dilengkapi fitur dynamic tagging dan CMS terstruktur.',
        'Mengintegrasikan pipeline manajemen konten yang aman guna memberikan kontrol editorial penuh kepada tim redaksi.',
      ],
    },
  },
  {
    type: 'previous',
    company: 'Garuda Indonesia & Shopee Indonesia',
    period: 'Apr 2018 – Jan 2022',
    location: 'Indonesia',
    tags: ['Visual Storytelling', 'Digital Marketing', 'Multi-channel'],
    en: {
      role: 'Videographer',
      bullets: [
        'Managed high-volume visual asset delivery for two major Indonesian enterprises.',
        'Led the #BecauseYouMatter multi-channel digital marketing campaign.',
      ],
    },
    id: {
      role: 'Videografer',
      bullets: [
        'Mengelola produksi dan distribusi aset visual berskala besar untuk dua korporasi utama di Indonesia.',
        'Memimpin tim kreatif dalam kampanye pemasaran digital terintegrasi (multi-channel) #BecauseYouMatter.',
      ],
    },
  },
];

export interface TechStackGroup {
  category: 'Languages' | 'Frameworks & Libraries' | 'Infrastructure & Tools';
  items: string[];
}

export const techStack: TechStackGroup[] = [
  {
    category: 'Languages',
    items: ['TypeScript', 'Python', 'Kotlin', 'JavaScript', 'SQL', 'PHP', 'HTML / CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['Next.js', 'Vue.js', 'FastAPI', 'React.js', 'Jetpack Compose', 'Node.js', 'Express', 'Tailwind CSS'],
  },
  {
    category: 'Infrastructure & Tools',
    items: ['PostgreSQL', 'Docker', 'Railway', 'GitHub Actions', 'Cloudflare R2', 'MQTT', 'GCP', 'AWS', 'Redis', 'MySQL', 'MongoDB'],
  },
];

export interface Project {
  slug: string;
  title: string;
  tags: string[];
  link: string;
  webLink?: string;
  imageSrc: string;
  en: {
    description: string;
  };
  id: {
    description: string;
  };
}

/** Lookup a single project by its URL slug (for /work/[slug] routes). */
export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const projects: Project[] = [
  {
    slug: 'kinghouse-management',
    title: 'Kinghouse Management — Short-Stay Property & Hospitality ERP Platform',
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Tailwind CSS v4', 'Hospitality ERP', 'Dynamic Pricing'],
    link: 'https://github.com/menako-studio/kinghouse-management',
    webLink: 'https://www.kinghousemanagement.com/',
    imageSrc: '/work/kinghouse-management.webp',
    en: {
      description:
        'An editorial-grade property management, SEO CMS, and 100% Free-Tier Hospitality ERP/POS platform built with Next.js 16 (App Router, React 19), Tailwind CSS v4, TypeScript, and Supabase PostgreSQL for Greater Jakarta residences. Features real-time 2-way Airbnb iCal calendar synchronization, an AirDNA-grade multi-factor dynamic pricing engine, Little Hotelier visual Gantt turnover timeline, digital guest compendium (/stay), automated owner payout statements, and complete CMS security.',
    },
    id: {
      description:
        'Platform manajemen properti sewa harian (short-stay), SEO CMS, dan Hospitality ERP/POS 100% Free-Tier berstandar editorial yang dibangun menggunakan Next.js 16 (App Router, React 19), Tailwind CSS v4, TypeScript, dan Supabase PostgreSQL untuk residensi di wilayah Jabodetabek. Dilengkapi sinkronisasi 2 arah Airbnb iCal otomatis, mesin dynamic pricing multi-faktor ala AirDNA, visual Gantt timeline reservasi, digital guest compendium (/stay), laporan bagi hasil pemilik properti otomatis, dan keamanan CMS tingkat produksi.',
    },
  },
  {
    slug: 'lotus-semarang',
    title: 'Lotus Semarang — Accessible Modern Wellness & Clinical Therapy Web App',
    tags: ['Next.js 14', 'TypeScript', 'Turborepo', 'Tailwind CSS', 'WhatsApp Wizard', 'Bilingual ID/EN'],
    link: 'https://github.com/menako-studio/lotus-semarang',
    webLink: 'https://www.lotussemarang.com/',
    imageSrc: '/work/lotus-semarang.webp',
    en: {
      description:
        'A high-performance modern wellness and integrated clinical therapy web application engineered for Lotus Semarang under a Turborepo monorepo architecture (Next.js 14 App Router, pnpm workspaces, and shared @lotus/ui component library). Benchmarked against visual aesthetics of WTHN and Amana Care, the platform features a streamlined 4-step WhatsApp appointment booking wizard, bilingual localization (Indonesian & English), dynamic clinical service showcases for Acupuncture, Hydrotherapy, and Physiotherapy, YouTube Shorts reel lightbox players, interactive photo galleries, and production GA4/GTM dataLayer tracking.',
    },
    id: {
      description:
        'Platform web klinik terapi kesehatan modern dan privat terpadu untuk Lotus Semarang yang dibangun dengan arsitektur Turborepo monorepo (Next.js 14 App Router, pnpm workspaces, dan shared package @lotus/ui). Mengadaptasi estetika visual WTHN dan Amana Care berkonsep Accessible Modern Wellness, platform ini menghadirkan wizard reservasi jadwal 4 langkah langsung ke WhatsApp admin, sistem lokalisasi bilingual (ID/EN), showcase layanan komprehensif (Akupunktur, Hidroterapi privat 1:1, Fisioterapi, Swim Course), lightbox interaktif Reels YouTube, galeri foto terkurasi, dan pelacakan event GA4/GTM.',
    },
  },
  {
    slug: 'livecode-logic-trainer',
    title: 'Livecode Logic Trainer',
    tags: ['JavaScript', 'REST API', 'Technical Interview', 'Web App', 'Vercel'],
    link: 'https://github.com/adibwafi/livecode-logic-trainer',
    webLink: 'https://livecode-logic-trainer.vercel.app/',
    imageSrc: '/work/livecode-logic-trainer.webp',
    en: {
      description:
        'An interactive, timed web application designed for live-code technical interview preparation. Practice JavaScript REST API logic under real interview time constraints (strictly capped at 30 minutes) for Backend, Frontend, Full Stack, and QA roles across Indonesian and global tech companies.',
    },
    id: {
      description:
        'Aplikasi web interaktif berdurasi terbatas yang dirancang khusus untuk persiapan wawancara teknis live-coding. Latih logika REST API JavaScript dalam batasan waktu wawancara nyata (maksimal 30 menit) untuk posisi Backend, Frontend, Full Stack, dan QA di perusahaan teknologi Indonesia maupun global.',
    },
  },
  {
    slug: 'enterprise-lms-architecture',
    title: 'Enterprise LMS Architecture Blueprint',
    tags: ['Laravel 8', 'Vue.js 2', 'MySQL', 'Redis', 'Docker', 'REST API'],
    link: 'https://github.com/adibwafi/laravel-vue-lms-blueprint',
    webLink: 'https://laravel-vue-lms-blueprint.vercel.app/',
    imageSrc: '/work/lms-blueprint.webp',
    en: {
      description:
        'A production-grade architecture blueprint extracted and sanitized from a real-world Learning Management System serving 10,000+ active learners with 98% uptime. Built with a Laravel 8 REST API (Sanctum JWT), Vue.js 2 (Vuetify), MySQL 8, Redis queues, and Docker. Demonstrates composite indexing and Eloquent query optimizations that reduced complex course-tracking response times by 40%.',
    },
    id: {
      description:
        'Cetak biru (blueprint) arsitektur Learning Management System (LMS) tingkat produksi yang diekstrak dan disanitasi dari sistem nyata yang melayani 10.000+ pengguna aktif dengan 98% uptime. Dibuat dengan Laravel 8 REST API (Sanctum JWT), Vue.js 2 (Vuetify), MySQL 8, Redis queues, dan Docker. Mendemonstrasikan indeks komposit serta optimasi kueri Eloquent yang memangkas load time pelacakan kursus sebesar 40%.',
    },
  },
  {
    slug: 'ai-baby-meal-planner',
    title: 'AI Baby Meal Planner',
    tags: ['Next.js', 'TypeScript', 'PWA', 'Parenting Tech', 'AI'],
    link: 'https://github.com/adibwafi/ai-baby-meal-planner',
    webLink: 'https://ai-baby-meal-planner-beta.vercel.app/',
    imageSrc: '/work/smart-fridge-mpasi.webp',
    en: {
      description:
        'A mobile-first Progressive Web App (PWA) designed to help parents plan nutrient-dense complementary feeding (weaning) menus in seconds using fridge inventory and AI. Built with a 100% Free-Tier Architecture for maximum cost efficiency, featuring offline database fallback, automated portion-size calculations, developmental milestone tracking, dynamic shopping list generation, and visual TikTok search integration for instant video recipes.',
    },
    id: {
      description:
        'Progressive Web App (PWA) mobile-first yang dirancang untuk membantu orang tua menyusun menu MPASI (Makanan Pendamping ASI) bernutrisi tinggi dalam hitungan detik menggunakan inventaris kulkas dan AI. Dibangun dengan Arsitektur 100% Free-Tier untuk efisiensi biaya maksimal, dilengkapi fallback database offline, kalkulasi porsi otomatis, pelacakan milestone tumbuh kembang, pembuatan daftar belanja dinamis, dan integrasi pencarian visual TikTok.',
    },
  },
  {
    slug: 'amana-care',
    title: 'Amana Care — Daycare & Parents\' Working Space Website',
    tags: ['Next.js 15', 'TypeScript', 'Lenis Scroll', 'Supabase', 'Cal.com'],
    link: 'https://github.com/menako-studio/amana-care',
    webLink: 'https://www.amanacare.id/',
    imageSrc: '/work/amana-care.webp',
    en: {
      description:
        'A high-end profile and registration platform built for Amana Care Bintaro Sektor 7 using Next.js 15 (App Router) and TypeScript. The interface implements premium visual aesthetics, silky-smooth 60fps Lenis scroll engine, Embla Carousel testimonial sliders, embedded Cal.com site visit scheduling, spring physics transitions, and production-grade serverless Supabase & Resend API endpoints.',
    },
    id: {
      description:
        'Platform profil dan pendaftaran eksklusif yang dirancang untuk Amana Care Bintaro Sektor 7 menggunakan Next.js 15 (App Router) dan TypeScript. Antarmuka ini mengimplementasikan estetika visual premium, Lenis scroll engine 60fps yang sangat mulus, slider Embla Carousel, integrasi pemesanan kunjungan Cal.com, transisi spring physics, serta endpoint serverless Supabase & Resend API.',
    },
  },
  {
    slug: 'serasa-kreatif',
    title: 'Serasa Kreatif Digital Platform',
    tags: ['Next.js', 'Digital Agency', 'Video Production', 'CMS'],
    link: 'https://github.com/menako-studio/serasa-kreatif',
    webLink: 'https://serasakreatif.id/',
    imageSrc: '/work/serasa-kreatif.webp',
    en: {
      description:
        'Digital storefront and operations platform for a Bintaro-based creative agency specialising in social media management, video production, and targeted advertising. Built with scalability in mind ahead of the upcoming Serasa Academy launch.',
    },
    id: {
      description:
        'Platform storefront dan operasional digital untuk agensi kreatif asal Bintaro yang berfokus pada social media management, produksi video, dan targeting iklan. Sistem dirancang dengan arsitektur yang mudah dikembangkan (scalable) guna menyambut peluncuran Serasa Academy.',
    },
  },
];
