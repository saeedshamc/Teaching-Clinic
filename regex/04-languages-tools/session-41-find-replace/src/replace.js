'use strict';

/** جلسهٔ ۴۱: Find & Replace — موتور جایگزینی. */

/**
 * جایگزینی همهٔ تطابق‌ها در یک متن.
 * @param {string} text
 * @param {string} pattern
 * @param {string} replacement با $1 و $<name>
 * @param {string} flags
 */
function replaceAll(text, pattern, replacement, flags = 'g') {
  const f = flags.includes('g') ? flags : `${flags}g`;
  return String(text ?? '').replace(new RegExp(pattern, f), replacement);
}

/**
 * جایگزینی در چند فایل. خروجی: { files, changed, matches }.
 */
function replaceInFiles(files, pattern, replacement, flags = 'g') {
  const out = {};
  let changed = 0;
  let matches = 0;
  for (const [name, content] of Object.entries(files)) {
    const re = new RegExp(pattern, flags.includes('g') ? flags : `${flags}g`);
    const found = (String(content).match(re) || []).length;
    out[name] = String(content).replace(re, replacement);
    matches += found;
    if (out[name] !== content) changed += 1;
  }
  return { files: out, changed, matches };
}

/** پیش‌نمایش تفاوت خط‌به‌خط. */
function preview(before, after) {
  const a = String(before).split('\n');
  const b = String(after).split('\n');
  const lines = [];
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i += 1) {
    if (a[i] === b[i]) {
      lines.push(`  ${a[i] ?? ''}`);
    } else {
      lines.push(`- ${a[i] ?? ''}`);
      lines.push(`+ ${b[i] ?? ''}`);
    }
  }
  return lines.join('\n');
}

/** تبدیل نام گروه به الگوی جایگزینی. */
function template(name, wrapper = '[$1]') {
  if (name) return wrapper.replace('$1', `$<${name}>`);
  return wrapper;
}

/** جایگزینی چندخطی با s flag. */
function replaceMultiline(text, pattern, replacement) {
  return replaceAll(text, pattern, replacement, 'gs');
}

/** فقط شمارش. */
function countMatches(text, pattern, flags = 'g') {
  const f = flags.includes('g') ? flags : `${flags}g`;
  return (String(text ?? '').match(new RegExp(pattern, f)) || []).length;
}

module.exports = { replaceAll, replaceInFiles, preview, template, replaceMultiline, countMatches };
