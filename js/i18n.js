// ═══════════════════════════════════════════════════════════════════
// ═══ BILINGUAL ENGINE (ID ⇄ EN) & AUTO-TRANSLATION HELPER ═══
// ═══════════════════════════════════════════════════════════════════

const PROJECT_I18N_FALLBACKS = {
    'nawaitu': {
        category: 'app',
        period_id: '2025 — Aktif',
        period_en: '2025 — Active',
        role_id: 'Creator & Full-Stack Developer',
        role_en: 'Creator & Full-Stack Developer',
        description_id: 'Platform streaming musik offline gratis selamanya. Dibangun di Hugging Face Spaces dengan Python, memungkinkan siapa pun menikmati musik berkualitas tanpa biaya berlangganan.',
        description_en: 'Free-forever offline-capable music streaming platform built with Python on Hugging Face Spaces — engineered so anyone can enjoy seamless music playback without subscription barriers.'
    },
    'anthropic-stock': {
        category: 'app',
        period_id: '2025 — Aktif',
        period_en: '2025 — Active',
        role_id: 'Founder & Full-Stack AI Builder',
        role_en: 'Founder & Full-Stack AI Builder',
        description_id: 'Platform edukasi dan intelijen pasar saham Indonesia terlengkap, dilengkapi outlook saham harian, riset emiten, serta analisa aliran dana Bandarmology.',
        description_en: 'Comprehensive Indonesian stock market intelligence and education platform featuring daily market outlooks, equity research, and deep Bandarmology institutional flow analysis.'
    },
    'yulan-collection': {
        category: 'work',
        period_id: '2025',
        period_en: '2025',
        role_id: 'Full-Stack Web Developer',
        role_en: 'Full-Stack Web Developer',
        description_id: 'Platform E-Commerce busana muslim & jilbab untuk UMKM di Deli Serdang. Membuktikan bahwa transformasi digital berkelas bukan hanya milik korporasi besar.',
        description_en: 'Modern modest-fashion e-commerce storefront crafted for a regional SME in Deli Serdang — proving high-craft digital commerce belongs to local businesses, not just big corporations.'
    },
    'deli-go': {
        category: 'work',
        period_id: '2024 — 2025',
        period_en: '2024 — 2025',
        role_id: 'System Architect & Developer',
        role_en: 'System Architect & Developer',
        description_id: 'Sistem digitalisasi Surat Perintah Perjalanan Dinas (SPPD) untuk Dinas Pendidikan Kabupaten Deli Serdang. Memangkas birokrasi kertas dan mempercepat alur administrasi instansi.',
        description_en: 'Official travel order (SPPD) digitization system built for the Department of Education of Deli Serdang Regency — eliminating paper bottlenecks and accelerating civil service workflows.'
    },
    'cek-siplah': {
        category: 'work',
        period_id: '2024 — 2025',
        period_en: '2024 — 2025',
        role_id: 'Full-Stack Developer',
        role_en: 'Full-Stack Developer',
        description_id: 'Aplikasi pemantauan pengadaan barang sekolah (SIPLAH) tingkat SMP Negeri untuk menjamin transparansi, ketertiban dokumen, dan akuntabilitas anggaran pendidikan.',
        description_en: 'Public school procurement monitoring platform (SIPLAH) engineered for state junior high schools to enforce budget transparency, document compliance, and auditability.'
    }
};

const UI_DICTIONARY = {
    id: {
        'meta.title': 'Jayyid Jiddan — Portofolio & Rekam Karya',
        'nav.status': 'Siap Full-Time & Proyek',
        'nav.works': 'Karya',
        'nav.about': 'Profil',
        'nav.skills': 'Keahlian',
        'nav.journey': 'Perjalanan',
        'nav.contact': 'Kontak',
        'nav.cta': 'Kolaborasi',
        'nav.admin': 'Admin Studio',
        'nav.langTooltip': 'Switch to English',

        'dock.home': 'Beranda',
        'dock.works': 'Karya',
        'dock.about': 'Profil',
        'dock.journey': 'Jejak',
        'dock.contact': 'Kontak',

        'hero.badge': 'Sarjana Ilmu Komputer · Terbuka untuk Full-Time & Kolaborasi',
        'hero.degree': 'Bachelor of Computer Science · S.Kom',
        'hero.role': 'Full-Stack Web Developer & AI Builder',
        'hero.desc': 'Merancang dan membangun produk digital nyata — dari sistem instansi pemerintahan, e-commerce UMKM, hingga platform analitik berbasis AI. Bukan sekadar menulis kode, melainkan melahirkan solusi yang bekerja di dunia nyata.',
        'hero.ctaWorks': 'Jelajahi Karya',
        'hero.ctaCV': 'Unduh CV (ID)',
        'hero.scroll': 'Gulir Eksplorasi',
        'hero.location': 'SUMATERA UTARA, ID',

        'pulse.tag': 'AKTIVITAS & KARYA HIDUP',
        'pulse.prefix': 'Fokus Terkini:',
        'pulse.cta': 'Lihat Detail',

        'about.index': '01 / PROFIL EKSEKUTIF',
        'about.title': 'Builder yang Berangkat dari Masalah Nyata.',
        'about.subtitle': 'Menggabungkan ketajaman rekayasa perangkat lunak, pengujian kualitas sistem, dan kecepatan AI modern.',
        'about.heading': 'Jayyid Jiddan, S.Kom',
        'about.p1': 'Saya lulusan <strong>S1 Ilmu Komputer</strong> dari Universitas Islam Negeri Sumatera Utara (IPK 3.52/4.00). Sejak masa perkuliahan, fokus saya bukan berhenti di teori kelas — melainkan menerjemahkan kebutuhan riil menjadi aplikasi yang langsung digunakan publik dan instansi.',
        'about.p2': 'Pengalaman magang sebagai <strong>Software Testing Intern di PT. Socfin Indonesia</strong> menempa disiplin kualitas saya: seorang builder sejati tidak hanya merakit fitur, tetapi juga memburu celah dan bug hingga sistem benar-benar tangguh.',
        'about.p3': 'Saat ini saya memadukan <strong>Full-Stack Web Engineering</strong> dengan <strong>AI-Augmented Workflow</strong> untuk membangun arsitektur produk yang cepat, presisi, dan bernilai bisnis tinggi.',
        'about.quote': 'Gelar akademik adalah fondasi — pembuktian sesungguhnya ada pada karya nyata yang hidup dan menyelesaikan masalah orang lain.',
        'about.statWorks': 'Karya & Aktivitas',
        'about.statRoles': 'Peran Profesional',
        'about.statGpa': 'IPK / 4.00',
        'about.statYears': 'Tahun Ngoding',

        'works.index': '02 / REKAM KARYA & AKTIVITAS',
        'works.title': 'Arsip Karya & Aktivitas Hidup',
        'works.subtitle': 'Ruang dokumentasi hidup dari setiap aplikasi produksi, proyek klien, riset AI, dan kegiatan profesional yang terus diperbarui.',
        'works.filterAll': 'Semua',
        'works.filterApp': 'Aplikasi & Sistem',
        'works.filterWork': 'Pekerjaan & Klien',
        'works.filterActivity': 'Kegiatan & Riset',
        'works.viewShowcase': 'Mode Sinematik',
        'works.viewArchive': 'Mode Indeks',
        'works.btnCaseStudy': 'Lihat Studi Kasus',
        'works.btnLive': 'Buka Live',
        'works.btnRepo': 'Repositori',
        'works.snapshots': 'Foto Dokumentasi',
        'works.empty': 'Belum ada karya atau kegiatan pada kategori ini.',

        'cat.app': 'Aplikasi & Sistem',
        'cat.work': 'Pekerjaan & Klien',
        'cat.activity': 'Kegiatan & Riset',

        'status.LIVE': 'AKTIF · LIVE',
        'status.ONGOING': 'SEDANG BERJALAN',
        'status.DEV': 'PENGEMBANGAN',
        'status.COMPLETED': 'SELESAI',
        'status.ARCHIVED': 'ARSIP',

        'skills.index': '03 / KAPABILITAS TEKNIS',
        'skills.title': 'Arsitektur & Persenjataan',
        'skills.subtitle': 'Ekosistem teknologi yang saya gunakan untuk merancang, menguji, dan meluncurkan produk digital end-to-end.',
        'skills.c1.title': 'Full-Stack Web Engineering',
        'skills.c1.desc': 'Membangun aplikasi web responsif, sistem informasi instansi, dan arsitektur database relasional maupun cloud.',
        'skills.c2.title': 'AI-Augmented & Cloud Ops',
        'skills.c2.desc': 'Akselerasi siklus pengembangan, otomasi cerdas, dan deployment produksi lintas infrastruktur cloud modern.',
        'skills.c3.title': 'UI/UX & Product Craft',
        'skills.c3.desc': 'Merancang antarmuka berkelas dengan hierarki tipografi tajam, mikro-interaksi halus, dan orientasi mobile-first.',
        'skills.c4.title': 'QA, Operations & Leadership',
        'skills.c4.desc': 'Pengujian perangkat lunak sistematis, manajemen vendor pengadaan SIPLAH, instruktur koding, dan kolaborasi lintas tim.',

        'journey.index': '04 / JEJAK KARIER & AKADEMIK',
        'journey.title': 'Pengalaman & Fondasi Ilmu',
        'journey.subtitle': 'Rekam perjalanan kewirausahaan teknologi, pengujian perangkat lunak korporasi, dan latar belakang akademik.',
        'journey.expHeading': 'Pengalaman Profesional',
        'journey.eduHeading': 'Kualifikasi Akademik',

        'exp.1.date': '2021 — Sekarang',
        'exp.1.title': 'Owner & SIPLAH Procurement Vendor',
        'exp.1.company': 'UMIJIDDAN ELEKTRONIK',
        'exp.1.loc': 'Deli Serdang, Sumatera Utara',
        'exp.1.desc': 'Mendirikan dan memimpin operasional vendor pengadaan SIPLAH di sektor elektronik pendidikan, mengelola rantai pasok, kepatuhan dokumen negara, dan layanan institusi sekolah sejak masa awal kuliah.',

        'exp.2.date': 'Nov — Des 2023',
        'exp.2.title': 'Software Testing Intern',
        'exp.2.company': 'PT. SOCFIN INDONESIA (Socfindo)',
        'exp.2.loc': 'Kota Medan, Sumatera Utara',
        'exp.2.desc': 'Melaksanakan pengujian menyeluruh pada aplikasi internal perusahaan multinasional perkebunan, mengidentifikasi bug kritis, menyusun laporan skenario uji, dan berkolaborasi langsung dengan tim developer.',

        'exp.3.date': 'Des 2021 — Nov 2022',
        'exp.3.title': 'Programming Instructor',
        'exp.3.company': 'HAXORS PROGRAMMING CLUB',
        'exp.3.loc': 'UIN Sumatera Utara',
        'exp.3.desc': 'Membimbing mahasiswa dalam fundamental pemrograman, arsitektur web & aplikasi, serta sesi bedah algoritma dan problem solving teknis.',

        'edu.badge': 'SARJANA KOMPUTER (S.KOM)',
        'edu.school': 'Universitas Islam Negeri Sumatera Utara',
        'edu.major': 'S1 Ilmu Komputer — Fakultas Sains dan Teknologi',
        'edu.year': '2021 — 2026',
        'edu.gpaLabel': 'INDEKS PRESTASI KUMULATIF / 4.00',
        'edu.note': 'Fokus pada rekayasa perangkat lunak terapan, sistem informasi, dan pengembangan solusi digital berbasis AI.',

        'contact.index': '05 / KONEKSI & KOLABORASI',
        'contact.title': 'Mari Bangun Sesuatu yang Berkelas.',
        'contact.subtitle': 'Terbuka untuk posisi Full-Time (On-Site maupun Remote), proyek pengembangan sistem, serta kolaborasi strategis.',
        'contact.infoTitle': 'Saluran Komunikasi Langsung',
        'contact.infoDesc': 'Hubungi saya kapan saja melalui email, WhatsApp, atau formulir pesan instan di samping. Respons cepat untuk tawaran kerja dan proyek serius.',
        'contact.emailLabel': 'Email Resmi',
        'contact.waLabel': 'WhatsApp Langsung',
        'contact.locLabel': 'Domisili',
        'contact.locValue': 'Deli Serdang, Sumatera Utara, Indonesia',
        'contact.copy': 'Salin',
        'contact.chat': 'Kirim Chat',
        'contact.formName': 'Nama Lengkap',
        'contact.formNamePh': 'Masukkan nama Anda',
        'contact.formEmail': 'Alamat Email',
        'contact.formEmailPh': 'nama@perusahaan.com',
        'contact.formMsg': 'Detail Pesan / Proyek',
        'contact.formMsgPh': 'Ceritakan kebutuhan tim, tawaran posisi, atau ide proyek Anda...',
        'contact.submit': 'Kirim Pesan Sekarang',
        'contact.sending': 'Mengirim Pesan...',
        'contact.sent': 'Pesan terkirim! Terima kasih, saya akan segera membalas.',
        'contact.error': 'Gagal mengirim otomatis. Silakan klik tombol WhatsApp.',

        'fs.back': 'Tutup',
        'fs.overview': 'Ringkasan & Konteks',
        'fs.meta': 'Spesifikasi & Detail',
        'fs.category': 'Kategori',
        'fs.period': 'Periode',
        'fs.role': 'Peran',
        'fs.stack': 'Teknologi & Instrumen',
        'fs.gallery': 'Galeri Dokumentasi',
        'fs.galleryHint': 'Ketuk foto untuk memperbesar layar penuh',
        'fs.loadingGallery': 'Memuat foto dokumentasi resolusi tinggi...',
        'fs.noGallery': 'Tidak ada foto dokumentasi tambahan.',

        'footer.rights': 'Seluruh Hak Cipta Dilindungi.',
        'footer.crafted': 'Dirancang & Dikembangkan oleh Jayyid Jiddan, S.Kom · Sumatera Utara, Indonesia',
        'toast.copied': 'Disalin ke papan klip',
        'toast.cvDownloading': 'Mengunduh Curriculum Vitae...',
        'toast.cvMissing': 'CV belum tersedia. Unggah melalui Admin Studio.'
    },

    en: {
        'meta.title': 'Jayyid Jiddan — Living Portfolio & Selected Works',
        'nav.status': 'Open for Full-Time & Projects',
        'nav.works': 'Works',
        'nav.about': 'Profile',
        'nav.skills': 'Capabilities',
        'nav.journey': 'Journey',
        'nav.contact': 'Connect',
        'nav.cta': "Let's Talk",
        'nav.admin': 'Admin Studio',
        'nav.langTooltip': 'Ganti ke Bahasa Indonesia',

        'dock.home': 'Home',
        'dock.works': 'Works',
        'dock.about': 'Profile',
        'dock.journey': 'Journey',
        'dock.contact': 'Connect',

        'hero.badge': 'Computer Science Graduate · Open for Full-Time & Projects',
        'hero.degree': 'Bachelor of Computer Science · S.Kom',
        'hero.role': 'Full-Stack Web Developer & AI Builder',
        'hero.desc': 'Designing and engineering real-world digital products — from e-government systems and regional SME commerce to AI-powered market analytics. Beyond writing code, I build resilient software that ships and scales.',
        'hero.ctaWorks': 'Explore Works',
        'hero.ctaCV': 'Download CV (EN)',
        'hero.scroll': 'Scroll to Explore',
        'hero.location': 'NORTH SUMATRA, ID',

        'pulse.tag': 'LIVE WORK & ACTIVITY',
        'pulse.prefix': 'Latest Focus:',
        'pulse.cta': 'Inspect',

        'about.index': '01 / EXECUTIVE PROFILE',
        'about.title': 'A Builder Driven by Real-World Problems.',
        'about.subtitle': 'Combining full-stack software engineering, rigorous quality assurance, and modern AI velocity.',
        'about.heading': 'Jayyid Jiddan, S.Kom',
        'about.p1': 'I hold a <strong>Bachelor of Computer Science</strong> from the State Islamic University of North Sumatra (GPA 3.52/4.00). Throughout my academic journey, I looked beyond classroom theory — shipping production software actively used by institutions, businesses, and public users.',
        'about.p2': 'My experience as a <strong>Software Testing Intern at PT. Socfin Indonesia</strong> sharpened my engineering discipline: great builders do not merely assemble features — they stress-test edge cases until systems perform reliably.',
        'about.p3': 'Today, I pair <strong>Full-Stack Web Engineering</strong> with <strong>AI-Augmented Workflows</strong> to architect fast, maintainable, high-craft digital products.',
        'about.quote': 'A degree is only the starting line — true credibility lives in shipped work that solves real problems.',
        'about.statWorks': 'Works & Activities',
        'about.statRoles': 'Industry Roles',
        'about.statGpa': 'GPA / 4.00',
        'about.statYears': 'Years Coding',

        'works.index': '02 / SELECTED WORKS & ACTIVITY LOG',
        'works.title': 'Living Works & Activity Hub',
        'works.subtitle': 'A continuously updated chronicle of production web apps, client systems, AI experiments, and ongoing professional activities.',
        'works.filterAll': 'All Entries',
        'works.filterApp': 'Apps & Systems',
        'works.filterWork': 'Client & Work',
        'works.filterActivity': 'Activities & R&D',
        'works.viewShowcase': 'Editorial View',
        'works.viewArchive': 'Index View',
        'works.btnCaseStudy': 'Open Case Study',
        'works.btnLive': 'Launch Live',
        'works.btnRepo': 'Repository',
        'works.snapshots': 'Documentation Photos',
        'works.empty': 'No works or activities recorded in this category yet.',

        'cat.app': 'App & System',
        'cat.work': 'Client & Work',
        'cat.activity': 'Activity & R&D',

        'status.LIVE': 'LIVE IN PROD',
        'status.ONGOING': 'IN PROGRESS',
        'status.DEV': 'IN DEVELOPMENT',
        'status.COMPLETED': 'COMPLETED',
        'status.ARCHIVED': 'ARCHIVED',

        'skills.index': '03 / TECHNICAL CAPABILITIES',
        'skills.title': 'Engineering Stack & Craft',
        'skills.subtitle': 'The core technologies and workflows I rely on to design, test, and deploy end-to-end digital products.',
        'skills.c1.title': 'Full-Stack Web Engineering',
        'skills.c1.desc': 'Building responsive web applications, institutional platforms, and clean relational or serverless data layers.',
        'skills.c2.title': 'AI-Augmented & Cloud Ops',
        'skills.c2.desc': 'Accelerating delivery cycles, intelligent automation, and production deployments across modern cloud runtimes.',
        'skills.c3.title': 'UI/UX & Product Craft',
        'skills.c3.desc': 'Crafting refined interfaces with editorial typography, tactile micro-interactions, and mobile-first precision.',
        'skills.c4.title': 'QA, Operations & Leadership',
        'skills.c4.desc': 'Systematic software QA, public procurement vendor operations (SIPLAH), technical mentoring, and team execution.',

        'journey.index': '04 / CAREER & ACADEMIC TRACK',
        'journey.title': 'Experience & Foundation',
        'journey.subtitle': 'A track record spanning tech entrepreneurship, enterprise software quality assurance, and computer science.',
        'journey.expHeading': 'Professional Experience',
        'journey.eduHeading': 'Academic Qualification',

        'exp.1.date': '2021 — Present',
        'exp.1.title': 'Owner & SIPLAH Procurement Vendor',
        'exp.1.company': 'UMIJIDDAN ELEKTRONIK',
        'exp.1.loc': 'Deli Serdang, North Sumatra',
        'exp.1.desc': 'Founded and operated an official SIPLAH educational electronics vendor since freshman year — managing supply chains, regulatory documentation, and institutional fulfillment.',

        'exp.2.date': 'Nov — Dec 2023',
        'exp.2.title': 'Software Testing Intern',
        'exp.2.company': 'PT. SOCFIN INDONESIA (Socfindo)',
        'exp.2.loc': 'Medan, North Sumatra',
        'exp.2.desc': 'Executed systematic quality assurance on internal enterprise applications, isolating critical bugs, authoring test reports, and collaborating closely with core developers.',

        'exp.3.date': 'Dec 2021 — Nov 2022',
        'exp.3.title': 'Programming Instructor',
        'exp.3.company': 'HAXORS PROGRAMMING CLUB',
        'exp.3.loc': 'State Islamic University of North Sumatra',
        'exp.3.desc': 'Mentored university peers in programming fundamentals, web/app architecture, collaborative debugging, and algorithmic problem solving.',

        'edu.badge': 'BACHELOR OF COMPUTER SCIENCE',
        'edu.school': 'State Islamic University of North Sumatra (UINSU)',
        'edu.major': 'B.Sc. in Computer Science — Faculty of Science & Technology',
        'edu.year': '2021 — 2026',
        'edu.gpaLabel': 'CUMULATIVE GPA / 4.00',
        'edu.note': 'Focused on applied software engineering, information systems, and AI-driven digital product development.',

        'contact.index': '05 / CONNECT & COLLABORATE',
        'contact.title': "Let's Build Something Remarkable.",
        'contact.subtitle': 'Available for Full-Time roles (On-Site or Remote), custom software projects, and strategic collaborations.',
        'contact.infoTitle': 'Direct Channels',
        'contact.infoDesc': 'Reach out directly via email, WhatsApp, or the instant message form. Prompt response for recruitment and project inquiries.',
        'contact.emailLabel': 'Direct Email',
        'contact.waLabel': 'WhatsApp Instant',
        'contact.locLabel': 'Base Location',
        'contact.locValue': 'Deli Serdang, North Sumatra, Indonesia',
        'contact.copy': 'Copy',
        'contact.chat': 'Open Chat',
        'contact.formName': 'Your Name',
        'contact.formNamePh': 'Enter your full name',
        'contact.formEmail': 'Email Address',
        'contact.formEmailPh': 'name@company.com',
        'contact.formMsg': 'Project or Role Details',
        'contact.formMsgPh': 'Tell me about the opportunity, project scope, or timeline...',
        'contact.submit': 'Send Message',
        'contact.sending': 'Sending...',
        'contact.sent': 'Message delivered! Thank you — I will get back to you shortly.',
        'contact.error': 'Delivery failed. Please reach out directly via WhatsApp.',

        'fs.back': 'Close',
        'fs.overview': 'Overview & Context',
        'fs.meta': 'Specifications',
        'fs.category': 'Category',
        'fs.period': 'Timeline',
        'fs.role': 'Role',
        'fs.stack': 'Tech & Instruments',
        'fs.gallery': 'Documentation Gallery',
        'fs.galleryHint': 'Tap any snapshot to inspect in fullscreen zoom',
        'fs.loadingGallery': 'Loading high-resolution documentation...',
        'fs.noGallery': 'No additional documentation snapshots attached.',

        'footer.rights': 'All Rights Reserved.',
        'footer.crafted': 'Designed & Engineered by Jayyid Jiddan, S.Kom · North Sumatra, Indonesia',
        'toast.copied': 'Copied to clipboard',
        'toast.cvDownloading': 'Downloading Curriculum Vitae...',
        'toast.cvMissing': 'CV not uploaded yet. Add it via Admin Studio.'
    }
};

const I18n = {
    lang: 'id',
    _listeners: [],

    init() {
        const params = new URLSearchParams(window.location.search);
        const urlLang = (params.get('lang') || '').toLowerCase();
        const saved = localStorage.getItem('jj_portfolio_lang');
        if (urlLang === 'en' || urlLang === 'id') {
            this.lang = urlLang;
            localStorage.setItem('jj_portfolio_lang', urlLang);
        } else if (saved === 'en' || saved === 'id') {
            this.lang = saved;
        } else {
            this.lang = 'id';
        }
        this.apply(false);
    },

    t(key) {
        return UI_DICTIONARY[this.lang]?.[key] ?? UI_DICTIONARY.id[key] ?? key;
    },

    setLang(nextLang, animate = true) {
        if (nextLang !== 'id' && nextLang !== 'en') return;
        if (this.lang === nextLang && animate) return;
        this.lang = nextLang;
        try { localStorage.setItem('jj_portfolio_lang', nextLang); } catch (e) {}

        // Update ?lang= param cleanly if already present in URL
        const url = new URL(window.location.href);
        if (url.searchParams.has('lang')) {
            url.searchParams.set('lang', nextLang);
            window.history.replaceState({}, '', url.toString());
        }

        if (animate) {
            document.body.classList.add('is-switching-lang');
            setTimeout(() => {
                this.apply(true);
                requestAnimationFrame(() => {
                    document.body.classList.remove('is-switching-lang');
                });
            }, 160);
        } else {
            this.apply(false);
        }
    },

    toggle() {
        this.setLang(this.lang === 'id' ? 'en' : 'id', true);
    },

    apply(isSwitch = false) {
        document.documentElement.lang = this.lang;
        document.title = this.t('meta.title');

        // Translate text nodes
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const val = this.t(key);
            if (val !== undefined) el.textContent = val;
        });

        // Translate rich HTML nodes (bold tags, etc.)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            const val = this.t(key);
            if (val !== undefined) el.innerHTML = val;
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const val = this.t(key);
            if (val !== undefined) el.setAttribute('placeholder', val);
        });

        // Update all language switch pills (desktop + mobile)
        document.querySelectorAll('.lang-switch').forEach(sw => {
            sw.setAttribute('data-active-lang', this.lang);
            sw.setAttribute('title', this.t('nav.langTooltip'));
            sw.querySelectorAll('[data-lang-opt]').forEach(opt => {
                opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === this.lang);
            });
        });

        this._listeners.forEach(fn => {
            try { fn(this.lang, isSwitch); } catch (e) { console.error(e); }
        });
    },

    onChange(fn) {
        this._listeners.push(fn);
    },

    // Resolve localized fields for a project/activity item
    localizeProject(proj) {
        const fb = PROJECT_I18N_FALLBACKS[proj.id] || {};
        const isEn = this.lang === 'en';

        const descId = proj.description_id || proj.description || fb.description_id || '';
        const descEn = proj.description_en || fb.description_en || descId;

        const periodId = proj.period || fb.period_id || '2026';
        const periodEn = proj.period_en || (proj.period ? proj.period.replace(/Aktif/gi, 'Active').replace(/Sekarang/gi, 'Present') : (fb.period_en || '2026'));

        const roleId = proj.role || fb.role_id || 'Full-Stack Builder';
        const roleEn = proj.role_en || proj.role || fb.role_en || 'Full-Stack Builder';

        const category = proj.category || fb.category || 'app';

        return {
            ...proj,
            resolvedCategory: category,
            resolvedCategoryLabel: this.t(`cat.${category}`),
            resolvedStatusLabel: this.t(`status.${proj.status || 'LIVE'}`),
            resolvedDescription: isEn ? descEn : descId,
            resolvedPeriod: isEn ? periodEn : periodId,
            resolvedRole: isEn ? roleEn : roleId
        };
    },

    // 1-Click Auto-Translate helper for Admin Creator Studio (ID -> EN or EN -> ID)
    async autoTranslate(text, sourceLang = 'id', targetLang = 'en') {
        if (!text || !text.trim()) return '';
        const clean = text.trim();
        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(clean)}`;
            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data?.[0])) {
                    return data[0].map(part => part[0]).join('');
                }
            }
        } catch (e) {
            // Fallback to MyMemory free CORS API
        }
        try {
            const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean.slice(0, 490))}&langpair=${sourceLang}|${targetLang}`;
            const res2 = await fetch(mmUrl);
            if (res2.ok) {
                const data2 = await res2.json();
                if (data2?.responseData?.translatedText) {
                    return data2.responseData.translatedText;
                }
            }
        } catch (e) {}
        throw new Error('Translation service unreachable');
    }
};

window.I18n = I18n;
