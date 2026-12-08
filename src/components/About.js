/**
 * @file About.js
 * @description "¿Qué hago?": what the work is, as a short list, and where it is done from.
 */

import { I18n } from '../utils/i18n.js';

const services = [
    { icon: 'ph-squares-four', title: 'do_1_title', desc: 'do_1_desc' },
    { icon: 'ph-browser', title: 'do_2_title', desc: 'do_2_desc' },
    { icon: 'ph-terminal', title: 'do_3_title', desc: 'do_3_desc' },
    { icon: 'ph-bug-beetle', title: 'do_4_title', desc: 'do_4_desc' },
];

export function About() {
    const t = (k) => I18n.t(k);

    const rows = services.map((s) => `
      <li class="row">
        <i class="ph ${s.icon} row-icon" aria-hidden="true"></i>
        <h3 data-i18n="${s.title}">${t(s.title)}</h3>
        <p class="row-text" data-i18n="${s.desc}">${t(s.desc)}</p>
      </li>`).join('');

    return `
    <section id="about" class="section container" aria-labelledby="about-title">
      <div class="grid-12">
        <div class="lg:col-span-4">
          <h2 id="about-title" data-i18n="about_title">${t('about_title')}</h2>
          <p class="section-note" data-i18n="about_where">${t('about_where')}</p>
        </div>
        <ul class="rows lg:col-span-7 lg:col-start-6" role="list">${rows}</ul>
      </div>
    </section>
  `;
}
