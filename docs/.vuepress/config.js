import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { docsearchPlugin } from '@vuepress/plugin-docsearch'
import { searchPlugin } from '@vuepress/plugin-search'
import { diceRollerPlugin } from '@dice-roller/vuepress-plugin-dice-roller';
import { sidebarTree } from '../api/config';

const isDev = process.env.NODE_ENV === 'development';
const preview = process.env.DOCS_PREVIEW || '';
const base = `/${process.env.BASE_PATH || 'documentation'}/`;

const docsVersion = 'v5';
const docsRepo = process.env.DOCS_REPO || 'dice-roller/documentation';
const [docsOwner, docsRepoName] = docsRepo.split('/');
const stableDocsUrl = (process.env.DOCS_SITE_URL || `https://${docsOwner}.github.io/${docsRepoName}/`).replace(/\/?$/, '/');
const migrationGuideUrl = new URL('guide/migration.html', stableDocsUrl).href;

export default defineUserConfig({
  bundler: viteBundler({
    viteOptions: { ssr: { noExternal: true } },
    vuePluginOptions: {},
  }),
  lang: 'en-GB',
  title: preview ? `RPG Dice Roller v5 — ${preview}` : 'RPG Dice Roller v5',
  define: {
    __STABLE_DOCS_URL__: stableDocsUrl,
    __MIGRATION_GUIDE_URL__: migrationGuideUrl,
  },
  description: 'Version 5 documentation for RPG Dice Roller. A JS based dice roller that can roll various types of dice and modifiers, along with mathematical equations.',
  base: base,
  head: [
    ['meta', { name: 'docsearch:version', content: docsVersion }],
    [
      'link',
      { rel: 'icon', href: `${base}dice-roller-logo.png` }
    ],
    ...((preview || base.endsWith('/versions/next/')) ? [['meta', { name: 'robots', content: 'noindex, nofollow' }]] : []),
  ],
  theme: defaultTheme({
    logo: '/hero.svg',
    socialLinks: [{
      icon: 'github',
      link: 'https://github.com/dice-roller/rpg-dice-roller/tree/releases/v5',
      ariaLabel: 'RPG Dice Roller v5 source on GitHub',
    }],
    editLink: {
      pattern: `https://github.com/${docsRepo}/edit/${process.env.DOCS_BRANCH || 'versions/v5'}/docs/:path`,
    },
    contributors: false,
    navbar: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/' },
      { text: 'API', link: '/api/' },
      {
        text: 'Contribute',
        //link: '/contributing/'
        children: ['/contributing/', '/contributing/code-of-conduct.md'],
      },
    ],
    sidebar: {
      ...{
        '/guide/': [
          {
            text: 'Guide',
            children: [
              '/guide/',
              '/guide/getting-started',
              '/guide/cli',
              '/guide/usage',
              '/guide/customisation',
            ],
            collapsible: true,
          },
          {
            text: 'Notation',
            children: [
              '/guide/notation/',
              '/guide/notation/dice',
              '/guide/notation/modifiers',
              '/guide/notation/group-rolls',
              '/guide/notation/roll-descriptions',
              '/guide/notation/maths',
            ],
            collapsible: true,
          },
        ],
      },
      ...sidebarTree('Introduction'),
    },
  }),
  plugins: [
    {
      // JSDoc's historical named anchors must also be usable as HTML IDs.
      // Keep the original fragment identifiers, including getter/setter aliases.
      name: 'legacy-jsdoc-anchors',
      extendsMarkdown: (md) => {
        md.core.ruler.after('inline', 'legacy-jsdoc-anchors', (state) => {
          const seen = new Set();
          const visit = (tokens) => {
            for (const token of tokens) {
              if (token.type === 'html_block' || token.type === 'html_inline') {
                token.content = token.content.replace(/<a name="([^"]+)">/g, (anchor, name) => {
                  if (seen.has(name)) return anchor;
                  seen.add(name);
                  return `<a name="${name}" id="${name}">`;
                });
              }
              if (token.children) visit(token.children);
            }
          };
          visit(state.tokens);
        });
      },
    },
    diceRollerPlugin(),
    (isDev || preview || base.endsWith('/versions/next/'))
        ? searchPlugin({
          hotKeys: [
            {
              key: 's',
              ctrl: true,
            },
            {
              key: '/',
              ctrl: true,
            }
          ],
        })
        : docsearchPlugin({
          disableUserPersonalization: true,
          apiKey: '01e04cdac0da20e46c358d3c975962bf',
          appId: 'KJX1KIQOVL',
          indices: [{
            name: 'rpg-dice-roller',
            searchParameters: { facetFilters: [`version:${docsVersion}`] },
          }]
        }),
  ],
})
