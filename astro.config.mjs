// @ts-check
import { defineConfig } from 'astro/config';
import browserslistToEsbuild from 'browserslist-to-esbuild';

import markdoc from '@astrojs/markdoc';

// https://astro.build/config
export default defineConfig({
  integrations: [markdoc()],
  trailingSlash: 'always',
  vite: {
    build: {
      // Automatically converts Browserslist into a target for JS compilation.
      target: browserslistToEsbuild(['> 0.2%', 'last 2 versions', 'not dead']),
    },
  },
});
