/** Theme colours come from CSS variables in src/index.css; color-mix lets opacity modifiers (bg-accent/20) work. */
const token = (name) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  // on touch screens a tap would otherwise leave the hover style stuck
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        accent: token('--accent'),
        fill: token('--fill'),
        surface: token('--surface'),
        panel: token('--panel'),
        line: token('--line'),
        ink: token('--ink'),
        muted: token('--muted'),
        heading: token('--heading'),
        success: token('--success'),
        done: token('--done'),
        warm: token('--warm'),
      },
      borderRadius: { DEFAULT: '6px', md: '6px', lg: '12px' },
      fontFamily: {
        sans: ['Mona Sans Variable', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'IBM Plex Sans Arabic', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
