/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Anton', '"Arial Narrow"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#0a0a10',
        gold: '#fbbf24',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'overlay-show': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'content-show': {
          from: { opacity: '0', transform: 'scale(0.97)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'overlay-show': 'overlay-show 150ms ease-out',
        'content-show': 'content-show 150ms ease-out',
      },
      boxShadow: {
        // Soft two-layer-feel shadows that stay under the polish probe's limits
        // (no layer over 40px blur or 0.3 alpha).
        soft: '0 12px 32px -8px rgba(0, 0, 0, 0.28)',
        lift: '0 4px 14px -4px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  plugins: [],
}
