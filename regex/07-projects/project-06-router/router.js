'use strict';

/** پروژهٔ ۰۶: مسیریاب وب با پارامتر، پارامتر اختیاری و wildcard. */

const PARAM = /^[A-Za-z_][A-Za-z0-9_]*$/;
const SEGMENT = /^[A-Za-z0-9._~-]+$/;

function escapeLiteral(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function compileRoute(path) {
  const raw = String(path);
  if (!raw.startsWith('/')) throw new SyntaxError(`route must start with /: ${raw}`);
  if (raw === '/') return { regex: /^\/$/, names: [], path: raw };
  const names = [];
  const seen = new Set();
  const parts = raw.slice(1).split('/');
  let pattern = '^';

  for (const part of parts) {
    if (part.startsWith(':')) {
      let name = part.slice(1);
      let optional = false;
      if (name.endsWith('?')) {
        name = name.slice(0, -1);
        optional = true;
      }
      if (!PARAM.test(name)) throw new SyntaxError(`bad param: ${part}`);
      if (seen.has(name)) throw new SyntaxError(`duplicate param: ${name}`);
      seen.add(name);
      names.push(name);
      pattern += optional ? '(?:/([^/]+))?' : '/([^/]+)';
    } else if (part.startsWith('*')) {
      const name = part.slice(1);
      if (!PARAM.test(name)) throw new SyntaxError(`bad wildcard: ${part}`);
      if (seen.has(name)) throw new SyntaxError(`duplicate param: ${name}`);
      seen.add(name);
      names.push(name);
      pattern += '/(.*)';
    } else {
      if (!SEGMENT.test(part)) throw new SyntaxError(`bad segment: ${part}`);
      pattern += `/${escapeLiteral(part)}`;
    }
  }

  pattern += '$';
  return { regex: new RegExp(pattern), names, path: raw };
}

function safeDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function matchRoute(route, path) {
  const match = route.regex.exec(String(path));
  if (!match) return null;
  const params = {};
  route.names.forEach((name, index) => {
    const value = match[index + 1];
    if (value !== undefined) params[name] = safeDecode(value);
  });
  return params;
}

class Router {
  constructor() {
    this.routes = [];
  }

  add(path, handler) {
    const route = compileRoute(path);
    this.routes.push({ ...route, handler });
    return this;
  }

  handle(path) {
    for (const route of this.routes) {
      const params = matchRoute(route, path);
      if (params) return { handler: route.handler, params };
    }
    return null;
  }
}

if (require.main === module) {
  const router = new Router();
  router.add('/users/:id', (ctx) => `user ${ctx.params.id}`);
  router.add('/files/*path', (ctx) => `file ${ctx.params.path}`);
  router.add('/posts/:year/:month?', (ctx) => `posts ${ctx.params.year} ${ctx.params.month || 'all'}`);

  const paths = ['/users/42', '/users/ali%20reza', '/files/a/b/c.txt', '/posts/2024', '/posts/2024/05', '/users/42/extra', '/nope'];
  for (const path of paths) {
    const hit = router.handle(path);
    console.log(hit ? `${path} → ${hit.handler(hit)} ${JSON.stringify(hit.params)}` : `${path} → 404`);
  }
  try {
    compileRoute('/items/:id/:id');
  } catch (err) {
    console.log(`error → ${err.message}`);
  }
}

module.exports = { compileRoute, matchRoute, Router, escapeLiteral };
