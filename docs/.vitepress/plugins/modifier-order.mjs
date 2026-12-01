import { modifiers } from '@dice-roller/rpg-dice-roller';

export function modifierOrderPlugin(md) {
  const orders = new Map(modifiers.builtInModifierHandlers.map(({ name, order }) => [name, order]));

  md.inline.ruler.before('text', 'modifier-order', (state, silent) => {
    if (state.src[state.pos] !== ':') {
      return false;
    }

    const match = /^:modifier-order ([^\s:]+):/.exec(state.src.slice(state.pos, state.posMax));
    if (!match) {
      return false;
    }

    const name = match[1];
    const order = orders.get(name);
    if (order === undefined) {
      const file = state.env.relativePath || state.env.path;
      throw new Error(`Unable to determine execution order for modifier "${name}"${file ? ` in ${file}` : ''}`);
    }

    if (!silent) {
      state.pending += String(order);
    }

    state.pos += match[0].length;

    return true;
  });
}
