// ═══════════════════════════════════════════════
// ═══ FIREBASE & EMAILJS CONFIGURATION ═══
// ═══════════════════════════════════════════════
//
// FIREBASE SETUP:
// 1. Buka https://console.firebase.google.com/
// 2. Buat project baru (atau gunakan yang sudah ada)
// 3. Buka Project Settings > General > Your apps > Web app (</> icon)
// 4. Register app, lalu copy firebaseConfig ke bawah
// 5. Buka Firestore Database > Create database > Start in test mode
// 6. Buka Storage > Get started > Start in test mode
// 7. Ganti semua 'YOUR_...' di bawah dengan config Anda
//
// EMAILJS SETUP:
// 1. Buka https://www.emailjs.com/ > Sign Up (gratis)
// 2. Email Services > Add New Service > Gmail > Connect
// 3. Email Templates > Create New Template
//    - Subject: "Pesan Portfolio dari {{from_name}}"
//    - Content: "Nama: {{from_name}}\nEmail: {{from_email}}\n\n{{message}}"
// 4. Account > API Keys > Copy Public Key
// 5. Ganti semua 'YOUR_...' di bawah

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyArf6nF46CmEQHIEEWGW7244vwGHbp37Tk",
    authDomain: "portofolio-jayyid-jiddan.firebaseapp.com",
    databaseURL: "https://portofolio-jayyid-jiddan-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "portofolio-jayyid-jiddan",
    storageBucket: "portofolio-jayyid-jiddan.firebasestorage.app",
    messagingSenderId: "40523417316",
    appId: "1:40523417316:web:2501bcb3d2e8a2d02f8ef1",
    measurementId: "G-2MSKZZ6MHB"
};

const EMAILJS_CONFIG = {
    serviceId: 'service_l1shjzr',
    templateId: 'template_seiwf5n',
    publicKey: 'TEGwiH6g9sSukEBtM'
};

// ═══ Non-Blocking On-Demand Cloud SDK Loaders ═══
let db = null;
let firebaseReady = false;
let _firebaseLoadPromise = null;
let emailjsReady = false;
let _emailjsLoadPromise = null;

function _loadExternalScript(src) {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
            if (existing.dataset.loaded === '1') return resolve();
            existing.addEventListener('load', () => resolve(), { once: true });
            existing.addEventListener('error', reject, { once: true });
            return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => {
            s.dataset.loaded = '1';
            resolve();
        };
        s.onerror = reject;
        document.head.appendChild(s);
    });
}

function _initFirebaseInstance() {
    if (firebaseReady && db) return true;
    try {
        if (typeof firebase !== 'undefined' && FIREBASE_CONFIG.apiKey !== 'YOUR_API_KEY') {
            if (!firebase.apps || !firebase.apps.length) {
                firebase.initializeApp(FIREBASE_CONFIG);
            }
            db = firebase.firestore();
            firebaseReady = true;
            return true;
        }
    } catch (e) {
        console.error('Firebase init error:', e);
    }
    return false;
}

window.ensureFirebaseSDK = function() {
    if (firebaseReady && db) return Promise.resolve(true);
    if (_firebaseLoadPromise) return _firebaseLoadPromise;

    _firebaseLoadPromise = (async () => {
        try {
            if (typeof firebase === 'undefined') {
                await _loadExternalScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
            }
            if (!firebase?.firestore) {
                await _loadExternalScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js');
            }
            return _initFirebaseInstance();
        } catch (e) {
            console.warn('Firebase SDK background load warning:', e);
            _firebaseLoadPromise = null;
            return false;
        }
    })();

    return _firebaseLoadPromise;
};

function _initEmailJSInstance() {
    if (emailjsReady) return true;
    try {
        if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY') {
            emailjs.init(EMAILJS_CONFIG.publicKey);
            emailjsReady = true;
            return true;
        }
    } catch (e) {
        console.error('EmailJS init error:', e);
    }
    return false;
}

async function ensureEmailJS() {
    if (_initEmailJSInstance()) return true;
    if (_emailjsLoadPromise) return _emailjsLoadPromise;

    _emailjsLoadPromise = (async () => {
        try {
            await _loadExternalScript('https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js');
            return _initEmailJSInstance();
        } catch (e) {
            _emailjsLoadPromise = null;
            return false;
        }
    })();

    return _emailjsLoadPromise;
}

_initFirebaseInstance();
_initEmailJSInstance();
