/** @type {import('tailwindcss').Config} */

// Every colour comes from the Hallmark tokens in src/styles/tokens.css.
// `colors` replaces Tailwind's palette on purpose, so no stock swatch can slip back in.
const token = (name) => `var(--color-${name})`;

export default {
    content: [
        './index.html',
        './404.html',
        './src/**/*.{js,html}',
    ],
    darkMode: 'class',
    // base.css owns .container (the Hallmark 1440 cap and gutter); Tailwind's would override it.
    corePlugins: {
        container: false,
    },
    theme: {
        colors: {
            transparent: 'transparent',
            current: 'currentColor',
            inherit: 'inherit',
            paper: token('paper'),
            'paper-2': token('paper-2'),
            'paper-3': token('paper-3'),
            ink: token('ink'),
            'ink-2': token('ink-2'),
            muted: token('muted'),
            rule: token('rule'),
            accent: token('accent'),
            'accent-ink': token('accent-ink'),
            focus: token('focus'),
            field: token('field'),
            'field-ink': token('field-ink'),
            mark: token('mark'),
            'mark-ink': token('mark-ink'),
        },
        fontFamily: {
            sans: 'var(--font-body)',
            body: 'var(--font-body)',
            display: 'var(--font-display)',
        },
        extend: {
            fontSize: {
                display: 'var(--text-display)',
                section: 'var(--text-section)',
                title: 'var(--text-title)',
                lead: 'var(--text-lead)',
            },
            letterSpacing: {
                display: 'var(--tracking-display)',
            },
            spacing: {
                'section-s': 'var(--section-gap-s)',
                section: 'var(--section-gap)',
                'section-l': 'var(--section-gap-l)',
            },
            transitionDuration: {
                micro: 'var(--dur-micro)',
                short: 'var(--dur-short)',
            },
            animation: {
                'fade-in': 'fadeIn var(--dur-long) var(--ease-out) both',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(8px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
};
