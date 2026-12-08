/**
 * @file Stack.js
 * @description "¿Con qué trabajo?": the tools, in six groups, set large with their logos.
 * Logos are decorative (the name is beside them). Some have a dark-mode logo; CSS picks the
 * right one from the html.dark class, so no script is needed.
 */

import { techStack } from '../data/techStack.js';
import { I18n } from '../utils/i18n.js';

function Logo(item) {
    if (item.svgSrc) return `<span class="tool-logo" aria-hidden="true">${item.svgSrc}</span>`;
    if (item.darkSvgUrl) {
        return `<img src="${item.svgUrl}" alt="" class="tool-logo tool-logo--light" width="28" height="28" loading="lazy">`
            + `<img src="${item.darkSvgUrl}" alt="" class="tool-logo tool-logo--dark" width="28" height="28" loading="lazy">`;
    }
    return `<img src="${item.svgUrl}" alt="" class="tool-logo" width="28" height="28" loading="lazy">`;
}

export function Stack() {
    const groups = techStack.map((g) => `
      <div class="tools-row">
        <h3 class="tools-group" data-i18n="${g.groupKey}">${I18n.t(g.groupKey)}</h3>
        <ul class="tools" role="list">
          ${g.items.map((item) => `<li class="tool">${Logo(item)}<span>${item.label}</span></li>`).join('')}
        </ul>
      </div>`).join('');

    return `
    <section id="stack" class="section container" aria-labelledby="stack-title">
      <h2 id="stack-title" data-i18n="stack_title">${I18n.t('stack_title')}</h2>
      <div class="tools-list">${groups}</div>
    </section>
  `;
}
