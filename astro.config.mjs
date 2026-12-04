// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://michaelhong.me',
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			// Body text. Downloaded at build time and self-hosted from michaelhong.me.
			provider: fontProviders.google(),
			name: 'Plus Jakarta Sans',
			cssVariable: '--font-body',
			weights: ['200 800'],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			// Headings.
			provider: fontProviders.google(),
			name: 'Fraunces',
			cssVariable: '--font-heading',
			weights: ['100 900'],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['Georgia', 'serif'],
		},
	],
});
