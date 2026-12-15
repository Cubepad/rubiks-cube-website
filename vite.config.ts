import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Preloading needs `document`, which cubing's worker doesn't have. Only the
    // HTML and the main chunk, which opens the pages, may preload.
    modulePreload: {
      resolveDependencies: (_file, deps, { hostId, hostType }) =>
        hostType === 'html' || /(^|\/)index-/.test(hostId) ? deps : [],
    },
    rolldownOptions: {
      output: {
        codeSplitting: {
          // cubing generates scrambles in a web worker. Code the worker shares
          // with the page must stay out of the main app chunk, because that
          // chunk needs `document` and crashes inside a worker.
          groups: [
            { name: 'preload-helper', test: /vite[\\/]preload-helper/ },
            { name: 'cubing', test: /cubing[\\/]chunks[\\/]chunk-/ },
          ],
        },
      },
    },
  },
})
