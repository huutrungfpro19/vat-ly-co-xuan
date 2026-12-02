/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7f7',
          100: '#d9eded',
          200: '#b3dada',
          300: '#80c0c0',
          400: '#4d9e9e',
          500: '#2a7d7d',
          600: '#1a5c5c',
          700: '#164d4d',
          800: '#133f3f',
          900: '#0f3333',
          950: '#0a2424',
        },
        accent: {
          50: '#fdf8ed',
          100: '#f9edcf',
          200: '#f3d99e',
          300: '#ebc46d',
          400: '#e4af3e',
          500: '#d4972a',
          600: '#bc7a20',
          700: '#9c5d1e',
          800: '#7f4a1f',
          900: '#693e1d',
        },
        navy: {
          50: '#f2f4f7',
          100: '#e4e8ee',
          200: '#c8d0dd',
          300: '#a3b0c3',
          400: '#7889a3',
          500: '#576a89',
          600: '#455573',
          700: '#3a475e',
          800: '#333d4f',
          900: '#2d3544',
          950: '#1a2030',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
