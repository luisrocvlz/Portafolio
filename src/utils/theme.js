/**
 * @file theme.js
 * @description Dark/light mode manager. Reads from localStorage and system preferences.
 * An inline script in index.html applies the saved mode before the first paint; init() keeps
 * the toggle icon in step with it.
 */

export const Theme = {
    /** Read lazily, so this module can also be imported at build time (no document there). */
    get htmlEl() {
        return document.documentElement;
    },

    /** Initialize theme from localStorage or system preference */
    init() {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch { /* storage blocked */ }
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        this.htmlEl.classList.toggle('dark', saved === 'dark' || (!saved && prefersDark));
        this._sync();
    },

    /** Toggle between dark and light mode */
    toggle() {
        const isDark = this.htmlEl.classList.toggle('dark');
        try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch { /* storage blocked */ }
        this._sync();
    },

    _sync() {
        const isDark = this.htmlEl.classList.contains('dark');

        const icon = document.getElementById('theme-icon');
        if (icon) icon.className = `ph ${isDark ? 'ph-sun' : 'ph-moon'} text-lg`;
    },
};
