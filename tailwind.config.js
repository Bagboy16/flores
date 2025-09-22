/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        sunflower: {
          50: '#FFFCF0',
          100: '#FFF6D6',
          200: '#FFED9C',
          300: '#FFE368',
          400: '#FFD332',
          500: '#FFC107',
          600: '#E0A800',
          700: '#B38300',
          800: '#805C00',
          900: '#4D3600'
        }
      },
      fontFamily: {
        script: ['"Dancing Script"', 'cursive'],
        display: ['"Playfair Display"', 'serif']
      },
      backgroundImage: {
        'soft-sunrise': 'radial-gradient(1200px 600px at 20% 10%, #FFF3B0 0%, transparent 60%), radial-gradient(800px 400px at 80% 20%, #FFE69C 0%, transparent 60%), radial-gradient(1000px 500px at 50% 90%, #FFF8D6 0%, transparent 60%)'
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
          '100%': { transform: 'translateY(0) rotate(0deg)' }
        },
        drift: {
          '0%': { transform: 'translateY(-10%) translateX(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '50%': { transform: 'translateY(50%) translateX(10px) rotate(6deg)', opacity: '0.8' },
          '100%': { transform: 'translateY(110%) translateX(-10px) rotate(-6deg)', opacity: '0' }
        },
        type: {
          '0%': { width: '0ch' },
          '100%': { width: '60ch' }
        },
        sideLeft: {
          '0%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(180px)' },
          '100%': { transform: 'translateX(0)' }
        },
        sideRight: {
          '0%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-180px)' },
          '100%': { transform: 'translateX(0)' }
        },
        memoryFloat: {
          '0%': { transform: 'translateY(0) rotate(var(--tw-rotate, 0deg))' },
          '50%': { transform: 'translateY(-8px) rotate(var(--tw-rotate, 0deg))' },
          '100%': { transform: 'translateY(0) rotate(var(--tw-rotate, 0deg))' }
        },
        sineX: {
          '0%': { transform: 'translateX(-6px)' },
          '50%': { transform: 'translateX(6px)' },
          '100%': { transform: 'translateX(-6px)' }
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' }
        },
        wobble: {
          '0%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(0.4deg)' },
          '100%': { transform: 'rotate(0deg)' }
        },
        bunnyWalk: {
          '0%': { transform: 'translateX(-8px) translateY(-6px) rotate(-2deg)' },
          '25%': { transform: 'translateX(-2px) translateY(-6px) rotate(-1deg)' },
          '50%': { transform: 'translateX(8px) translateY(-6px) rotate(2deg)' },
          '75%': { transform: 'translateX(2px) translateY(-6px) rotate(1deg)' },
          '100%': { transform: 'translateX(-8px) translateY(-6px) rotate(-2deg)' }
        }
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        drift: 'drift 12s linear infinite',
        type: 'type 6s steps(60) 1 forwards',
        sideLeft: 'sideLeft 18s ease-in-out infinite',
        sideRight: 'sideRight 18s ease-in-out infinite',
        memoryFloat: 'memoryFloat 12s ease-in-out infinite',
        sineX: 'sineX 10s ease-in-out infinite',
        blink: 'blink 1s steps(2, start) infinite',
        wobble: 'wobble 12s ease-in-out infinite',
        bunnyWalk: 'bunnyWalk 7s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
