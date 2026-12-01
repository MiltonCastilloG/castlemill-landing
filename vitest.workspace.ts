import { defineWorkspace } from "vitest/config";

// Two projects, so step definitions are never loaded into unit tests. Modules
// imported by a setup file are cached and would bypass a unit test's vi.mock.
export default defineWorkspace([
  {
    extends: "./vitest.config.ts",
    test: { name: "unit" },
  },
  {
    extends: "./vitest.config.ts",
    test: {
      name: "features",
      include: ["features/**/*.feature"],
      setupFiles: ["./features/steps/index.ts"],
    },
  },
]);
