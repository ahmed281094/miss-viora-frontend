import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    chunkSizeWarningLimit: 700,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react-dom") || id.includes("/react/")) {
              return "react";
            }

            if (id.includes("@tanstack/react-query")) {
              return "react-query";
            }

            if (
              id.includes("react-hook-form") ||
              id.includes("@hookform") ||
              id.includes("zod")
            ) {
              return "forms";
            }

            if (id.includes("lucide-react")) {
              return "icons";
            }

            if (
              id.includes("react-hot-toast") ||
              id.includes("zustand")
            ) {
              return "ui";
            }

            return "vendor";
          }
        },
      },
    },
  },
});