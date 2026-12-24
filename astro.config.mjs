import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// GitHub Actions sets GITHUB_REPOSITORY ("owner/repo"), so the URL is correct
// for both a <username>.github.io repo and a regular project repo.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '/').toLowerCase().split('/');
const isUserSite = repo === `${owner}.github.io`;

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: owner && !isUserSite ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}` : '/',
  integrations: [react()],
});
