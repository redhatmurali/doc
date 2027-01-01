
// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Murali Krishna',
  tagline: 'Database Engineering | PostgreSQL | MySQL | SQL Server | Kafka & CDC',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  markdown: {
    mermaid: true,
  },

  url: 'https://redhatmurali.github.io',
  baseUrl: '/doc/',

  organizationName: 'redhatmurali',
  projectName: 'doc',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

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

  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
      },
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },

    navbar: {
      title: 'About Me',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'databasesSidebar',
          position: 'left',
          label: 'Database Engineering',
        },
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },
        {
  href: 'https://github.com/redhatmurali',
  label: 'GitHub',
  position: 'right',
  className: 'header-social-text',
  'aria-label': 'GitHub',
},
{
  href: 'https://www.youtube.com/@ModernEngineeringHQ',
  label: 'YouTube',
  position: 'right',
  className: 'header-social-text',
  'aria-label': 'YouTube',
},
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Database Engineering',
              to: '/docs/Database Engineering/intro',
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
              href: 'https://github.com/redhatmurali',
            },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@ModernEngineeringHQ',
            },
          ],
        },
      ],

      copyright: `Copyright © ${new Date().getFullYear()} Murali Krishna. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
