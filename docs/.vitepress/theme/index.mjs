import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { h } from 'vue';
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client';
import { enhanceAppWithDiceRoller } from '@dice-roller/vitepress-plugin-dice-roller/client';
import '@dice-roller/vitepress-plugin-dice-roller/style.css';
import AnnouncementBanner from './AnnouncementBanner.vue';
import ProjectBadges from './ProjectBadges.vue';
import SponsorButton from './SponsorButton.vue';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/source-serif-4';
import './parchment.css';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout() {
    const { theme } = useData();
    return h(DefaultTheme.Layout, null, {
      'layout-top': () => h(AnnouncementBanner, { version: theme.value.docsVersion }),
      'doc-footer-before': () => h(SponsorButton),
      'home-features-after': () => h(ProjectBadges, { branch: `versions/${theme.value.docsVersion}` }),
    });
  },
  enhanceApp({ app }) {
    enhanceAppWithDiceRoller(app);
    enhanceAppWithTabs(app);
  },
};
