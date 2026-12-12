import assert from 'node:assert/strict';
import { test } from 'node:test';
import { v5FallbackUrl } from '../docs/.vitepress/theme/v5FallbackUrl.mjs';

const cases = [
  [
    'stable GitHub Pages path, query and fragment',
    'https://dice-roller.github.io/documentation/guide/notation/modifiers.html?foo=bar#explode',
    '/documentation/',
    'https://dice-roller.github.io/documentation/versions/',
    'https://dice-roller.github.io/documentation/versions/v5/guide/notation/modifiers.html?foo=bar#explode',
  ],
  [
    'next build',
    'https://dice-roller.github.io/documentation/versions/next/guide/old.html',
    '/documentation/versions/next/',
    'https://dice-roller.github.io/documentation/versions/',
    'https://dice-roller.github.io/documentation/versions/v5/guide/old.html',
  ],
  [
    'PR preview',
    'https://dice-roller.github.io/documentation/staging/pr-123/guide/old.html',
    '/documentation/staging/pr-123/',
    'https://dice-roller.github.io/documentation/versions/',
    'https://dice-roller.github.io/documentation/versions/v5/guide/old.html',
  ],
  [
    'custom domain and encoded URL',
    'https://dice-roller.dev/api/a%20b.html?x=%2F#foo%20bar',
    '/',
    'https://dice-roller.dev/versions/',
    'https://dice-roller.dev/versions/v5/api/a%20b.html?x=%2F#foo%20bar',
  ],
  [
    'root 404 for next URL',
    'https://dice-roller.dev/versions/next/guide/missing.html',
    '/',
    'https://dice-roller.dev/versions/',
    'https://dice-roller.dev/versions/v5/guide/missing.html',
  ],
  [
    'root 404 for PR URL',
    'https://dice-roller.dev/staging/pr-123/guide/missing.html',
    '/',
    'https://dice-roller.dev/versions/',
    'https://dice-roller.dev/versions/v5/guide/missing.html',
  ],
  [
    'staging without PR',
    'https://dice-roller.dev/staging/guide/missing.html',
    '/',
    'https://dice-roller.dev/versions/',
    'https://dice-roller.dev/versions/v5/guide/missing.html',
  ],
  [
    'v5 request does not loop',
    'https://dice-roller.dev/versions/v5/guide/missing.html',
    '/',
    'https://dice-roller.dev/versions/',
    null,
  ],
  [
    'v5 root without slash does not loop',
    'https://dice-roller.dev/versions/v5',
    '/',
    'https://dice-roller.dev/versions/',
    null,
  ],
  [
    'outside the documentation base',
    'https://dice-roller.github.io/other/guide/missing.html',
    '/documentation/',
    'https://dice-roller.github.io/documentation/versions/',
    null,
  ],
  [
    'trailing slash preserved',
    'https://dice-roller.dev/guide/old/',
    '/',
    'https://dice-roller.dev/versions/',
    'https://dice-roller.dev/versions/v5/guide/old/',
  ],
  [
    'configured destination origin',
    'http://localhost:5173/guide/old.html',
    '/',
    'https://dice-roller.dev/versions/',
    'https://dice-roller.dev/versions/v5/guide/old.html',
  ],
  [
    'double slash cannot redirect to another origin',
    'https://dice-roller.dev//example.org/path',
    '/',
    'https://dice-roller.dev/versions/',
    'https://dice-roller.dev/versions/v5//example.org/path',
  ],
];

for (const [name, href, base, versionDocsUrl, expected] of cases) {
  test(name, () => {
    assert.equal(v5FallbackUrl(href, base, versionDocsUrl), expected);
  });
}
