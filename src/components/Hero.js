/**
 * @file Hero.js
 * @description The first sheet. The name at Grid's poster scale with a text caret after it, one
 * sentence and two actions on columns 1 to 7; from the column 8 line to the right edge, an
 * ultramarine field carrying the signature: a request walking the hexagonal architecture.
 */

import { I18n } from '../utils/i18n.js';
import { Walk } from './Walk.js';

export function Hero() {
    return `
    <section id="top" class="hero" aria-labelledby="hero-title">
      <div class="hero-text">
        <h1 id="hero-title" class="poster-head">Luis Roca<br>Velásquez<span class="caret" aria-hidden="true"></span></h1>
        <p class="lead hero-line" data-i18n="hero_line">${I18n.t('hero_line')}</p>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary" data-i18n="hero_btn_work">${I18n.t('hero_btn_work')}</a>
          <a href="https://www.linkedin.com/in/luisrocavelasquez/" target="_blank" rel="noopener" class="btn btn-secondary">
            <i class="ph ph-linkedin-logo text-xl" aria-hidden="true"></i>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      <div class="hero-walk field">${Walk()}</div>
    </section>
  `;
}
