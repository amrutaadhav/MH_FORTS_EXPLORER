// ============================================================
// i18n.js — Full Multilanguage (English / Marathi) + Text-to-Speech
// Every single word on the website is covered here
// ============================================================

window.currentLang = 'en';

const translations = {
    en: {
        // Nav
        logoText: "🏰 MH Forts",
        navHome: "Home",
        navLogin: "Login to Quiz",
        navLogout: "Logout",
        navGreet: (name) => `Namaskar, ${name}!`,

        // Hero
        heroTitle: "Where Every Stone Tells a Story of Valor",
        heroSubtitle: "Journey through 50 legendary Maratha strongholds — discover their history, legends & test your knowledge with interactive quizzes!",

        // Search
        searchPlaceholder: "Search incredible forts...",
        micListening: "🎙️ Listening...",
        micDone: "✅ Voice captured!",
        micError: "❌ Mic not supported in this browser.",

        // Cards
        cardExploreBtn: "Explore History & Quiz",
        speakBtn: "🔊 Listen",
        listenTitle: "Listen",

        // Login page
        loginTitle: "Welcome Explorer!",
        loginSubtitle: "Login to access fort quizzes and track your journey.",
        loginUserPlaceholder: "Enter your username (e.g. ShivajiDurg)",
        loginPassPlaceholder: "Password (anything works)",
        loginBtn: "Start Exploring",

        // Details page
        backBtn: "← Back to Home",
        aboutTitle: "About The Fort",

        // Fort info labels
        locationLabel: "Location",
        typeLabel: "Fort Type",
        elevationLabel: "Elevation",
        builtByLabel: "Built By",
        periodLabel: "Period",
        districtLabel: "District",

        // Quiz
        quizTitle: "Historical Quiz",
        loginPromptTitle: "Test Your Knowledge!",
        loginPromptText: (name) => `Please login to take the exclusive historical quiz for ${name}.`,
        loginPromptBtn: "Login to Play",
        scoreOutstanding: (s, t) => `🌟 Outstanding! You scored ${s}/${t}. True Maratha Spirit!`,
        scoreGood: (s, t) => `👍 Good job! You scored ${s}/${t}. Keep learning!`,
        scoreLow: (s, t) => `⚔️ You scored ${s}/${t}. Time to read some more history!`,

        // Footer
        footerText: "© 2026 Maharashtra Forts Explorer — 50 Forts Collection",
        footerTagline: "Preserving the legacy of the Maratha Empire",
    },
    mr: {
        // Nav
        logoText: "🏰 MH किल्ले",
        navHome: "मुख्यपृष्ठ",
        navLogin: "क्विझसाठी लॉगिन",
        navLogout: "लॉगआउट",
        navGreet: (name) => `नमस्कार, ${name}!`,

        // Hero
        heroTitle: "जिथे प्रत्येक दगड शौर्याची गाथा सांगतो",
        heroSubtitle: "५० ऐतिहासिक मराठा किल्ल्यांचा प्रवास करा — इतिहास, दंतकथा जाणून घ्या आणि परस्परसंवादी क्विझने तुमचे ज्ञान तपासा!",

        // Search
        searchPlaceholder: "किल्ले शोधा...",
        micListening: "🎙️ ऐकत आहे...",
        micDone: "✅ आवाज घेतला!",
        micError: "❌ हे ब्राउझर मायक्रोफोन सपोर्ट करत नाही.",

        // Cards
        cardExploreBtn: "इतिहास व क्विझ एक्सप्लोर करा",
        speakBtn: "🔊 ऐका",
        listenTitle: "ऐका",

        // Login page
        loginTitle: "स्वागत आहे, संशोधक!",
        loginSubtitle: "किल्ल्यांच्या क्विझमध्ये प्रवेश करण्यासाठी लॉगिन करा.",
        loginUserPlaceholder: "तुमचे नाव टाका (उदा. शिवाजीदुर्ग)",
        loginPassPlaceholder: "पासवर्ड (काहीही चालेल)",
        loginBtn: "एक्सप्लोर सुरू करा",

        // Details page
        backBtn: "← मुख्यपृष्ठावर परत",
        aboutTitle: "किल्ल्याबद्दल",

        // Fort info labels
        locationLabel: "स्थान",
        typeLabel: "किल्ल्याचा प्रकार",
        elevationLabel: "उंची",
        builtByLabel: "बांधणारे",
        periodLabel: "काळ",
        districtLabel: "जिल्हा",

        // Quiz
        quizTitle: "ऐतिहासिक क्विझ",
        loginPromptTitle: "तुमचे ज्ञान तपासा!",
        loginPromptText: (name) => `${name} च्या विशेष क्विझसाठी कृपया लॉगिन करा.`,
        loginPromptBtn: "खेळण्यासाठी लॉगिन करा",
        scoreOutstanding: (s, t) => `🌟 उत्कृष्ट! तुम्ही ${s}/${t} गुण मिळवले. खरी मराठी वृत्ती!`,
        scoreGood: (s, t) => `👍 छान! तुम्ही ${s}/${t} गुण मिळवले. शिकत राहा!`,
        scoreLow: (s, t) => `⚔️ तुम्ही ${s}/${t} गुण मिळवले. थोडा अजून इतिहास वाचा!`,

        // Footer
        footerText: "© २०२६ महाराष्ट्र किल्ले एक्सप्लोरर — ५० किल्ल्यांचा संग्रह",
        footerTagline: "मराठा साम्राज्याचा वारसा जपताना",
    }
};

// ─── Shorthand translation getter ─────────────────────────────
function t(key, ...args) {
    const val = translations[window.currentLang][key];
    if (typeof val === 'function') return val(...args);
    return val || translations['en'][key] || key;
}

// ─── Apply ALL text on the page ───────────────────────────────
function applyLanguage(lang) {
    window.currentLang = lang;

    // 1. All static data-en / data-mr tagged elements
    document.querySelectorAll('[data-en]').forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) el.textContent = text;
    });

    // 2. Search placeholder
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = t('searchPlaceholder');

    // 3. Login form placeholders
    const userInput = document.getElementById('usernameInput');
    if (userInput) userInput.placeholder = t('loginUserPlaceholder');
    const passInput = document.getElementById('passwordInput');
    if (passInput) passInput.placeholder = t('loginPassPlaceholder');

    // 4. Language toggle label
    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = lang === 'en' ? 'EN | मरा' : 'मरा | EN';

    // 5. Back button
    const backBtn = document.getElementById('backBtn');
    if (backBtn) backBtn.textContent = t('backBtn');

    // 6. Footer
    const footerText = document.getElementById('footerText');
    if (footerText) footerText.textContent = t('footerText');
    const footerTagline = document.getElementById('footerTagline');
    if (footerTagline) footerTagline.textContent = t('footerTagline');

    // 7. Re-render cards and details with new language
    if (typeof renderCards === 'function') {
        renderCards(window.currentFilteredForts || fortsDb);
    }
    if (typeof renderDetails === 'function' && window.currentFort) {
        renderDetails();
    }
    if (typeof updateNav === 'function') {
        updateNav();
    }
}

// ─── Language toggle button ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('langToggleBtn');
    if (btn) {
        btn.addEventListener('click', () => {
            const newLang = window.currentLang === 'en' ? 'mr' : 'en';
            applyLanguage(newLang);
        });
    }

    // Wire page-speak button
    const speakPageBtn = document.getElementById('speakPageBtn');
    if (speakPageBtn) {
        speakPageBtn.addEventListener('click', () => {
            const activeSection = document.querySelector('.view-section.active');
            if (activeSection) {
                const text = activeSection.innerText.replace(/\s+/g, ' ').trim();
                speakText(text.substring(0, 2000));
            }
        });
    }

    // Wire hero title speak button
    const speakHeroBtn = document.getElementById('speakHeroBtn');
    if (speakHeroBtn) {
        speakHeroBtn.addEventListener('click', () => {
            const title    = document.getElementById('heroTitle')?.textContent || '';
            const subtitle = document.getElementById('heroSubtitle')?.textContent || '';
            speakText(`${title}. ${subtitle}`);
        });
    }
});

// ─── Text-to-Speech ───────────────────────────────────────────
function speakText(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const sanitized = text.replace(/[#*🔊🎙️📍🌟👍⚔️←]/g, '').trim();
    const utt = new SpeechSynthesisUtterance(sanitized);
    utt.lang = window.currentLang === 'mr' ? 'mr-IN' : 'en-IN';
    utt.rate = 0.88;
    utt.pitch = 1.05;
    window.speechSynthesis.speak(utt);
}

// Stop speech when navigating away
function stopSpeech() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
}

// ─── Voice Search (Mic) ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    const micBtn = document.getElementById('micBtn');
    const micStatus = document.getElementById('micStatus');
    const searchInput = document.getElementById('searchInput');

    if (!micBtn) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        micBtn.title = t('micError');
        micBtn.style.opacity = '0.4';
        micBtn.style.cursor = 'not-allowed';
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    micBtn.addEventListener('click', () => {
        recognition.lang = window.currentLang === 'mr' ? 'mr-IN' : 'en-IN';
        recognition.start();
        micBtn.classList.add('listening');
        micStatus.textContent = t('micListening');
        micStatus.style.display = 'block';
    });

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        searchInput.value = transcript;
        micStatus.textContent = t('micDone');
        micBtn.classList.remove('listening');
        searchInput.dispatchEvent(new Event('input'));
        setTimeout(() => { micStatus.style.display = 'none'; }, 2000);
    };

    recognition.onerror = () => {
        micBtn.classList.remove('listening');
        micStatus.textContent = t('micError');
        setTimeout(() => { micStatus.style.display = 'none'; }, 2500);
    };

    recognition.onend = () => {
        micBtn.classList.remove('listening');
    };
});
