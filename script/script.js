// Gestion du thème clair et gris foncé
const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;

function updateThemeToggle() {
    if (!themeToggle) return;

    const isDark = root.dataset.theme === 'dark';
    const key = isDark ? 'theme.light' : 'theme.dark';
    const fallback = isDark ? 'Activer le thème blanc' : 'Activer le thème gris foncé';
    const languageTranslations = typeof translations !== 'undefined' && typeof currentLang !== 'undefined'
        ? translations[currentLang]
        : null;
    const label = languageTranslations && languageTranslations[key]
        ? languageTranslations[key]
        : fallback;

    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
}

function applyTheme(theme, persist = false) {
    const nextTheme = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = nextTheme;

    if (persist) {
        localStorage.setItem('preferredTheme', nextTheme);
    }

    updateThemeToggle();
    window.dispatchEvent(new CustomEvent('themechange', {
        detail: { theme: nextTheme }
    }));
}

function setupThemeToggle() {
    const savedTheme = localStorage.getItem('preferredTheme');
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
        applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
}

function setupLanguageSwitcher() {
    // Initialisation
    const defaultLang = localStorage.getItem('preferredLang') || 'fr';
    updateContent(defaultLang);

    // Gestion des clics
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('lang-btn')) {
            e.preventDefault();
            const lang = e.target.dataset.lang;
            updateContent(lang);
        }
    });
}

// Démarrer le thème et le système de traduction
setupThemeToggle();
setupLanguageSwitcher();
