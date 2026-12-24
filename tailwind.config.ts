import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rx: {
          ground: 'var(--rx-ground)',
          surface: 'var(--rx-surface)',
          ink: 'var(--rx-ink)',
          soft: 'var(--rx-ink-soft)',
          petrol: 'var(--rx-petrol)',
          mint: 'var(--rx-mint)',
          coral: 'var(--rx-coral)',
          hairline: 'var(--rx-hairline)',
          control: 'var(--rx-control)',
          error: 'var(--rx-error)',
          success: 'var(--rx-success)',
        },
      },
      fontFamily: {
        sans: ['var(--font-schibsted)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'content': '1200px',
      },
    },
  },
  plugins: [],
};
export default config;
