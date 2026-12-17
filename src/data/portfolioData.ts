export type Lang = 'en' | 'uz';

export type ProjectCategory = 'all' | 'ecosystem' | 'security';

export interface LocalizedText {
  en: string;
  uz: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  status: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  problemSolved: LocalizedText;
  implementedFeatures: {
    en: string[];
    uz: string[];
  };
  techStack: string[];
  platforms: string[];
  version?: string;
  liveUrl?: string;
  timeline: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: "Aslbek Qo'ziboyev",
  shortName: 'Aslbek',
  handle: '@aslbek-qoziboyev',
  role: {
    en: 'Founder & Full-Stack Software Engineer',
    uz: 'Fentoph Asoschisi va Full-Stack Dasturchi',
  },
  organization: 'Fentoph',
  location: {
    en: 'Khiva, Khorezm, Uzbekistan',
    uz: "Xiva, Xorazm, O'zbekiston",
  },
  email: 'aslbekqoziboyev536@gmail.com',
  links: {
    github: 'https://github.com/aslbek-qoziboyev',
    githubOrg: 'https://github.com/fentoph',
    telegram: 'https://t.me/QoziboyevAslbek',
    telegramHandle: '@QoziboyevAslbek',
    linkedin: 'https://www.linkedin.com/in/aslbekqoziboyev/',
    x: 'https://x.com/AslbekQoziboyev',
    xHandle: '@AslbekQoziboyev',
    youtube: 'https://youtube.com/@Fentoph',
    youtubeHandle: '@Fentoph',
  },
} as const;

export const UI_COPY = {
  nav: {
    about: { en: 'About', uz: 'Haqimda' },
    projects: { en: 'Projects', uz: 'Loyihalar' },
    skills: { en: 'Stack', uz: 'Texnologiyalar' },
    contact: { en: 'Contact', uz: 'Aloqa' },
  },
  hero: {
    eyebrow: {
      en: 'Founder of Fentoph',
      uz: 'Fentoph asoschisi',
    },
    headline: {
      en: 'Building practical software, identity infrastructure, and cross-platform tools.',
      uz: "Amaliy dasturiy platformalar, autentifikatsiya tizimlari va kross-platforma vositalar yarataman.",
    },
    subheadline: {
      en: 'I am Aslbek Qo\'ziboyev, a full-stack software engineer from Khiva, Uzbekistan with an academic background in cybersecurity. Through Fentoph, I design and ship end-to-end web, desktop, and mobile products focused on real local problems.',
      uz: "Men Aslbek Qo'ziboyev — Xivadan full-stack dasturchi va kiberxavfsizlik yo'nalishida tahsil olgan muhandisman. Fentoph kompaniyasi doirasida O'zbekistondagi real muammolarga yechim beruvchi veb, desktop va mobil platformalarni noldan ishlab chiqaman.",
    },
    ctaProjects: { en: 'Explore Projects', uz: "Loyihalarni ko'rish" },
    ctaContact: { en: 'Get in Touch', uz: "Bog'lanish" },
    metaLocationLabel: { en: 'Based in', uz: 'Manzil' },
    metaFocusLabel: { en: 'Core Focus', uz: "Asosiy yo'nalish" },
    metaFocusValue: {
      en: 'Full-Stack Web · Auth/Security · Desktop & Mobile',
      uz: 'Full-Stack Veb · Xavfsizlik/SSO · Desktop & Mobil',
    },
    metaOrgLabel: { en: 'Initiative', uz: 'Ekotizim' },
  },
  about: {
    sectionLabel: { en: 'Background & Engineering Approach', uz: 'Tajriba va Muhandislik Yondashuvi' },
    title: {
      en: 'Security-minded engineering from idea to production.',
      uz: "G'oyadan tayyor mahsulotgacha xavfsiz muhandislik.",
    },
    paragraphs: {
      en: [
        'I founded Fentoph as an independent IT solutions initiative in Uzbekistan to build software addressing problems I directly observed—ranging from startup execution barriers (Finilya) to centralized authentication (Fentoph ID) and software distribution (AppSpace).',
        'Having studied cybersecurity, I treat data isolation and authentication as foundational rather than optional: implementing OAuth 2.0 / OIDC with PKCE (S256), TOTP two-factor authentication, HTTP-only JWT sessions, bcrypt hashing, and server-authoritative role permissions.',
        'My workflow spans the complete delivery lifecycle: React and Next.js interfaces, Node.js/Express and PostgreSQL/Supabase backends, cross-platform Linux (.deb) packaging, and Android/iOS builds.',
      ],
      uz: [
        "Men Fentoph'ga O'zbekistonda o'zim bevosita ko'rgan muammolarga amaliy IT yechimlar yaratish maqsadida asos soldim — startap g'oyalarini amalga oshirish (Finilya), yagona autentifikatsiya (Fentoph ID) va dasturlar tarqatish (AppSpace) platformalarini ishlab chiqdim.",
        "Kiberxavfsizlik yo'nalishida o'qiganim sababli har bir tizimda ma'lumotlar himoyasini ustuvor qo'yaman: OAuth 2.0 / OIDC va PKCE (S256), TOTP ikki bosqichli himoya, HTTP-only JWT sessiyalar, bcrypt xeshlash hamda server darajasidagi rolli cheklovlar amalda qo'llaniladi.",
        "Ish jarayonim to'liq siklni qamrab oladi: React va Next.js interfeyslari, Node.js/Express hamda PostgreSQL/Supabase backend tizimlari, Linux (.deb) paketlash va Android/iOS ilovalari.",
      ],
    },
    pillars: [
      {
        title: { en: 'Full-Stack Web & Cloud', uz: 'Full-Stack Veb va Bulut' },
        desc: {
          en: 'Next.js App Router, React 19, TypeScript, Tailwind CSS, Prisma ORM, PostgreSQL, and Supabase deployed on Vercel and Wasmer Edge.',
          uz: 'Next.js App Router, React 19, TypeScript, Tailwind CSS, Prisma ORM, PostgreSQL va Supabase asosida Vercel hamda Wasmer Edge muhitida qurilgan tizimlar.',
        },
      },
      {
        title: { en: 'Identity & Access Security', uz: 'Identifikatsiya va Xavfsizlik' },
        desc: {
          en: 'Custom OAuth 2.0 / OIDC provider (Fentoph ID), PKCE S256, TOTP 2FA, HTTP-only JWT sessions, bcrypt hashing, and role-based access control.',
          uz: 'Mustaqil OAuth 2.0 / OIDC serveri (Fentoph ID), PKCE S256, TOTP 2FA, HTTP-only JWT sessiyalar, bcrypt xeshlash va rolli kirish nazorati.',
        },
      },
      {
        title: { en: 'Desktop, Mobile & Media', uz: 'Desktop, Mobil va Media' },
        desc: {
          en: 'Electron desktop apps with TDLib, Capacitor Android APK builds, Linux .deb packaging, and FFmpeg video processing workflows.',
          uz: 'TDLib asosidagi Electron desktop ilovalari, Capacitor Android APK yig‘ish, Linux .deb paketlash va FFmpeg video ishlov berish tizimlari.',
        },
      },
    ],
  },
  projects: {
    sectionLabel: { en: 'Verified Portfolio', uz: 'Tasdiqlangan Loyihalar' },
    title: {
      en: 'Systems & Applications Built',
      uz: 'Yaratilgan Tizimlar va Ilovalar',
    },
    subtitle: {
      en: 'Selected systems built under Fentoph. Live deployments are linked below; source repositories are private.',
      uz: "Fentoph doirasida yaratilgan asosiy tizimlar. Jonli saytlar quyida keltirilgan; manba kod repozitoriylari yopiq.",
    },
    filters: [
      { id: 'all' as ProjectCategory, label: { en: 'All Projects', uz: 'Barchasi' } },
      { id: 'ecosystem' as ProjectCategory, label: { en: 'Platforms & SaaS', uz: 'Platformalar & SaaS' } },
      { id: 'security' as ProjectCategory, label: { en: 'Security & Identity', uz: 'Xavfsizlik & SSO' } },
    ],
    detailsBtn: { en: 'Architecture & Details', uz: 'Batafsil' },
    liveBtn: { en: 'Live Site', uz: 'Sayt' },
    privateRepoLabel: { en: 'Private Repo', uz: 'Yopiq repozitoriy' },
    modalProblem: { en: 'Purpose & Problem Addressed', uz: 'Maqsad va Yechim' },
    modalFeatures: { en: 'Implemented Capabilities', uz: 'Amalga oshirilgan imkoniyatlar' },
    modalStack: { en: 'Technology Stack', uz: 'Texnologiyalar' },
    modalPlatforms: { en: 'Target Platforms', uz: 'Platformalar' },
  },
  skills: {
    sectionLabel: { en: 'Technical Capabilities', uz: 'Texnik Ko‘nikmalar' },
    title: {
      en: 'Verified Engineering Stack',
      uz: 'Amalda Qo‘llanilgan Texnologiyalar',
    },
    subtitle: {
      en: 'Technologies actively used across my shipped web platforms, desktop clients, and mobile wrappers.',
      uz: 'Loyihalarimda bevosita ishlatilgan dasturlash tillari, freymvorklar va infratuzilma vositalari.',
    },
  },
  contact: {
    sectionLabel: { en: 'Direct Communication', uz: "To'g'ridan-to'g'ri Aloqa" },
    title: {
      en: 'Let’s work together or discuss a project.',
      uz: 'Hamkorlik yoki loyiha bo‘yicha bog‘laning.',
    },
    subtitle: {
      en: 'Reach out directly via email, Telegram, or LinkedIn. No third-party tracking or intermediaries.',
      uz: 'Elektron pochta, Telegram yoki LinkedIn orqali bevosita murojaat qiling.',
    },
    copyEmail: { en: 'Copy email', uz: 'Nusxalash' },
    copiedEmail: { en: 'Copied!', uz: 'Nusxalandi!' },
    composerTitle: { en: 'Quick Email Draft', uz: 'Tezkor Xat Tayyorlash' },
    composerHint: {
      en: 'Opens your default mail client addressed to aslbekqoziboyev536@gmail.com.',
      uz: 'Sizning pochta dasturingizda aslbekqoziboyev536@gmail.com manziliga xat oynasini ochadi.',
    },
    subjectLabel: { en: 'Subject', uz: 'Mavzu' },
    subjectPlaceholder: { en: 'Project inquiry / Engineering collaboration', uz: 'Loyiha taklifi / Hamkorlik' },
    messageLabel: { en: 'Message', uz: 'Xabar matni' },
    messagePlaceholder: {
      en: 'Write a brief note about your project or question...',
      uz: 'Loyihangiz yoki savolingiz haqida qisqacha yozing...',
    },
    openMailBtn: { en: 'Open in Mail Client', uz: 'Pochta orqali yuborish' },
    openTelegramBtn: { en: 'Message on Telegram', uz: 'Telegramdan yozish' },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'finilya',
    name: 'Finilya',
    category: 'ecosystem',
    categoryLabel: { en: 'Venture Platform', uz: 'Venchur Platforma' },
    status: { en: 'Live Deployment', uz: 'Faol Deploy' },
    tagline: {
      en: 'Crowdsourced startup foundry turning community-voted ideas into built products under a 30/70 profit-sharing model.',
      uz: "Jamoatchilik ovoz bergan g'oyalarni real raqamli startaplarga aylantiruvchi va 30/70 sof foyda ulushini beruvchi ekotizim.",
    },
    description: {
      en: 'Built to help people with startup ideas but without engineering teams or capital. Users submit ideas in monthly cycles, community votes determine winners with anti-bot protections, and winning ideas are developed with 30% net profit shared with the author.',
      uz: "Dasturchi jamoasi yoki sarmoyasi yo'q g'oya egalari uchun yaratilgan platforma. Foydalanuvchilar oylik sikllarda g'oya joylaydi, hamjamiyat ovoz beradi va g'olib g'oya 30% sof foyda ulushi bilan amalga oshiriladi.",
    },
    problemSolved: {
      en: 'Bridges the gap between non-technical founders with practical ideas and full-stack software delivery, moderation, and transparent cycle tracking.',
      uz: "Texnik bilimi yoki mablag'i yo'q g'oya mualliflari hamda to'liq dasturiy mahsulot yaratish o'rtasidagi bo'shliqni yopadi.",
    },
    implementedFeatures: {
      en: [
        'Monthly idea submission cycles with scheduled opening times and moderation workflow',
        'Community voting system with anti-spam/duplicate checks and Telegram synchronization',
        'Google OAuth 2.0 and multi-account session management',
        'Automated test suite covering blog integrity, moderation access, and cycle logic',
        'Android wrapper support alongside Next.js web deployment',
      ],
      uz: [
        "Oylik g'oya sikllari, rejalashtirilgan ochilish va moderator tekshiruvi jarayoni",
        'Takroriy spamga qarshi himoyalangan ovoz berish va Telegram sinxronizatsiyasi',
        'Google OAuth 2.0 autentifikatsiyasi va ko‘p hisobli sessiyalar boshqaruvi',
        'Moderatordan o‘tish va sikl mantiqini tekshiruvchi avtomatlashtirilgan testlar',
        'Next.js veb platformasi bilan birga Android ilova qobig‘i',
      ],
    },
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Telegram Bot API'],
    platforms: ['Web', 'Android'],
    version: 'v48.26.12.26',
    liveUrl: 'https://finilya.vercel.app',
    timeline: 'Oct – Dec 2026',
  },
  {
    id: 'fentoph-id',
    name: 'Fentoph ID',
    category: 'security',
    categoryLabel: { en: 'Identity Provider (SSO)', uz: 'Identifikatsiya (SSO)' },
    status: { en: 'Live Deployment', uz: 'Faol Deploy' },
    tagline: {
      en: 'Standalone OAuth 2.0 / OpenID Connect (OIDC) Identity Provider & Account Center for the Fentoph ecosystem.',
      uz: "Fentoph ekotizimi uchun mustaqil OAuth 2.0 / OpenID Connect (OIDC) autentifikatsiya serveri va hisob markazi.",
    },
    description: {
      en: 'Provides centralized authentication, multi-step sign-in and 4-step account registration, TOTP 2FA setup via QR code, active device session management, and a Developer Console for issuing OAuth Client IDs and Secrets.',
      uz: "Ko'p bosqichli kirish va ro'yxatdan o'tish, QR-kod orqali Google Authenticator 2FA (TOTP), faol sessiyalar nazorati hamda OAuth Client ID/Secret boshqaruvi uchun Developer Console tizimini taqdim etadi.",
    },
    problemSolved: {
      en: 'Replaces fragmented per-app login systems with a standards-compliant OAuth 2.0 / OIDC provider supporting PKCE (S256).',
      uz: "Har bir servisda alohida login tizimi qurish o'rniga PKCE (S256) bilan himoyalangan yagona OAuth 2.0 / OIDC standartini joriy qiladi.",
    },
    implementedFeatures: {
      en: [
        'OIDC discovery (/.well-known/openid-configuration), /oauth/authorize consent, /api/oauth/token, and /api/oauth/userinfo',
        'Authorization Code flow with SHA-256 PKCE (S256) and Refresh Tokens',
        'TOTP two-factor authentication (otplib + qrcode) and bcrypt password hashing',
        'Active sessions dashboard, connected services view, and Developer Console',
        'Companion Android and iOS (Swift) client modules',
      ],
      uz: [
        'OIDC discovery (/.well-known/openid-configuration), rozilik ekrani, token va userinfo endpointlari',
        'SHA-256 PKCE (S256) va Refresh Token qo‘llab-quvvatlovchi Authorization Code oqimi',
        'TOTP ikki bosqichli autentifikatsiya (otplib + qrcode) va bcrypt shifrlash',
        'Faol qurilmalar nazorati, ulangan servislar va Developer Console',
        'Android va iOS (Swift) mijoz modullari',
      ],
    },
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'jose', 'otplib', 'Swift'],
    platforms: ['Web', 'Android', 'iOS'],
    version: 'v11.13.12.26',
    liveUrl: 'https://fentophid.wasmer.app',
    timeline: 'Nov – Dec 2026',
  },
  {
    id: 'appspace',
    name: 'AppSpace (FeMarket)',
    category: 'ecosystem',
    categoryLabel: { en: 'Software Distribution', uz: 'Dasturlar Marketpleysi' },
    status: { en: 'Live Deployment', uz: 'Faol Deploy' },
    tagline: {
      en: 'Distribution platform for Fentoph desktop builds, Android APKs, browser extensions, and developer tools.',
      uz: "Fentoph dasturlari, Android APK, brauzer kengaytmalari va vositalarini tarqatish hamda boshqarish platformasi.",
    },
    description: {
      en: 'Parses uploaded archives (.crx, .zip, .vsix, .apk, .exe, .deb) using JSZip to extract manifest/package metadata automatically, stores binaries in Supabase Storage CDN, and provides a JWT-protected admin dashboard for tracking downloads and managing releases.',
      uz: "Yuklangan fayllarning (.crx, .zip, .vsix, .apk, .exe, .deb) versiya va manifest ma'lumotlarini JSZip orqali avtomatik aniqlaydi, Supabase Storage CDN'da saqlaydi hamda JWT bilan himoyalangan admin panel taqdim etadi.",
    },
    problemSolved: {
      en: 'Centralizes cross-platform release distribution (.apk, .deb, extensions) with automated metadata extraction and download counters.',
      uz: "Turli formatdagi (.apk, .deb, kengaytmalar) relizlarni yagona joyda saqlash, versiyalash va tarqatishni avtomatlashtiradi.",
    },
    implementedFeatures: {
      en: [
        'Smart File Analyzer extracting version and metadata from manifest.json / package.json inside archives',
        'Supabase Storage CDN and PostgreSQL backend deployed via Wasmer Edge',
        'JWT & bcrypt authenticated admin console with product CRUD and download telemetry',
        'Packaged for Web, Android (.apk), and Linux (.deb)',
      ],
      uz: [
        'Arxiv ichidagi manifest.json / package.json fayllaridan versiya va tavsifni avtomatik o‘qish',
        'Wasmer Edge da deploy qilingan Supabase Storage CDN va PostgreSQL bazasi',
        'JWT va bcrypt bilan himoyalangan admin panel hamda yuklab olish statistikasi',
        'Veb, Android (.apk) va Linux (.deb) paketlari',
      ],
    },
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Supabase', 'JSZip', 'jose'],
    platforms: ['Web', 'Android (.apk)', 'Linux (.deb)'],
    version: 'v1.8.11.26',
    liveUrl: 'https://appspace.wasmer.app',
    timeline: 'Nov 2026',
  },
  {
    id: 'fentoph-core',
    name: 'Fentoph Portal',
    category: 'ecosystem',
    categoryLabel: { en: 'Corporate Ecosystem Portal', uz: 'Ekotizim Portali' },
    status: { en: 'Live Deployment', uz: 'Faol Deploy' },
    tagline: {
      en: 'Official web portal for the Fentoph ecosystem featuring bilingual UZ/EN documentation, product catalog, and Fentoph ID OAuth integration.',
      uz: "Fentoph ekotizimining rasmiy portali: o'zbek/ingliz tillaridagi hujjatlar, mahsulotlar katalogi va Fentoph ID OAuth integratsiyasi.",
    },
    description: {
      en: 'Built with React, Vite, TypeScript, and an Express + SQLite backend, serving as the central public portal for Fentoph products, founder profile, documentation, and Fentoph ID single sign-on authentication.',
      uz: "React, Vite, TypeScript hamda Express + SQLite backend asosida yaratilgan bo'lib, Fentoph mahsulotlari, hujjatlar, aloqa va Fentoph ID yagona kirish (SSO) integratsiyasini birlashtiradi.",
    },
    problemSolved: {
      en: 'Provides a single public entry point, bilingual product documentation, and unified authentication flow for Fentoph services.',
      uz: "Fentoph xizmatlari uchun yagona kirish nuqtasi, ikki tilli texnik hujjatlar va markazlashgan SSO kirish oqimini taqdim etadi.",
    },
    implementedFeatures: {
      en: [
        'Fentoph ID OAuth 2.0 / OIDC single sign-on integration',
        'Bilingual (Uzbek and English) product showcase, documentation, and founder pages',
        'Express 5 API with better-sqlite3 persistence, database backup, and admin bootstrap scripts',
        'Deployed across Vercel and Wasmer Edge configurations',
      ],
      uz: [
        'Fentoph ID OAuth 2.0 / OIDC yagona kirish (SSO) integratsiyasi',
        'O‘zbek va ingliz tillarida mahsulotlar katalogi va texnik hujjatlar',
        'better-sqlite3 bazasi, zaxira nusxa va admin bootstrap skriptlariga ega Express 5 API',
        'Vercel va Wasmer Edge muhitlari uchun deploy konfiguratsiyasi',
      ],
    },
    techStack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express 5', 'SQLite'],
    platforms: ['Web'],
    version: 'v6.4.11.26',
    liveUrl: 'https://fentoph.vercel.app',
    timeline: 'Nov 2026',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: { en: 'Languages', uz: 'Dasturlash Tillari' },
    items: ['TypeScript', 'JavaScript', 'SQL', 'Kotlin', 'Swift'],
  },
  {
    id: 'frontend',
    title: { en: 'Frontend & UI', uz: 'Frontend va UI' },
    items: ['React 19', 'Next.js (App Router)', 'Vite', 'Tailwind CSS v3 / v4', 'Responsive & Accessible UI'],
  },
  {
    id: 'backend',
    title: { en: 'Backend & Databases', uz: 'Backend va Ma’lumotlar Bazasi' },
    items: ['Node.js', 'Express 5', 'PostgreSQL', 'Prisma ORM', 'Supabase (Auth, DB, Storage)', 'SQLite (better-sqlite3)', 'Zod'],
  },
  {
    id: 'security',
    title: { en: 'Security & Auth', uz: 'Xavfsizlik va Autentifikatsiya' },
    items: ['OAuth 2.0 / OIDC', 'PKCE (S256)', 'TOTP 2FA (otplib)', 'JWT (jose)', 'Role-Based Access Control', 'bcryptjs'],
  },
  {
    id: 'crossplatform',
    title: { en: 'Desktop, Mobile & Media', uz: 'Desktop, Mobil va Media' },
    items: ['Electron & electron-builder', 'Capacitor Android (.apk)', 'Linux Packaging (.deb / .AppImage)', 'TDLib (tdl)', 'FFmpeg', 'Telegram Bot API'],
  },
];
