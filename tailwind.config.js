/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        raw: {
          bg: 'var(--raw-bg)',
          ink: 'var(--raw-ink)',
          muted: 'var(--raw-muted)',
          subtle: 'var(--raw-subtle)',
          sunken: 'var(--raw-sunken)',
          hover: 'var(--raw-hover)',
          link: 'var(--raw-link)',
          panelBg: 'var(--raw-panel-bg)',
          panelInk: 'var(--raw-panel-ink)',
          panelMuted: 'var(--raw-panel-muted)',
          success: 'var(--raw-success)',
          error: 'var(--raw-error)',
          warn: 'var(--raw-warn)',
          disabledBorder: 'var(--raw-disabled-border)',
          disabledBg: 'var(--raw-disabled-bg)',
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
