import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Vercel root `/`; GitHub Pages project path when not on Vercel.
export default defineConfig({
  plugins: [react()],
  base: process.env.VERCEL ? "/" : "/issa-yara-wedding/",
});
