import { defineConfig } from "@rstest/core";
import path from "path";

const sharedResolve = {
  alias: {
    "@": path.resolve(import.meta.dirname, "."),
  },
};

export default defineConfig({
  projects: [
    {
      name: "unit",
      testEnvironment: "node",
      include: ["tests/*.test.ts"],
      resolve: sharedResolve,
    },
    {
      name: "dom",
      testEnvironment: "jsdom",
      include: ["tests/components/**/*.test.tsx"],
      setupFiles: ["tests/setup-dom.ts"],
      resolve: sharedResolve,
      tools: {
        swc: {
          jsc: {
            transform: {
              react: {
                runtime: "automatic",
              },
            },
          },
        },
      },
    },
  ],
});
