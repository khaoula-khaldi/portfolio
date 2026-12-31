/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F0',
        paper: '#FFFFFF',
        ink: '#1E1633',
        muted: '#594D70',
        purple: '#7C3AED',
        'purple-soft': '#EDE9FE',
        pink: '#EC4899',
        'pink-soft': '#FCE7F3',
        orange: '#FF6B35',
        'orange-soft': '#FFEDD5',
        sky: '#0EA5E9',
        'sky-soft': '#E0F2FE',
        butter: '#FACC15',
        'butter-soft': '#FEF3C7',
        mint: '#10B981',
        'mint-soft': '#D1FAE5',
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
