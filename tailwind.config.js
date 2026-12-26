/** Theme colours come from CSS variables in src/index.css; color-mix lets opacity modifiers (bg-accent/20) work. */
const token = (name) => `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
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
      },
      fontFamily: {
        sans: ['Archivo Variable', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
