import { defineConfig } from 'vitepress';
import { fileURLToPath } from 'node:url';
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs';
import { diceRollerPlugin } from '@dice-roller/vitepress-plugin-dice-roller';
import apiConfig from '../api/config.js';

const isDev = process.env.NODE_ENV === 'development';
const preview = process.env.DOCS_PREVIEW || '';
const basePath = process.env.BASE_PATH || '';
const base = `/${basePath ? `${basePath}/` : ''}`;
const docsVersion = 'v5';
const docsRepo = process.env.DOCS_REPO || 'dice-roller/documentation';
const docsBranch = process.env.DOCS_BRANCH || 'versions/v5';
const [docsOwner, docsRepoName] = docsRepo.split('/');
const stableDocsUrl = (process.env.DOCS_SITE_URL || `https://${docsOwner}.github.io/${docsRepoName}/`).replace(/\/?$/, '/');
const versionDocsUrl = new URL('versions/', stableDocsUrl).href;
const apiSidebarItems = (items) => items.map((item) => typeof item === 'string'
  ? { text: item.split('/').pop(), link: item }
  : { text: item.text, ...(item.link ? { link: item.link } : {}), ...(item.children?.length ? { items: apiSidebarItems(item.children), collapsed: true } : {}) });

export default defineConfig({
  lang: 'en-GB',
  title: preview ? `RPG Dice Roller v5 — ${preview}` : 'RPG Dice Roller v5',
  description: 'Version 5 documentation for RPG Dice Roller. A JS based dice roller that can roll various types of dice and modifiers, along with mathematical equations.',
  base,
  lastUpdated: true,
  vite: {
    resolve: {
      alias: [
        {
          // Wrap the layout's footer, leaving the original component available.
          find: './components/VPFooter.vue',
          replacement: fileURLToPath(new URL('./theme/Footer.vue', import.meta.url)),
        },
      ],
    },
  },
  markdown: {
    config(md) {
      md.use(diceRollerPlugin);
      md.use(tabsMarkdownPlugin);
      // Preserve JSDoc fragment identifiers without changing generated Markdown.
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
  head: [
    ['meta', { name: 'docsearch:version', content: docsVersion }],
    ['link', { rel: 'icon', href: `${base}logo.svg` }],
    ...((preview || docsVersion === 'next') ? [['meta', { name: 'robots', content: 'noindex, nofollow' }]] : []),
  ],
  themeConfig: {
    logo: '/logo.svg',
    docsBranch,
    docsVersion,
    stableDocsUrl,
    versionDocsUrl,
    footer: { message: 'MIT Licensed', copyright: 'Copyright © GreenImp Media ltd.' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/dice-roller/rpg-dice-roller/tree/releases/v5' }],
    editLink: { pattern: `https://github.com/${docsRepo}/edit/${docsBranch}/docs/:path` },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/' },
      { text: 'API', link: '/api/' },
      { text: 'v5.x', items: [{ text: 'Latest version', link: stableDocsUrl, target: '_self', noIcon: true }] },
      { text: 'Contribute', items: [
        { text: 'Contributing', link: '/contributing/' },
        { text: 'Code of Conduct', link: '/contributing/code-of-conduct' },
      ] },
    ],
    sidebar: {
      '/guide/': [
        { text: 'Guide', collapsed: false, items: [
          { text: 'Introduction', link: '/guide/' },
          { text: 'Get Started', link: '/guide/getting-started' },
          { text: 'CLI', link: '/guide/cli' },
          { text: 'Usage', link: '/guide/usage' },
          { text: 'Customisation', link: '/guide/customisation' },
        ] },
        { text: 'Notation', collapsed: false, items: [
          { text: 'What are notations?', link: '/guide/notation/' },
          { text: 'Dice', link: '/guide/notation/dice' },
          { text: 'Modifiers', link: '/guide/notation/modifiers' },
          { text: 'Group rolls', link: '/guide/notation/group-rolls' },
          { text: 'Roll descriptions', link: '/guide/notation/roll-descriptions' },
          { text: 'Maths', link: '/guide/notation/maths' },
        ] },
      ],
      '/api/': apiSidebarItems(apiConfig.sidebarTree('Introduction')['/api/']),
      '/contributing/': [
        { text: 'Contributing', link: '/contributing/' },
        { text: 'Code of Conduct', link: '/contributing/code-of-conduct' },
      ],
    },
    search: (isDev || preview) ? { provider: 'local' } : {
      provider: 'algolia',
      options: {
        disableUserPersonalization: true,
        apiKey: '01e04cdac0da20e46c358d3c975962bf',
        appId: 'KJX1KIQOVL',
        indexName: 'rpg-dice-roller',
        searchParameters: { facetFilters: [`version:${docsVersion}`] },
      },
    },
  },
});
