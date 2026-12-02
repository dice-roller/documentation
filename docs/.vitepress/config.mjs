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
// VitePress prefixes internal links with this build's base. Use absolute URLs for other versions.
const stableDocsUrl = (process.env.DOCS_SITE_URL || `https://${docsOwner}.github.io/${docsRepoName}/`).replace(/\/?$/, '/');
const versionDocsUrl = new URL('versions/', stableDocsUrl).href;
const toolsSiteUrl = (process.env.TOOLS_SITE_URL || 'https://tools.dice-roller.dev/').replace(/\/?$/, '/');
const toolsUrl = (path) => new URL(path, toolsSiteUrl).href;
const resolveToolsLink = (link) => link?.startsWith('tools:')
  ? toolsUrl(link.slice('tools:'.length))
  : link;

const assetsSitUrl = "https://assets.dice-roller.dev";
const assetsUrl = (path) => new URL(path, assetsSitUrl).href;
const resolveAssetsLink = (link) => link?.startsWith('assets:')
    ? assetsUrl(link.slice('assets:'.length))
    : link;

const apiSidebarItems = (items) => items.map((item) => typeof item === 'string'
    ? { text: item.split('/').pop(), link: item }
    : { text: item.text, ...(item.link ? { link: item.link } : {}), ...(item.children?.length ? { items: apiSidebarItems(item.children), collapsed: true } : {}) });

export default defineConfig({
  lang: 'en-GB',
  title: preview ? `RPG Dice Roller v5 — ${preview}` : 'RPG Dice Roller v5',
  description: 'Version 5 documentation for RPG Dice Roller. A JS based dice roller that can roll various types of dice and modifiers, along with mathematical equations.',
  base,
  lastUpdated: true,
  async transformPageData({ frontmatter }) {
    if (frontmatter.layout !== 'home') return;

    // Frontmatter links bypass the Markdown renderer.
    for (const item of [...(frontmatter.hero?.actions || []), ...(frontmatter.features || [])]) {
      if (item.link) {
        item.link = resolveToolsLink(item.link);
      }
    }

    if (frontmatter.hero?.image?.src) {
      frontmatter.hero.image.src = resolveAssetsLink(frontmatter.hero.image.src);
    }

    // Inline local SVG feature icons so they inherit the theme's CSS colour.
    for (const feature of frontmatter.features || []) {
      const icon = feature.icon;
      if (!icon?.src?.startsWith('/') || !icon.src.endsWith('.svg')) continue;

      const svg = await readFile(new URL(`../public${icon.src}`, import.meta.url), 'utf8');
      feature.icon = svg.replace('<svg ',
        `<svg width="${Number(icon.width) || 48}" height="${Number(icon.height) || 48}" aria-hidden="true" `);
    }
  },
  vite: {
    resolve: {
      alias: [
        {
          // Wrap the layout's footer, leaving imports of the original component
          // available to the wrapper without recursively aliasing them.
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
      md.use(modifierOrderPlugin);

      // Resolve *: links before VitePress renders and checks Markdown links.
      md.core.ruler.after('inline', 'custom-links', (state) => {
        for (const token of state.tokens) {
          for (const child of token.children || []) {
            if (child.type !== 'link_open') {
              continue;
            }

            const href = child.attrGet('href');

            if (href?.startsWith('tools:')) {
              child.attrSet('href', resolveToolsLink(href));
            } else if (href?.startsWith('assets:')) {
              child.attrSet('href', resolveAssetsLink(href));
            }
          }
        }
      });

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
    ['link', { rel: 'icon', href: assetsUrl('logos/logo.svg') }],
    ...((preview || docsVersion === 'next') ? [['meta', { name: 'robots', content: 'noindex, nofollow' }]] : []),
    ['style', {}, `
    :root {
      --hero-background-image: url("${assetsUrl('backgrounds/background-04-light.png')}");
    }
    
    :root.dark {
      --hero-background-image: url("${assetsUrl('backgrounds/background-04-dark.webp')}");
    }
    `],
  ],
  themeConfig: {
    logo: assetsUrl('logos/logo.svg'),
    docsBranch,
    docsVersion,
    stableDocsUrl,
    versionDocsUrl,
    footer: {
      message: `MIT Licensed · <a href="${base}credits.html">Credits</a>`,
      copyright: 'Copyright © GreenImp Media ltd.',
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/dice-roller/rpg-dice-roller/tree/releases/v5' }],
    editLink: {
      pattern: `https://github.com/${docsRepo}/edit/${docsBranch}/docs/:path`,
    },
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
