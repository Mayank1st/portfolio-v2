// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from GitHub Pages at https://mayank1st.github.io/portfolio-v2/.
// If it moves to its own domain or to the Mayank1st.github.io repo, change `site`
// and set `base` to '/'.
export default defineConfig({
  site: 'https://mayank1st.github.io',
  base: '/portfolio-v2',
  trailingSlash: 'ignore',
});
