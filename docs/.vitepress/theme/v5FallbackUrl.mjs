export function v5FallbackUrl(href, base, versionDocsUrl) {
  const current = new URL(href);
  const target = new URL('v5/', versionDocsUrl);
  const stableBase = new URL('../', versionDocsUrl).pathname;
  const pathname = current.pathname;

  // The root 404 can also be served for missing pages in a versioned build.
  // Never point a failed v5 request back to the same missing page.
  if (pathname === target.pathname.slice(0, -1) || pathname.startsWith(target.pathname)) {
    return null;
  }

  const sourceBase = pathname.startsWith(base) ? base : stableBase;
  if (!pathname.startsWith(sourceBase)) return null;

  let relativePath = pathname.slice(sourceBase.length);
  if (sourceBase === stableBase) {
    relativePath = relativePath.replace(/^(?:versions\/next|staging(?:\/pr-\d+)?)\//, '');
  }

  // Assign the path rather than resolving a relative URL: a failed URI must
  // never be able to change the configured destination's origin.
  target.pathname = `${target.pathname}${relativePath}`;
  target.search = current.search;
  target.hash = current.hash;
  return target.href;
}
