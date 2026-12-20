
// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Murali krishna K',
  tagline: '',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Website URL
  url: 'https://redhatmurali.github.io',
  baseUrl: '/doc/',

  // GitHub Pages configuration
  organizationName: 'redhatmurali',
  projectName: 'doc',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  // Internationalization
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Docusaurus presets
  presets: [
    [
      'classic',
      {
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
      },
    ],
  ],

  // Local Search Plugin
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
      },
    ],
  ],

  // Theme Configuration
  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    // Light Mode
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },

    // Navigation Bar
    navbar: {
      title: 'About Me',

      items: [
        {
          type: 'docSidebar',
          sidebarId: 'databasesSidebar',
          position: 'left',
          label: 'Databases',
        },

        {
          type: 'docSidebar',
          sidebarId: 'devopsSidebar',
          position: 'left',
          label: 'DevOps',
        },

        {
          type: 'docSidebar',
          sidebarId: 'artificialIntelligenceSidebar',
          position: 'left',
          label: 'Artificial Intelligence',
        },

        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },

        // GitHub icon
        {
          href: 'https://github.com/muralipgsql',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub',
        },

        // YouTube icon
        {
          href: 'https://www.youtube.com/@ModernEngineeringHQ',
          position: 'right',
          className: 'header-youtube-link',
          'aria-label': 'YouTube',
        },
      ],
    },

    // Footer
    footer: {
      style: 'dark',

      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Databases',
              to: '/docs/Databases/intro',
            },
            {
              label: 'DevOps',
              to: '/docs/DevOps/intro',
            },
            {
              label: 'Artificial Intelligence',
              to: '/docs/Artificial%20Intelligence/intro',
            },
          ],
        },

        {
          title: 'Community',
          items: [
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus',
            },
            {
              label: 'X',
              href: 'https://x.com/docusaurus',
            },
          ],
        },

        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/muralipgsql',
            },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@ModernEngineeringHQ',
            },
          ],
        },
      ],

      copyright: `Copyright © ${new Date().getFullYear()} Murali krishna K. All rights reserved.`,
    },

    // Code Highlighting
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
