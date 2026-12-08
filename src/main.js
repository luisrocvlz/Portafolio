/**
 * @file main.js
 * @description Browser entry point. The page arrives prerendered (vite.config.js writes
 * renderPage() into #app at build time); this file only renders as a fallback when #app is
 * empty, then wires the interactive parts.
 */

import './styles/main.css';

import { Theme } from './utils/theme.js';
import { I18n } from './utils/i18n.js';
import { translations } from './data/translations.js';
import { renderPage } from './render.js';

import { initNavbar } from './components/Navbar.js';
import { initWalk } from './components/Walk.js';
import { initAutomation } from './components/Automation.js';
import { initProjects } from './components/Projects.js';

const app = document.getElementById('app');
if (app && !app.firstElementChild) app.innerHTML = renderPage();

I18n.init(translations);
Theme.init();

// The prerendered year is the build's; keep it current.
const year = String(new Date().getFullYear());
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = year; });

initNavbar();
initWalk();
initAutomation();
initProjects();
