import assert from 'node:assert/strict';
import { test } from 'node:test';
import { randomBytes } from 'node:crypto';
import { setTimeout } from 'node:timers/promises';
import { effectScope, reactive } from 'vue';
import { decode } from '@dice-roller/playground-share';
import { usePlaygroundLink } from '../docs/.vitepress/theme/usePlaygroundLink.mjs';

async function until(predicate) {
  for (let i = 0; i < 100; i++) {
    if (predicate()) return;
    await setTimeout(20);
  }
  assert.ok(predicate(), 'Expected reactive link to update');
}

test('links track notation, nested data and the configured tools URL', async () => {
  const scope = effectScope();
  try {
    const state = reactive({
      notation: 'd20+$character.attackBonus',
      data: { character: { attackBonus: 2, isPoisoned: false } },
      url: 'https://example.org/tools/playground',
    });
    const href = scope.run(() => usePlaygroundLink(
      () => state.notation, () => state.data, () => state.url,
    ));

    await until(() => href.value);
    const first = new URL(href.value);
    assert.equal(first.origin + first.pathname, state.url);
    assert.deepEqual(await decode(first.hash.slice(6)), {
      notation: state.notation,
      data: { character: { attackBonus: 2, isPoisoned: false } },
    });

    state.notation = 'd6+1';
    state.notation = 'd20+$character.attackBonus [🎲 + % #]';
    state.data.character.attackBonus = 5;
    state.url = 'https://preview.example.org/playground';
    assert.equal(href.value, '');
    await until(() => href.value);
    const updated = new URL(href.value);
    assert.equal(updated.origin + updated.pathname, state.url);
    assert.deepEqual(await decode(updated.hash.slice(6)), {
      notation: state.notation,
      data: { character: { attackBonus: 5, isPoisoned: false } },
    });

    state.notation = ' ';
    assert.equal(href.value, '');
    state.notation = 'd6';
    state.notation = '';
    await setTimeout(50);
    assert.equal(href.value, '');
  } finally {
    scope.stop();
  }
});

test('unshareable input clears the link and valid input recovers', async () => {
  const scope = effectScope();
  try {
    const state = reactive({ notation: 'd6', url: 'https://example.org/playground' });
    const href = scope.run(() => usePlaygroundLink(
      () => state.notation, () => undefined, () => state.url,
    ));
    await until(() => href.value);
    state.notation = randomBytes(4000).toString('hex');
    assert.equal(href.value, '');
    await setTimeout(50);
    assert.equal(href.value, '');
    state.notation = 'd8';
    state.url = 'https://example.org/' + 'a'.repeat(2000);
    await setTimeout(50);
    assert.equal(href.value, '');
    state.url = 'https://example.org/playground';
    await until(() => href.value);
    assert.deepEqual(await decode(new URL(href.value).hash.slice(6)), {
      notation: 'd8', data: {},
    });
  } finally {
    scope.stop();
  }
});
