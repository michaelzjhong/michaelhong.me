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
		{
			// Chinese headings. Google splits CJK fonts into many small
			// unicode-range slices; browsers fetch only slices whose characters are on the page.
			provider: fontProviders.google(),
			name: 'Ma Shan Zheng',
			cssVariable: '--font-zh-heading',
			weights: ['400'],
			styles: ['normal'],
			fallbacks: ['STKaiti', 'KaiTi', 'serif'],
			optimizedFallbacks: false,
		},
		{
			// Chinese body text (Noto Sans Simplified Chinese).
			provider: fontProviders.google(),
			name: 'Noto Sans SC',
			cssVariable: '--font-zh-body',
			weights: ['100 900'],
			styles: ['normal'],
			fallbacks: ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
			optimizedFallbacks: false,
		},
	],
});
