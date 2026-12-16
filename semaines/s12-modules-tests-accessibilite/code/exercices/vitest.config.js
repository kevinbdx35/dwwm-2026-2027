// Vitest configuration for the week 12 exercises.
import { defineConfig } from 'vitest/config';

// Your own tests are the *.spec.js files: you run them one by one (npx vitest run v1-.../musees.spec.js).
// The control tests (*.test.js) run them for you, with essais.js. When the trainer checks the solutions
// (EXERCISES_DIR), the *.spec.js files of this folder are left out: only the control tests run.
const include = process.env.EXERCISES_DIR ? ['**/*.test.js'] : ['**/*.{test,spec}.js'];

export default defineConfig({
  // The trainer runs the same tests on the solutions folder (EXERCISES_DIR): let Vitest read it.
  server: {
    fs: { allow: ['..'] },
  },
  test: {
    include,
    // Leave time to slow computers.
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
