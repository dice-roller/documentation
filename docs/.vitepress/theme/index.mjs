import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { h } from 'vue';
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client';
import AnnouncementBanner from './AnnouncementBanner.vue';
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
    });
  },
  enhanceApp({ app }) {
    enhanceAppWithTabs(app);
  },
};
