import { defineConfig } from 'vite';
import { generatePages } from './scripts/generate.mjs';

export default defineConfig(async () => {
  const input = await generatePages();

  return {
    plugins: [{
      name: 'portfolio-pages',
      configureServer(server) {
        const contentFiles = /[\\/](content|src[\\/]templates)[\\/]/;
        server.watcher.on('all', (event, file) => {
          if (event === 'change' && contentFiles.test(file)) {
            server.restart().catch((error) => server.config.logger.error(error.message));
          }
        });
      },
    }],
    build: { rollupOptions: { input } },
  };
});
