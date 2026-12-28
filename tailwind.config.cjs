module.exports = {
  content: ['./app/src/main/assets/Mis_tareas.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef7fb', 100: '#d7ecf5', 200: '#b3daec',
          400: '#4da3cf', 500: '#2387b8', 600: '#166A94',
          700: '#125678', 800: '#0f4763', 900: '#0a3347',
        }
      }
    }
  },
  plugins: [],
};
