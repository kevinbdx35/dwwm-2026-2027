// Vitest configuration for the week 13 exercises: React components, rendered in jsdom (a browser simulated in Node).
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Your own tests are the *.spec.js files (Monday: the guided walkthrough). When the trainer checks the
// solutions (EXERCISES_DIR), they are left out: only the control tests (*.test.js, *.test.jsx) run.
const include = process.env.EXERCISES_DIR ? ['**/*.test.{js,jsx}'] : ['**/*.{test,spec}.{js,jsx}'];

export default defineConfig({
  plugins: [react()],
  // One copy of React, from this folder, also for the files outside it (the trainer's solutions).
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  server: {
    fs: { allow: ['..'] },
  },
  test: {
    include,
    // The trainees' Vite sandbox (bac-a-sable-react) and the catch-up folders are not tested.
    exclude: ['**/node_modules/**', 'bac-a-sable-react/**', 'rattrapage/**'],
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.js'],
    // Leave time to slow computers (jsdom and React take a while to start).
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
