'use strict';

function replaceAll(text, pattern, replacement, flags = 'g') {
  const f = flags.includes('g') ? flags : `${flags}g`;
  return String(text ?? '').replace(new RegExp(pattern, f), replacement);
}

function replaceInFiles(files, pattern, replacement, flags = 'g') {
  const out = {};
  let changed = 0;
  let matches = 0;
  for (const [name, content] of Object.entries(files)) {
    const re = new RegExp(pattern, flags.includes('g') ? flags : `${flags}g`);
    matches += (String(content).match(re) || []).length;
    out[name] = String(content).replace(re, replacement);
    if (out[name] !== content) changed += 1;
  }
  return { files: out, changed, matches };
}

function preview(before, after) {
  const a = String(before).split('\n');
  const b = String(after).split('\n');
  const lines = [];
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    if (a[i] === b[i]) lines.push(`  ${a[i] ?? ''}`);
    else {
      lines.push(`- ${a[i] ?? ''}`);
      lines.push(`+ ${b[i] ?? ''}`);
    }
  }
  return lines.join('\n');
}

function template(name) {
  return name ? `[$<${name}>]` : '[$1]';
}

function replaceMultiline(text, pattern, replacement) {
  return replaceAll(text, pattern, replacement, 'gs');
}

module.exports = { replaceAll, replaceInFiles, preview, template, replaceMultiline };
