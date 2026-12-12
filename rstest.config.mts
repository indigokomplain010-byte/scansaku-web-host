import { defineConfig } from "@rstest/core";
import path from "path";

export default defineConfig({
  testEnvironment: "node",
  include: ["tests/**/*.test.ts"],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "."),
    },
  },
});
