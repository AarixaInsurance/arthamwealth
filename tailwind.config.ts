import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F6F2',
        'navy-deep': '#0B223D',
        navy: '#133155',
        ocean: '#185083',
        teal: '#1A96A6',
        cyan: '#11B5CA',
        gold: '#C9A23F',
        'gold-soft': '#D1B055',
        stone: '#DDD9CE',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
