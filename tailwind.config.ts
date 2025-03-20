/** @type {import('tailwindcss').Config} */
import { withUt } from 'uploadthing/tw';

module.exports = withUt({
  darkMode: ['class'], // Enables dark mode with a class
  content: [
    './pages/**/*.{ts,tsx}',  // Ensure your pages folder is correctly added
    './components/**/*.{ts,tsx}',  // Ensure components are included
    './app/**/*.{ts,tsx}',  // Include app folder
    './src/**/*.{ts,tsx}',  // Include src folder
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px', // Set the max width for 2xl screens
      },
    },
    extend: {
      colors: {
        primary: {
          500: '#624CF5',
          50: '#F6F8FD',
          DEFAULT: '#624CF5',
          foreground: 'hsl(var(--primary-foreground, 240, 100%, 50%))',
        },
        coral: {
          500: '#15BF59',
        },
        grey: {
          600: '#545454',
          500: '#757575',
          400: '#AFAFAF',
          50: '#F6F6F6',
        },
        black: '#000000',
        white: '#FFFFFF',
        border: 'hsl(var(--border, 0, 0%, 90%))',
        input: 'hsl(var(--input, 0, 0%, 95%))',
        ring: 'hsl(var(--ring, 0, 0%, 50%))',
        foreground: 'hsl(var(--foreground, 0, 0%, 20%))',
        secondary: {
          DEFAULT: 'hsl(var(--secondary, 220, 100%, 80%))',
          foreground: 'hsl(var(--secondary-foreground, 220, 100%, 20%))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive, 0, 80%, 60%))',
          foreground: 'hsl(var(--destructive-foreground, 0, 100%, 90%))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted, 210, 30%, 60%))',
          foreground: 'hsl(var(--muted-foreground, 210, 30%, 20%))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent, 50, 100%, 60%))',
          foreground: 'hsl(var(--accent-foreground, 50, 100%, 20%))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover, 0, 0%, 100%))',
          foreground: 'hsl(var(--popover-foreground, 0, 0%, 10%))',
        },
        card: {
          DEFAULT: 'hsl(var(--card, 0, 0%, 98%))',
          foreground: 'hsl(var(--card-foreground, 0, 0%, 20%))',
        },
      },
      fontFamily: {
        poppins: ['var(--font-poppins)'],
      },
      backgroundImage: {
        'dotted-pattern': "url('/images/dotted-pattern.png')", // Corrected path
        'hero-img': "url('/images/hero.png')", // Corrected path
      },
      borderRadius: {
        lg: 'var(--radius, 8px)',
        md: 'calc(var(--radius, 8px) - 2px)',
        sm: 'calc(var(--radius, 8px) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'), // Added tailwindcss-animate plugin
  ],
});
