/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Color palette: dark grey, medium grey, taupe, dark brown, rust, cream
        primary: '#623F2B',   // Rich dark brown (headings)
        secondary: '#9F9689', // Muted taupe
        accent: '#B76E2D',    // Rust/orange-brown (CTAs, highlights)
        muted: '#9F9689',    // Taupe
        light: '#FFF1E2',    // Cream off-white
        dark: '#1B1B1B',     // Very dark grey
        tertiary: '#555151', // Medium-dark grey
        white: '#FFFFFF',

        custom: {
          darkest: '#1B1B1B',
          dark: '#555151',
          brown: '#623F2B',
          taupe: '#9F9689',
          rust: '#B76E2D',
          cream: '#FFF1E2',
        },

        gray: {
          50: '#FFF1E2',
          100: '#F5E6D9',
          200: '#E8D9CC',
          300: '#9F9689',
          400: '#8A8380',
          500: '#555151',
          600: '#4A4545',
          700: '#3D3939',
          800: '#2A2828',
          900: '#1B1B1B',
        }
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
      },
      textColor: {
        DEFAULT: '#1B1B1B', // Dark grey from palette
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
