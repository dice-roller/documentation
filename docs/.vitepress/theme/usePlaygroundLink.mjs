import { ref, watch } from 'vue';
import { encode, maxShareUrlLength } from '@dice-roller/playground-share';

export function usePlaygroundLink(notation, data, baseUrl) {
  const href = ref('');

  watch(
    [notation, data, baseUrl],
    async ([currentNotation, currentData, currentBaseUrl], _, onCleanup) => {
      let cancelled = false;
      onCleanup(() => { cancelled = true; });
      href.value = '';

      if (!currentNotation?.trim() || !currentBaseUrl) return;

      try {
        const encoded = await encode({ notation: currentNotation, data: currentData });
        const url = new URL(currentBaseUrl);
        url.hash = 'play=' + encoded;

        if (!cancelled && url.href.length <= maxShareUrlLength) {
          href.value = url.href;
        }
      } catch {
        // The roller itself remains usable when a share link cannot be encoded.
      }
    },
    { immediate: true, deep: true, flush: 'sync' },
  );

  return href;
}
