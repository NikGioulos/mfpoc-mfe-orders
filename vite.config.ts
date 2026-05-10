import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

/**
 * @originjs/vite-plugin-federation 1.4 leaves `__v__css__<path>` placeholders in
 * the generated remoteEntry.js when Rolldown emits the strings as backticked
 * template literals (the plugin's replacer regex only matches "..." and '...').
 * This shim runs after federation and replaces any unresolved placeholder with
 * an empty array, which is correct because bootstrap.tsx has no CSS imports.
 */
function fixFederationCssPlaceholder(): Plugin {
  return {
    name: 'fix-federation-css-placeholder',
    enforce: 'post',
    generateBundle(_, bundle) {
      for (const fileName of Object.keys(bundle)) {
        const chunk = bundle[fileName]
        if (chunk.type === 'chunk' && fileName.includes('remoteEntry')) {
          chunk.code = chunk.code.replace(/([`"'])__v__css__.*?\1/g, '[]')
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'orders',
      filename: 'remoteEntry.js',
      exposes: {
        './OrdersApp': './src/bootstrap.tsx',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
    fixFederationCssPlaceholder(),
  ],
  build: {
    target: 'esnext',
    cssCodeSplit: false,
  },
  server: {
    port: 5002,
    cors: true,
  },
  preview: {
    port: 5002,
    strictPort: true,
    cors: true,
  },
})
