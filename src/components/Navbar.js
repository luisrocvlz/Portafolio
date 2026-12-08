/**
 * @file Navbar.js
 * @description Floating bar: the wordmark, four section links, theme, language, the CV and
 * the contact action. Rendered at build time in light mode and Spanish; Theme and I18n
 * correct the icon and the strings once the script runs.
 */

import { Theme } from '../utils/theme.js';
import { I18n } from '../utils/i18n.js';

const links = [
    ['#systems', 'nav_systems'],
    ['#about', 'nav_about'],
    ['#projects', 'nav_projects'],
    ['#experience', 'nav_experience'],
];

export function Navbar() {
    const t = (k) => I18n.t(k);
    const cv = I18n.cv();

    return `
    <a href="#main" class="skip-link" data-i18n="skip">${t('skip')}</a>
    <header class="nav-float">
      <nav class="nav-bar" aria-label="Principal">
        <a href="#top" class="wordmark" aria-label="${t('nav_home_label')}" data-i18n-label="nav_home_label">
          <span>Luis <span class="font-normal">R.</span></span>
        </a>

        <ul class="nav-links" role="list">
          ${links.map(([href, key]) => `<li><a href="${href}" class="nav-link" data-i18n="${key}">${t(key)}</a></li>`).join('')}
        </ul>

        <div class="flex items-center gap-1">
          <button id="theme-btn" type="button" class="btn btn-icon"
            aria-label="${t('theme_label')}" data-i18n-label="theme_label"
            title="${t('theme_tooltip')}" data-i18n-title="theme_tooltip">
            <i id="theme-icon" class="ph ph-moon text-lg" aria-hidden="true"></i>
          </button>

          <button id="lang-btn" type="button" class="btn btn-icon" lang="en"
            aria-label="${t('lang_label')}" data-i18n-label="lang_label"
            title="${t('lang_tooltip')}" data-i18n-title="lang_tooltip">
            <span id="lang-text" aria-hidden="true">EN</span>
          </button>

          <a href="${cv.href}" download="${cv.file}" data-cv class="btn btn-icon gap-1"
            aria-label="${t('cv_label')}" data-i18n-label="cv_label">
            <i class="ph ph-file-pdf text-lg" aria-hidden="true"></i>
            <span>CV</span>
          </a>

          <a href="#contact" class="btn btn-primary btn-sm ml-1 nav-cta" data-i18n="nav_contact">${t('nav_contact')}</a>
        </div>
      </nav>
    </header>
  `;
}

export function initNavbar() {
    document.getElementById('theme-btn')?.addEventListener('click', () => Theme.toggle());
    document.getElementById('lang-btn')?.addEventListener('click', () => {
        I18n.toggle();
        // The button names the language it switches to.
        document.getElementById('lang-btn')?.setAttribute('lang', I18n.currentLang === 'es' ? 'en' : 'es');
    });
}
