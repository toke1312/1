import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/", // Use "/" for local development, change to "/my-app1/" for GitHub Pages deployment
  plugins: [react()],
});

