/**
 * @file Experience.js
 * @description "¿Dónde he trabajado y estudiado?": work and education as rows, newest first.
 * The period runs large in the display face; the current one is the red mark. Printed on
 * paper-2, the one change of paper between the hero and the contact field.
 */

import { timeline } from '../data/experience.js';
import { I18n } from '../utils/i18n.js';

const t = (k) => I18n.t(k);

function Row(item) {
    const current = item.current
        ? ` <span class="visually-hidden">(<span data-i18n="exp_current_label">${t('exp_current_label')}</span>)</span>`
        : '';

    return `
      <li class="ledger-row${item.current ? ' is-current' : ''}">
        <p class="ledger-period"><span data-i18n="${item.periodKey}">${t(item.periodKey)}</span>${current}</p>
        <div class="ledger-role">
          <h3 data-i18n="${item.roleKey}">${t(item.roleKey)}</h3>
          <p class="ledger-place" data-i18n="${item.placeKey}">${t(item.placeKey)}</p>
        </div>
        <p class="ledger-desc" data-i18n="${item.descKey}">${t(item.descKey)}</p>
      </li>`;
}

export function Experience() {
    return `
    <section id="experience" class="section band" aria-labelledby="experience-title">
      <div class="container">
        <h2 id="experience-title" data-i18n="exp_title">${t('exp_title')}</h2>
        <ol class="ledger" role="list">${timeline.map(Row).join('')}</ol>
      </div>
    </section>
  `;
}
