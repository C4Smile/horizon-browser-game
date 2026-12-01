import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      config: path.resolve(__dirname, "./src/config.ts"),
      api: path.resolve(__dirname, "./src/shared/api"),
      assets: path.resolve(__dirname, "./src/shared/assets"),
      components: path.resolve(__dirname, "./src/shared/components"),
      partials: path.resolve(__dirname, "./src/shared/partials"),
      lib: path.resolve(__dirname, "./src/shared/lib"),
      hooks: path.resolve(__dirname, "./src/shared/hooks"),
      utils: path.resolve(__dirname, "./src/shared/utils"),
      lang: path.resolve(__dirname, "./src/shared/lang"),
      layouts: path.resolve(__dirname, "./src/app/layouts"),
      pages: path.resolve(__dirname, "./src/app"),
      providers: path.resolve(__dirname, "./src/app/providers"),
      app: path.resolve(__dirname, "./src/app"),
      shared: path.resolve(__dirname, "./src/shared"),
      features: path.resolve(__dirname, "./src/features"),
    },
  },
  plugins: [react()],
});
