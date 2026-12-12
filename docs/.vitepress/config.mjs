import { defineConfig } from 'vitepress';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs';
import { diceRollerPlugin } from '@dice-roller/vitepress-plugin-dice-roller';
import { modifierOrderPlugin } from './plugins/modifier-order.mjs';
import { modifierListPlugin } from './plugins/modifier-list.mjs';
import { modifierNotationPlugin } from './plugins/modifier-notation.mjs';
import apiConfig from '../api/typedoc-sidebar.json' with { type: 'json' };

const isDev = process.env.NODE_ENV === 'development';
const preview = process.env.DOCS_PREVIEW || '';
const basePath = process.env.BASE_PATH || '';
const base = `/${basePath ? `${basePath}/` : ''}`;
const docsVersion = base.match(/\/versions\/([^/]+)\/$/)?.[1] || 'main';
const docsRepo = process.env.DOCS_REPO || 'dice-roller/documentation';
const docsBranch = process.env.DOCS_BRANCH || 'main';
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

// Keep consuming the existing VuePress-shaped TypeDoc sidebar until its
// generator is migrated in the library repository.
const apiSidebarItems = (items) => items.map(({ text, link, children, collapsible }) => ({
  text,
  ...(link ? { link } : {}),
  ...(children?.length ? {
    items: apiSidebarItems(children),
    ...(collapsible ? { collapsed: false } : {}),
  } : {}),
  collapsed: true,
}));

export default defineConfig({
  lang: 'en-GB',
  title: preview ? `RPG Dice Roller — ${preview}` : 'RPG Dice Roller',
  description: 'A JS based dice roller that can roll various types of dice and modifiers, along with mathematical equations.',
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
      md.use(diceRollerPlugin, {
        rollOptions: {
          data: {
            bonus: 3,
            character: {
              attackBonus: 2,
              isPoisoned: true,
            },
          },
        },
        rollerOptions: {
          data: {
            bonus: 3,
            character: {
              attackBonus: 2,
              isPoisoned: true,
            },
          },
        },
      });
      md.use(tabsMarkdownPlugin);
      md.use(modifierOrderPlugin);
      md.use(modifierListPlugin);
      md.use(modifierNotationPlugin);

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
    },
  },
  head: [
    ['meta', { name: 'docsearch:version', content: docsVersion }],
    ['link', { rel: 'icon', href: assetsUrl('logos/logo.svg') }],
    ...((preview || docsVersion === 'next') ? [['meta', { name: 'robots', content: 'noindex, nofollow' }]] : []),
    ['style', {}, `
    :root {
      --hero-background-image: url("${assetsUrl('backgrounds/background-04-light.webp')}");
    }
    
    :root.dark {
      --hero-background-image: url("${assetsUrl('backgrounds/background-04-dark.webp')}");
    }
    `],
  ],
  themeConfig: {
    playgroundUrl: toolsUrl('playground'),
    logo: assetsUrl('logos/logo.svg'),
    docsBranch,
    docsVersion,
    stableDocsUrl,
    versionDocsUrl,
    footer: {
      message: `MIT Licensed · <a href="${base}credits.html">Credits</a>`,
      copyright: 'Copyright © GreenImp Media ltd.',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/dice-roller/rpg-dice-roller' },
      { icon: 'discord', link: 'https://discord.gg/2Fu7Bt63N' },
    ],
    editLink: {
      pattern: `https://github.com/${docsRepo}/edit/${docsBranch}/docs/:path`,
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/' },
      { text: 'API', link: '/api/' },
      {
        text: 'Tools',
        items: [
          { text: 'Playground', link: toolsUrl('playground') },
          { text: 'Converter', link: toolsUrl('converter') },
          { text: 'AST Explorer', link: toolsUrl('ast') },
        ],
      },
      {
        text: 'v6.x',
        items: [
          { text: 'Version 5.x', link: `${versionDocsUrl}v5/`, target: '_self', noIcon: true },
        ],
      },
      {
        text: 'Contribute',
        items: [
          { text: 'Contributing', link: '/contributing/' },
          { text: 'Code of Conduct', link: '/contributing/code-of-conduct' },
        ],
      },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          collapsed: true,
          items: [
            { text: 'Introduction', link: '/guide/' },
            { text: "What's new in v6", link: '/guide/whats-new' },
            { text: 'Migrating from v5', link: '/guide/migration' },
            { text: 'Get Started', link: '/guide/getting-started' },
            {
              text: 'Usage',
              link: '/guide/usage/',
              collapsed: true,
              items: [
                { text: 'Rolling dice', link: '/guide/usage/' },
                { text: 'Parsing and building expressions', link: '/guide/usage/parsing-and-building-expressions' },
                { text: 'Working with results', link: '/guide/usage/working-with-results' },
                { text: 'Roll history', link: '/guide/usage/roll-history' },
                { text: 'Configuring rolls', link: '/guide/usage/roll-options' },
                { text: 'Handling errors', link: '/guide/usage/handling-errors' },
                { text: 'Importing and exporting', link: '/guide/usage/importing-and-exporting' },
              ],
            },
            {
              text: 'Customisation',
              link: '/guide/customisation/',
              collapsed: true,
              items: [
                { text: 'Introduction', link: '/guide/customisation/' },
                { text: 'Random Number Generator', link: '/guide/customisation/random-number-generator' },
                { text: 'External dice sources', link: '/guide/customisation/external-dice' },
                {
                  text: 'Presenters',
                  link: '/guide/customisation/presenters',
                  collapsed: true,
                  items: [
                    { text: 'Text presenter', link: '/guide/customisation/presenters/text' },
                    { text: 'SVG presenter', link: '/guide/customisation/presenters/svg' },
                  ],
                },
                { text: 'Custom dice', link: '/guide/customisation/dice' },
                { text: 'Modifiers', link: '/guide/customisation/modifiers' },
              ],
            },
          ],
        },
        {
          text: 'Notation',
          collapsed: true,
          items: [
            { text: 'What are notations?', link: '/guide/notation/' },
            { text: 'Dice', link: '/guide/notation/dice' },
            {
              text: 'Modifiers',
              collapsed: true,
              items: [
                { text: 'Overview', link: '/guide/notation/modifiers/' },
                { text: 'Min / Max', link: '/guide/notation/modifiers/min-max' },
                { text: 'Matching-batch explode', link: '/guide/notation/modifiers/matching-batch-explode' },
                { text: 'Explode', link: '/guide/notation/modifiers/explode' },
                { text: 'Re-roll', link: '/guide/notation/modifiers/re-roll' },
                { text: 'Unique', link: '/guide/notation/modifiers/unique' },
                { text: 'Map', link: '/guide/notation/modifiers/map' },
                { text: 'Keep / Drop', link: '/guide/notation/modifiers/keep-drop' },
                { text: 'Target success / failure', link: '/guide/notation/modifiers/target' },
                { text: 'Critical success / failure', link: '/guide/notation/modifiers/critical' },
                { text: 'Sort', link: '/guide/notation/modifiers/sort' },
              ],
            },
            { text: 'Roll Groups', link: '/guide/notation/roll-groups' },
            { text: 'Roll Descriptions', link: '/guide/notation/roll-descriptions' },
            { text: 'Maths', link: '/guide/notation/maths' },
            { text: 'Comparisons and ternaries', link: '/guide/notation/comparisons-and-ternaries' },
            { text: 'Variables', link: '/guide/notation/variables' },
          ],
        },
        {
          text: 'Related packages',
          collapsed: true,
          items: [
            { text: 'Data converter', link: '/guide/packages/converter' },
            { text: 'CLI', link: '/guide/packages/cli' },
          ],
        }
      ],
      '/api/': [{
        text: 'API',
        items: [
          { text: 'Introduction', link: '/api/' },
          ...apiSidebarItems(apiConfig),
        ],
      }],
      '/contributing/': [
        { text: 'Contributing', link: '/contributing/' },
        { text: 'Code of Conduct', link: '/contributing/code-of-conduct' },
      ],
    },
    search: (isDev || preview || docsVersion === 'next')
      ? { provider: 'local' }
      : {
        provider: 'algolia',
        options: {
          disableUserPersonalization: true,
          apiKey: '01e04cdac0da20e46c358d3c975962bf',
          appId: 'KJX1KIQOVL',
          indexName: 'rpg-dice-roller',
          searchParameters: {
            facetFilters: [`version:${docsVersion}`],
          },
        },
      },
  },
});
