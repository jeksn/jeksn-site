// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import alpinejs from '@astrojs/alpinejs';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [alpinejs(), sitemap()],
  trailingSlash: 'always',
  redirects: {
	'/small-projects': '/projects/',
	'/apps': '/projects/',
	// '/blog': '/',
  },
 site: "https://jek.sn",
 markdown: {
    shikiConfig: {
      theme: 'vesper',
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "DepartureMono",
      cssVariable: "--font-departure-mono",
      options: {
        variants: [{
          src: ['./src/assets/fonts/DepartureMono-Regular.woff2'],
          weight: 'normal',
          style: 'normal'
        }]
      }
    },
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      options: {
        variants: [{
          src: ['./src/assets/fonts/inter-400.woff2'],
          weight: '400',
          style: 'normal'
        }]
      }
    },
    {
      provider: fontProviders.local(),
      name: "Space Grotesk",
      cssVariable: "--font-space-grotesk",
      options: {
        variants: [{
          src: ['./src/assets/fonts/space-grotesk-400.woff2'],
          weight: '400',
          style: 'normal'
        }]
      }
    },
    {
      provider: fontProviders.local(),
      name: "Supreme",
      cssVariable: "--font-supreme",
      options: {
        variants: [{
          src: ['./src/assets/fonts/supreme-400.woff2'],
          weight: '400',
          style: 'normal'
        }]
      }
    },
    {
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      options: {
        variants: [{
          src: ['./src/assets/fonts/jetbrains-mono-400.woff2'],
          weight: '400',
          style: 'normal'
        }]
      }
    },
  ]
});