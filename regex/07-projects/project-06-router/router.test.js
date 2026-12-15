'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { compileRoute, matchRoute, Router } = require('./router');

test('مسیر ثابت', () => {
  const route = compileRoute('/about');
  assert.deepStrictEqual(matchRoute(route, '/about'), {});
  assert.strictEqual(matchRoute(route, '/about/x'), null);
});

test('ریشه فقط با اسلش تطابق دارد', () => {
  const route = compileRoute('/');
  assert.deepStrictEqual(matchRoute(route, '/'), {});
  assert.strictEqual(matchRoute(route, '/x'), null);
});

test('پارامتر اجباری', () => {
  const route = compileRoute('/users/:id');
  assert.deepStrictEqual(matchRoute(route, '/users/42'), { id: '42' });
  assert.strictEqual(matchRoute(route, '/users'), null);
  assert.strictEqual(matchRoute(route, '/users/42/extra'), null);
});

test('پارامتر چند بخش نمی‌گیرد', () => {
  const route = compileRoute('/users/:id');
  assert.strictEqual(matchRoute(route, '/users/a/b'), null);
});

test('پارامتر اختیاری حاضر', () => {
  const route = compileRoute('/posts/:year/:month?');
  assert.deepStrictEqual(matchRoute(route, '/posts/2024/05'), { year: '2024', month: '05' });
});

test('پارامتر اختیاری غایب', () => {
  const route = compileRoute('/posts/:year/:month?');
  assert.deepStrictEqual(matchRoute(route, '/posts/2024'), { year: '2024' });
});

test('wildcard بخش‌های تودرتو را می‌گیرد', () => {
  const route = compileRoute('/files/*path');
  assert.deepStrictEqual(matchRoute(route, '/files/a/b/c.txt'), { path: 'a/b/c.txt' });
});

test('wildcard خالی', () => {
  const route = compileRoute('/files/*path');
  assert.deepStrictEqual(matchRoute(route, '/files/'), { path: '' });
});

test('کدگذاری پارامتر باز می‌شود', () => {
  const route = compileRoute('/users/:id');
  assert.deepStrictEqual(matchRoute(route, '/users/ali%20reza'), { id: 'ali reza' });
});

test('کدگذاری خراب خطا نمی‌دهد', () => {
  const route = compileRoute('/users/:id');
  assert.deepStrictEqual(matchRoute(route, '/users/100%'), { id: '100%' });
});

test('نقطه در مسیر ثابت literal است', () => {
  const route = compileRoute('/v1.0/status');
  assert.deepStrictEqual(matchRoute(route, '/v1.0/status'), {});
  assert.strictEqual(matchRoute(route, '/v1x0/status'), null);
});

test('پارامتر تکراری خطا می‌دهد', () => {
  assert.throws(() => compileRoute('/items/:id/:id'), /duplicate param: id/);
});

test('نام پارامتر خراب خطا می‌دهد', () => {
  assert.throws(() => compileRoute('/items/:1bad'), /bad param/);
  assert.throws(() => compileRoute('/items/*'), /bad wildcard/);
});

test('مسیر بی‌اسلش اول خطا می‌دهد', () => {
  assert.throws(() => compileRoute('users/:id'), /must start with/);
});

test('بخش ساده با الگوی نامعتبر خطا می‌دهد', () => {
  assert.throws(() => compileRoute('/a b'), /bad segment/);
});

test('Router اولین مسیر را برمی‌گرداند', () => {
  const router = new Router();
  router.add('/users/:id', (ctx) => `one:${ctx.params.id}`);
  router.add('/users/me', () => 'two');
  const hit = router.handle('/users/me');
  assert.deepStrictEqual(hit.params, { id: 'me' });
  assert.strictEqual(hit.handler(hit), 'one:me');
});

test('Router برای مسیر ناشناس null می‌دهد', () => {
  const router = new Router();
  router.add('/about', () => 'about');
  assert.strictEqual(router.handle('/nope'), null);
});
