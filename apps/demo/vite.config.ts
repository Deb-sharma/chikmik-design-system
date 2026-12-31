import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: 4178,
    proxy: {
      "/api": "http://127.0.0.1:4181",
    },
  },
  preview: {
    host: "127.0.0.1",
    proxy: {
      "/api": "http://127.0.0.1:4181",
    },
  },
});
