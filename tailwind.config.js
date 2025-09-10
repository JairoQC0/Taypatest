export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        taypaRed: "#A2341E", // del logo
        taypaBrown: "#3B2A1E", // café oscuro
        taypaGold: "#E49B2A", // dorado
        taypaCream: "#F5E6D3", // crema
      },
      fontFamily: {
        sans: ["Satoshi Variable", "sans-serif"],
        title: ["Little Alien", "cursive"],
      },
    },
  },
  plugins: [],
};
