<script setup>
import { useData } from 'vitepress';
import { usePlaygroundLink } from './usePlaygroundLink.mjs';

const props = defineProps({
  notation: { type: String, default: '' },
  data: Object,
});

const { theme } = useData();
const href = usePlaygroundLink(
  () => props.notation,
  () => props.data,
  () => theme.value.playgroundUrl,
);
</script>

<template>
  <div v-if="href" class="playground-link">
    <a :href="href" target="_blank" rel="noopener noreferrer">
      Open in Playground
    </a>
  </div>
</template>

<style scoped>
.playground-link {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
  font-size: 0.875rem;
}

.playground-link a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.playground-link a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
  border-radius: 2px;
}
</style>
