// outsource dependencies
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";
import tanstackRouter from "@tanstack/router-plugin/vite";

export default defineConfig({
    plugins: [
        tanstackRouter({ target: "react", autoCodeSplitting: true }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: { "@": resolve(import.meta.dirname, "src") },
    },
    test: {
        globals: false,
        environment: "jsdom",
        testTimeout: 15_000,
        setupFiles: ["./test/setup.ts"],
        include: ["src/**/*.test.{ts,tsx}", "test/**/*.test.{ts,tsx}"],
    },
});
