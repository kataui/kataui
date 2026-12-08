import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // Load Button and the other components from their source files, so edits show
      // right away without building the package. The published package only has dist/.
      {
        find: /^@kataui\/react$/,
        replacement: fileURLToPath(new URL("../packages/react/index.ts", import.meta.url)),
      },
    ],
  },
  server: { port: 2703, strictPort: true },
});
