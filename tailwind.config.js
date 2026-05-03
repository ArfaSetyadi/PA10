/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#006A62',
          container: '#00A99D',
          light: '#78F7E9',
        },
        secondary: {
          DEFAULT: '#8C4F00',
          container: '#FD9923',
        },
        surface: {
          DEFAULT: '#F7F9FB',
          container: '#ECEEF0',
          'container-high': '#E6E8EA',
          'container-highest': '#E0E3E5',
          'container-low': '#F2F4F6',
          dim: '#D8DADC',
        },
        'on-surface': '#191C1E',
        'on-surface-variant': '#3C4947',
        outline: '#6C7A77',
        'outline-variant': '#BBC9C6',
        tertiary: '#555F71',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '4px',
        card: '8px',
      },
      boxShadow: {
        'card': '0px 4px 20px rgba(0, 169, 157, 0.08)',
        'card-hover': '0px 8px 30px rgba(0, 169, 157, 0.14)',
      },
    },
  },
  plugins: [],
}
