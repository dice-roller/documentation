<script setup>
import defaultTheme from '@vuepress/theme-default/client';
import { onMounted, onUnmounted, ref } from 'vue';

const Layout = defaultTheme.Layout;
const stableDocsUrl = __STABLE_DOCS_URL__;
const migrationGuideUrl = __MIGRATION_GUIDE_URL__;
const banner = ref(null);
let observer;

onMounted(() => {
  const updateHeight = () => {
    document.documentElement.style.setProperty(
      '--vp-layout-top-height',
      `${banner.value.getBoundingClientRect().height}px`,
    );
  };

  updateHeight();
  observer = new ResizeObserver(updateHeight);
  observer.observe(banner.value);
});

onUnmounted(() => {
  observer?.disconnect();
  document.documentElement.style.removeProperty('--vp-layout-top-height');
});
</script>

<template>
  <Layout>
    <template #layout-top>
      <aside ref="banner" class="version-banner" aria-label="Documentation version">
        <span>You're viewing an older version of the documentation (<strong>v5</strong>).</span>
        <div class="version-banner-links">
          <a :href="stableDocsUrl">View latest documentation</a>
          <a :href="migrationGuideUrl">Migrating from v5</a>
        </div>
      </aside>
    </template>
  </Layout>
</template>

<style scoped>
.version-banner {
  position: fixed;
  inset: 0 0 auto;
  z-index: var(--vp-z-index-layout-top);
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.375rem 1rem;
  padding: 0.5rem 1rem;
  background: var(--vp-c-bg);
  background-image: linear-gradient(var(--vp-c-note-soft), var(--vp-c-note-soft));
  color: var(--vp-c-text-1);
  text-align: center;
  font-size: 0.875rem;
  line-height: 1.5;
}

.version-banner-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem 1rem;
}

.version-banner a {
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
