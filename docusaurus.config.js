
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

  // Mermaid diagrams
  markdown: {
    mermaid: true,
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
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },

        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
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
// PlantUML Plugin
plugins: [
  '@matfsw/docusaurus-plantuml-plugin',
],
  // Themes and plugins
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

  // Theme Configuration
  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },

    // Navigation Bar
    navbar: {
      title: 'About Me',

      // logo: {
      //   alt: 'My Site Logo',
      //   src: 'img/logo.svg',
      // },

      items: [
        {
          type: 'docSidebar',
          sidebarId: 'databasesSidebar',
          position: 'left',
          label: 'Databases',
        },
/*
        {
          type: 'docSidebar',
          sidebarId: 'devopsSidebar',
          position: 'left',
          label: 'DevOps',
        },
*/
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },

        // GitHub icon
        {
          href: 'https://github.com/YOUR_USERNAME',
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
              href: 'https://github.com/YOUR_USERNAME',
            },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@ModernEngineeringHQ',
            },
          ],
        },
      ],

      copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
    },

    // Code Highlighting
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
