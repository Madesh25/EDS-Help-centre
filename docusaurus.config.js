// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AEM Edge Delivery Services Help Centre',
  tagline: 'Standard operating procedure, from first idea to live website',
  favicon: 'img/logo.svg',

  // Set SITE_URL and BASE_URL when the hosting address is decided.
  url: process.env.SITE_URL || 'http://localhost:3000',
  baseUrl: process.env.BASE_URL || '/',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'}},

  // Faster bundler for local and CI builds.
  future: {v4: true, faster: true},

  i18n: {defaultLocale: 'en-GB', locales: ['en-GB']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          // Tags double as the A–Z index.
          tagsBasePath: 'a-z-index',
        },
        blog: false,
        theme: {customCss: ['./src/css/custom.css', './src/css/animations.css']},
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {hashed: true, indexBlog: false, docsRouteBasePath: '/', highlightSearchTermsOnTargetPage: true},
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {defaultMode: 'light'},
      docs: {sidebar: {hideable: true}},
      navbar: {
        style: 'dark',
        title: 'EDS Help Centre',
        logo: {alt: '', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'sop', label: 'Contents', position: 'left'},
          {to: '/a-z-index', label: 'Index', position: 'left'},
        ],
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'json'],
      },
    }),
};

export default config;
