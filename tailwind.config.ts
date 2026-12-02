import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: {
    colors: { ink: '#080A12', panel: '#101421', line: 'rgba(255,255,255,.09)', muted: '#8A91A5', violet: '#8B5CF6', cyan: '#55D6FF' },
    fontFamily: { sans: ['var(--font-geist-sans)', 'Arial', 'sans-serif'] },
    boxShadow: { glow: '0 0 80px rgba(139,92,246,.22)', card: '0 24px 80px rgba(0,0,0,.28)' },
    backgroundImage: { 'hero-grid': 'linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)' }
  }}, plugins: []
};
export default config;
