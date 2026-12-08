import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "base" makes the build work on GitHub Pages too (relative asset paths)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
