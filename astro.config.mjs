// @ts-check
import { defineConfig } from 'astro/config';

// Two copies of the same site are built from this repo:
// - GitHub Pages at https://mayank1st.github.io/portfolio-v2/ (the main one, under /portfolio-v2)
// - Netlify at the old portfolio URL, served from the root. Netlify sets NETLIFY=true and
//   URL to the site's own address during its builds, so nothing needs configuring there.
/** @type {Record<string, string | undefined>} */
const env = /** @type {any} */ (globalThis).process?.env ?? {};
const onNetlify = env.NETLIFY === 'true';

export default defineConfig({
  site: onNetlify && env.URL ? env.URL : 'https://mayank1st.github.io',
  base: onNetlify ? '/' : '/portfolio-v2',
  trailingSlash: 'ignore',
});
