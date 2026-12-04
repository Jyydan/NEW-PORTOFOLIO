// ═══════════════════════════════════════════════════════════════════
// ═══ STEALTH DUAL-FACTOR GATE & ADMIN PANEL (v4.2) ═══
// ═══ Gate 1: Salted SHA-256 Key · Gate 2: 6-Digit ATM PIN Pad ═══
// ═══════════════════════════════════════════════════════════════════

const ADMIN_SALT = 'jj_studio_v4_salt::';
const ADMIN_HASH_HEX = 'acbff7cc81e1cf0ab86e5bcc8d66ae059d4ec9c3ae711330f19c175b46137736';
const PIN_SALT = 'jj_pin_v4_salt::';

async function sha256Hex(input) {
    const enc = new TextEncoder().encode(input);
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

class AdminPanel {
    constructor() {
        this.isAuthenticated = sessionStorage.getItem('portfolio_admin_2fa_v4') === '1';
        this.step1Passed = false;
        this.pinMode = 'verify'; // 'verify' | 'setup_new' | 'setup_confirm'
        this.pinBuffer = '';
        this.pendingPin = '';
        this.failedAttempts = 0;
        this.lockedUntil = 0;

        this.currentImageBase64 = '';
        this.currentDocImages = [];
        this.galleryLoadedForForm = false;

        this.initDOM();
        this.bindEvents();
        this.syncAuthUI();
    }

    initDOM() {
        this.overlay = document.getElementById('admin-overlay');
        this.panelBox = document.getElementById('admin-panel-box');
        this.headerTitle = document.getElementById('admin-header-title');
        this.stealthCode = document.getElementById('stealth-gate-code');

        this.loginScreen = document.getElementById('admin-login');
        this.step1Box = document.getElementById('auth-step-1');
        this.step2Box = document.getElementById('auth-step-2');
        this.pinStepLabel = document.getElementById('pin-step-label');
        this.pinDots = document.querySelectorAll('#atm-pin-dots span');
        this.keypad = document.getElementById('atm-keypad');

        this.dashboard = document.getElementById('admin-dashboard');
        this.passwordInput = document.getElementById('admin-password');
        this.loginBtn = document.getElementById('admin-login-btn');
        this.loginError = document.getElementById('admin-login-error');
        this.closeBtn = document.getElementById('admin-close');
        this.resetPinBtn = document.getElementById('admin-reset-pin-btn');

        this.tabBtns = document.querySelectorAll('.admin-tab');
        this.tabContents = document.querySelectorAll('.admin-tab-content');

        this.projectList = document.getElementById('admin-project-list');
        this.addBtn = document.getElementById('admin-add-btn');

        this.formOverlay = document.getElementById('admin-form-overlay');
        this.form = document.getElementById('admin-form');
        this.formClose = document.getElementById('admin-form-close');
        this.formCancel = document.getElementById('admin-form-cancel');
        this.formSave = document.getElementById('admin-form-save');
        this.formTitle = document.getElementById('admin-form-title');
        this.autoTranslateBtn = document.getElementById('btn-auto-translate');

        this.imageZone = document.getElementById('project-image-zone');
        this.imageInput = document.getElementById('project-image-input');
        this.imagePreview = document.getElementById('project-image-preview');

        this.multiImageZone = document.getElementById('multi-image-zone');
        this.multiImageInput = document.getElementById('multi-image-input');
        this.multiImagePreview = document.getElementById('multi-image-preview');
        this.multiImageHint = document.getElementById('multi-image-hint');

        this.profileUpload = document.getElementById('admin-profile-upload');
        this.profileInput = document.getElementById('profile-file-input');
        this.profileChangeBtn = document.getElementById('profile-change-btn');
        this.profileDeleteBtn = document.getElementById('profile-delete-btn');

        this.exportBtn = document.getElementById('admin-export-btn');
        this.importBtn = document.getElementById('admin-import-btn');
        this.importInput = document.getElementById('import-file-input');
    }

    bindEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
                e.preventDefault();
                this.open();
                return;
            }
            if (e.key === 'Escape') {
                if (this.formOverlay?.classList.contains('active')) this.closeForm();
                else if (this.overlay?.classList.contains('active')) this.close();
                return;
            }
            // Physical keyboard support for ATM PIN Keypad when Step 2 is visible
            if (this.overlay?.classList.contains('active') && !this.isAuthenticated && this.step1Passed) {
                if (/^[0-9]$/.test(e.key)) {
                    e.preventDefault();
                    this.handlePinDigit(e.key);
                } else if (e.key === 'Backspace') {
                    e.preventDefault();
                    this.handlePinBackspace();
                }
            }
        });

        const checkHash = () => {
            if (window.location.hash.toLowerCase() === '#admin') {
                this.open();
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        };
        window.addEventListener('hashchange', checkHash);
        checkHash();

        this.closeBtn?.addEventListener('click', () => this.close());
        this.loginBtn?.addEventListener('click', () => this.verifyStep1());
        this.passwordInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.verifyStep1();
        });

        // ATM Numeric Keypad Binding
        this.keypad?.querySelectorAll('.atm-key').forEach(key => {
            key.addEventListener('click', () => {
                const digit = key.getAttribute('data-digit');
                const action = key.getAttribute('data-action');
                if (digit !== null) this.handlePinDigit(digit);
                else if (action === 'clear') this.clearPinBuffer();
                else if (action === 'back') this.handlePinBackspace();
            });
        });

        // Change 6-Digit PIN inside Security Tab
        this.resetPinBtn?.addEventListener('click', () => {
            this.isAuthenticated = false;
            this.step1Passed = true;
            this.pinMode = 'setup_new';
            this.pendingPin = '';
            this.clearPinBuffer();
            this.syncAuthUI();
        });

        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });

        this.addBtn?.addEventListener('click', () => this.openForm(null));
        this.formClose?.addEventListener('click', () => this.closeForm());
        this.formCancel?.addEventListener('click', (e) => { e.preventDefault(); this.closeForm(); });
        this.formSave?.addEventListener('click', (e) => { e.preventDefault(); this.saveProjectForm(); });

        // 1-Click Auto-Translate ID -> EN
        this.autoTranslateBtn?.addEventListener('click', async () => {
            const srcEl = document.getElementById('form-description');
            const dstEl = document.getElementById('form-description-en');
            const text = srcEl?.value?.trim() || '';
            if (!text) {
                this.showToast('Isi deskripsi Bahasa Indonesia terlebih dahulu.');
                srcEl?.focus();
                return;
            }
            const labelSpan = this.autoTranslateBtn.querySelector('span');
            const origText = labelSpan.textContent;
            this.autoTranslateBtn.disabled = true;
            labelSpan.textContent = 'Menerjemahkan...';
            try {
                const translated = await I18n.autoTranslate(text, 'id', 'en');
                if (dstEl && translated) {
                    dstEl.value = translated;
                    this.showToast('Terjemahan Inggris otomatis terisi ✓');
                }
            } catch {
                this.showToast('Gagal menerjemahkan otomatis. Silakan ketik manual.');
            } finally {
                this.autoTranslateBtn.disabled = false;
                labelSpan.textContent = origText;
            }
        });

        this.bindDropZone(this.imageZone, this.imageInput, (files) => {
            if (files.length) this.handleMainImage(files[0]);
        });
        this.bindDropZone(this.multiImageZone, this.multiImageInput, (files) => {
            if (files.length) this.handleMultiImages(files);
        });

        this.profileUpload?.addEventListener('click', () => this.profileInput?.click());
        this.profileChangeBtn?.addEventListener('click', () => this.profileInput?.click());
        this.profileInput?.addEventListener('change', (e) => {
            if (e.target.files.length) this.handleProfileUpload(e.target.files[0]);
        });
        this.profileDeleteBtn?.addEventListener('click', () => this.deleteProfile());

        ['id', 'en'].forEach(slot => {
            const zone = document.getElementById(`cv-zone-${slot}`);
            const input = document.getElementById(`cv-input-${slot}`);
            this.bindDropZone(zone, input, (files) => {
                if (files.length) this.handleCVUpload(files[0], slot);
            });
        });

        this.exportBtn?.addEventListener('click', async () => {
            this.showToast('Menyiapkan file backup lengkap...');
            await DataManager.exportData();
            this.showToast('Backup JSON berhasil diunduh ✓');
        });
        this.importBtn?.addEventListener('click', () => this.importInput?.click());
        this.importInput?.addEventListener('change', (e) => {
            if (!e.target.files.length) return;
            const reader = new FileReader();
            reader.onload = async (ev) => {
                try {
                    await DataManager.importData(ev.target.result);
                    this.renderProjectList();
                    this.updateProfilePreview();
                    this.renderDualCVInfo();
                    window.renderProjects?.();
                    window.renderProfileImage?.();
                    this.showToast('Data berhasil dipulihkan & disinkronkan ✓');
                } catch {
                    alert('Format JSON tidak valid.');
                }
            };
            reader.readAsText(e.target.files[0]);
        });
    }

    bindDropZone(zone, input, onFiles) {
        if (!zone || !input) return;
        zone.addEventListener('click', () => input.click());
        zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('dragover'); });
        zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('dragover');
            if (e.dataTransfer?.files?.length) onFiles(e.dataTransfer.files);
        });
        input.addEventListener('change', (e) => {
            if (e.target.files?.length) onFiles(e.target.files);
        });
    }

    // ─── Stealth Dual-Factor Auth Flow ───
    isCooldownLocked() {
        if (Date.now() < this.lockedUntil) {
            const sec = Math.ceil((this.lockedUntil - Date.now()) / 1000);
            this.showError(`LOCKED · WAIT ${sec}S`);
            return true;
        }
        return false;
    }

    recordFailure(msg = 'ACCESS DENIED') {
        this.failedAttempts++;
        if (this.failedAttempts >= 4) {
            this.lockedUntil = Date.now() + 30000;
            this.failedAttempts = 0;
            this.showError('LOCKED · WAIT 30S');
        } else {
            this.showError(msg);
        }
        this.loginScreen?.animate(
            [
                { transform: 'translateX(0)' },
                { transform: 'translateX(-8px)' },
                { transform: 'translateX(8px)' },
                { transform: 'translateX(-4px)' },
                { transform: 'translateX(0)' }
            ],
            { duration: 300 }
        );
    }

    showError(msg) {
        if (!this.loginError) return;
        this.loginError.textContent = msg;
        this.loginError.style.display = 'block';
    }

    hideError() {
        if (this.loginError) this.loginError.style.display = 'none';
    }

    open() {
        if (!this.overlay) return;
        if (!this.isAuthenticated) {
            this.step1Passed = false;
            this.clearPinBuffer();
            this.hideError();
        }
        this.overlay.classList.add('active');
        this.overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        window.__setAmbientPaused?.(true);
        this.syncAuthUI();
        if (typeof window.ensureFirebaseSDK === 'function' && !firebaseReady) {
            window.ensureFirebaseSDK().then(() => this.updateFirebaseStatus()).catch(() => {});
        }
    }

    close() {
        if (!this.overlay) return;
        this.overlay.classList.remove('active');
        this.overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        window.__setAmbientPaused?.(false);
    }

    syncAuthUI() {
        if (this.isAuthenticated) {
            this.panelBox?.classList.remove('is-locked');
            if (this.headerTitle) this.headerTitle.style.display = 'flex';
            if (this.stealthCode) this.stealthCode.style.display = 'none';
            if (this.loginScreen) this.loginScreen.style.display = 'none';
            if (this.dashboard) this.dashboard.style.display = 'block';
            this.renderProjectList();
        } else {
            this.panelBox?.classList.add('is-locked');
            if (this.headerTitle) this.headerTitle.style.display = 'none';
            if (this.stealthCode) this.stealthCode.style.display = 'inline';
            if (this.loginScreen) this.loginScreen.style.display = 'block';
            if (this.dashboard) this.dashboard.style.display = 'none';

            if (!this.step1Passed) {
                if (this.step1Box) this.step1Box.style.display = 'block';
                if (this.step2Box) this.step2Box.style.display = 'none';
                if (this.passwordInput) {
                    this.passwordInput.value = '';
                    setTimeout(() => this.passwordInput.focus(), 80);
                }
            } else {
                if (this.step1Box) this.step1Box.style.display = 'none';
                if (this.step2Box) this.step2Box.style.display = 'block';
                this.updatePinLabel();
                this.renderPinDots();
            }
        }
    }

    async verifyStep1() {
        if (this.isCooldownLocked()) return;
        const val = this.passwordInput?.value || '';
        const digest = await sha256Hex(ADMIN_SALT + val);
        if (digest !== ADMIN_HASH_HEX) {
            if (this.passwordInput) {
                this.passwordInput.value = '';
                this.passwordInput.focus();
            }
            this.recordFailure('ACCESS DENIED');
            return;
        }

        // Step 1 Passed -> Move to Gate 2 (6-Digit ATM PIN)
        this.hideError();
        this.step1Passed = true;
        this.clearPinBuffer();

        // Ensure latest cloud settings are checked for existing PIN hash
        if (firebaseReady && db && !DataManager.getPinHash()) {
            try {
                const doc = await db.collection('settings').doc('profile').get();
                if (doc.exists && doc.data().adminPinHash) {
                    DataManager._settingsCache.adminPinHash = doc.data().adminPinHash;
                }
            } catch (e) {}
        }

        this.pinMode = DataManager.getPinHash() ? 'verify' : 'setup_new';
        this.syncAuthUI();
    }

    updatePinLabel() {
        if (!this.pinStepLabel) return;
        if (this.pinMode === 'setup_new') {
            this.pinStepLabel.textContent = 'SET NEW 6-DIGIT PIN';
        } else if (this.pinMode === 'setup_confirm') {
            this.pinStepLabel.textContent = 'CONFIRM 6-DIGIT PIN';
        } else {
            this.pinStepLabel.textContent = 'STEP 02 / 02 · PIN';
        }
    }

    renderPinDots() {
        this.pinDots.forEach((dot, idx) => {
            dot.classList.toggle('filled', idx < this.pinBuffer.length);
        });
    }

    clearPinBuffer() {
        this.pinBuffer = '';
        this.renderPinDots();
    }

    handlePinBackspace() {
        if (this.pinBuffer.length > 0) {
            this.pinBuffer = this.pinBuffer.slice(0, -1);
            this.renderPinDots();
        }
    }

    async handlePinDigit(digit) {
        if (this.isCooldownLocked()) return;
        if (this.pinBuffer.length >= 6) return;
        this.hideError();
        this.pinBuffer += digit;
        this.renderPinDots();

        if (this.pinBuffer.length === 6) {
            const entered = this.pinBuffer;
            setTimeout(() => this.evaluatePin(entered), 120);
        }
    }

    async evaluatePin(pin) {
        if (this.pinMode === 'setup_new') {
            this.pendingPin = pin;
            this.pinMode = 'setup_confirm';
            this.clearPinBuffer();
            this.updatePinLabel();
            return;
        }

        if (this.pinMode === 'setup_confirm') {
            if (pin !== this.pendingPin) {
                this.pendingPin = '';
                this.pinMode = 'setup_new';
                this.clearPinBuffer();
                this.updatePinLabel();
                this.showError('PIN MISMATCH · SET AGAIN');
                return;
            }
            const pinHash = await sha256Hex(PIN_SALT + pin);
            await DataManager.savePinHash(pinHash);
            this.completeUnlock('6-Digit PIN Disimpan ✓');
            return;
        }

        // Standard Gate 2 Verification
        const expectedHash = DataManager.getPinHash();
        const enteredHash = await sha256Hex(PIN_SALT + pin);
        if (enteredHash === expectedHash) {
            this.completeUnlock('Access Granted ✓');
        } else {
            this.clearPinBuffer();
            this.recordFailure('INVALID PIN');
        }
    }

    completeUnlock(toastMsg) {
        this.isAuthenticated = true;
        this.failedAttempts = 0;
        this.clearPinBuffer();
        this.hideError();
        sessionStorage.setItem('portfolio_admin_2fa_v4', '1');
        this.syncAuthUI();
        if (toastMsg) this.showToast(toastMsg);
    }

    switchTab(tabId) {
        this.tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabId));
        this.tabContents.forEach(c => { c.style.display = c.id === `tab-${tabId}` ? 'block' : 'none'; });
        if (tabId === 'cv') this.renderDualCVInfo();
        if (tabId === 'profile') this.updateProfilePreview();
        if (tabId === 'data') this.updateFirebaseStatus();
    }

    // ─── Project & Activity List ───
    renderProjectList() {
        if (!this.projectList) return;
        const projects = DataManager.getProjects();

        if (!projects.length) {
            this.projectList.innerHTML = `<div class="admin-empty"><p>Belum ada karya atau kegiatan.</p></div>`;
            return;
        }

        this.projectList.innerHTML = projects.map((p, idx) => {
            const loc = I18n.localizeProject(p);
            const thumb = p.image
                ? `<img src="${p.image}" alt="">`
                : `<span class="admin-thumb-fallback">${p.title.slice(0, 2).toUpperCase()}</span>`;

            return `
            <div class="admin-project-item">
                <div class="admin-order-btns">
                    <button type="button" class="order-btn" data-dir="up" data-id="${p.id}" ${idx === 0 ? 'disabled' : ''} title="Move Up">↑</button>
                    <button type="button" class="order-btn" data-dir="down" data-id="${p.id}" ${idx === projects.length - 1 ? 'disabled' : ''} title="Move Down">↓</button>
                </div>
                <div class="admin-project-thumb">${thumb}</div>
                <div class="admin-project-info">
                    <h4>
                        ${p.title}
                        <span class="admin-badge">${loc.resolvedCategoryLabel}</span>
                        <span class="admin-badge admin-badge-info">${p.status || 'LIVE'}</span>
                    </h4>
                    <p>${loc.resolvedPeriod} · ${(p.description || '').slice(0, 90)}${(p.description || '').length > 90 ? '...' : ''}</p>
                </div>
                <div class="admin-project-actions">
                    <button type="button" class="admin-icon-btn edit-btn" data-id="${p.id}" title="Edit">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                    </button>
                    <button type="button" class="admin-icon-btn delete delete-btn" data-id="${p.id}" title="Hapus">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </button>
                </div>
            </div>`;
        }).join('');

        this.projectList.querySelectorAll('.order-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                await DataManager.reorderProject(btn.dataset.id, btn.dataset.dir);
                this.renderProjectList();
                window.renderProjects?.();
            });
        });

        this.projectList.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const proj = projects.find(x => x.id === btn.dataset.id);
                if (proj) this.openForm(proj);
            });
        });

        this.projectList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                if (confirm('Hapus karya/kegiatan ini secara permanen dari portofolio?')) {
                    await DataManager.deleteProject(btn.dataset.id);
                    this.renderProjectList();
                    window.renderProjects?.();
                    this.showToast('Entri berhasil dihapus');
                }
            });
        });
    }

    // ─── Add / Edit Form ───
    async openForm(project = null) {
        if (!this.formOverlay) return;
        this.form.reset();
        this.currentImageBase64 = '';
        this.currentDocImages = [];
        this.galleryLoadedForForm = false;

        this.imagePreview.style.display = 'none';
        this.imagePreview.innerHTML = '';
        this.imageZone.style.display = 'flex';
        this.renderMultiImagePreview();

        if (project) {
            const loc = I18n.localizeProject(project);
            const fb = PROJECT_I18N_FALLBACKS[project.id] || {};
            this.formTitle.textContent = 'Edit Karya / Kegiatan';
            document.getElementById('form-project-id').value = project.id;
            document.getElementById('form-title').value = project.title || '';
            document.getElementById('form-category').value = loc.resolvedCategory || 'app';
            document.getElementById('form-status').value = project.status || 'LIVE';
            document.getElementById('form-period').value = project.period || fb.period_id || '2026';
            document.getElementById('form-role').value = project.role || fb.role_id || 'Web Developer & AI Builder';
            document.getElementById('form-stack').value = project.stack || '';
            document.getElementById('form-tags').value = (project.tags || []).join(', ');
            document.getElementById('form-description').value = project.description_id || project.description || '';
            document.getElementById('form-description-en').value = project.description_en || fb.description_en || '';
            document.getElementById('form-live-url').value = project.liveUrl || '';
            document.getElementById('form-github-url').value = project.githubUrl || '';

            if (project.image) {
                this.currentImageBase64 = project.image;
                this.setPreviewImage(project.image);
            }

            this.formOverlay.classList.add('active');
            this.formOverlay.setAttribute('aria-hidden', 'false');

            if (this.multiImageHint) this.multiImageHint.textContent = 'Memuat foto dokumentasi dari Cloud...';
            const imgs = await DataManager.getProjectGallery(project.id);
            this.currentDocImages = [...imgs];
            this.galleryLoadedForForm = true;
            this.renderMultiImagePreview();
        } else {
            this.formTitle.textContent = 'Tambah Karya / Kegiatan Baru';
            document.getElementById('form-project-id').value = '';
            document.getElementById('form-period').value = new Date().toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
            document.getElementById('form-role').value = 'Web Developer & AI Builder';
            this.galleryLoadedForForm = true;
            this.formOverlay.classList.add('active');
            this.formOverlay.setAttribute('aria-hidden', 'false');
        }
    }

    closeForm() {
        this.formOverlay?.classList.remove('active');
        this.formOverlay?.setAttribute('aria-hidden', 'true');
    }

    async saveProjectForm() {
        const title = document.getElementById('form-title').value.trim();
        if (!title) {
            alert('Judul karya / kegiatan wajib diisi!');
            return;
        }

        const isNew = !document.getElementById('form-project-id').value;
        const id = document.getElementById('form-project-id').value || `work_${Date.now()}`;
        const existingList = DataManager.getProjects();
        const existing = existingList.find(p => p.id === id) || {};

        const tagsRaw = document.getElementById('form-tags').value;
        const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim()).filter(Boolean) : [];

        const descId = document.getElementById('form-description').value.trim();
        let descEn = document.getElementById('form-description-en').value.trim();

        this.formSave.disabled = true;
        const origLabel = this.formSave.textContent;
        this.formSave.textContent = 'Menyimpan ke Cloud...';

        try {
            if (descId && !descEn) {
                try {
                    descEn = await I18n.autoTranslate(descId, 'id', 'en');
                } catch {
                    descEn = descId;
                }
            }

            let order = existing.order;
            if (isNew) {
                const minOrder = existingList.reduce((min, p) => Math.min(min, p.order ?? 1), 1);
                order = minOrder - 1;
            }

            const projectData = {
                id,
                title,
                category: document.getElementById('form-category').value,
                status: document.getElementById('form-status').value,
                period: document.getElementById('form-period').value.trim() || '2026',
                role: document.getElementById('form-role').value.trim() || 'Web Developer & AI Builder',
                stack: document.getElementById('form-stack').value.trim(),
                tags,
                description: descId,
                description_id: descId,
                description_en: descEn,
                liveUrl: document.getElementById('form-live-url').value.trim(),
                githubUrl: document.getElementById('form-github-url').value.trim(),
                image: this.currentImageBase64,
                order: order ?? Date.now(),
                isOriginal: existing.isOriginal || false,
                deleted: false
            };

            const galleryToSave = this.galleryLoadedForForm ? this.currentDocImages : null;
            await DataManager.saveProject(projectData, galleryToSave);

            this.closeForm();
            this.renderProjectList();
            window.renderProjects?.();
            this.showToast('Tersimpan permanen di Cloud ✓');
        } catch (e) {
            console.error('Save error:', e);
            alert('Gagal menyimpan ke Cloud: ' + e.message);
        } finally {
            this.formSave.disabled = false;
            this.formSave.textContent = origLabel;
        }
    }

    async handleMainImage(file) {
        if (!file.type.startsWith('image/')) { alert('Pilih file gambar (JPG/PNG/WebP).'); return; }
        if (file.size > 8 * 1024 * 1024) { alert('Ukuran gambar mentah maksimal 8MB.'); return; }
        const raw = await fileToBase64(file);
        const webp = await compressImage(raw, 1280, 0.82);
        this.currentImageBase64 = webp;
        this.setPreviewImage(webp);
    }

    setPreviewImage(base64) {
        this.imageZone.style.display = 'none';
        this.imagePreview.innerHTML = `
            <img src="${base64}" alt="Cover Preview">
            <button type="button" class="image-preview-remove" onclick="adminPanel.removePreviewImage(event)" title="Hapus Gambar">✕</button>`;
        this.imagePreview.style.display = 'block';
    }

    removePreviewImage(e) {
        e?.preventDefault();
        this.currentImageBase64 = '';
        this.imagePreview.style.display = 'none';
        this.imagePreview.innerHTML = '';
        this.imageZone.style.display = 'flex';
        if (this.imageInput) this.imageInput.value = '';
    }

    async handleMultiImages(files) {
        const maxPhotos = 20;
        const remaining = maxPhotos - this.currentDocImages.length;
        if (remaining <= 0) {
            alert(`Maksimal ${maxPhotos} foto dokumentasi per karya.`);
            return;
        }

        const list = Array.from(files).slice(0, remaining);
        if (this.multiImageHint) this.multiImageHint.textContent = `Mengompres ${list.length} foto ke WebP...`;

        for (const file of list) {
            if (!file.type.startsWith('image/')) continue;
            if (file.size > 10 * 1024 * 1024) continue;
            try {
                const raw = await fileToBase64(file);
                const webp = await compressImage(raw, 1500, 0.82);
                this.currentDocImages.push(webp);
            } catch (err) {
                console.error(err);
            }
        }

        this.galleryLoadedForForm = true;
        this.renderMultiImagePreview();
        if (this.multiImageInput) this.multiImageInput.value = '';
    }

    renderMultiImagePreview() {
        if (!this.multiImagePreview) return;
        if (this.multiImageHint) {
            this.multiImageHint.textContent = `${this.currentDocImages.length}/20 foto · Otomatis WebP & bebas batas 1MB`;
        }
        if (!this.currentDocImages.length) {
            this.multiImagePreview.innerHTML = '';
            return;
        }
        this.multiImagePreview.innerHTML = this.currentDocImages.map((img, i) => `
            <div class="multi-image-item">
                <img src="${img}" alt="Foto ${i + 1}">
                <button type="button" class="multi-image-remove" onclick="adminPanel.removeDocImage(${i}, event)" title="Hapus">✕</button>
            </div>
        `).join('');
    }

    removeDocImage(index, e) {
        e?.preventDefault();
        e?.stopPropagation();
        this.currentDocImages.splice(index, 1);
        this.galleryLoadedForForm = true;
        this.renderMultiImagePreview();
    }

    async handleProfileUpload(file) {
        if (!file.type.startsWith('image/')) { alert('Pilih file gambar.'); return; }
        const raw = await fileToBase64(file);
        const webp = await compressImage(raw, 720, 0.85);
        await DataManager.saveProfileImage(webp);
        this.updateProfilePreview();
        window.renderProfileImage?.();
        this.showToast('Foto profil diperbarui ✓');
    }

    async deleteProfile() {
        if (!confirm('Reset ke foto profil bawaan?')) return;
        await DataManager.deleteProfileImage();
        this.updateProfilePreview();
        window.renderProfileImage?.();
        this.showToast('Foto profil direset');
    }

    updateProfilePreview() {
        if (!this.profileUpload) return;
        const img = DataManager.getProfileImage();
        if (img) {
            this.profileUpload.innerHTML = `<img src="${img}" alt="Profile">`;
            if (this.profileDeleteBtn) this.profileDeleteBtn.style.display = 'inline-flex';
        } else {
            this.profileUpload.innerHTML = `<img src="images/profile/Jaydan.png" alt="Default Profile">`;
            if (this.profileDeleteBtn) this.profileDeleteBtn.style.display = 'none';
        }
    }

    async handleCVUpload(file, slot = 'id') {
        if (file.type !== 'application/pdf') { alert('File CV harus berformat PDF.'); return; }
        this.showToast(`Mengunggah CV (${slot.toUpperCase()})...`);
        try {
            await DataManager.saveCV(file, slot);
            this.renderDualCVInfo();
            this.showToast(`CV (${slot.toUpperCase()}) berhasil disimpan ✓`);
        } catch (err) {
            alert(err.message || 'Gagal mengunggah CV.');
        }
    }

    renderDualCVInfo() {
        ['id', 'en'].forEach(slot => {
            const box = document.getElementById(`cv-info-${slot}`);
            if (!box) return;
            const meta = DataManager.getSpecificCVMeta(slot);
            if (meta) {
                const kb = meta.size ? `${(meta.size / 1024).toFixed(0)} KB · ` : '';
                const dateStr = meta.uploadDate
                    ? new Date(meta.uploadDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                    : 'Tersimpan';
                box.innerHTML = `
                    <div class="cv-file-card">
                        <div class="cv-file-info">
                            <div class="cv-name">${meta.filename || `CV_${slot.toUpperCase()}.pdf`}</div>
                            <div class="cv-date">${kb}${dateStr}</div>
                        </div>
                        <div class="cv-file-actions">
                            <button type="button" class="admin-btn" onclick="adminPanel.previewCV('${slot}')">Lihat</button>
                            <button type="button" class="admin-btn admin-btn-danger" onclick="adminPanel.deleteCV('${slot}')">Hapus</button>
                        </div>
                    </div>`;
            } else {
                const fallbackNote = slot === 'id'
                    ? 'Menggunakan CV bawaan repositori (siap diunduh).'
                    : 'Belum diunggah (otomatis fallback ke CV Indonesia).';
                box.innerHTML = `<div class="cv-empty-state"><p>${fallbackNote}</p></div>`;
            }
        });
    }

    async previewCV(slot) {
        const cv = await DataManager.downloadCVData(slot);
        if (cv && (cv.data || cv.url)) {
            window.open(cv.data || cv.url, '_blank');
        }
    }

    async deleteCV(slot) {
        if (!confirm(`Hapus CV versi ${slot.toUpperCase()} dari Cloud?`)) return;
        await DataManager.deleteCV(slot);
        this.renderDualCVInfo();
        this.showToast(`CV (${slot.toUpperCase()}) dihapus`);
    }

    updateFirebaseStatus() {
        const el = document.getElementById('firebase-status');
        if (!el) return;
        if (firebaseReady) {
            el.innerHTML = '<span class="status-dot status-online"></span><span>Cloud Database Aktif &amp; Terhubung (Always-On)</span>';
        } else {
            el.innerHTML = '<span class="status-dot status-offline"></span><span>Mode Offline — Menggunakan Penyimpanan Lokal</span>';
        }
    }

    showToast(msg) {
        window.showToast?.(msg);
    }
}

window.ensureAdminPanel = function() {
    if (!window.adminPanel) {
        window.adminPanel = new AdminPanel();
    }
    return window.adminPanel;
};

window.openAdminGate = function() {
    window.ensureAdminPanel()?.open();
};

window.addEventListener('DOMContentLoaded', () => {
    if (window.location.hash.toLowerCase() === '#admin') {
        window.openAdminGate();
        return;
    }
    window.addEventListener('keydown', (e) => {
        if (window.adminPanel) return;
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
            e.preventDefault();
            window.openAdminGate();
        }
    });
    window.addEventListener('hashchange', () => {
        if (window.adminPanel) return;
        if (window.location.hash.toLowerCase() === '#admin') {
            window.openAdminGate();
        }
    });
});
