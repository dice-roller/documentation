import { modifiers } from '@dice-roller/rpg-dice-roller';

const modifierDocs = new Map([
  ['min', { title: 'Min', path: 'min-max#min' }],
  ['max', { title: 'Max', path: 'min-max#max' }],
  ['explode-matching-batch', { title: 'Matching-batch explode', path: 'matching-batch-explode' }],
  ['explode', { title: 'Explode', path: 'explode' }],
  ['re-roll', { title: 'Re-roll', path: 're-roll' }],
  ['unique', { title: 'Unique', path: 'unique' }],
  ['map', { title: 'Map', path: 'map' }],
  ['keep', { title: 'Keep', path: 'keep-drop#keep' }],
  ['drop', { title: 'Drop', path: 'keep-drop#drop' }],
  ['target', { title: 'Target success / failure', path: 'target' }],
  ['critical-success', { title: 'Critical success', path: 'critical#critical-success' }],
  ['critical-failure', { title: 'Critical failure', path: 'critical#critical-failure' }],
  ['sort', { title: 'Sort', path: 'sort' }],
]);

export function buildModifierList(handlers) {
  const unused = new Set(modifierDocs.keys());
  const list = handlers.map(({ name, order }) => {
    const doc = modifierDocs.get(name);
    if (!doc) {
      throw new Error(`Missing documentation metadata for modifier "${name}"`);
    }

    unused.delete(name);
    return { name, order, ...doc };
  });

  if (unused.size) {
    throw new Error(`Obsolete modifier documentation metadata: ${[...unused].join(', ')}`);
  }

  return list.sort((a, b) => a.order - b.order);
}

export const modifierList = buildModifierList(modifiers.builtInModifierHandlers);
