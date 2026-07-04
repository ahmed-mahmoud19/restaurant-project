export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garant', 'serif'],
        body: ['Outfit', 'sans-serif'],
      },
      colors: {
        gold: {
          50: '#FDF8EE', 100: '#FAF0D7', 200: '#F5E1AF', 300: '#EDD07E',
          400: '#E5BE55', 500: '#C8973F', 600: '#A07830', 700: '#7A5A24',
          800: '#5C4219', 900: '#3D2C10',
        },
        charcoal: {
          50: '#F7F7F7', 100: '#EBEBEB', 200: '#D0D0D0', 300: '#A8A8A8',
          400: '#737373', 500: '#4A4A4A', 600: '#333333', 700: '#222222',
          800: '#141414', 900: '#0A0A0A',
        },
        cream: '#FAFAF6',
        ivory: '#F4F0E8',
      },
      boxShadow: {
        elegant: '0 4px 24px rgba(0,0,0,0.08)',
        elevated: '0 8px 40px rgba(0,0,0,0.14)',
        card: '0 2px 12px rgba(0,0,0,0.06)',
        gold: '0 4px 24px rgba(200,151,63,0.28)',
      },
    },
  },
  plugins: [],
}
