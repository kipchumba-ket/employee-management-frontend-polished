module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366F1',
          700: '#4F46E5'
        },
        accent: {
          500: '#6366F1'
        }
      },
      boxShadow: {
        soft: '0 6px 18px rgba(17,24,39,0.06)'
      }
    },
  },
  plugins: [],
}
