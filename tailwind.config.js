/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#101F30',
        ink: '#1B3044',
        ivory: '#F6F3EB',
        paper: '#FCFBF7',
        brass: '#B3945E',
        slate: '#788491',
        teal: '#315D61',
        terracotta: '#B85327',
        signal: '#C8754C',
        border: '#DEDCD3',
        espresso: '#181412',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        reading: '68ch',
      },
    },
  },
  plugins: [],
};
