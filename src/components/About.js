/**
 * @file About.js
 * @description "¿Qué hago?": on the left, a short intro and the facts a hiring team looks for
 * first (where, how, where now, education) with the CV; on the right, each line of work with
 * what it is, a real case and the tools it is done with.
 */

import { I18n } from '../utils/i18n.js';

const services = [
    {
        icon: 'ph-squares-four', key: 'do_1',
        tools: ['React', 'TypeScript', 'TanStack Query', 'Zustand', 'Node.js', 'Express', 'Sequelize', 'MySQL'],
    },
    {
        icon: 'ph-browser', key: 'do_2',
        tools: ['WordPress', 'JavaScript', 'SEO', 'Google Analytics'],
    },
    {
        icon: 'ph-terminal', key: 'do_3',
        tools: ['Playwright', 'Selenium', 'JavaScript', 'Python'],
    },
    {
        icon: 'ph-bug-beetle', key: 'do_4',
        tools: ['Jest', 'Playwright', 'Git'],
    },
];

const facts = ['about_f_base', 'about_f_mode', 'about_f_now', 'about_f_degree'];

export function About() {
    const t = (k) => I18n.t(k);

    const rows = services.map(({ icon, key, tools }) => `
      <li class="row">
        <i class="ph ${icon} row-icon" aria-hidden="true"></i>
        <div class="row-head">
          <h3 data-i18n="${key}_title">${t(`${key}_title`)}</h3>
          <ul class="chips" role="list">${tools.map((x) => `<li class="chip">${x}</li>`).join('')}</ul>
        </div>
        <div class="row-text">
          <p data-i18n="${key}_desc">${t(`${key}_desc`)}</p>
          <p class="row-case" data-i18n="${key}_case">${t(`${key}_case`)}</p>
        </div>
      </li>`).join('');

    const dl = facts.map((k) => `
          <div class="fact">
            <dt data-i18n="${k}">${t(k)}</dt>
            <dd data-i18n="${k}_v">${t(`${k}_v`)}</dd>
          </div>`).join('');

    return `
    <section id="about" class="section container" aria-labelledby="about-title">
      <div class="grid-12">
        <div class="about-side lg:col-span-4">
          <h2 id="about-title" data-i18n="about_title">${t('about_title')}</h2>
          <p class="lead section-lead" data-i18n="about_where">${t('about_where')}</p>
          <dl class="facts">${dl}
          </dl>
          <a class="btn btn-secondary about-cv" href="${I18n.cv().href}" download="${I18n.cv().file}" data-cv>
            <i class="ph ph-file-pdf" aria-hidden="true"></i><span data-i18n="contact_cv">${t('contact_cv')}</span>
          </a>
        </div>
        <ul class="rows lg:col-span-7 lg:col-start-6" role="list">${rows}</ul>
      </div>
    </section>
  `;
}
