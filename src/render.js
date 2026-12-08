/**
 * @file render.js
 * @description The whole page as an HTML string. Runs at build time (see vite.config.js), so the
 * shipped index.html already holds the content, and in the browser only as a fallback when #app
 * arrives empty. It must not touch `document` or `window`.
 */

import { I18n } from './utils/i18n.js';
import { translations } from './data/translations.js';

import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { System } from './components/System.js';
import { Automation } from './components/Automation.js';
import { Method } from './components/Method.js';
import { Projects } from './components/Projects.js';
import { Experience } from './components/Experience.js';
import { Stack } from './components/Stack.js';
import { Contact } from './components/Contact.js';
import { Footer } from './components/Footer.js';

export function renderPage() {
    // Prerendered in Spanish; the language toggle rewrites the strings in the browser.
    I18n.translations = translations;
    I18n.currentLang = 'es';

    return `
  ${Navbar()}
  <main id="main" tabindex="-1">
    ${Hero()}
    ${System()}
    ${About()}
    ${Automation()}
    ${Method()}
    ${Projects()}
    ${Experience()}
    ${Stack()}
    ${Contact()}
  </main>
  ${Footer()}
`;
}
