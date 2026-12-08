/**
 * @file Automation.js
 * @description "¿Qué automatizo?": the same short task written twice, with Playwright in
 * JavaScript and with Selenium in Python, behind two editor-style tabs. The script on show is
 * stepped through line by line the way a debugger runs it; the line running now is marked in
 * red. Without JavaScript the tabs are hidden and both scripts are printed whole.
 */

import { I18n } from '../utils/i18n.js';
import { startLoop } from '../utils/loop.js';

const SCRIPTS = [
    {
        id: 'js',
        tab: 'Playwright (JavaScript)',
        labelKey: 'auto_code_label_js',
        keywords: /\b(import|from|const|await|for|of)\b/g,
        code: [
            "import { chromium } from 'playwright';",
            "import { writeFile } from 'node:fs/promises';",
            '',
            'const browser = await chromium.launch();',
            'const page = await browser.newPage();',
            'await page.goto(URL_PORTAL);',
            "await page.getByRole('button', { name: 'Filtrar' }).click();",
            '',
            "const filas = await page.locator('table tbody tr').all();",
            'const lineas = [];',
            'for (const fila of filas) {',
            "  const celdas = await fila.locator('td').allInnerTexts();",
            "  lineas.push(celdas.join(';'));",
            '}',
            '',
            "await writeFile('reporte.csv', lineas.join('\\n'));",
            'await browser.close();',
        ],
        // The order the lines run in (1-based): the loop body three times, then the end.
        run: [1, 2, 4, 5, 6, 7, 9, 10, 11, 12, 13, 11, 12, 13, 11, 12, 13, 16, 17],
    },
    {
        id: 'py',
        tab: 'Selenium (Python)',
        labelKey: 'auto_code_label',
        keywords: /\b(from|import|with|as|for|in)\b/g,
        code: [
            'from selenium import webdriver',
            'from selenium.webdriver.common.by import By',
            'import csv',
            '',
            'driver = webdriver.Chrome()',
            'driver.get(URL_PORTAL)',
            'filas = driver.find_elements(By.CSS_SELECTOR, "tr")',
            '',
            'with open("reporte.csv", "w", newline="") as f:',
            '    salida = csv.writer(f)',
            '    for fila in filas:',
            '        celdas = fila.find_elements(By.TAG_NAME, "td")',
            '        salida.writerow([c.text for c in celdas])',
            '',
            'driver.quit()',
        ],
        run: [1, 2, 3, 5, 6, 7, 9, 10, 11, 12, 13, 11, 12, 13, 11, 12, 13, 15],
    },
];

/** Minimal colouring: strings and keywords. The input is our own constant code. */
function highlight(line, keywords) {
    const escaped = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return escaped
        .split(/("[^"]*"|'[^']*')/)
        .map((part) => (/^["']/.test(part)
            ? `<span class="tok-s">${part}</span>`
            : part.replace(keywords, '<span class="tok-k">$1</span>')))
        .join('');
}

function Panel(s, i) {
    const t = (k) => I18n.t(k);
    const first = s.run[0];
    const lines = s.code.map((line, n) => `<span class="code-line${n + 1 === first ? ' is-current' : ''}" data-line="${n + 1}">${highlight(line, s.keywords) || ' '}</span>`).join('');

    return `
      <div class="code-panel${i === 0 ? ' is-active' : ''}" id="code-${s.id}" role="tabpanel" aria-labelledby="tab-${s.id}">
        <pre class="code" tabindex="0" aria-label="${t(s.labelKey)}" data-i18n-label="${s.labelKey}"><code>${lines}</code></pre>
      </div>`;
}

export function Automation() {
    const t = (k) => I18n.t(k);

    const tabs = SCRIPTS.map((s, i) => `
          <button type="button" class="code-tab" role="tab" id="tab-${s.id}" aria-controls="code-${s.id}"
            aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-tab="${i}">${s.tab}</button>`).join('');

    return `
    <section id="automation" class="section container" aria-labelledby="automation-title">
      <div class="grid-12 auto-grid">
        <figure class="code-figure lg:col-span-7" data-loop data-code>
          <div class="code-tabs" role="tablist" aria-label="${t('auto_tabs_label')}" data-i18n-label="auto_tabs_label">${tabs}
          </div>
          <div data-loop-stage>${SCRIPTS.map(Panel).join('')}
          </div>
          <figcaption class="code-caption">
            <span data-i18n="auto_caption">${t('auto_caption')}</span>
            <button type="button" class="btn btn-secondary loop-toggle" data-loop-toggle>
              <i class="ph ph-pause loop-icon" aria-hidden="true"></i><span data-i18n="loop_pause">${t('loop_pause')}</span>
            </button>
          </figcaption>
        </figure>

        <div class="auto-text lg:col-span-4 lg:col-start-9">
          <h2 id="automation-title" data-i18n="auto_title">${t('auto_title')}</h2>
          <p class="lead section-lead" data-i18n="auto_lead">${t('auto_lead')}</p>
        </div>
      </div>
    </section>
  `;
}

export function initAutomation() {
    const root = document.querySelector('[data-code]');
    if (!root) return;

    const tabs = [...root.querySelectorAll('[data-tab]')];
    const panels = [...root.querySelectorAll('.code-panel')];
    let active = 0;
    let at = 0;

    const mark = () => {
        const line = SCRIPTS[active].run[at];
        panels[active].querySelectorAll('.code-line').forEach((el) => {
            el.classList.toggle('is-current', Number(el.dataset.line) === line);
        });
    };

    const select = (i, focus) => {
        active = i;
        at = 0;
        tabs.forEach((tab, n) => {
            tab.setAttribute('aria-selected', String(n === i));
            tab.tabIndex = n === i ? 0 : -1;
        });
        panels.forEach((panel, n) => panel.classList.toggle('is-active', n === i));
        mark();
        if (focus) tabs[i].focus();
    };

    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i, false));
        // Arrow keys move between tabs, as in any tab list.
        tab.addEventListener('keydown', (e) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            select((i + step + tabs.length) % tabs.length, true);
        });
    });

    startLoop(root, () => {
        const run = SCRIPTS[active].run;
        at = (at + 1) % run.length;
        mark();
        // A breath at the end of the run before it starts again.
        return at === run.length - 1 ? 2400 : 650;
    }, 650);
}
