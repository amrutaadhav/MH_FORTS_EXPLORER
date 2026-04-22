// Global States
let currentUser = null;
let currentFort = null;
window.currentFilteredForts = null;

// Helper: language-aware field getter
function fl(fort, field) {
    if (window.currentLang === 'mr' && fort[field + 'Mr']) return fort[field + 'Mr'];
    return fort[field];
}

// DOM Elements
const homeView    = document.getElementById('homeView');
const loginView   = document.getElementById('loginView');
const detailsView = document.getElementById('detailsView');
const fortGrid    = document.getElementById('fortGrid');
const searchInput = document.getElementById('searchInput');
const navHome     = document.getElementById('navHome');
const navLogo     = document.getElementById('navLogo');
const navUserArea = document.getElementById('navUserArea');
const loginSubmitBtn = document.getElementById('loginSubmitBtn');
const usernameInput  = document.getElementById('usernameInput');
const backBtn     = document.getElementById('backBtn');
const fortContent = document.getElementById('fortContent');

// ─── Routing / View Switcher ──────────────────────────────────
function switchView(viewName) {
    stopSpeech();
    [homeView, loginView, detailsView].forEach(v => v.classList.remove('active'));

    if (viewName === 'home') {
        homeView.classList.add('active');
        renderCards(window.currentFilteredForts || fortsDb);
        backBtn.textContent = t('backBtn');
    } else if (viewName === 'login') {
        loginView.classList.add('active');
        // apply language to all login fields
        document.getElementById('loginTitle').textContent = t('loginTitle');
        document.getElementById('loginSubtitle').textContent = t('loginSubtitle');
        document.getElementById('loginSubmitBtn').textContent = t('loginBtn');
        usernameInput.placeholder = t('loginUserPlaceholder');
        document.getElementById('passwordInput').placeholder = t('loginPassPlaceholder');
    } else if (viewName === 'details') {
        detailsView.classList.add('active');
        backBtn.textContent = t('backBtn');
        renderDetails();
    }
}

navLogo.addEventListener('click', () => switchView('home'));
navHome.addEventListener('click', () => switchView('home'));
backBtn.addEventListener('click', () => switchView('home'));

document.body.addEventListener('click', (e) => {
    const tgt = e.target;
    if (tgt.id === 'navLoginBtn') switchView('login');
    if (tgt.id === 'navLogoutBtn') {
        currentUser = null;
        updateNav();
        switchView('home');
    }
    if (tgt.classList.contains('speak-btn')) {
        speakText(tgt.dataset.text);
    }
});

// ─── Auth Logic ───────────────────────────────────────────────
loginSubmitBtn.addEventListener('click', () => {
    const user = usernameInput.value.trim();
    if (user) {
        currentUser = user;
        updateNav();
        switchView('home');
        usernameInput.value = '';
    }
});

function updateNav() {
    if (currentUser) {
        navUserArea.innerHTML = `
            <span style="margin-right:1rem; font-weight:600;">${t('navGreet', currentUser)}</span>
            <a id="navLogoutBtn" class="btn btn-outline" style="padding:0.5rem 1.5rem;color:#fff;border-color:var(--accent);">${t('navLogout')}</a>
        `;
    } else {
        navUserArea.innerHTML = `<a id="navLoginBtn" class="btn btn-outline" style="padding:0.5rem 1.5rem;color:#fff;border-color:var(--accent);">${t('navLogin')}</a>`;
    }
}

// ─── Render Fort Cards ─────────────────────────────────────────
function renderCards(data) {
    window.currentFilteredForts = data;
    fortGrid.innerHTML = '';
    const exploreLabel  = t('cardExploreBtn');
    const listenTitle   = t('listenTitle');

    data.forEach(fort => {
        const card = document.createElement('div');
        card.className = 'card';
        const dName = fl(fort, 'name');
        const dLoc  = fl(fort, 'location');
        const dHist = fl(fort, 'history');
        const readMoreLabel = window.currentLang === 'mr' ? 'अधिक वाचा ▾' : 'Read More ▾';

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${fort.image}" alt="${dName}" class="card-img"
                     onerror="this.src='https://picsum.photos/seed/${fort.id}fort/800/600'">
            </div>
            <div class="card-content">
                <div class="card-title-row">
                    <h3 class="card-title">${dName}</h3>
                    <button class="speak-btn icon-btn" data-text="${dName}. ${dLoc}. ${dHist}" title="${listenTitle}">🔊</button>
                </div>
                <p class="card-loc">📍 ${dLoc}</p>
                <p class="card-desc">${dHist}</p>
                <button class="read-more-toggle">${readMoreLabel}</button>
                <div style="margin-top:auto;">
                    <button class="btn read-more-btn" data-id="${fort.id}" style="width:100%;">${exploreLabel}</button>
                </div>
            </div>
        `;
        fortGrid.appendChild(card);

        // Wire up expand/collapse
        const descEl   = card.querySelector('.card-desc');
        const toggleEl = card.querySelector('.read-more-toggle');
        const lessLabel = window.currentLang === 'mr' ? 'कमी वाचा ▴' : 'Read Less ▴';

        toggleEl.addEventListener('click', (e) => {
            e.stopPropagation();
            const expanded = descEl.classList.toggle('expanded');
            toggleEl.textContent = expanded ? lessLabel : readMoreLabel;
        });

    });

    document.querySelectorAll('.read-more-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            currentFort = fortsDb.find(f => f.id === id);
            window.quizState = {};
            switchView('details');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// ─── Search ───────────────────────────────────────────────────
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = fortsDb.filter(f =>
        f.name.toLowerCase().includes(term) ||
        (f.nameMr && f.nameMr.includes(term))
    );
    window.currentFilteredForts = filtered;
    renderCards(filtered);
});

// ─── Render Fort Details & Quiz ───────────────────────────────
function renderDetails() {
    if (!currentFort) return;

    const dName  = fl(currentFort, 'name');
    const dLoc   = fl(currentFort, 'location');
    const dHist  = fl(currentFort, 'history');
    const aboutT = t('aboutTitle');
    const quizT  = t('quizTitle');
    const listenT = t('listenTitle');
    const speakT  = t('speakBtn');

    // ── build info badges ──────────────────────────────────────
    const infoBadges = `
        <div class="info-badges">
            <span class="badge">📍 ${dLoc}</span>
            ${currentFort.type ? `<span class="badge">🏰 ${fl(currentFort,'type')}</span>` : ''}
            ${currentFort.elevation ? `<span class="badge">⛰️ ${currentFort.elevation}</span>` : ''}
            ${currentFort.builtBy ? `<span class="badge">🔨 ${fl(currentFort,'builtBy')}</span>` : ''}
        </div>`;

    // ── quiz HTML ──────────────────────────────────────────────
    let quizHtml = '';
    if (!currentUser) {
        quizHtml = `
            <div class="login-prompt-box">
                <div class="login-prompt-icon">⚔️</div>
                <h3>${t('loginPromptTitle')}</h3>
                <p>${t('loginPromptText', dName)}</p>
                <button class="btn" onclick="switchView('login')">${t('loginPromptBtn')}</button>
            </div>`;
    } else {
        const questionsHtml = currentFort.quiz.map((q, qi) => {
            const qNum = qi + 1;
            return `
                <div class="question-block" id="q${qNum}-block">
                    <div class="question-header">
                        <div class="question-text">${qNum}. ${q.question}</div>
                        <button class="speak-btn icon-btn" data-text="${q.question}" title="${listenT}">🔊</button>
                    </div>
                    <div class="options-grid">
                        ${q.options.map((opt, i) =>
                            `<button class="option-btn q${qNum}-opt" data-idx="${i}"
                                onclick="selectQuizAnswer(${qNum}, ${i}, ${q.answer})">
                                <span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${opt}
                            </button>`
                        ).join('')}
                    </div>
                </div>`;
        }).join('');

        quizHtml = `
            <div class="quiz-section">
                <div class="quiz-title-row">
                    <h3>${quizT}</h3>
                    <button class="speak-btn icon-btn" data-text="${quizT} ${currentFort.quiz.map(q=>q.question).join('. ')}" title="${listenT}">🔊</button>
                </div>
                ${questionsHtml}
                <div class="quiz-result" id="quizResult"></div>
            </div>`;
    }

    fortContent.innerHTML = `
        <div class="details-header">
            <div>
                <h1 class="details-fort-name">${dName}</h1>
                ${infoBadges}
            </div>
            <button class="speak-btn speak-hero-btn icon-btn" data-text="${dName}. ${dHist}" title="${listenT}">🔊</button>
        </div>

        <img src="${currentFort.image}" class="details-hero"
             onerror="this.src='https://picsum.photos/seed/${currentFort.id}fort/800/600'">

        <div class="details-content">
            <div class="about-header">
                <h2>${aboutT}</h2>
                <button class="speak-btn icon-btn" data-text="${dHist}" title="${listenT}">🔊</button>
            </div>
            <p>${dHist}</p>
        </div>

        ${quizHtml}
    `;
}

// ─── Quiz Logic ────────────────────────────────────────────────
window.quizState = {};

window.selectQuizAnswer = function(qNum, selectedIdx, correctIdx) {
    const opts = document.querySelectorAll(`.q${qNum}-opt`);
    opts.forEach(opt => opt.disabled = true);

    const selectedBtn = Array.from(opts).find(b => parseInt(b.dataset.idx) === selectedIdx);
    if (selectedIdx === correctIdx) {
        selectedBtn.classList.add('correct');
        window.quizState[`q${qNum}`] = true;
    } else {
        selectedBtn.classList.add('wrong');
        Array.from(opts).find(b => parseInt(b.dataset.idx) === correctIdx).classList.add('correct');
        window.quizState[`q${qNum}`] = false;
    }

    checkQuizCompletion();
};

window.checkQuizCompletion = function() {
    const total = currentFort.quiz.length;
    const answered = Object.keys(window.quizState);
    if (answered.length < total) return;

    const score = answered.filter(k => window.quizState[k] === true).length;
    const resultEl = document.getElementById('quizResult');

    let msg;
    if (score === total)        msg = t('scoreOutstanding', score, total);
    else if (score >= total/2)  msg = t('scoreGood', score, total);
    else                        msg = t('scoreLow', score, total);

    resultEl.style.display = 'block';
    resultEl.innerHTML = msg;
    speakText(msg);
    window.quizState = {};
};

// ─── Initialization ────────────────────────────────────────────
renderCards(fortsDb);
