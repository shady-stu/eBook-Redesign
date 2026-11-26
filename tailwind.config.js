/** @type {import('tailwindcss').Config} */
export default {
  content: ['./en/**/*.html', './ar/**/*.html', './*.html', './assets/js/**/*.js'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        brand: {
          blue: '#0076A8', // Primary Blue — AA on white (5.0:1)
          'blue-dark': '#005C84',
          cyan: '#36C4DF', // decorative / on navy only
          pink: '#E953A0', // brand accent — large text & decoration
          'pink-600': '#CC3584', // AA button background with white text (4.8:1)
          'pink-700': '#B02A70', // AA small text on white/soft (6.1:1)
          navy: '#10243D',
          'navy-800': '#163152',
          soft: '#F4F8FC',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        ar: ['"Cairo"', '"Inter"', 'system-ui', '"Segoe UI"', 'Tahoma', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,36,61,.04), 0 8px 24px -8px rgba(16,36,61,.10)',
        lift: '0 2px 4px rgba(16,36,61,.06), 0 18px 40px -12px rgba(16,36,61,.20)',
      },
      borderRadius: { '4xl': '2rem' },
      maxWidth: { prose: '68ch' },
    },
  },
  plugins: [],
};
