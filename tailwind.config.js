/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        rubik: ["Rubik-Regular", "sans-serif"],
        rubikBold: ["Rubik-Bold", "sans-serif"],
        rubikMedium: ["Rubik-Medium", "sans-serif"],
        rubikLight: ["Rubik-Light", "sans-serif"],
        rubikSemiBold: ["Rubik-SemiBold", "sans-serif"],
        rubikExtraBold: ["Rubik-ExtraBold", "sans-serif"],
      },
      colors:{
       primary: {
        100: "#0061FF0A",
        200: "#0061FF1A",
        300: "##0061FF",
      },
      accent: {
        100: "#FBFBFD",   
        200: "#C7A7FF",
        300: "#E0C9FF",
      },
      black: {
        default:"#000000",
        100: "#8c8e98",
        200: "#666876",
        300: "#0D0D0D",
      },
      danger:"#f75555"
      }
    },
  },
  plugins: [],
};
