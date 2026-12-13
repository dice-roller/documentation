// Keep modifier declarations in one place so dice and roll group references agree.
const explosionArguments = '[<limit>][:<amount>][<cp>][#[<size>]]';
const targetArguments = '<cp>[:<amount>][#[<size>]]';

const notations = new Map([
  ['min', 'min<number>'],
  ['max', 'max<number>'],
  ['explode-matching-batch', '!m[<limit>][<cp>][f<cp>]'],
  ['explode', `!${explosionArguments}`],
  ['compound', `!!${explosionArguments}`],
  ['penetrate', `![!]p${explosionArguments}`],
  ['re-roll', 'r[o|<limit>][:<amount>][<cp>][#[<size>]]'],
  ['unique', 'u[o|<limit>][<cp>]'],
  ['map', 'map(<expression>)'],
  ['keep', 'k[h|l]{<count>|(<expression>)}'],
  ['drop', 'd[h|l]{<count>|(<expression>)}'],
  ['target-success', targetArguments],
  ['target-failure', `f${targetArguments}`],
  ['target', '<success>[{<success>|<failure>}...]'],
  ['critical-success', 'cs[<cp>][#[<size>]]'],
  ['critical-failure', 'cf[<cp>][#[<size>]]'],
  ['sort', 's[a|d]'],
]);

export function modifierNotationPlugin(md) {
  md.inline.ruler.before('text', 'modifier-notation', (state, silent) => {
    if (state.src[state.pos] !== ':') {
      return false;
    }

    const match = /^:modifier-notation ([^\s:]+):/.exec(state.src.slice(state.pos, state.posMax));
    if (!match) {
      return false;
    }

    const name = match[1];
    const notation = notations.get(name);
    if (notation === undefined) {
      const file = state.env.relativePath || state.env.path;
      throw new Error(`Unable to determine notation for modifier "${name}"${file ? ` in ${file}` : ''}`);
    }

    if (!silent) {
      // Use Markdown's own code token so placeholders and punctuation are escaped.
      const token = state.push('code_inline', 'code', 0);
      token.markup = '`';
      token.content = notation;
    }

    state.pos += match[0].length;

    return true;
  });
}
