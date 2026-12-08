/**
 * @file Walk.js
 * @description The signature, printed on the hero's ultramarine field: a hexagonal (ports and
 * adapters) architecture drawn top to bottom, with a request that walks it one layer at a time.
 * The current layer is ringed and marked in field-ink (Grid never puts red on the ultramarine).
 * Without JavaScript it stands still on the first layer; the next section explains each step.
 */

import { I18n } from '../utils/i18n.js';
import { startLoop } from '../utils/loop.js';

const CX = 240;
// Layer centres, top to bottom: screen, use case, domain, repository port, HTTP adapter.
const Y = [36, 175, 270, 365, 500];
const STEPS = Y.length;

const label = (key, x, y, cls = 'walk-label') =>
    `<text x="${x}" y="${y}" class="${cls}" text-anchor="middle" data-i18n="${key}">${I18n.t(key)}</text>`;

const rect = (cls, cx, cy, w, h) =>
    `<rect class="${cls}" x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}"/>`;

/** A hexagon with its points at top and bottom. */
const hex = (cx, cy, rx, ry, inset) =>
    [[cx, cy - ry], [cx + rx, cy - ry + inset], [cx + rx, cy + ry - inset], [cx, cy + ry], [cx - rx, cy + ry - inset], [cx - rx, cy - ry + inset]]
        .map((p) => p.join(',')).join(' ');

const halo = (i, w, h) => `<rect class="walk-halo" data-node="${i}" x="${CX - w / 2 - 7}" y="${Y[i] - h / 2 - 7}" width="${w + 14}" height="${h + 14}"/>`;

function Drawing() {
    return `
    <svg class="walk-svg" viewBox="0 0 480 540" role="img" aria-labelledby="walk-title">
      <title id="walk-title" data-i18n="sys_fig_label">${I18n.t('sys_fig_label')}</title>

      <polygon class="walk-app" points="${hex(CX, 270, 200, 178, 89)}"/>
      <text x="474" y="128" class="walk-caption" text-anchor="end" data-i18n="sys_n_app">${I18n.t('sys_n_app')}</text>

      <line class="walk-wire" x1="${CX}" y1="${Y[0]}" x2="${CX}" y2="${Y[4]}"/>
      <line class="walk-wire" x1="${CX + 100}" y1="${Y[4]}" x2="368" y2="${Y[4]}"/>
      ${rect('walk-port', CX, 92, 14, 14)}
      ${rect('walk-port', CX, 448, 14, 14)}

      ${halo(0, 200, 52)}
      ${rect('walk-solid', CX, Y[0], 200, 52)}
      ${label('sys_n_screen', CX, Y[0] + 6, 'walk-label walk-label--solid')}

      ${halo(1, 180, 52)}
      ${rect('walk-plain', CX, Y[1], 180, 52)}
      ${label('sys_n_usecase', CX, Y[1] + 6)}

      <polygon class="walk-halo" data-node="2" points="${hex(CX, Y[2], 96, 68, 34)}"/>
      <polygon class="walk-solid" points="${hex(CX, Y[2], 84, 56, 28)}"/>
      ${label('sys_n_domain', CX, Y[2] + 6, 'walk-label walk-label--solid')}

      ${halo(3, 180, 56)}
      ${rect('walk-plain', CX, Y[3], 180, 56)}
      ${label('sys_n_repo', CX, Y[3] - 2)}
      ${label('sys_n_port', CX, Y[3] + 18, 'walk-sub')}

      ${halo(4, 200, 52)}
      ${rect('walk-solid', CX, Y[4], 200, 52)}
      ${label('sys_n_adapter', CX, Y[4] + 6, 'walk-label walk-label--solid')}

      ${rect('walk-plain', 420, Y[4], 104, 52)}
      ${label('sys_n_api', 420, Y[4] + 6)}

      <rect class="walk-packet" x="${96 - 8}" y="${Y[0] - 8}" width="16" height="16"/>
    </svg>
  `;
}

export function Walk() {
    return `
    <figure class="walk" data-loop data-walk data-step="0">
      <div class="walk-stage" data-loop-stage>${Drawing()}</div>
      <button type="button" class="btn btn-secondary loop-toggle" data-loop-toggle>
        <i class="ph ph-pause loop-icon" aria-hidden="true"></i><span data-i18n="loop_pause">${I18n.t('loop_pause')}</span>
      </button>
    </figure>
  `;
}

export function initWalk() {
    const root = document.querySelector('[data-walk]');
    if (!root) return;

    let step = 0;
    startLoop(root, () => {
        step = (step + 1) % STEPS;
        root.dataset.step = String(step);
        // A longer hold at the adapter, before the answer goes back up to the screen.
        return step === STEPS - 1 ? 2600 : 1600;
    }, 1600);
}
