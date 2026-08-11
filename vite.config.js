import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  server: {
    proxy: {
      "/api/products": {
        target: "https://oliviers57.sg-host.com",
        changeOrigin: true,
        rewrite: () => "/wp-json/wc/store/v1/products?per_page=100&orderby=date&order=asc",
      },
    },
  },
});
