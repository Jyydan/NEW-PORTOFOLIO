// ═══════════════════════════════════════════════════════════════════
// ═══ CLOUD DATA & UNLIMITED WEBP MEDIA ENGINE (v4) ═══
// ═══ IndexedDB Instant Cache · Per-Photo Cloud Docs · Lazy Load ═══
// ═══════════════════════════════════════════════════════════════════

const PROJECTS_DATA = [
    {
        id: 'nawaitu',
        title: 'Nawaitu.',
        category: 'app',
        period: '2025 — Aktif',
        role: 'Creator & Full-Stack Developer',
        status: 'LIVE',
        tags: ['Music', 'Streaming', 'Offline'],
        description: 'Platform streaming musik offline gratis selamanya. Dibangun di Hugging Face Spaces dengan Python, memungkinkan siapa pun menikmati musik tanpa biaya.',
        liveUrl: 'https://jaydan87-nawaitu.hf.space/',
        githubUrl: '',
        stack: 'Python · JavaScript · PHP · CSS',
        image: '',
        galleryCount: 0,
        isOriginal: true,
        order: 1
    },
    {
        id: 'anthropic-stock',
        title: 'ANTHROPIC STOCK',
        category: 'app',
        period: '2025 — Aktif',
        role: 'Founder & Full-Stack AI Builder',
        status: 'LIVE',
        tags: ['Finance', 'Stocks', 'Education'],
        description: 'Platform edukasi pasar saham Indonesia paling lengkap, dilengkapi outlook saham terkini dan analisa Bandarmology.',
        liveUrl: 'https://anthropicstock.up.railway.app/',
        githubUrl: '',
        stack: 'Full Stack Apps · AI Analytics',
        image: '',
        galleryCount: 0,
        isOriginal: true,
        order: 2
    },
    {
        id: 'yulan-collection',
        title: 'YULAN COLLECTION',
        category: 'work',
        period: '2025',
        role: 'Full-Stack Web Developer',
        status: 'LIVE',
        tags: ['E-Commerce', 'UMKM', 'Hijab Muslim'],
        description: 'Platform E-Commerce jilbab untuk UMKM di Deli Serdang. Membuktikan bahwa teknologi bukan hanya untuk korporasi besar.',
        liveUrl: 'https://jilbabyulancollection.vercel.app/',
        githubUrl: '',
        stack: 'PHP · MySQL · JavaScript · CSS',
        image: '',
        galleryCount: 0,
        isOriginal: true,
        order: 3
    },
    {
        id: 'deli-go',
        title: 'DELI-GO',
        category: 'work',
        period: '2024 — 2025',
        role: 'System Architect & Developer',
        status: 'LIVE',
        tags: ['Pemerintah', 'SPPD', 'Digitalisasi'],
        description: 'Sistem digitalisasi SPPD untuk Dinas Pendidikan Kabupaten Deli Serdang. Mengurangi birokrasi kertas dan meningkatkan efisiensi.',
        liveUrl: 'https://deligo.kesug.com/login.php',
        githubUrl: '',
        stack: 'PHP · MySQL · CSS',
        image: '',
        galleryCount: 0,
        isOriginal: true,
        order: 4
    },
    {
        id: 'cek-siplah',
        title: 'CEK SIPLAH',
        category: 'work',
        period: '2024 — 2025',
        role: 'Full-Stack Developer',
        status: 'LIVE',
        tags: ['Education', 'Monitoring', 'Transparency'],
        description: 'Aplikasi monitoring pengadaan SIPLAH pada SMPN untuk memastikan transparansi dan akuntabilitas proses pengadaan.',
        liveUrl: 'http://ceksiplah.kesug.com',
        githubUrl: '',
        stack: 'PHP · MySQL · Python · CSS',
        image: '',
        galleryCount: 0,
        isOriginal: true,
        order: 5
    }
];

const STATIC_CV_FALLBACK = 'Curiculum Vitae/CV ATS JAYYID JIDDAN BAHASA INDONESIA.pdf';

// ─── Image Processing (Auto-WebP High Clarity Compression) ───
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function compressImage(base64, maxWidth = 1400, quality = 0.82) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            let w = img.width;
            let h = img.height;
            if (w > maxWidth) {
                h = Math.round((h * maxWidth) / w);
                w = maxWidth;
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, w, h);

            // Prefer WebP (~65% smaller than JPEG with sharper UI edges)
            let out = canvas.toDataURL('image/webp', quality);
            if (!out.startsWith('data:image/webp')) {
                out = canvas.toDataURL('image/jpeg', quality);
            }
            resolve(out);
        };
        img.onerror = () => resolve(base64);
        img.src = base64;
    });
}

// Legacy alias kept for compatibility
function resizeImage(base64, maxWidth) {
    return compressImage(base64, maxWidth, 0.82);
}

// ─── IndexedDB High-Capacity Cache (Avoids 5MB localStorage Crash) ───
const IDBCache = {
    _dbPromise: null,
    _open() {
        if (this._dbPromise) return this._dbPromise;
        this._dbPromise = new Promise((resolve) => {
            if (!window.indexedDB) return resolve(null);
            const req = indexedDB.open('jj_portfolio_v4_idb', 1);
            req.onupgradeneeded = (e) => {
                const idb = e.target.result;
                if (!idb.objectStoreNames.contains('kv')) {
                    idb.createObjectStore('kv');
                }
            };
            req.onsuccess = (e) => resolve(e.target.result);
            req.onerror = () => resolve(null);
        });
        return this._dbPromise;
    },
    async get(key) {
        try {
            const idb = await this._open();
            if (!idb) return null;
            return await new Promise((resolve) => {
                const tx = idb.transaction('kv', 'readonly');
                const req = tx.objectStore('kv').get(key);
                req.onsuccess = () => resolve(req.result ?? null);
                req.onerror = () => resolve(null);
            });
        } catch {
            return null;
        }
    },
    async set(key, val) {
        try {
            const idb = await this._open();
            if (!idb) return;
            await new Promise((resolve) => {
                const tx = idb.transaction('kv', 'readwrite');
                tx.objectStore('kv').put(val, key);
                tx.oncomplete = () => resolve();
                tx.onerror = () => resolve();
            });
        } catch {
            // Never fail app flow on cache write
        }
    }
};

// ═══════════════════════════════════════════════════════════════════
// ═══ DATA MANAGER ═══
// ═══════════════════════════════════════════════════════════════════
const DataManager = {
    _projectsCache: [],
    _galleryCache: {},   // projectId -> string[]
    _settingsCache: {},
    _initialized: false,

    // Fast non-blocking bootstrap from IndexedDB / instant defaults first, then idle cloud sync
    async init(onCloudSync) {
        if (this._initialized) return;

        // 1. Read local IndexedDB cache immediately (~3ms, 0 network block!)
        const cachedProjects = await IDBCache.get('projects_list');
        const cachedSettings = await IDBCache.get('settings_profile');

        if (cachedSettings) this._settingsCache = cachedSettings;
        if (Array.isArray(cachedProjects) && cachedProjects.length > 0) {
            this._projectsCache = this._mergeAllProjects(cachedProjects);
        } else {
            this._projectsCache = this._mergeAllProjects([]);
        }
        this._initialized = true;

        // 2. Defer Firebase SDK download + Firestore sync until after initial boot paint & hero settle
        const runCloudSync = async () => {
            const updated = await this._syncFromCloud();
            if (updated && typeof onCloudSync === 'function') onCloudSync();
        };

        setTimeout(() => {
            if ('requestIdleCallback' in window) {
                requestIdleCallback(() => runCloudSync(), { timeout: 1500 });
            } else {
                runCloudSync();
            }
        }, 700);
    },

    _decodeFirestoreValue(v) {
        if (!v || typeof v !== 'object') return null;
        if ('stringValue' in v) return v.stringValue;
        if ('booleanValue' in v) return v.booleanValue;
        if ('integerValue' in v) return Number(v.integerValue);
        if ('doubleValue' in v) return Number(v.doubleValue);
        if ('nullValue' in v) return null;
        if ('timestampValue' in v) return v.timestampValue;
        if ('arrayValue' in v) return (v.arrayValue.values || []).map(item => this._decodeFirestoreValue(item));
        if ('mapValue' in v) return this._decodeFirestoreFields(v.mapValue.fields || {});
        return null;
    },

    _decodeFirestoreFields(fields = {}) {
        const out = {};
        for (const [k, v] of Object.entries(fields)) {
            out[k] = this._decodeFirestoreValue(v);
        }
        return out;
    },

    async _syncFromCloud() {
        try {
            const base = 'https://firestore.googleapis.com/v1/projects/portofolio-jayyid-jiddan/databases/(default)/documents';
            const [profileRes, projectsRes] = await Promise.all([
                fetch(`${base}/settings/profile`).then(r => r.ok ? r.json() : null).catch(() => null),
                fetch(`${base}/projects?pageSize=100`).then(r => r.ok ? r.json() : null).catch(() => null)
            ]);

            let dirty = false;
            if (profileRes && profileRes.fields) {
                const cloudSettings = this._decodeFirestoreFields(profileRes.fields);
                if ((cloudSettings.profileImage || '') !== (this._settingsCache.profileImage || '')) dirty = true;
                this._settingsCache = { ...this._settingsCache, ...cloudSettings };
                const saveProfile = () => IDBCache.set('settings_profile', this._settingsCache);
                if ('requestIdleCallback' in window) requestIdleCallback(saveProfile, { timeout: 1500 });
                else setTimeout(saveProfile, 50);
            }

            if (projectsRes && Array.isArray(projectsRes.documents) && projectsRes.documents.length) {
                const fbProjects = projectsRes.documents.map(d => ({
                    id: d.name.split('/').pop(),
                    ...this._decodeFirestoreFields(d.fields || {})
                }));
                const prevSig = this._projectsCache.map(p => `${p.id}:${p.updatedAt || ''}:${p.order || ''}:${p.image ? p.image.length : 0}`).join('|');
                this._projectsCache = this._mergeAllProjects(fbProjects);
                const nextSig = this._projectsCache.map(p => `${p.id}:${p.updatedAt || ''}:${p.order || ''}:${p.image ? p.image.length : 0}`).join('|');
                if (prevSig !== nextSig) dirty = true;

                const saveList = () => IDBCache.set('projects_list', fbProjects);
                if ('requestIdleCallback' in window) requestIdleCallback(saveList, { timeout: 1500 });
                else setTimeout(saveList, 50);
                return dirty;
            } else if (!this._projectsCache.length) {
                this._projectsCache = this._mergeAllProjects([]);
            }
        } catch (e) {
            console.warn('Cloud sync warning:', e);
            if (!this._projectsCache.length) {
                this._projectsCache = this._mergeAllProjects([]);
            }
        }
        return false;
    },

    _mergeAllProjects(fbProjects = []) {
        let legacyStored = [];
        try {
            legacyStored = JSON.parse(localStorage.getItem('portfolio_custom_projects') || '[]');
        } catch (e) { legacyStored = []; }

        let all = PROJECTS_DATA.map(p => ({ ...p }));

        // Merge legacy localStorage if any
        legacyStored.forEach(sp => {
            const idx = all.findIndex(p => p.id === sp.id);
            if (idx !== -1) {
                all[idx] = { ...all[idx], ...sp, isOriginal: true };
            } else {
                all.push({ ...sp, isOriginal: false });
            }
        });

        // Merge Cloud Firestore (Source of Truth)
        fbProjects.forEach(fp => {
            const idx = all.findIndex(p => p.id === fp.id);
            if (idx !== -1) {
                all[idx] = {
                    ...all[idx],
                    ...fp,
                    // Preserve fallback category/period/role if cloud doc predates v4
                    category: fp.category || all[idx].category || 'app',
                    period: fp.period || all[idx].period || '2025',
                    role: fp.role || all[idx].role || 'Full-Stack Developer',
                    isOriginal: all[idx].isOriginal
                };
            } else {
                all.push({
                    category: 'app',
                    period: '2026',
                    role: 'Creator & Builder',
                    ...fp,
                    isOriginal: false
                });
            }
        });

        return all
            .filter(p => !p.deleted)
            .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    },

    getProjects() {
        if (!this._initialized && !this._projectsCache.length) {
            return this._mergeAllProjects([]);
        }
        return this._projectsCache
            .filter(p => !p.deleted)
            .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    },

    // ─── Lazy-Load Gallery Images Only When Needed (Unlimited Per-Photo Docs + Legacy Support) ───
    async getProjectGallery(projectId, forceRefresh = false) {
        if (!forceRefresh && Array.isArray(this._galleryCache[projectId])) {
            return this._galleryCache[projectId];
        }

        if (!forceRefresh) {
            const idbImgs = await IDBCache.get(`gallery_${projectId}`);
            if (Array.isArray(idbImgs)) {
                this._galleryCache[projectId] = idbImgs;
                return idbImgs;
            }
        }

        if (!firebaseReady || !db) {
            await window.ensureFirebaseSDK?.();
        }
        if (!firebaseReady || !db) return [];

        let images = [];
        const proj = this._projectsCache.find(p => p.id === projectId);

        try {
            // 1. Check v4 per-photo collection (`project_media`) — supports unlimited photos without 1MB doc cap!
            const mediaSnap = await db.collection('project_media')
                .where('projectId', '==', projectId)
                .get();

            if (!mediaSnap.empty) {
                const docs = mediaSnap.docs
                    .map(d => d.data())
                    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
                images = docs.map(d => d.data).filter(Boolean);
            } else if (!proj || proj.mediaVersion !== 4) {
                // 2. Seamless backward-compatibility with legacy `project_images/{projectId}`
                const legacyDoc = await db.collection('project_images').doc(projectId).get();
                if (legacyDoc.exists) {
                    images = (legacyDoc.data().images || []).filter(Boolean);
                }
            }

            this._galleryCache[projectId] = images;
            await IDBCache.set(`gallery_${projectId}`, images);
        } catch (e) {
            console.warn('Gallery load warning:', e);
        }

        return images;
    },

    // ─── Save Project + Per-Photo Cloud Media ───
    async saveProject(data, docImages = null) {
        const hasExplicitGallery = Array.isArray(docImages);
        const projectRecord = { ...data };
        delete projectRecord.images;

        if (hasExplicitGallery) {
            projectRecord.galleryCount = docImages.length;
            projectRecord.mediaVersion = 4;
        }
        projectRecord.updatedAt = new Date().toISOString();

        // Update in-memory cache immediately
        const idx = this._projectsCache.findIndex(p => p.id === projectRecord.id);
        if (idx !== -1) {
            this._projectsCache[idx] = { ...this._projectsCache[idx], ...projectRecord };
        } else {
            this._projectsCache.push(projectRecord);
        }

        if (hasExplicitGallery) {
            this._galleryCache[projectRecord.id] = [...docImages];
            await IDBCache.set(`gallery_${projectRecord.id}`, [...docImages]);
        }

        // Persist lightweight list to IndexedDB (clean out old bloated localStorage!)
        try { localStorage.removeItem('portfolio_custom_projects'); } catch (e) {}
        await IDBCache.set('projects_list', this._projectsCache);

        if (firebaseReady && db) {
            // 1. Save metadata + compressed WebP cover image
            await db.collection('projects').doc(projectRecord.id).set(projectRecord, { merge: true });

            // 2. If gallery was edited/provided, save each photo as its own document (<150KB each, zero 1MB limit!)
            if (hasExplicitGallery) {
                const existingSnap = await db.collection('project_media')
                    .where('projectId', '==', projectRecord.id)
                    .get();

                const batchOps = [];
                // Delete stale extra photos
                existingSnap.docs.forEach(docSnap => {
                    const d = docSnap.data();
                    if ((d.index ?? 999) >= docImages.length) {
                        batchOps.push(docSnap.ref.delete());
                    }
                });

                // Write each photo in its own document
                for (let i = 0; i < docImages.length; i++) {
                    const docId = `${projectRecord.id}__img_${String(i).padStart(2, '0')}`;
                    batchOps.push(
                        db.collection('project_media').doc(docId).set({
                            projectId: projectRecord.id,
                            index: i,
                            data: docImages[i],
                            updatedAt: projectRecord.updatedAt
                        })
                    );
                }

                await Promise.all(batchOps);

                // Clean up legacy single-doc `project_images` once migrated to v4 per-photo storage
                try {
                    await db.collection('project_images').doc(projectRecord.id).delete();
                } catch (e) {}
            }
        }
    },

    async reorderProject(id, direction) {
        const list = this.getProjects();
        const idx = list.findIndex(p => p.id === id);
        if (idx === -1) return;
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= list.length) return;

        // Normalize sequential order numbers
        list.forEach((item, i) => { item.order = i + 1; });
        const temp = list[idx].order;
        list[idx].order = list[swapIdx].order;
        list[swapIdx].order = temp;

        await IDBCache.set('projects_list', this._projectsCache);
        if (firebaseReady && db) {
            await Promise.all([
                db.collection('projects').doc(list[idx].id).set({ order: list[idx].order }, { merge: true }),
                db.collection('projects').doc(list[swapIdx].id).set({ order: list[swapIdx].order }, { merge: true })
            ]);
        }
    },

    async deleteProject(id) {
        const isOrig = PROJECTS_DATA.some(p => p.id === id);
        const ci = this._projectsCache.findIndex(p => p.id === id);

        if (isOrig) {
            if (ci !== -1) this._projectsCache[ci].deleted = true;
            else this._projectsCache.push({ id, deleted: true });
        } else {
            this._projectsCache = this._projectsCache.filter(p => p.id !== id);
        }

        delete this._galleryCache[id];
        await IDBCache.set('projects_list', this._projectsCache);
        await IDBCache.set(`gallery_${id}`, null);

        if (firebaseReady && db) {
            try {
                if (isOrig) {
                    // Mark deleted:true so built-in PROJECTS_DATA item does NOT resurrect!
                    await db.collection('projects').doc(id).set({ id, deleted: true }, { merge: true });
                } else {
                    await db.collection('projects').doc(id).delete();
                }
                // Clean up associated media docs
                const mediaSnap = await db.collection('project_media').where('projectId', '==', id).get();
                await Promise.all(mediaSnap.docs.map(d => d.ref.delete()));
                await db.collection('project_images').doc(id).delete().catch(() => {});
            } catch (e) {
                console.warn('Cloud delete warning:', e);
            }
        }
    },

    // ─── Dual-Factor PIN Hash (Stored Encrypted in Cloud Settings) ───
    getPinHash() {
        return this._settingsCache.adminPinHash || localStorage.getItem('jj_admin_pin_hash_v4') || '';
    },

    async savePinHash(hashHex) {
        this._settingsCache.adminPinHash = hashHex;
        try { localStorage.setItem('jj_admin_pin_hash_v4', hashHex); } catch (e) {}
        await IDBCache.set('settings_profile', this._settingsCache);
        if (firebaseReady && db) {
            await db.collection('settings').doc('profile').set({ adminPinHash: hashHex }, { merge: true });
        }
    },

    // ─── Profile Photo ───
    getProfileImage() {
        return this._settingsCache.profileImage || '';
    },

    async saveProfileImage(imageData) {
        this._settingsCache.profileImage = imageData;
        await IDBCache.set('settings_profile', this._settingsCache);
        if (firebaseReady && db) {
            await db.collection('settings').doc('profile').set({ profileImage: imageData }, { merge: true });
        }
    },

    async deleteProfileImage() {
        this._settingsCache.profileImage = '';
        await IDBCache.set('settings_profile', this._settingsCache);
        if (firebaseReady && db) {
            await db.collection('settings').doc('profile').set({ profileImage: '' }, { merge: true });
        }
    },

    // ─── Dual-Language CV Management (Lazy-Loaded Chunks) ───
    getCVMeta(lang = 'id') {
        if (lang === 'en' && this._settingsCache.cv_en) return { ...this._settingsCache.cv_en, slot: 'en' };
        if (lang === 'id' && this._settingsCache.cv_id) return { ...this._settingsCache.cv_id, slot: 'id' };
        // Fallback across slots or legacy `cv` field
        if (this._settingsCache.cv_id) return { ...this._settingsCache.cv_id, slot: 'id' };
        if (this._settingsCache.cv) return { ...this._settingsCache.cv, slot: 'legacy' };
        if (this._settingsCache.cv_en) return { ...this._settingsCache.cv_en, slot: 'en' };
        return null;
    },

    getSpecificCVMeta(slot) {
        if (slot === 'id') return this._settingsCache.cv_id || this._settingsCache.cv || null;
        if (slot === 'en') return this._settingsCache.cv_en || null;
        return null;
    },

    async downloadCVData(lang = 'id') {
        const meta = this.getCVMeta(lang);
        if (!meta) {
            // Static file fallback bundled in repository
            return { url: STATIC_CV_FALLBACK, filename: 'CV_Jayyid_Jiddan.pdf' };
        }

        const cacheKey = `cv_blob_${meta.slot}_${meta.uploadDate || 'v1'}`;
        const cachedData = await IDBCache.get(cacheKey);
        if (cachedData) return { data: cachedData, filename: meta.filename || 'CV_Jayyid_Jiddan.pdf' };

        if (meta.data) return { data: meta.data, filename: meta.filename || 'CV_Jayyid_Jiddan.pdf' };

        if (!firebaseReady || !db) {
            await window.ensureFirebaseSDK?.();
        }
        if (firebaseReady && db) {
            const colName = meta.slot === 'en' ? 'cv_chunks_en' : (this._settingsCache.cv_id ? 'cv_chunks_id' : 'cv_chunks');
            let snap = await db.collection(colName).orderBy('index').get();
            if (snap.empty && colName !== 'cv_chunks') {
                snap = await db.collection('cv_chunks').orderBy('index').get();
            }
            if (!snap.empty) {
                let fullBase64 = '';
                snap.docs.forEach(d => { fullBase64 += d.data().data; });
                await IDBCache.set(cacheKey, fullBase64);
                return { data: fullBase64, filename: meta.filename || 'CV_Jayyid_Jiddan.pdf' };
            }
        }

        return { url: STATIC_CV_FALLBACK, filename: 'CV_Jayyid_Jiddan.pdf' };
    },

    async saveCV(file, slot = 'id') {
        if (file.size > 4 * 1024 * 1024) {
            throw new Error('Ukuran PDF maksimal 4MB.');
        }
        const base64 = await fileToBase64(file);
        const meta = {
            filename: file.name,
            size: file.size,
            uploadDate: new Date().toISOString()
        };
        const fieldName = slot === 'en' ? 'cv_en' : 'cv_id';
        const colName = slot === 'en' ? 'cv_chunks_en' : 'cv_chunks_id';

        if (firebaseReady && db) {
            const updatePayload = { [fieldName]: meta };
            if (slot === 'id') updatePayload.cv = meta; // keep legacy pointer updated
            await db.collection('settings').doc('profile').set(updatePayload, { merge: true });

            const oldChunks = await db.collection(colName).get();
            await Promise.all(oldChunks.docs.map(d => d.ref.delete()));

            const chunkSize = 750000;
            const total = Math.ceil(base64.length / chunkSize);
            for (let i = 0; i < total; i++) {
                await db.collection(colName).doc(`chunk_${i}`).set({
                    data: base64.slice(i * chunkSize, (i + 1) * chunkSize),
                    index: i,
                    total
                });
            }
        }

        this._settingsCache[fieldName] = meta;
        if (slot === 'id') this._settingsCache.cv = meta;
        await IDBCache.set('settings_profile', this._settingsCache);
        await IDBCache.set(`cv_blob_${slot}_${meta.uploadDate}`, base64);
        return meta;
    },

    async deleteCV(slot = 'id') {
        const fieldName = slot === 'en' ? 'cv_en' : 'cv_id';
        const colName = slot === 'en' ? 'cv_chunks_en' : 'cv_chunks_id';

        this._settingsCache[fieldName] = null;
        if (slot === 'id') this._settingsCache.cv = null;
        await IDBCache.set('settings_profile', this._settingsCache);

        if (firebaseReady && db) {
            const updatePayload = { [fieldName]: null };
            if (slot === 'id') updatePayload.cv = null;
            await db.collection('settings').doc('profile').set(updatePayload, { merge: true });

            const chunks = await db.collection(colName).get();
            await Promise.all(chunks.docs.map(d => d.ref.delete()));
            if (slot === 'id') {
                const legChunks = await db.collection('cv_chunks').get();
                await Promise.all(legChunks.docs.map(d => d.ref.delete()));
            }
        }
    },

    // ─── Full Backup Export / Import ───
    async exportData() {
        const projects = this.getProjects();
        const enriched = [];
        for (const p of projects) {
            const imgs = await this.getProjectGallery(p.id);
            enriched.push({ ...p, images: imgs });
        }
        const payload = {
            version: 4,
            exportDate: new Date().toISOString(),
            projects: enriched,
            profileImage: this.getProfileImage()
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `jayyid_portfolio_backup_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    },

    async importData(jsonString) {
        const parsed = JSON.parse(jsonString);
        if (Array.isArray(parsed.projects)) {
            for (const p of parsed.projects) {
                const imgs = Array.isArray(p.images) ? p.images : null;
                await this.saveProject(p, imgs);
            }
        }
        if (parsed.profileImage) {
            await this.saveProfileImage(parsed.profileImage);
        }
        return true;
    }
};

window.DataManager = DataManager;
