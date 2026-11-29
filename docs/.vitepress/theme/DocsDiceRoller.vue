<script setup>
import { DiceRoller } from '@dice-roller/vitepress-plugin-dice-roller/client';
import PlaygroundLink from './PlaygroundLink.vue';

defineOptions({ inheritAttrs: false });
</script>

<template>
  <DiceRoller v-bind="$attrs">
    <template v-if="$slots.button" #button="slotProps">
      <slot name="button" v-bind="slotProps || {}" />
    </template>
    <template #footer="{ notation, data }">
      <slot name="footer" :notation="notation" :data="data" />
      <PlaygroundLink :notation="notation" :data="data" />
    </template>
  </DiceRoller>
</template>
