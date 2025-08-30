import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins = [react()]; // always include react plugin

  if (mode === "development") {
    // dynamically import lovable-tagger only in dev
    const { componentTagger } = await import("lovable-tagger");
    plugins.push(componentTagger() as any); // cast to `any` to satisfy TS
  }

  return {
    server: {
      host: "::",
      port: 8080,
      allowedHosts: [
        "localhost",
        "127.0.0.1",
        "shortly-tires-put-resorts.trycloudflare.com"
      ],
    },
    plugins: plugins, // TS is happy now
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
