import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/quiz-party/",

  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      includeAssets: [
        "icons/icon-192.png",
        "icons/icon-512.png",
      ],

      manifest: {
        id: "/quiz-party/",
        name: "Quiz Party",
        short_name: "QuizParty",

        description:
          "Create personal quizzes and test your knowledge.",

        theme_color: "#9165c5",
        background_color: "#faf9fc",

        display: "standalone",
        start_url: "/quiz-party/",
        scope: "/quiz-party/",
        lang: "en",

        icons: [
          {
            src: "/quiz-party/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/quiz-party/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },

      workbox: {
        globPatterns: [
          "**/*.{js,css,html,png,svg,ico,woff2}",
        ],

        cleanupOutdatedCaches: true,

        navigateFallback: "/quiz-party/index.html",

        maximumFileSizeToCacheInBytes:
          5 * 1024 * 1024,
      },
    }),
  ],

  resolve: {
    dedupe: ["react", "react-dom"],
  },
});