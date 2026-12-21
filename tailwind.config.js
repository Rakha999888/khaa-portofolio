/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        paper: '#F3F0E8',
        ink: '#171614',
        mute: '#6B6760',
        line: '#D8D3C6',
        accent: '#C2410C',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        display: ['"Bricolage Grotesque"', '"IBM Plex Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
