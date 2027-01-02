/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8FAFC',
        paper: '#FFFFFF',
        ink: '#0F172A',
        muted: '#475569',
        purple: '#4338CA',
        'purple-soft': '#EEF2FF',
        pink: '#0F766E',
        'pink-soft': '#F0FDFA',
        orange: '#2563EB',
        'orange-soft': '#EFF6FF',
        sky: '#0284C7',
        'sky-soft': '#F0F9FF',
        butter: '#FDE68A',
        'butter-soft': '#F1F5F9',
        mint: '#0D9488',
        'mint-soft': '#ECFDF5',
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
