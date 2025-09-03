import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      dropShadow: {
        "neon-blue": "0 0 15px rgba(0, 240, 255, 0.8)",
        "neon-pink": "0 0 15px rgba(240, 0, 255, 0.8)",
        "vite": "0 0 2em #646cffaa",
      },
      colors: {
        "light-bg": "#f8f9fa", // Replace with your desired light background color
        "dark-bg": "#212529", // Replace with your desired dark background color
      },
    },
  },
  plugins: [tailwindcss(), react()],
});
