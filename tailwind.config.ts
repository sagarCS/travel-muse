import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        // Warm terracotta and earth tones for travel vibes
        terracotta: {
          50: '#fef7f4',
          100: '#fdeee8',
          200: '#fbd9cc',
          300: '#f7b8a0',
          400: '#f18f6d',
          500: '#e86f47',
          600: '#d4542d',
          700: '#b14324',
          800: '#923922',
          900: '#783421',
          950: '#41180d',
        },
        // Deep ocean blue
        ocean: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#b9e5fe',
          300: '#7cd1fd',
          400: '#36b9fa',
          500: '#0c9feb',
          600: '#0080c9',
          700: '#0166a3',
          800: '#065686',
          900: '#0b476f',
          950: '#072d4a',
        },
        // Warm sand
        sand: {
          50: '#fdfcfa',
          100: '#f9f6f0',
          200: '#f2ebdd',
          300: '#e8dbc4',
          400: '#dcc6a4',
          500: '#cfad84',
          600: '#c0956a',
          700: '#a87a55',
          800: '#8a6449',
          900: '#71533e',
          950: '#3c2a1f',
        },
        // Forest green
        forest: {
          50: '#f3faf3',
          100: '#e3f5e3',
          200: '#c8eac9',
          300: '#9dd9a0',
          400: '#6bc06f',
          500: '#46a44b',
          600: '#358839',
          700: '#2d6c30',
          800: '#28562a',
          900: '#234724',
          950: '#0f2610',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-mesh': `
          radial-gradient(at 40% 20%, hsla(28,100%,74%,0.3) 0px, transparent 50%),
          radial-gradient(at 80% 0%, hsla(189,100%,56%,0.2) 0px, transparent 50%),
          radial-gradient(at 0% 50%, hsla(355,100%,93%,0.3) 0px, transparent 50%),
          radial-gradient(at 80% 50%, hsla(340,100%,76%,0.2) 0px, transparent 50%),
          radial-gradient(at 0% 100%, hsla(22,100%,77%,0.3) 0px, transparent 50%),
          radial-gradient(at 80% 100%, hsla(242,100%,70%,0.1) 0px, transparent 50%)
        `,
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'gradient': 'gradient 8s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
