/// <reference types="vite/client" />

// Loads every step-definition file for the feature files. Add new steps in
// features/steps/<name>.steps.ts or .steps.tsx; no config change is needed.
import.meta.glob("./**/*.steps.{ts,tsx}", { eager: true });
