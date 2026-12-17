/**
 * @file Projects.js
 * @description "¿Qué sitios y apps he entregado?": the published work as an index. Each
 * screenshot sits in a browser frame whose address bar shows the real address. On wide screens
 * a pinned preview beside the list shows the row under the pointer or the focus; on narrow
 * screens each row carries its own framed screenshot. Every row is one link. Below the index,
 * own projects kept in private repositories are listed by name, with no link or screenshot.
 */

import { projects, privateProjects } from '../data/projects.js';
import { I18n } from '../utils/i18n.js';

const t = (k) => I18n.t(k);

/** A tech entry is a translation key when it starts with `tag_`, a proper noun otherwise. */
const term = (x) => (x.startsWith('tag_') ? `<span data-i18n="${x}">${t(x)}</span>` : x);

const titleOf = (p) => (p.titleKey ? `<span data-i18n="${p.titleKey}">${t(p.titleKey)}</span>` : p.title);

/** The address as a browser shows it: no scheme, no trailing slash. */
const host = (href) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

/** The picture for a project: its screenshot, or for this site its own wordmark. */
function picture(p, cls) {
    if (!p.imgSrc) {
        return `<span class="${cls} index-pic--mark" aria-hidden="true"><span class="wordmark wordmark-lg"><span>Luis <span class="font-normal">R.</span></span></span></span>`;
    }
    return `<img class="${cls}" src="${p.imgSrc}" alt="" width="640" height="320" loading="lazy" decoding="async">`;
}

/** The top of a browser window: three window buttons and the address field. Decorative. */
function bar(url) {
    return `<span class="browser-bar" aria-hidden="true">
            <span class="browser-dots"><span></span><span></span><span></span></span>
            <span class="browser-url"><i class="ph ph-lock-simple"></i>${url}</span>
          </span>`;
}

function Row(p, i) {
    const repo = p.href.includes('github.com');
    const where = [
        `<span data-i18n="${p.typeKey}">${t(p.typeKey)}</span>`,
        p.place,
        repo ? 'GitHub' : null,
    ].filter(Boolean).join(', ');

    return `
      <li>
        <a class="index-row" href="${p.href}" target="_blank" rel="noopener" data-preview="${i}">
          <span class="index-thumb browser">
            ${bar(`<span class="browser-host">${host(p.href)}</span>`)}
            ${picture(p, 'browser-shot')}
          </span>
          <span class="index-name">${titleOf(p)}</span>
          <span class="index-where">${where}</span>
          <span class="index-desc" data-i18n="${p.descKey}">${t(p.descKey)}</span>
          <span class="index-tech">${p.tech.map(term).join(', ')}</span>
          <span class="visually-hidden" data-i18n="proj_new_tab">${t('proj_new_tab')}</span>
        </a>
      </li>`;
}

export function Projects() {
    const rows = projects.map(Row).join('');
    const pane = projects.map((p, i) => `
      <div class="pane-pic${i === 0 ? ' is-active' : ''}" data-pane="${i}">${picture(p, 'pane-img')}</div>`).join('');
    const urls = projects.map((p, i) => `<span class="pane-url${i === 0 ? ' is-active' : ''}" data-pane-url="${i}">${host(p.href)}</span>`).join('');
    const kept = privateProjects.map((p) => `
      <li class="repo">
        <p class="repo-meta"><i class="ph ph-lock-simple" aria-hidden="true"></i><span><span data-i18n="${p.typeKey}">${t(p.typeKey)}</span>, ${p.year}</span></p>
        <h4 class="repo-name">${titleOf(p)}</h4>
        <p class="repo-desc" data-i18n="${p.descKey}">${t(p.descKey)}</p>
        <ul class="repo-points" role="list">${p.highlights.map((k) => `<li data-i18n="${k}">${t(k)}</li>`).join('')}</ul>
        <ul class="chips" role="list">${p.tech.map((x) => `<li class="chip">${x}</li>`).join('')}</ul>
      </li>`).join('');

    return `
    <section id="projects" class="section container" aria-labelledby="projects-title">
      <h2 id="projects-title" data-i18n="projects_title">${t('projects_title')}</h2>
      <div class="grid-12 index">
        <ol class="index-list lg:col-span-6" role="list">${rows}</ol>
        <div class="index-pane lg:col-span-6" aria-hidden="true">
          <div class="browser browser--lg">
            ${bar(urls)}
            <div class="pane-frame">${pane}</div>
          </div>
        </div>
      </div>

      <div class="grid-12 built">
        <div class="lg:col-span-4">
          <h3 data-i18n="proj_private_title">${t('proj_private_title')}</h3>
          <p class="section-note" data-i18n="proj_private_note">${t('proj_private_note')}</p>
        </div>
        <ul class="repos lg:col-span-8" role="list">${kept}</ul>
      </div>
    </section>
  `;
}

export function initProjects() {
    const list = document.querySelector('.index-list');
    const pics = document.querySelectorAll('[data-pane]');
    const urls = document.querySelectorAll('[data-pane-url]');
    if (!list || !pics.length) return;

    let active = 0;
    const show = (i) => {
        if (i === active) return;
        [pics, urls].forEach((set) => {
            set[active]?.classList.remove('is-active');
            set[i]?.classList.add('is-active');
        });
        active = i;
    };

    list.querySelectorAll('[data-preview]').forEach((row) => {
        const i = Number(row.dataset.preview);
        row.addEventListener('pointerenter', () => show(i));
        row.addEventListener('focus', () => show(i));
    });
}
