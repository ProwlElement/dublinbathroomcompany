// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxt/content',
    '@nuxtjs/seo',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en-IE' },
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Static-first: pre-render every route
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  // Site-wide SEO defaults (@nuxtjs/seo)
  site: {
    url: 'https://www.dublinbathroomcompany.ie',
    name: 'Dublin Bathroom Company',
    description:
      'Premium bathroom renovations across Dublin. Beautiful designs, transparent fixed pricing and expert installation.',
    defaultLocale: 'en-IE',
  },

  // OG images generated at build can be fragile for fully-static hosts.
  // We supply explicit OpenGraph/Twitter tags + a static social image instead.
  ogImage: { enabled: false },

  image: {
    provider: 'unsplash',
    quality: 80,
    format: ['webp'],
    screens: {
      xs: 360,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },

  fonts: {
    families: [
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [500, 600, 700, 800] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600] },
    ],
  },

  content: {
    build: {
      markdown: {
        toc: { depth: 2 },
      },
    },
  },
})
