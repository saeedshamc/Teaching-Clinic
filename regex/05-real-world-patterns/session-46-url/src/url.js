'use strict';

/** جلسهٔ ۴۶: URL — تجزیه با regex و مقایسه با URL استاندارد. */

const URL_RE =
  /^(?<scheme>https?):\/\/(?<host>[^/?#\s:]+)(?::(?<port>\d{1,5}))?(?<path>\/[^?#\s]*)?(?:\?(?<query>[^#\s]*))?(?:#(?<fragment>\S*))?$/i;
const EXTRACT = /https?:\/\/[^\s<>"']+/g;

function text(value) {
  return String(value ?? '');
}

function isValid(value) {
  return URL_RE.test(text(value));
}

function extract(value) {
  return text(value).match(EXTRACT) || [];
}

function parse(value) {
  const m = URL_RE.exec(text(value));
  if (!m) return null;
  return {
    scheme: m.groups.scheme.toLowerCase(),
    host: m.groups.host.toLowerCase(),
    port: m.groups.port ?? '',
    path: m.groups.path || '/',
    query: m.groups.query ?? '',
    fragment: m.groups.fragment ?? '',
  };
}

function stripTracking(value) {
  const m = /([^?]+)(?:\?([^#]*))?(#.*)?$/.exec(text(value));
  if (!m || !m[2]) return text(value);
  const kept = m[2]
    .split('&')
    .filter((pair) => pair && !/^utm_/.test(pair) && !/^fbclid=/.test(pair));
  return `${m[1]}${kept.length ? `?${kept.join('&')}` : ''}${m[3] ?? ''}`;
}

function normalize(value) {
  const parts = parse(value);
  if (!parts) return text(value);
  const defaultPort = (parts.scheme === 'http' && parts.port === '80') || (parts.scheme === 'https' && parts.port === '443');
  const port = parts.port && !defaultPort ? `:${parts.port}` : '';
  const query = parts.query ? `?${parts.query}` : '';
  const fragment = parts.fragment ? `#${parts.fragment}` : '';
  return `${parts.scheme}://${parts.host}${port}${parts.path}${query}${fragment}`;
}

function isRelative(value) {
  const raw = text(value);
  return raw !== '' && !/^[a-z][a-z0-9+.-]*:/i.test(raw);
}

module.exports = { URL_RE, EXTRACT, isValid, extract, parse, stripTracking, normalize, isRelative };
