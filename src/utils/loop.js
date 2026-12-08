/**
 * @file loop.js
 * @description A demo that steps on its own (the request through the architecture, the script
 * running line by line). It only runs while it is on screen, pauses on hover and on focus,
 * and has its own pause button (WCAG 2.2.2). Under reduced motion it waits for that button.
 *
 * Markup: a root with [data-loop] holding the moving part [data-loop-stage] and, beside it,
 * a button [data-loop-toggle] whose <span> is the label. Hover and focus pause the stage only,
 * so pressing the button always does what it says.
 */

import { I18n } from './i18n.js';

/**
 * @param {HTMLElement} root
 * @param {() => number | void} step  Advances one step; may return the delay before the next one.
 * @param {number} interval           Default delay between steps, in ms.
 */
export function startLoop(root, step, interval) {
    const btn = root.querySelector('[data-loop-toggle]');
    const stage = root.querySelector('[data-loop-stage]') ?? root;
    const label = btn?.querySelector('span');
    const icon = btn?.querySelector('.loop-icon');
    const state = {
        seen: false,
        hover: false,
        focus: false,
        held: matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
    let timer = null;

    const running = () => state.seen && !state.hover && !state.focus && !state.held;

    const schedule = (delay) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            timer = null;
            const next = step();
            if (running()) schedule(typeof next === 'number' ? next : interval);
        }, delay);
    };

    const sync = () => {
        const run = running();
        root.classList.toggle('is-running', run);
        if (run && !timer) schedule(interval);
        if (!run) {
            clearTimeout(timer);
            timer = null;
        }
        if (label) {
            const key = state.held ? 'loop_play' : 'loop_pause';
            label.setAttribute('data-i18n', key);
            label.textContent = I18n.t(key);
        }
        if (icon) icon.className = `ph ${state.held ? 'ph-play' : 'ph-pause'} loop-icon`;
    };

    btn?.addEventListener('click', () => {
        state.held = !state.held;
        sync();
    });

    [
        ['pointerenter', 'hover', true],
        ['pointerleave', 'hover', false],
        ['focusin', 'focus', true],
        ['focusout', 'focus', false],
    ].forEach(([type, key, value]) => stage.addEventListener(type, () => {
        state[key] = value;
        sync();
    }));

    new IntersectionObserver(([entry]) => {
        state.seen = entry.isIntersecting;
        sync();
    }, { threshold: 0.25 }).observe(root);

    sync();
}
