/**
 * @file Footer.js
 * @description The close as a letter: the portrait beside a sign-off, the signature, the place and
 * the year, then the colophon. The portrait is cut out of its studio backdrop and stands on the
 * ultramarine field, the same in light and dark mode.
 * The year is written at build time and refreshed by main.js.
 */

import { I18n } from '../utils/i18n.js';

export function Footer() {
    const t = (k) => I18n.t(k);
    const year = new Date().getFullYear();

    return `
    <footer class="letter container">
      <div class="grid-12">
        <div class="letter-portrait field lg:col-span-3">
          <img src="/img/portrait.webp" alt="Luis Roca Velásquez"
            width="768" height="768" loading="lazy" decoding="async">
        </div>
        <div class="letter-body lg:col-span-5">
          <p class="letter-signoff" data-i18n="footer_signoff">${t('footer_signoff')}</p>
          <p class="letter-name">Luis Roca Velásquez</p>
          <p class="letter-date">Venezuela, <span data-year>${year}</span></p>
        </div>
        <p class="letter-colophon lg:col-span-4">
          <span data-i18n="footer_colophon">${t('footer_colophon')}</span>
          <a href="https://github.com/luisrocvlz/Portafolio" target="_blank" rel="noopener">GitHub</a>.
          <br>&copy; <span data-year>${year}</span> Luis Roca Velásquez
        </p>
      </div>
    </footer>
  `;
}
