import type { ThemeConfig } from './types/theme-config.d.ts';

import enStrings from './src/i18n/en.json' with { type: 'json' };

export const themeConfig: ThemeConfig = {
  site: import.meta.env?.SITE_OVERRIDE || 'https://stash.example.com',
  primaryColor: '#f26430',
  themeColor: '#50168a',
  generateWebmanifest: true,
  name: 'Stash',
  shortName: 'Stash',
  darkMode: true,
  robots: import.meta.env?.ROBOTS || 'index, follow',
  xHandle: '',

  author: {
    type: 'Person',
    name: 'Pete',
    url: 'https://happylittleventures.com',
    image: '',
  },
  publisher: {
    type: 'Organization',
    name: 'Happy Little Ventures',
    url: 'https://happylittleventures.com',
    image: '',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    languages: {
      en: 'English',
    },
    languageModules: {
      en: enStrings,
    },
  },

  expressiveCodeThemes: {
    light: 'min-light',
    dark: 'min-dark',
  },

  articles: {
    imageFallback: false,
    gridView: true,
    textOverImage: false,
    categories: true,
    tags: true,
    entriesPerPage: 10,
    tocMaxDepth: 3,
    defaults: {
      author: {
        name: 'Pete',
        url: 'https://happylittleventures.com',
      },
    },
    social: {
      xHandle: '',
      buttons: {
        email: true,
        facebook: false,
        hackernews: true,
        linkedin: true,
        pinterest: false,
        reddit: false,
        telegram: false,
        x: true,
        whatsapp: false,
      },
      buttonsSmallScreen: {
        email: true,
        facebook: false,
        hackernews: false,
        linkedin: true,
        pinterest: false,
        reddit: false,
        telegram: false,
        x: true,
        whatsapp: false,
      },
    },
  },

  promotions: {
    newsletterSignup: false,
    footerBanner: false,
    navAd: false,
    topBanner: false,
    heroChip: false,
  },

  onDemandRenderedCollections: [],

  dynamicEvents: {
    pullFromAddToCalendarPro: false,
    filterBy: {
      from: '',
      to: '',
      group: '',
    },
  },

  llms: {
    autoGeneration: true,
    intro: 'Stash is a personal blog by Happy Little Ventures. It covers music and records, technology, business, society, and politics — through long-form articles, short notes, and curated sources.',
    excludePagesPattern: ['/admin/**'],
    includePages: [],
    addArticles: 'all',
    addEvents: 'none',
    addFAQ: 'none',
  },

  askAiTrigger: '',
};
