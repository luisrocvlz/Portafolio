/**
 * @file Contact.js
 * @description "¿Trabajamos juntos?": the close, printed on the ultramarine field. The form posts
 * to Formspree; LinkedIn and the CV sit beside it as the plain contact details.
 */

import { I18n } from '../utils/i18n.js';

export function Contact() {
    const t = (k) => I18n.t(k);
    const cv = I18n.cv();

    const field = (id, name, key, control) => `
        <div class="form-row">
          <label for="${id}" class="field-label" data-i18n="${key}">${t(key)}</label>
          ${control}
        </div>`;

    return `
    <section id="contact" class="field contact" aria-labelledby="contact-title">
      <div class="container grid-12">
        <div class="lg:col-span-5">
          <h2 id="contact-title" data-i18n="contact_title">${t('contact_title')}</h2>
          <p class="lead contact-lead" data-i18n="contact_lead">${t('contact_lead')}</p>
          <ul class="contact-links" role="list">
            <li>
              <a href="https://www.linkedin.com/in/luisrocavelasquez/" target="_blank" rel="noopener" class="btn btn-secondary">
                <i class="ph ph-linkedin-logo text-xl" aria-hidden="true"></i><span>LinkedIn</span>
              </a>
            </li>
            <li>
              <a href="${cv.href}" download="${cv.file}" data-cv class="btn btn-secondary">
                <i class="ph ph-file-pdf text-xl" aria-hidden="true"></i><span data-i18n="contact_cv">${t('contact_cv')}</span>
              </a>
            </li>
          </ul>
        </div>

        <form action="https://formspree.io/f/xkgdbnza" method="POST" class="contact-form lg:col-span-6 lg:col-start-7">
          ${field('contact-name', 'name', 'contact_name', '<input id="contact-name" type="text" name="name" autocomplete="name" required class="field-input">')}
          ${field('contact-email', 'email', 'contact_email', '<input id="contact-email" type="email" name="email" autocomplete="email" required class="field-input">')}
          ${field('contact-message', 'message', 'contact_msg', '<textarea id="contact-message" name="message" rows="4" required class="field-input"></textarea>')}
          <button type="submit" class="btn btn-primary contact-send">
            <i class="ph ph-paper-plane-right text-lg" aria-hidden="true"></i>
            <span data-i18n="contact_btn_send">${t('contact_btn_send')}</span>
          </button>
        </form>
      </div>
    </section>
  `;
}
