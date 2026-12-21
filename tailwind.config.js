/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        raw: {
          bg: '#FFFFFF',
          ink: '#000000',
          muted: '#3F3F46',
          subtle: '#52525B',
          sunken: '#F0F0F0',
          hover: '#E8E8E8',
          link: '#0000FF',
          invertMuted: '#D4D4D8',
          success: '#008000',
          error: '#CC0000',
          warn: '#9A3412',
          disabledBorder: '#CCCCCC',
          disabledBg: '#F5F5F5',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'Impact', 'sans-serif'],
        sans: ['"Work Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderWidth: {
        3: '3px',
        5: '5px',
      },
    },
  },
  plugins: [],
}
