import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-playfair)'],
      },
      colors: {
        pink: {
          50: '#FFF5F7',
          100: '#FFEBF0',
          500: '#FF69B4',
          600: '#F54291',
        },
      },
    },
  },
  plugins: [],
}
export default config
