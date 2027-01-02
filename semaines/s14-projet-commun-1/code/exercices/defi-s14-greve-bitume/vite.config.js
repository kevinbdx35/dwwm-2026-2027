// Fourni : la configuration de Vite, avec le module pour React.
// test : les tests des paliers 2 et 3, rangés à côté de ce dossier.
// npx vitest run defi-s14-greve-bitume.test.js (palier 2), ou .defi.test.jsx (palier 3).
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  test: {
    dir: '..',
    include: ['defi-s14-greve-bitume.test.js', 'defi-s14-greve-bitume.defi.test.jsx'],
    // Du temps pour les ordinateurs lents
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
