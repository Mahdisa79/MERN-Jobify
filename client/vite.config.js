import { defineConfig } from 'vite';
//  import { vitePlugin as remix } from "@remix-run/dev";
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(),
  //    remix({
    
  //    future: {
  //     /* any enabled future flags */
  //      v7_skipActionErrorRevalidation: true, // <-- early opt-in
  //    },
  
  //  })
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5100/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
