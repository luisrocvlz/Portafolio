/**
 * @file i18n.js
 * @description Lightweight internationalization manager.
 * Reads data-i18n (inner HTML), data-i18n-placeholder, data-i18n-title and data-i18n-label
 * (aria-label) attributes. The page is prerendered in Spanish; toggle() swaps every string.
 */

const CV = {
    es: { href: '/docs/cv_luis_roca_es.pdf', file: 'Luis_Roca_CV_ES.pdf' },
    en: { href: '/docs/cv_luis_roca_en.pdf', file: 'Luis_Roca_CV_EN.pdf' },
};

export const I18n = {
    currentLang: 'es',
    translations: {},

    /**
     * Initialize with translation data.
     * @param {Object} translations - { es: {...}, en: {...} }
     */
    init(translations) {
        this.translations = translations;
        this.currentLang = 'es';
    },

    /** Toggle between ES and EN */
    toggle() {
        this.currentLang = this.currentLang === 'es' ? 'en' : 'es';
        document.documentElement.lang = this.currentLang;

        const langText = document.getElementById('lang-text');
        if (langText) langText.textContent = this.currentLang === 'es' ? 'EN' : 'ES';

        this._applyAll();
    },

    /**
     * Get a translated string by key.
     * @param {string} key
     * @returns {string}
     */
    t(key) {
        return this.translations[this.currentLang]?.[key] ?? key;
    },

    /** The CV for the current language (used at render time and on toggle). */
    cv() {
        return CV[this.currentLang] ?? CV.es;
    },

    /** Apply all translations to the DOM */
    _applyAll() {
        const each = (attr, apply) => document.querySelectorAll(`[${attr}]`).forEach((el) => {
            const val = this.t(el.getAttribute(attr));
            if (val) apply(el, val);
        });

        each('data-i18n', (el, val) => { el.innerHTML = val; });
        each('data-i18n-placeholder', (el, val) => { el.placeholder = val; });
        each('data-i18n-title', (el, val) => { el.title = val; });
        each('data-i18n-label', (el, val) => { el.setAttribute('aria-label', val); });

        const cv = this.cv();
        document.querySelectorAll('[data-cv]').forEach((el) => {
            el.href = cv.href;
            el.setAttribute('download', cv.file);
        });
    },
};
