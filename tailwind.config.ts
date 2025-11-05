import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Burial Savings inspired color palette
        primary: {
          50: '#f0f8fb',
          100: '#e1f1f7',
          200: '#bde3ef',
          300: '#85cce2',
          400: '#47b0d1',
          500: '#2b8fb8',
          600: '#1f6f9c',
          700: '#1a5a7e',
          800: '#1a4a68',
          900: '#0f2f42',
        },
        secondary: {
          50: '#f8f9fa',
          100: '#f1f3f4',
          200: '#e3e6e8',
          300: '#d1d5d9',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        accent: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        }
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'raleway': ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
