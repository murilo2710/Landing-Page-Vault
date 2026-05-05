/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts,scss}'],
  theme: {
    extend: {
      fontFamily: {
        lufga: ['Lufga', 'sans-serif'],
      },
      colors: {
        green: {
          primary: '#2BBF6A',
          hover: '#26A85F',
          pressed: '#1F8C53',
          dark: '#125A30',
          light: '#89E2A9',
          'disable-dark': '#0E3D22',
          'disable-light': '#DFF5E9',
          'surface-dark': '#092A17',
          'surface-light': '#EEFAF3',
        },
      },
    },
  },
  plugins: [],
};
