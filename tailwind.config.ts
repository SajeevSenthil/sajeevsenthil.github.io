import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      // every 5% step, so greys can be tuned finely
      opacity: Object.fromEntries(Array.from({ length: 21 }, (_, i) => [String(i * 5), String(i / 20)])),
      maxWidth: {
        page: '72rem',
      },
    },
  },
  plugins: [],
};

export default config;
