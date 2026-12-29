import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  // Keeps styles in files so the security policy can forbid inline styles.
  build: { inlineStylesheets: "never" },
  vite: { plugins: [tailwindcss()] },
});
