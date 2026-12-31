/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          primary: '#03040B',
          secondary: '#050817',
          section: '#070A16',
          card: '#0A1022',
          elevated: '#10152B',
          darkest: '#03040B',
          dark: '#050817',
          cardBorder: '#1A2342',
          cardHover: '#131A36',
          pill: 'rgba(245, 247, 255, 0.05)',
        },
        cosmic: {
          purple: '#8B2CFF',
          violet: '#A855F7',
          blue: '#2563FF',
          cyan: '#00D9FF',
          white: '#F5F7FF',
          muted: '#A7B0CA',
          glow: '#8B2CFF',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-purple': '0 0 25px -4px rgba(139, 44, 255, 0.55)',
        'glow-cyan': '0 0 25px -4px rgba(0, 217, 255, 0.55)',
        'glow-blue': '0 0 25px -4px rgba(37, 99, 255, 0.55)',
        'card-glow': '0 0 35px -8px rgba(139, 44, 255, 0.35)',
        'portal-glow': '0 0 50px -10px rgba(139, 44, 255, 0.65), inset 0 0 25px rgba(0, 217, 255, 0.35)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatRev 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(12px) rotate(-2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', filter: 'drop-shadow(0 0 15px rgba(139, 44, 255, 0.65))' },
          '50%': { opacity: '0.95', filter: 'drop-shadow(0 0 25px rgba(0, 217, 255, 0.85))' },
        }
      }
    },
  },
  plugins: [],
}
