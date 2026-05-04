function getFileName() {
    const parts = window.location.pathname.split('/');
    return parts[parts.length - 1] || 'index.html';
}

function isLoggedIn() {
    return localStorage.getItem('farmedLoggedIn') === 'true';
}

function setLoggedIn(value) {
    localStorage.setItem('farmedLoggedIn', value ? 'true' : 'false');
}

function updateAuthButtons() {
    const authBtn = document.getElementById('authBtn');
    const mobileAuthBtn = document.getElementById('mobileAuthBtn');
    if (!authBtn || !mobileAuthBtn) return;

    if (isLoggedIn()) {
        authBtn.textContent = 'Profile';
        authBtn.href = 'profile.html';
        mobileAuthBtn.textContent = 'Profile';
        mobileAuthBtn.href = 'profile.html';
    } else {
        authBtn.textContent = 'Login';
        authBtn.href = 'login.html';
        mobileAuthBtn.textContent = 'Login';
        mobileAuthBtn.href = 'login.html';
    }
}

function setActiveNav() {
    const currentPage = getFileName();
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!mobileMenuBtn || !mobileMenu) return;

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}

function setupSearchForms() {
    document.querySelectorAll('.search-form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const input = form.querySelector('.search-input');
            const query = input ? input.value.trim() : '';
            if (!query) {
                alert('Please type a crop or disease to search.');
                return;
            }
            window.location.href = `search.html?q=${encodeURIComponent(query)}`;
        });
    });
}

function renderSearchResultsPage() {
    if (getFileName() !== 'search.html') return;

    const titleEl = document.getElementById('searchResultsTitle');
    const subtitleEl = document.getElementById('searchResultsSubtitle');
    const gridEl = document.getElementById('searchResultsGrid');
    if (!titleEl || !subtitleEl || !gridEl) return;

    const query = (new URLSearchParams(window.location.search).get('q') || '').trim().toLowerCase();

    if (!query) {
        titleEl.textContent = 'Search Results';
        subtitleEl.textContent = 'Type a crop or disease in the search bar to get results.';
        gridEl.innerHTML = '';
        return;
    }

    const searchableItems = [
        { type: 'Crop', title: 'Rice', icon: '🌾', text: 'Complete rice cultivation guide.', url: 'rice.html', keywords: ['rice', 'paddy', 'grain'] },
        { type: 'Crop', title: 'Tomato', icon: '🍅', text: 'Tomato farming from transplanting to harvest.', url: 'tomato.html', keywords: ['tomato', 'vegetable'] },
        { type: 'Crop', title: 'Wheat', icon: '🌾', text: 'Wheat production and irrigation stages.', url: 'wheat.html', keywords: ['wheat', 'grain'] },
        { type: 'Crop', title: 'Maize', icon: '🌽', text: 'Browse maize basics and cultivation tips.', url: 'crops.html?q=maize', keywords: ['maize', 'corn'] },
        { type: 'Crop', title: 'Potato', icon: '🥔', text: 'Browse potato crop notes and guidance.', url: 'crops.html?q=potato', keywords: ['potato'] },
        { type: 'Disease', title: 'Leaf Blight', icon: '🍂', text: 'Symptoms and treatment for leaf blight.', url: 'leaf-blight.html', keywords: ['leaf blight', 'blight', 'rice disease'] },
        { type: 'Disease', title: 'Early Blight', icon: '🍅', text: 'Diagnosis and treatment for early blight.', url: 'early-blight.html', keywords: ['early blight', 'blight', 'tomato disease'] },
        { type: 'Disease', title: 'Powdery Mildew', icon: '☁️', text: 'Treatment plan for powdery mildew.', url: 'powdery-mildew.html', keywords: ['powdery mildew', 'mildew', 'wheat disease'] },
    ];

    const results = searchableItems.filter((item) => {
        const haystack = `${item.title} ${item.text} ${item.keywords.join(' ')}`.toLowerCase();
        return haystack.includes(query);
    });

    titleEl.textContent = `Search Results for "${query}"`;
    subtitleEl.textContent = results.length
        ? `${results.length} result(s) found.`
        : 'No exact matches found. Try keywords like rice, tomato, wheat, blight, or mildew.';

    if (!results.length) {
        gridEl.innerHTML = '';
        return;
    }

    gridEl.innerHTML = results
        .map((item) => `
            <article class="card" data-href="${item.url}">
                <div class="card-icon">${item.icon}</div>
                <div class="card-content">
                    <p class="section-subtitle">${item.type}</p>
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-text">${item.text}</p>
                    <button class="btn" type="button" data-href="${item.url}">Open</button>
                </div>
            </article>
        `)
        .join('');
}

function setupCardNavigation() {
    document.querySelectorAll('[data-href]').forEach((item) => {
        item.addEventListener('click', () => {
            const href = item.getAttribute('data-href');
            if (href) window.location.href = href;
        });
    });

    document.querySelectorAll('.btn[data-href]').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.stopPropagation();
        });
    });
}

function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const group = button.getAttribute('data-filter-group');
            const value = button.getAttribute('data-filter-value');
            const target = button.getAttribute('data-filter-target');
            if (!group || !value || !target) return;

            document
                .querySelectorAll(`.filter-btn[data-filter-group="${group}"]`)
                .forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            document.querySelectorAll(target).forEach((card) => {
                if (value === 'all' || card.getAttribute(`data-${group}`) === value) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function applyCropSearchQuery() {
    const params = new URLSearchParams(window.location.search);
    const query = (params.get('q') || '').trim().toLowerCase();
    const cards = document.querySelectorAll('.crop-card');
    if (!query || !cards.length) return;

    cards.forEach((card) => {
        const cropName = (card.getAttribute('data-name') || '').toLowerCase();
        card.style.display = cropName.includes(query) ? 'block' : 'none';
    });
}

function setupAuthForms() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            setLoggedIn(true);
            window.location.href = 'profile.html';
        });
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const password = document.getElementById('signupPassword');
            const confirm = document.getElementById('signupConfirmPassword');
            if (!password || !confirm) return;
            if (password.value !== confirm.value) {
                alert('Passwords do not match.');
                return;
            }
            setLoggedIn(true);
            window.location.href = 'profile.html';
        });
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            setLoggedIn(false);
            window.location.href = 'index.html';
        });
    }

    const forgotPasswordLink = document.getElementById('forgotPasswordLink');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (event) => {
            event.preventDefault();
            alert('Password reset link will be added to your email service setup.');
        });
    }
}

function setupInfoLinks() {
    document.querySelectorAll('[data-info]').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            alert(link.getAttribute('data-info'));
        });
    });
}

function guardProfilePage() {
    if (getFileName() === 'profile.html' && !isLoggedIn()) {
        window.location.href = 'login.html';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    guardProfilePage();
    updateAuthButtons();
    setActiveNav();
    setupMobileMenu();
    setupSearchForms();
    renderSearchResultsPage();
    setupCardNavigation();
    setupFilters();
    applyCropSearchQuery();
    setupAuthForms();
    setupInfoLinks();
});
