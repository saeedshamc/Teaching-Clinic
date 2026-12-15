'use strict';

/** پروژهٔ ۱۳: تبدیل نام‌گذاری کد بین camel، snake، kebab، constant و Pascal. */

function splitWords(text) {
  return String(text)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_\-.\s]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((word) => word.toLowerCase());
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function toCamel(text) {
  const words = splitWords(text);
  return words.map((word, index) => (index === 0 ? word : capitalize(word))).join('');
}

function toPascal(text) {
  return splitWords(text).map(capitalize).join('');
}

function toSnake(text) {
  return splitWords(text).join('_');
}

function toKebab(text) {
  return splitWords(text).join('-');
}

function toConstant(text) {
  return splitWords(text).join('_').toUpperCase();
}

const STYLES = {
  camel: toCamel,
  pascal: toPascal,
  snake: toSnake,
  kebab: toKebab,
  constant: toConstant,
};

function convert(text, style) {
  const fn = STYLES[String(style).toLowerCase()];
  if (!fn) throw new Error(`unknown style: ${style}`);
  return fn(text);
}

if (require.main === module) {
  const samples = ['userName', 'HTTPServer', 'userID', 'parse_html5_document', 'background-color', 'API_KEY', '  my  mixed-Name '];
  for (const sample of samples) {
    console.log(`${JSON.stringify(sample)} → ${JSON.stringify(splitWords(sample))}`);
  }
  console.log('--- styles ---');
  const name = 'getHTTPResponseCode';
  for (const style of ['camel', 'pascal', 'snake', 'kebab', 'constant']) {
    console.log(`${style}: ${convert(name, style)}`);
  }
  try {
    convert('x', 'title');
  } catch (err) {
    console.log(`error → ${err.message}`);
  }
}

module.exports = { splitWords, toCamel, toPascal, toSnake, toKebab, toConstant, convert };
