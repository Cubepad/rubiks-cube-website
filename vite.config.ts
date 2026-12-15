import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Preloading from JS also needs `document`, so only preload from the HTML.
    modulePreload: {
      resolveDependencies: (_file, deps, { hostType }) =>
        hostType === 'html' ? deps : [],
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
