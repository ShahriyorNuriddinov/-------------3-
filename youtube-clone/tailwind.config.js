/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "yt-bg": "#0f0f0f",
        "yt-bg-secondary": "#181818",
        "yt-bg-tertiary": "#212121",
        "yt-text": "#f1f1f1",
        "yt-text-secondary": "#aaa",
        "yt-text-tertiary": "#999",
        "yt-accent": "#065fd4",
      },
      backgroundColor: {
        "gray-100": "#f3f3f3",
        "gray-200": "#e5e5e5",
        "gray-300": "#d4d4d4",
        "gray-400": "#a6a6a6",
        "gray-500": "#757575",
        "gray-600": "#404040",
        "gray-700": "#323232",
        "gray-800": "#282828",
        "gray-900": "#1a1a1a",
      },
      borderColor: {
        "gray-600": "#404040",
        "gray-700": "#323232",
      },
    },
  },
  plugins: [],
};
