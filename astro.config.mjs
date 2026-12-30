// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";

import vercel from "@astrojs/vercel";
import { videoLinks } from "./src/lib/videoLinks.mjs";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    mdx({
      syntaxHighlight: "prism",
      remarkPlugins: [],
      rehypePlugins: [videoLinks],
    }),
    markdoc(),
    react(),
    icon({
      include: {
        mdi: ["*"],
        "simple-icons": ["*"],
      },
    }),
  ],
  output: "static",
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  markdown: {
    shikiConfig: {
      theme: "dracula",
      wrap: true,
    },
  },
});
