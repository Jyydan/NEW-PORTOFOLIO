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
        role_id: 'Founder & AI Builder',
        role_en: 'Founder & AI Builder',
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
        'nav.works': 'Karya',
        'nav.about': 'Profil',
        'nav.skills': 'Keahlian',
        'nav.journey': 'Perjalanan',
        'nav.contact': 'Kontak',
        'nav.cta': 'Kolaborasi',
        'nav.langTooltip': 'Switch to English',

        'dock.home': 'Beranda',
        'dock.works': 'Karya',
        'dock.about': 'Profil',
        'dock.journey': 'Jejak',
        'dock.contact': 'Kontak',

        'hero.badge': 'SARJANA ILMU KOMPUTER  //  SIAP FULL-TIME & KOLABORASI',
        'hero.degree': 'BACHELOR OF COMPUTER SCIENCE · S.KOM',
        'hero.role': 'Web Developer & AI Builder',
        'hero.desc': 'Merancang dan membangun produk digital nyata — Bukan sekadar menulis kode, melainkan melahirkan solusi yang bekerja di dunia nyata. — Panggil saya <strong class="text-accent">Builder</strong>',
        'hero.ctaWorks': 'Jelajahi Karya',
        'hero.ctaCV': 'Unduh CV (ID)',
        'hero.scroll': 'Gulir Eksplorasi',
        'hero.location': 'SUMATERA UTARA, ID',

        'about.index': '01 / PROFIL EKSEKUTIF',
        'about.title': 'Builder yang Berangkat dari Masalah Nyata.',
        'about.subtitle': 'Menggabungkan ketajaman rekayasa perangkat lunak, pengujian kualitas sistem, dan kecepatan AI modern.',
        'about.heading': 'Jayyid Jiddan, S.Kom',
        'about.p1': 'Saya lulusan <strong>S1 Ilmu Komputer</strong> dari Universitas Islam Negeri Sumatera Utara (IPK 3.52/4.00). Sejak masa perkuliahan, fokus saya bukan berhenti di teori kelas — melainkan menerjemahkan kebutuhan riil menjadi aplikasi yang langsung digunakan publik dan instansi.',
        'about.p2': 'Pengalaman magang sebagai <strong>Software Testing Intern di PT. Socfin Indonesia</strong> menempa disiplin kualitas saya: seorang builder sejati tidak hanya merakit fitur, tetapi juga memburu celah dan bug hingga sistem benar-benar tangguh.',
        'about.p3': 'Sejak 2025, saya mendirikan <strong>Anthropic Stock</strong> sebagai komunitas saham sekaligus berperan aktif sebagai mentor dan edukator saham Indonesia dengan capaian <strong>200 murid hingga 2026</strong>, yang didukung tiga aplikasi utama sebagai ekosistem Anthropic Stock, Sebagai berikut :',
        'about.tool1Title': 'News Realtime',
        'about.tool1Tag': '24/7 LIVE',
        'about.tool1Desc': 'Pembaruan berita pasar saham dan aksi korporasi secara realtime setiap saat.',
        'about.tool2Title': 'Market Realtime',
        'about.tool2Tag': 'DATA & KALKULATOR',
        'about.tool2Desc': 'Pantauan harga komoditas, indeks Wall Street & Regional (acuan aliran dana asing), valas USD/IDR, Bitcoin, ETF, serta kalkulator saham.',
        'about.tool3Title': 'VIP Member',
        'about.tool3Tag': 'KOMUNITAS',
        'about.tool3Desc': 'Pusat informasi sekaligus wadah pertemuan lanjutan bagi murid untuk belajar dan membangun relasi.',
        'about.quote': 'Gelar akademik adalah fondasi — pembuktian sesungguhnya ada pada karya nyata yang hidup dan menyelesaikan masalah orang lain.',
        'about.statWorks': 'Karya & Aktivitas',
        'about.statGpa': 'IPK / 4.00',
        'about.statYears': 'Tahun Ngoding',

        'works.index': '02 / REKAM KARYA & AKTIVITAS',
        'works.title': 'Arsip Karya & Aktivitas Hidup',
        'works.subtitle': 'Ruang dokumentasi hidup dari setiap aplikasi produksi, proyek klien, riset AI, dan kegiatan profesional yang terus diperbarui.',
        'works.viewShowcase': 'Mode Sinematik',
        'works.viewArchive': 'Mode Indeks',
        'works.btnCaseStudy': 'Lihat Studi Kasus',
        'works.btnLive': 'Buka Live',
        'works.btnRepo': 'Repositori',
        'works.snapshots': 'Foto Dokumentasi',
        'works.empty': 'Belum ada karya atau kegiatan yang ditambahkan.',

        'cat.app': 'Aplikasi & Sistem',
        'cat.work': 'Pekerjaan & Klien',
        'cat.activity': 'Kegiatan & Riset',

        'status.LIVE': 'AKTIF · LIVE',
        'status.ONGOING': 'SEDANG BERJALAN',
        'status.DEV': 'PENGEMBANGAN',
        'status.COMPLETED': 'SELESAI',
        'status.ARCHIVED': 'ARSIP',

        'skills.index': '03 / ARSENAL',
        'skills.title': 'Arsenal Teknologi',
        'skills.subtitle': 'Tools dan skills yang saya gunakan untuk membangun masa depan digital.',
        'skills.g1.title': 'Languages & Web',
        'skills.g2.title': 'AI & Tools',
        'skills.g3.title': 'Productivity',
        'skills.g4.title': 'Design',
        'skills.g5.title': 'Soft Skills',
        'skills.tag.digitalDesign': 'Desain Digital',

        'journey.index': '04 / JOURNEY',
        'journey.title': 'Perjalanan',
        'journey.subtitle': 'Setiap langkah membentuk siapa saya hari ini.',

        'exp.1.date': '2025 - Sekarang',
        'exp.1.title': 'Mentor & Edukator Saham',
        'exp.1.company': 'ANTHROPIC STOCK',
        'exp.1.loc': 'Deli Serdang, Sumatera Utara',
        'exp.1.desc': '"Mendirikan sekaligus merancang sistem edukasi pasar saham Anthropic Stock dari nol. Hingga saat ini, saya masih aktif menjadi mentor dan edukator dengan membimbing 200 murid melalui kurikulum analisis pasar terstruktur serta pendampingan praktis langsung agar lebih percaya diri, disiplin, dan mandiri dalam membaca peluang saham."',

        'exp.2.date': '2021 - Present',
        'exp.2.title': 'Owner & SIPLAH Vendor',
        'exp.2.company': 'UMIJIDDAN ELEKTRONIK',
        'exp.2.loc': 'Deli Serdang, Sumatera Utara',
        'exp.2.desc': '"Mendirikan dan mengelola vendor SIPLAH di bidang elektronik. Membuktikan jiwa entrepreneurship sejak awal kuliah."',

        'exp.3.date': 'Nov - Dec 2023',
        'exp.3.title': 'Software Testing Intern',
        'exp.3.company': 'PT. SOCFIN INDONESIA',
        'exp.3.loc': 'Kota Medan, Sumatera Utara',
        'exp.3.desc': '"Testing aplikasi internal perusahaan, identifikasi bug & error, koordinasi dengan tim developer untuk optimalisasi sistem."',

        'exp.4.date': 'Dec 2021 - Nov 2022',
        'exp.4.title': 'Programming Instructor',
        'exp.4.company': 'HAXORS',
        'exp.4.loc': 'UIN Sumatera Utara',
        'exp.4.desc': '"Mengajar pemrograman, mendiskusikan pengembangan web & app, serta berkolaborasi dalam debugging dan problem solving."',

        'edu.index': 'ACADEMIC // EDUCATION',
        'edu.title': 'Education',
        'edu.subtitle': 'Menurut saya ilmu itu menentukan seberapa layak kita untuk berbicara.',
        'edu.badge': 'Pendidikan Terakhir',
        'edu.school': 'Universitas Islam Negeri Sumatera Utara',
        'edu.major': 'S1 Ilmu Komputer',
        'edu.year': '2021 - 2026',
        'edu.gpaLabel': 'GPA / 4.00',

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
        'contact.consoleBadge': 'SIAP MERESPONS',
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

        'toast.copied': 'Disalin ke papan klip',
        'toast.cvDownloading': 'Mengunduh Curriculum Vitae...',
        'toast.cvMissing': 'CV belum tersedia.'
    },

    en: {
        'meta.title': 'Jayyid Jiddan — Living Portfolio & Selected Works',
        'nav.works': 'Works',
        'nav.about': 'Profile',
        'nav.skills': 'Capabilities',
        'nav.journey': 'Journey',
        'nav.contact': 'Connect',
        'nav.cta': "Let's Talk",
        'nav.langTooltip': 'Ganti ke Bahasa Indonesia',

        'dock.home': 'Home',
        'dock.works': 'Works',
        'dock.about': 'Profile',
        'dock.journey': 'Journey',
        'dock.contact': 'Connect',

        'hero.badge': 'COMPUTER SCIENCE GRADUATE  //  OPEN FOR FULL-TIME & COLLABORATION',
        'hero.degree': 'BACHELOR OF COMPUTER SCIENCE · S.KOM',
        'hero.role': 'Web Developer & AI Builder',
        'hero.desc': 'Designing and building real-world digital products — Not just writing code, but crafting solutions that work in the real world. — Call me a <strong class="text-accent">Builder</strong>',
        'hero.ctaWorks': 'Explore Works',
        'hero.ctaCV': 'Download CV (EN)',
        'hero.scroll': 'Scroll to Explore',
        'hero.location': 'NORTH SUMATRA, ID',

        'about.index': '01 / EXECUTIVE PROFILE',
        'about.title': 'A Builder Driven by Real-World Problems.',
        'about.subtitle': 'Combining full-stack software engineering, rigorous quality assurance, and modern AI velocity.',
        'about.heading': 'Jayyid Jiddan, S.Kom',
        'about.p1': 'I hold a <strong>Bachelor of Computer Science</strong> from the State Islamic University of North Sumatra (GPA 3.52/4.00). Throughout my academic journey, I looked beyond classroom theory — shipping production software actively used by institutions, businesses, and public users.',
        'about.p2': 'My experience as a <strong>Software Testing Intern at PT. Socfin Indonesia</strong> sharpened my engineering discipline: great builders do not merely assemble features — they stress-test edge cases until systems perform reliably.',
        'about.p3': 'Since 2025, I founded <strong>Anthropic Stock</strong> as a stock community while actively serving as an Indonesian stock mentor and educator (guiding <strong>200 students through 2026</strong>), supported by three core applications as the Anthropic Stock ecosystem:',
        'about.tool1Title': 'News Realtime',
        'about.tool1Tag': '24/7 LIVE',
        'about.tool1Desc': 'Continuous 24/7 real-time updates on stock market news and corporate actions.',
        'about.tool2Title': 'Market Realtime',
        'about.tool2Tag': 'DATA & CALC',
        'about.tool2Desc': 'Tracking commodities, Wall Street & Regional indices (foreign fund flows), USD/IDR forex, Bitcoin, ETFs, plus a stock calculator.',
        'about.tool3Title': 'VIP Member',
        'about.tool3Tag': 'COMMUNITY',
        'about.tool3Desc': 'Central information hub and collaborative forum for students to learn further and build lasting networks.',
        'about.quote': 'A degree is only the starting line — true credibility lives in shipped work that solves real problems.',
        'about.statWorks': 'Works & Activities',
        'about.statGpa': 'GPA / 4.00',
        'about.statYears': 'Years Coding',

        'works.index': '02 / SELECTED WORKS & ACTIVITY LOG',
        'works.title': 'Living Works & Activity Hub',
        'works.subtitle': 'A continuously updated chronicle of production web apps, client systems, AI experiments, and ongoing professional activities.',
        'works.viewShowcase': 'Editorial View',
        'works.viewArchive': 'Index View',
        'works.btnCaseStudy': 'Open Case Study',
        'works.btnLive': 'Launch Live',
        'works.btnRepo': 'Repository',
        'works.snapshots': 'Documentation Photos',
        'works.empty': 'No works or activities recorded yet.',

        'cat.app': 'App & System',
        'cat.work': 'Client & Work',
        'cat.activity': 'Activity & R&D',

        'status.LIVE': 'LIVE IN PROD',
        'status.ONGOING': 'IN PROGRESS',
        'status.DEV': 'IN DEVELOPMENT',
        'status.COMPLETED': 'COMPLETED',
        'status.ARCHIVED': 'ARCHIVED',

        'skills.index': '03 / ARSENAL',
        'skills.title': 'Tech Arsenal',
        'skills.subtitle': 'Tools and skills I use to build the digital future.',
        'skills.g1.title': 'Languages & Web',
        'skills.g2.title': 'AI & Tools',
        'skills.g3.title': 'Productivity',
        'skills.g4.title': 'Design',
        'skills.g5.title': 'Soft Skills',
        'skills.tag.digitalDesign': 'Digital Design',

        'journey.index': '04 / JOURNEY',
        'journey.title': 'Journey',
        'journey.subtitle': 'Every step shaped who I am today.',

        'exp.1.date': '2025 - Present',
        'exp.1.title': 'Stock Market Mentor & Educator',
        'exp.1.company': 'ANTHROPIC STOCK',
        'exp.1.loc': 'Deli Serdang, North Sumatra',
        'exp.1.desc': '"Founded and built the Anthropic Stock trading education system from scratch. To date, I remain actively working as a mentor and educator guiding 200 students through a structured market-analysis curriculum and hands-on mentorship to become more confident, disciplined, and independent in reading market opportunities."',

        'exp.2.date': '2021 - Present',
        'exp.2.title': 'Owner & SIPLAH Vendor',
        'exp.2.company': 'UMIJIDDAN ELEKTRONIK',
        'exp.2.loc': 'Deli Serdang, North Sumatra',
        'exp.2.desc': '"Founded and managed an electronics SIPLAH vendor. Proving an entrepreneurial spirit since early college."',

        'exp.3.date': 'Nov - Dec 2023',
        'exp.3.title': 'Software Testing Intern',
        'exp.3.company': 'PT. SOCFIN INDONESIA',
        'exp.3.loc': 'Medan, North Sumatra',
        'exp.3.desc': '"Testing internal company applications, identifying bugs & errors, and coordinating with the developer team to optimize systems."',

        'exp.4.date': 'Dec 2021 - Nov 2022',
        'exp.4.title': 'Programming Instructor',
        'exp.4.company': 'HAXORS',
        'exp.4.loc': 'UIN North Sumatra',
        'exp.4.desc': '"Teaching programming, discussing web & app development, and collaborating on debugging and problem solving."',

        'edu.index': 'ACADEMIC // EDUCATION',
        'edu.title': 'Education',
        'edu.subtitle': 'I believe knowledge defines how worthy our voice is when we speak.',
        'edu.badge': 'Latest Education',
        'edu.school': 'State Islamic University of North Sumatra',
        'edu.major': 'Bachelor of Computer Science (S1)',
        'edu.year': '2021 - 2026',
        'edu.gpaLabel': 'GPA / 4.00',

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
        'contact.consoleBadge': 'READY TO RESPOND',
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

        'toast.copied': 'Copied to clipboard',
        'toast.cvDownloading': 'Downloading Curriculum Vitae...',
        'toast.cvMissing': 'CV not uploaded yet.'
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
        const metaTitle = this.t('meta.title');
        if (document.title !== metaTitle) document.title = metaTitle;

        // Skip touching ~95 text nodes on cold Indonesian boot (HTML is already natively in ID!)
        if (isSwitch || this.lang !== 'id') {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                const val = this.t(key);
                if (val !== undefined && el.textContent !== val) el.textContent = val;
            });

            document.querySelectorAll('[data-i18n-html]').forEach(el => {
                const key = el.getAttribute('data-i18n-html');
                const val = this.t(key);
                if (val !== undefined && el.innerHTML !== val) el.innerHTML = val;
            });

            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                const val = this.t(key);
                if (val !== undefined && el.getAttribute('placeholder') !== val) el.setAttribute('placeholder', val);
            });
        }

        document.querySelectorAll('.jp-lang-switch').forEach(sw => {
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

    localizeProject(proj) {
        const fb = PROJECT_I18N_FALLBACKS[proj.id] || {};
        const isEn = this.lang === 'en';

        const descId = proj.description_id || proj.description || fb.description_id || '';
        const descEn = proj.description_en || fb.description_en || descId;

        const periodId = proj.period || fb.period_id || '2026';
        const periodEn = proj.period_en || (proj.period ? proj.period.replace(/Aktif/gi, 'Active').replace(/Sekarang/gi, 'Present') : (fb.period_en || '2026'));

        const roleId = proj.role || fb.role_id || 'Web Developer & AI Builder';
        const roleEn = proj.role_en || proj.role || fb.role_en || 'Web Developer & AI Builder';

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
        } catch (e) {}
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
