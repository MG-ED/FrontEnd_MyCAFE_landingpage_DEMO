export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        ui:      ['Josefin Sans', 'sans-serif'],
        body:    ['Lora', 'serif'],
      },
      colors: {
        cream:    '#f0ddd0',
        latte:    '#e8cdb8',
        tan:      '#c9a882',
        caramel:  '#a0724a',
        espresso: '#5c3d2e',
        roast:    '#2b1a10',
        'text-dark': '#2a1a0e',
        'text-mid':  '#6b4c30',
        'text-soft': '#9b7b5e',
        surface:  '#f0ddd0',
        surface2: '#faf4ee',
      },
    },
  },
  plugins: [],
}