import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// GitHub Pages project site: https://muneernas.github.io/issa-yara-wedding/
export default defineConfig({
  plugins: [react()],
  base: "/issa-yara-wedding/",
});
