import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { h } from 'vue';
import DocsDiceRoller from './DocsDiceRoller.vue';
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client';
import AnnouncementBanner from './AnnouncementBanner.vue';
import SponsorButton from './SponsorButton.vue';
import ProjectBadges from './ProjectBadges.vue';
import NotFound from './NotFound.vue';
import SvgExample from '../../../src/components/SvgExample.vue';
import '@dice-roller/vitepress-plugin-dice-roller/style.css';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/source-serif-4';
import './parchment.css';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout() {
    const { theme } = useData();

    return h(DefaultTheme.Layout, null, {
      'layout-top': () => h(AnnouncementBanner, {
        version: theme.value.docsVersion,
      }),
      'not-found': () => h(NotFound),
      'doc-footer-before': () => h(SponsorButton),
      'home-features-after': () => h(ProjectBadges, {
        branch: theme.value.docsBranch,
      }),
    });
  },
  enhanceApp({ app }) {
    app.component('DiceRoller', DocsDiceRoller);
    enhanceAppWithTabs(app);
    app.component('SvgExample', SvgExample);
  },
};
