import { defineWranglerConfig } from 'wrangler/experimental-config';

export default defineWranglerConfig({
  assetsDirectory: './dist',
  uploadSourceMaps: true,
  types: {
    generate: true,
    includeRuntime: true,
  },
});
