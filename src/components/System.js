/**
 * @file System.js
 * @description "¿Cómo está hecho un sistema por dentro?": the five steps the hero's drawing walks
 * through, in words, then the private systems built this way (no links; only Qualitzer, which
 * gave permission, is named).
 */

import { I18n } from '../utils/i18n.js';
import { collaborations } from '../data/experience.js';

const STEPS = 5;

export function System() {
    const t = (k) => I18n.t(k);

    const steps = Array.from({ length: STEPS }, (_, i) => `
      <li class="step">
        <h3 class="step-title" data-i18n="sys_s${i + 1}_t">${t(`sys_s${i + 1}_t`)}</h3>
        <p class="step-text" data-i18n="sys_s${i + 1}">${t(`sys_s${i + 1}`)}</p>
      </li>`).join('');

    const built = collaborations.map((c) => `
      <li>
        <h4 class="built-name" data-i18n="${c.nameKey}">${t(c.nameKey)}</h4>
        <p class="built-text" data-i18n="${c.descKey}">${t(c.descKey)}</p>
      </li>`).join('');

    return `
    <section id="systems" class="section container" aria-labelledby="systems-title">
      <div class="grid-12">
        <h2 id="systems-title" class="lg:col-span-7" data-i18n="sys_title">${t('sys_title')}</h2>
        <p class="lead section-lead lg:col-span-4 lg:col-start-9" data-i18n="sys_lead">${t('sys_lead')}</p>
      </div>

      <ol class="steps" role="list">${steps}</ol>

      <div class="grid-12 built">
        <div class="lg:col-span-4">
          <h3 data-i18n="sys_built_title">${t('sys_built_title')}</h3>
          <p class="section-note" data-i18n="sys_built_note">${t('sys_built_note')}</p>
        </div>
        <ul class="built-list lg:col-span-8" role="list">${built}</ul>
      </div>
    </section>
  `;
}
