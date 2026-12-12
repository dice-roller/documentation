<script setup>
import { useData, useRoute } from 'vitepress';
import { onMounted, onUnmounted, ref, watch } from 'vue';
import DefaultNotFound from 'vitepress/dist/client/theme-default/NotFound.vue';
import { v5FallbackUrl } from './v5FallbackUrl.mjs';

const { site, theme } = useData();
const route = useRoute();
const href = ref(null);

function updateLink() {
  href.value = v5FallbackUrl(window.location.href, site.value.base, theme.value.versionDocsUrl);
}

// The static 404 does not know the failed URL until it is opened in a browser.
onMounted(() => {
  updateLink();
  window.addEventListener('hashchange', updateLink);
  window.addEventListener('popstate', updateLink);
});

watch(() => [route.path, route.data], () => {
  if (typeof window !== 'undefined') updateLink();
}, { flush: 'post' });

onUnmounted(() => {
  window.removeEventListener('hashchange', updateLink);
  window.removeEventListener('popstate', updateLink);
});
</script>

<template>
  <div :class="{ 'with-v5-link': href }">
    <DefaultNotFound />
    <div v-if="href" class="v5-fallback">
      <p>Looking for the v5 documentation? It's moved to a new location.</p>
      <a :href="href" target="_self">Try this page in the v5 documentation →</a>
    </div>
  </div>
</template>

<style scoped>
.with-v5-link :deep(.NotFound) {
  padding-bottom: 0;
}

.v5-fallback {
  padding: 24px 24px 96px;
  text-align: center;
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.v5-fallback a {
  display: inline-block;
  margin-top: 12px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.v5-fallback a:hover {
  color: var(--vp-c-brand-2);
}

@media (min-width: 768px) {
  .v5-fallback {
    padding-bottom: 168px;
  }
}
</style>
