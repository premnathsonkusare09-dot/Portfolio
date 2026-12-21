/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        navy: {
          950: '#0B1220',
          900: '#101A2B',
          850: '#152238',
          800: '#1B2B45',
        },
        cyan: {
          electric: '#38BDF8',
        },
        teal: {
          accent: '#2DD4BF',
        },
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(2, 6, 23, 0.35)',
        'card-light': '0 10px 30px -12px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
