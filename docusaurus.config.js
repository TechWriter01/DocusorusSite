// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'The Clear Mind',
  tagline: 'Notes on technical writing, AI, and making complex ideas clear.',
  favicon: 'img/favicon.ico',
  future: {
    v4: true,
  },
  url: 'https://techwriter01.github.io',
  baseUrl: '/DocusorusSite/',
  organizationName: 'TechWriter01',
  projectName: 'DocusorusSite',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Commissioner:wght@400;500;600;700&family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400&family=Source+Code+Pro:wght@400;500&display=swap',
  ],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'The Clear Mind',
        logo: {
          alt: 'The Clear Mind logo',
          src: 'img/logo.svg',
          width: 28,
          height: 28,
        },
        items: [
          {
            to: '/blog/tags/technical-writing',
            label: 'Technical Writing',
            position: 'left',
          },
          {to: '/blog/tags/ai', label: 'AI', position: 'left'},
          {
            type: 'docSidebar',
            sidebarId: 'samplesSidebar',
            position: 'left',
            label: 'Doc Samples',
          },
          {
            to: '/blog',
            label: 'All Posts',
            position: 'right',
            activeBaseRegex: '^/blog(/page/\\d+)?/?$',
          },
        ],
      },
      footer: {
        links: [
          {
            title: 'Topics',
            items: [
              {
                label: 'Technical Writing',
                to: '/blog/tags/technical-writing',
              },
              {label: 'AI', to: '/blog/tags/ai'},
            ],
          },
          {
            title: 'Explore',
            items: [
              {label: 'Doc Samples', to: '/docs'},
              {label: 'All Posts', to: '/blog'},
              {label: 'Archive', to: '/blog/archive'},
              {label: 'RSS Feed', href: 'pathname:///blog/rss.xml'},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} The Clear Mind · Vikas. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
