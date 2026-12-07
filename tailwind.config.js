const { spacing } = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{tsx,ts}',
    './components/**/*.{tsx,ts}',
    './layouts/**/*.{tsx,ts}',
    './app/**/*.{tsx,ts}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#021024',
        'bg-end': '#04173a',
        deep: '#052659',
        card: '#06224a',
        'card-inset': '#04173a',
        'mid-deep': '#0a3a73',
        mid: '#5483B3',
        label: '#7DA0CA',
        muted: '#9bbcdc',
        pale: '#C1E8FF',
        'chip-text': '#dbeeff',
        gold: '#E0B341',
        'term-green': '#7DD1A6',
        terminal: {
          bg: '#020e22',
          bar: '#06182f',
          comment: '#5e7ba3'
        }
      },
      fontFamily: {
        clash: ['"Clash Display"', 'sans-serif'],
        sans: ['var(--font-open-sans)', '"Open Sans"', 'sans-serif'],
        mono: ['var(--font-space-mono)', '"Space Mono"', 'monospace']
      },
      boxShadow: {
        card: '0 14px 36px rgba(0,0,0,0.32)',
        'card-hover': '0 24px 50px rgba(0,0,0,0.50)',
        panel: '0 20px 50px rgba(0,0,0,0.45)',
        nav: '0 10px 30px rgba(0,0,0,0.35)',
        pale: '0 12px 28px rgba(0,0,0,0.35)',
        modal: '0 30px 80px rgba(0,0,0,0.60)'
      },
      keyframes: {
        blobMorph: {
          '0%,100%': {
            borderRadius: '62% 38% 55% 45% / 50% 58% 42% 50%',
            transform: 'translate(0,0) rotate(0deg)'
          },
          '50%': {
            borderRadius: '40% 60% 42% 58% / 60% 40% 60% 40%',
            transform: 'translate(14px,-10px) rotate(10deg)'
          }
        },
        tiltIn: {
          '0%': { transform: 'translateY(16px) scale(0.97)', opacity: '0' },
          '60%': { transform: 'translateY(-4px) scale(1.01)' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' }
        },
        blink: {
          '0%,49%': { opacity: '1' },
          '50%,100%': { opacity: '0' }
        },
        bob: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' }
        },
        modalIn: {
          '0%': { transform: 'translateY(30px) scale(0.96)', opacity: '0' },
          '60%': { transform: 'translateY(-4px) scale(1.01)' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' }
        },
        bgdrift: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      animation: {
        blobMorph: 'blobMorph 10s ease-in-out infinite',
        'blobMorph-slow': 'blobMorph 12s ease-in-out infinite 1s',
        tiltIn: 'tiltIn 0.6s cubic-bezier(0.34,1.56,0.64,1) both',
        blink: 'blink 1s steps(1) infinite',
        bob: 'bob 2s ease-in-out infinite',
        modalIn: 'modalIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
        bgdrift: 'bgdrift 16s ease-in-out infinite'
      },
      typography: () => ({
        DEFAULT: {
          css: {
            color: '#C1E8FF',
            a: {
              color: '#5483B3',
              '&:hover': { color: '#C1E8FF' }
            },
            'h2,h3,h4': {
              'scroll-margin-top': spacing[32]
            }
          }
        }
      })
    }
  },
  plugins: [require('@tailwindcss/typography')]
};
