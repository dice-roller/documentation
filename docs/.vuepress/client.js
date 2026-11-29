import { defineClientConfig } from 'vuepress/client';
import Layout from './components/VersionedLayout.vue';

export default defineClientConfig({
  layouts: { Layout, NotFound: Layout },
});
