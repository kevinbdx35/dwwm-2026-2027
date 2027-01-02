// Vitest configuration of the week 14 folder (trainer's check). In the challenge, the tests use
// defi-s14-greve-bitume/vite.config.js.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['*.test.{js,jsx}'],
    // Leave time to slow computers.
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
