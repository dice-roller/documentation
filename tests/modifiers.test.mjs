import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { modifiers, Roll } from '@dice-roller/rpg-dice-roller';
import { SvgPresenter } from '@dice-roller/svg-presenter';
import { svgExamples } from '../src/examples/svg-presenter.mjs';
import { createMarkdownRenderer } from 'vitepress';
import { buildModifierList, modifierList } from '../docs/.vitepress/modifiers.mjs';
import { modifierListPlugin } from '../docs/.vitepress/plugins/modifier-list.mjs';
import { modifierOrderPlugin } from '../docs/.vitepress/plugins/modifier-order.mjs';
import { modifierNotationPlugin } from '../docs/.vitepress/plugins/modifier-notation.mjs';

const handlers = modifiers.builtInModifierHandlers;
const docs = new URL('../docs/', import.meta.url);
const directory = 'guide/notation/modifiers/';
const read = (path) => readFileSync(new URL(path, docs), 'utf8');

test('documentation covers the installed handlers in stable execution order', () => {
  const expected = handlers.map(({ name, order }) => ({ name, order }));
  expected.sort((a, b) => a.order - b.order);
  assert.deepEqual(modifierList.map(({ name, order }) => ({ name, order })), expected);
});

test('sorting supports signed, fractional, zero and tied orders without mutating handlers', () => {
  const fixture = handlers.map(({ name }, i) => ({ name, order: [0, -1.5, 0.25, 0][i] ?? i }));
  const original = structuredClone(fixture);
  const sorted = buildModifierList(fixture);
  assert.deepEqual(sorted.slice(0, 4).map(({ name }) => name),
    [fixture[1].name, fixture[0].name, fixture[3].name, fixture[2].name]);
  assert.deepEqual(fixture, original);
});

test('adding or removing a handler identifies the metadata that needs updating', () => {
  assert.throws(() => buildModifierList([...handlers, { name: 'new-handler', order: 0 }]),
    /Missing documentation metadata for modifier "new-handler"/);
  assert.throws(() => buildModifierList(handlers.filter(({ name }) => name !== 'min')),
    /Obsolete modifier documentation metadata: min/);
});

const base = '/documentation/versions/next/';
const md = await createMarkdownRenderer('docs', {
  config(renderer) {
    renderer.use(modifierNotationPlugin).use(modifierOrderPlugin).use(modifierListPlugin);
  },
}, base);

test('inline orders work in paragraphs and report unknown modifiers with their filename', () => {
  const { order } = handlers.find(({ name }) => name === 'explode');
  assert.equal(md.renderInline('Order :modifier-order explode: here.'), `Order ${order} here.`);
  assert.throws(() => md.render('Order :modifier-order unknown:', { relativePath: 'example.md' }),
    /Unable to determine execution order for modifier "unknown" in example.md/);
});

test('helper examples remain literal in inline and fenced code', () => {
  for (const example of [':modifier-list:', ':modifier-order unknown:']) {
    assert.ok(md.render(`\`${example}\``).includes(`<code>${example}</code>`));
    assert.ok(md.render(`\`\`\`\n${example}\n\`\`\``).includes(example));
  }
});

test('shared pages link each modifier to its own section', () => {
  for (const [page, names] of [
    ['min-max', ['min', 'max']],
    ['keep-drop', ['keep', 'drop']],
    ['critical', ['critical-success', 'critical-failure']],
  ]) {
    for (const name of names) {
      assert.equal(modifierList.find((entry) => entry.name === name).path, `${page}#${name}`);
    }
  }
});

test('both pages render one linked row per handler with the configured base', () => {
  for (const relativePath of [`${directory}index.md`, 'guide/customisation/modifiers.md']) {
    const env = { relativePath };
    const helpers = read(relativePath).match(/^:modifier-list:$/gm);
    assert.deepEqual(helpers, [':modifier-list:']);
    const html = md.render(helpers[0], env);
    assert.match(html, /<table[^>]*>\s*<thead>\s*<tr>\s*<th>Modifier<\/th>\s*<th[^>]*>Order<\/th>/);
    const rows = [...html.matchAll(/<tr>\s*<td><a href="([^"]+)">([^<]+)<\/a><\/td>\s*<td[^>]*>([^<]+)<\/td>\s*<\/tr>/g)];
    assert.equal(rows.length, handlers.length);
    assert.equal(env.links.length, handlers.length);
    rows.forEach(([, href, label, value], i) => {
      const { title, path, order } = modifierList[i];
      const [page, anchor] = path.split('#');
      assert.equal(href, `${base}${directory}${page}.html${anchor ? `#${anchor}` : ''}`);
      assert.equal(label, title);
      assert.equal(value, String(order));
      const source = read(`${directory}${page}.md`);
      if (anchor) {
        assert.ok(md.render(source).includes(`id="${anchor}"`), href);
      }
    });
  }
});

test('modifier pages retain interactive rollers and guide links use the new directory', () => {
  const files = readdirSync(new URL(directory, docs));
  const examples = files.flatMap((file) => read(`${directory}${file}`).match(/^::: roller .+/gm) ?? []);
  assert.ok(examples.length >= 33);
  for (const file of readdirSync(new URL('guide/', docs), { recursive: true })) {
    if (!file.endsWith('.md')) continue;
    const source = read(`guide/${file}`);
    assert.doesNotMatch(source, /notation\/modifiers\.(md|html)\b/, file);
    if (file.startsWith('notation/')) {
      assert.doesNotMatch(source, /\]\((?:\.\/)?modifiers\.md\b/, file);
    }
  }
});

test('the re-roll guide renders the matching suffix and reproduces its worked examples', () => {
  const source = read(`${directory}re-roll.md`);
  const declaration = source.match(/^\*\*Notation:\*\* (.+)$/m)[1];
  assert.equal(md.renderInline(declaration),
    '<code>r[o|&lt;limit&gt;][:&lt;amount&gt;][&lt;cp&gt;][#[&lt;size&gt;]]</code>');
  const { target, options } = svgExamples['matching-rerolls'];
  assert.ok(source.includes(target.toString()), target.toString());
  const svg = target.present(new SvgPresenter(options));
  const sets = Array.from(svg.matchAll(/data-matching-sets="([^"]+)"/g), (match) => match[1]);
  assert.deepEqual(sets, ['0:0 0:2', '0:1', '0:0', '0:1 0:2']);

  const faces = [1, 3, 1, 2, 4, 5, 2, 6];
  const roll = new Roll('4d6ro:2#2', {
    drawDie: { drawMode: 'sync', callback: () => faces.shift() },
  });
  assert.equal(faces.length, 0);
  assert.ok(source.includes(roll.toString()), roll.toString());
});
