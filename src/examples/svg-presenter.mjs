import { Roll, Roller, RollHistory, RollSettings } from '@dice-roller/rpg-dice-roller';

// Shared stored rolls keep appearance comparisons identical.
// A fixed seed also reproduces these results during SSR and browser hydration.
const roll = (notation, data) => new Roll(notation, {
  engine: { name: 'xoroshiro128plus', seed: 1234 },
  data,
});
const basic = roll('2d6 + 3');
const wide = roll('6d6 + 3');
const modifiers = roll('2d6!1 + 4d6kh3cs=6cf=2');
const history = new Roller({ engine: { name: 'xoroshiro128plus', seed: 1234 } });

history.roll('d20 + 5');
history.roll('2d6 + 3');

// Evaluate the gallery at each die's maximum while retaining normal roll metadata.
const maximumRoll = (notation) => {
  const rolled = roll(notation);
  const result = new RollSettings().evaluate(rolled.expression, 'max');
  return new Roll({ ...rolled.toJSON(), result, total: result.value });
};
const shapes = new RollHistory();

shapes.add(maximumRoll('d2 + d4 + d6 + d8'), maximumRoll('d10 + d12 + d20 + d3'));

const hover = roll('{2d6 + d8, (d10 + 2) * 2} + max(d4, d6)');
const calculatedKeep = roll('5d6kh($keep + 1)', { keep: 2 });
const calculatedDrop = roll('{2d6, 2d8, 2d10}dl(d2)');
const ternary = roll('((d20) >= 10) ? (2d8 + $$condition) : (d4)');

// Replay the cross-generation example from the re-roll guide.
const faces = [1, 2, 1, 3, 2, 4, 5, 6, 3, 5, 2, 4].values();
const matchingReRolls = new Roll('6d6r>=1#', {
  drawDie: { drawMode: 'sync', callback: () => faces.next().value },
});

const mapped = roll('2d6map($$value + d8)');

export const svgExamples = Object.fromEntries([
  ['shapes', shapes, { size: 90, noWrap: true, showNotation: false, showTotals: false }],
  ['matching-rerolls', matchingReRolls, { size: 70, width: 700 }],
  ['hover', hover, { size: 65, width: 760 }],
  ['modifiers-corner', modifiers, { size: 90, width: 700, modifierIconPosition: 'corner' }],
  ['basic', basic, {}],
  ['colours', basic, { size: 100, width: 600, stroke: '#236b57', fill: '#dff3e9', filled: true }],
  ['wrapped', wide, { size: 90, width: 420 }],
  ['nowrap', wide, { size: 90, noWrap: true }],
  ['minimal', basic, { size: 100, width: 600, showDiceLabels: false, showModifierLabels: false, showNotation: false, showTotals: false }],
  ['modifiers', modifiers, { size: 90, width: 700, modifierIconPosition: 'below' }],
  ['calculated-keep', calculatedKeep, { size: 80, width: 600 }],
  ['calculated-drop', calculatedDrop, { size: 65, width: 760 }],
  ['ternary', ternary, { size: 65, width: 760 }],
  ['map', mapped, { size: 65, width: 760 }],
  ['map-expanded', mapped, { size: 65, width: 760, expandInlineRolls: true }],
  ['history', history, { size: 80, width: 600 }],
].map(([name, target, options]) => [name, { target, options }]));
