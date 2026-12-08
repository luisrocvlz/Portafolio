/**
 * @file Method.js
 * @description "¿Cómo trabajo con IA?": the AI assistants in daily use and the three rules that
 * keep their speed in check: plan first, validate what the AI proposes, test before approving.
 */

import { I18n } from '../utils/i18n.js';

const RULES = 3;

export function Method() {
    const t = (k) => I18n.t(k);

    const rules = Array.from({ length: RULES }, (_, i) => `
      <li class="rule">
        <h3 class="rule-title" data-i18n="method_${i + 1}_t">${t(`method_${i + 1}_t`)}</h3>
        <p class="rule-text" data-i18n="method_${i + 1}">${t(`method_${i + 1}`)}</p>
      </li>`).join('');

    return `
    <section id="method" class="section container" aria-labelledby="method-title">
      <div class="grid-12">
        <h2 id="method-title" class="lg:col-span-7" data-i18n="method_title">${t('method_title')}</h2>
        <p class="lead section-lead lg:col-span-4 lg:col-start-9" data-i18n="method_lead">${t('method_lead')}</p>
      </div>
      <ol class="rules" role="list">${rules}</ol>
    </section>
  `;
}
