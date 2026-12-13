'use strict';

/** پروژهٔ ۰۳: موتور قالب کوچک با شرط و فیلتر. */

const IF_BLOCK = /\{\{#if\s+([^{}]+?)\s*\}\}((?:(?!\{\{#if)[\s\S])*?)\{\{\/if\}\}/;
const VAR = /\{\{\s*([A-Za-z_][\w.]*)(?:\s*\|\s*([^{}]+?))?\s*\}\}/g;
const ELSE = '{{else}}';

const FILTERS = {
  upper: (value) => String(value).toUpperCase(),
  lower: (value) => String(value).toLowerCase(),
  trim: (value) => String(value).trim(),
  len: (value) => String(value).length,
  esc: (value) =>
    String(value).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]),
};

/** کامنت ممکن است تگ دیگری در خود داشته باشد؛ آکولادها را می‌شماریم. */
function stripComments(text) {
  let out = '';
  let i = 0;
  while (i < text.length) {
    const start = text.indexOf('{{!', i);
    if (start === -1) {
      out += text.slice(i);
      break;
    }
    out += text.slice(i, start);
    let depth = 0;
    let j = start;
    while (j < text.length) {
      if (text.startsWith('{{', j)) {
        depth += 1;
        j += 2;
      } else if (text.startsWith('}}', j)) {
        depth -= 1;
        j += 2;
        if (depth === 0) break;
      } else {
        j += 1;
      }
    }
    if (depth !== 0) throw new SyntaxError('unclosed comment');
    i = j;
  }
  return out;
}

function lookup(path, data) {
  let value = data;
  for (const part of path.split('.')) {
    if (value === null || value === undefined || typeof value !== 'object' || !(part in value)) return undefined;
    value = value[part];
  }
  return value;
}

function applyFilters(value, spec) {
  let out = value;
  for (const raw of spec.split('|')) {
    const name = raw.trim();
    if (!name) continue;
    if (!Object.prototype.hasOwnProperty.call(FILTERS, name)) throw new SyntaxError(`unknown filter: ${name}`);
    out = FILTERS[name](out);
  }
  return out;
}

function splitElse(body) {
  const index = body.indexOf(ELSE);
  if (index === -1) return [body, ''];
  return [body.slice(0, index), body.slice(index + ELSE.length)];
}

function render(template, data = {}) {
  let out = stripComments(String(template));

  for (let guard = 0; guard < 100; guard += 1) {
    const match = IF_BLOCK.exec(out);
    if (!match) break;
    const [whole, condition, body] = match;
    const value = lookup(condition, data);
    const [yes, no] = splitElse(body);
    out = out.slice(0, match.index) + (value ? yes : no) + out.slice(match.index + whole.length);
  }
  if (out.includes('{{#if')) throw new SyntaxError('unclosed if block');

  return out.replace(VAR, (whole, path, spec) => {
    const value = lookup(path, data);
    if (value === undefined) throw new ReferenceError(`missing-variable: ${path}`);
    return String(spec ? applyFilters(value, spec) : value);
  });
}

if (require.main === module) {
  const data = {
    name: 'سارا',
    user: { city: 'tehran' },
    items: ['a', 'b'],
    admin: true,
    note: '  hi  ',
    html: '<b>&</b>',
  };
  const template = [
    'سلام {{name|upper}} از {{user.city}}',
    '{{#if admin}}مدیر است{{else}}کاربر عادی است{{/if}}',
    '{{#if blocked}}بستهاست{{else}}{{#if admin}}دسترسی کامل{{/if}}{{/if}}',
    'note={{note|trim|len}} esc={{html|esc}}',
    '{{! این کامنت چاپ نمیشود }}',
  ].join('\n');
  console.log(render(template, data));
  console.log('---');
  try {
    render('{{missing}}', data);
  } catch (err) {
    console.log(`${err.name}: ${err.message}`);
  }
}

module.exports = { render, stripComments, FILTERS, lookup };
