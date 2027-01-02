/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        paper: '#FFFFFF',
        ink: '#1F172E',
        muted: '#5E5270',
        purple: '#7A4988',
        'purple-soft': '#F3ECF8',
        pink: '#C95B82',
        'pink-soft': '#FBEFF4',
        orange: '#C8785D',
        'orange-soft': '#FAF0EC',
        sky: '#4F7CAC',
        'sky-soft': '#EEF4FA',
        butter: '#D9A05B',
        'butter-soft': '#FDF6EC',
        mint: '#3F8872',
        'mint-soft': '#ECF5F2',
      },
      fontFamily: {
        display: ['"Sora"', '"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
