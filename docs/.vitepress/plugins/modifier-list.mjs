import { modifierList } from '../modifiers.mjs';

const table = [
  '| Modifier | Order |',
  '| --- | ---: |',
  ...modifierList.map(({ title, path, order }) => {
    const [page, anchor] = path.split('#');
    const href = `/guide/notation/modifiers/${page}.md${anchor ? `#${anchor}` : ''}`;
    return `| [${title}](${href}) | ${order} |`;
  }),
].join('\n');

export function modifierListPlugin(md) {
  md.block.ruler.before('paragraph', 'modifier-list', (state, startLine, endLine, silent) => {
    const start = state.bMarks[startLine] + state.tShift[startLine];
    if (state.src.slice(start, state.eMarks[startLine]).trimEnd() !== ':modifier-list:') {
      return false;
    }

    if (!silent) {
      // Let Markdown render the table and VitePress resolve and validate its links.
      md.block.parse(table, md, state.env, state.tokens);
      state.line = startLine + 1;
    }
    return true;
  }, { alt: ['paragraph'] });
}
