import { quickpickle } from "quickpickle";
import { defineConfig } from "vitest/config";

// Node 25+ defines its own global localStorage, which is undefined without
// --localstorage-file and stops Vitest from installing jsdom's. Turn it off in
// the test workers, on Node versions that know the flag.
const workerArgv = process.allowedNodeEnvironmentFlags.has("--experimental-webstorage")
  ? ["--no-experimental-webstorage"]
  : [];

export default defineConfig({
  plugins: [quickpickle()],
  esbuild: {
    jsx: "automatic",
  },
  test: {
    environment: "jsdom",
    // quickpickle imports "pngjs/browser" without an extension, which Node rejects.
    // Inlining it lets Vite resolve the import.
    server: { deps: { inline: ["quickpickle"] } },
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    poolOptions: {
      threads: { execArgv: workerArgv },
      forks: { execArgv: workerArgv },
    },
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["app/**/*.{ts,tsx}", "src/**/*.{ts,tsx}"],
      exclude: ["**/*.test.{ts,tsx}", "**/index.ts", "src/test/**"],
      thresholds: {
        lines: 75,
        functions: 50,
        statements: 75,
        branches: 50,
        "src/features/**/*.{ts,tsx}": {
          lines: 90,
          functions: 80,
          statements: 90,
          branches: 70,
        },
        "src/components/**/*.{ts,tsx}": {
          lines: 70,
          functions: 50,
          statements: 70,
          branches: 50,
        },
      },
    },
  },
});
