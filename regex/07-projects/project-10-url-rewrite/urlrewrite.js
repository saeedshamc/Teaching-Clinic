'use strict';

/** پروژهٔ ۱۰: پاک‌سازی و بازنویسی نشانی: هاست، مسیر، پارامتر و کدگذاری. */

const URL_RE = /^([A-Za-z][A-Za-z0-9+.-]*):\/\/([^/?#]*)([^?#]*)(?:\?([^#]*))?(#.*)?$/;
const TRACKING = /^(utm_.*|fbclid|gclid|mc_cid|mc_eid)$/i;
const UNRESERVED = /^[A-Za-z0-9\-._~]$/;

function normalizePercent(text) {
  return String(text).replace(/%([0-9A-Fa-f]{2})/g, (whole, hex) => {
    const ch = String.fromCharCode(parseInt(hex, 16));
    if (UNRESERVED.test(ch)) return ch;
    return `%${hex.toUpperCase()}`;
  });
}

function normalizePath(path) {
  const out = [];
  for (const segment of String(path).split('/')) {
    if (segment === '' || segment === '.') continue;
    if (segment === '..') {
      out.pop();
      continue;
    }
    out.push(segment);
  }
  return `/${out.join('/')}`;
}

function rewriteHost(host, scheme, defaultPorts) {
  let name = String(host).toLowerCase().replace(/\.$/, '');
  if (!defaultPorts) return name;
  const portMatch = /:([0-9]+)$/.exec(name);
  if (!portMatch) return name;
  const port = Number(portMatch[1]);
  if ((scheme === 'http' && port === 80) || (scheme === 'https' && port === 443)) {
    name = name.slice(0, portMatch.index);
  }
  return name;
}

function rewriteQuery(query, { stripTracking, sortQuery }) {
  const pairs = String(query)
    .split('&')
    .filter((part) => part !== '')
    .map((part) => {
      const eq = part.indexOf('=');
      if (eq === -1) return { key: normalizePercent(part), value: '', hasEq: false };
      return {
        key: normalizePercent(part.slice(0, eq)),
        value: normalizePercent(part.slice(eq + 1)),
        hasEq: true,
      };
    })
    .filter((pair) => !(stripTracking && TRACKING.test(pair.key)));

  if (sortQuery) {
    pairs.sort((a, b) => {
      if (a.key !== b.key) return a.key < b.key ? -1 : 1;
      if (a.value !== b.value) return a.value < b.value ? -1 : 1;
      return 0;
    });
  }
  return pairs.map((pair) => (pair.hasEq ? `${pair.key}=${pair.value}` : pair.key)).join('&');
}

function rewriteUrl(input, options = {}) {
  const { stripTracking = true, sortQuery = true, defaultPorts = true } = options;
  const raw = String(input).trim();
  const match = URL_RE.exec(raw);
  if (!match) throw new SyntaxError(`bad url: ${raw}`);

  const scheme = match[1].toLowerCase();
  const host = rewriteHost(match[2], scheme, defaultPorts);
  const path = normalizePath(normalizePercent(match[3] || ''));
  const query = match[4] === undefined ? '' : rewriteQuery(match[4], { stripTracking, sortQuery });
  const hash = match[5] && match[5] !== '#' ? match[5] : '';

  return `${scheme}://${host}${path}${query ? `?${query}` : ''}${hash}`;
}

if (require.main === module) {
  const urls = [
    'HTTPS://Example.COM:443/a//b/./c/?utm_source=x&b=2&a=1#top',
    'http://example.com:80/Path/%7Euser?fbclid=1&z=9&a=1',
    'https://shop.example.com/item/../cart/?utm_medium=email&gclid=abc',
    'https://example.com/a/%2e%2e/b',
    'https://example.com/search?q=a%20b&tag=%d8%a7',
    'HTTPS://Example.com/#',
  ];
  for (const url of urls) {
    console.log(`${url}\n  → ${rewriteUrl(url)}`);
  }
  try {
    rewriteUrl('not a url');
  } catch (err) {
    console.log(`error → ${err.message}`);
  }
}

module.exports = { rewriteUrl, normalizePath, normalizePercent, rewriteQuery, rewriteHost };
