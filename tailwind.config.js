/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: 'rgb(var(--bg-cream) / <alpha-value>)',
        paper: 'rgb(var(--bg-paper) / <alpha-value>)',
        ink: 'rgb(var(--text-ink) / <alpha-value>)',
        muted: 'rgb(var(--text-muted) / <alpha-value>)',
        purple: 'rgb(var(--accent-indigo) / <alpha-value>)',
        'purple-soft': 'rgb(var(--accent-indigo-soft) / <alpha-value>)',
        pink: 'rgb(var(--accent-teal) / <alpha-value>)',
        'pink-soft': 'rgb(var(--accent-teal-soft) / <alpha-value>)',
        orange: 'rgb(var(--accent-blue) / <alpha-value>)',
        'orange-soft': 'rgb(var(--accent-blue-soft) / <alpha-value>)',
        sky: 'rgb(var(--accent-sky) / <alpha-value>)',
        'sky-soft': 'rgb(var(--accent-sky-soft) / <alpha-value>)',
        butter: '#FDE68A',
        'butter-soft': 'rgb(var(--bg-subtle) / <alpha-value>)',
        mint: '#0D9488',
        'mint-soft': 'rgb(var(--accent-teal-soft) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Sora"', '"IBM Plex Sans Arabic"', '"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Fraunces"', '"IBM Plex Sans Arabic"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Sans Arabic"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
