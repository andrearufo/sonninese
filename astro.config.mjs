import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://andrearufo.github.io',
  base: '/sonninese',
  trailingSlash: 'always',
  // Voci unite ad altre: il vecchio indirizzo resta valido
  redirects: { '/voce/ire/': '/sonninese/voce/i/' },
});
