'use strict';

/** پروژهٔ ۱۴: نمایهٔ واژگانی با جست‌وجوی AND، نفی و عبارت دقیق. */

const WORD_RE = /[A-Za-z\u0600-\u06FF0-9_]+/g;
const QUERY_RE = /-?"[^"]*"|-?[^\s]+/g;

function tokenize(text) {
  const matches = String(text).toLowerCase().match(WORD_RE);
  return matches || [];
}

function buildIndex(docs) {
  const index = { postings: {}, tokens: {} };
  for (const doc of docs) {
    const id = String(doc.id);
    const words = tokenize(doc.text);
    index.tokens[id] = words;
    words.forEach((word, position) => {
      if (!Object.prototype.hasOwnProperty.call(index.postings, word)) index.postings[word] = {};
      if (!Object.prototype.hasOwnProperty.call(index.postings[word], id)) index.postings[word][id] = [];
      index.postings[word][id].push(position);
    });
  }
  return index;
}

function idsOf(mapping) {
  return new Set(Object.keys(mapping));
}

function docsForTerm(index, word) {
  const entry = index.postings[word];
  return entry ? idsOf(entry) : new Set();
}

function docsForPhrase(index, words) {
  if (words.length === 0) return new Set();
  const first = index.postings[words[0]];
  if (!first) return new Set();
  const found = new Set();
  for (const [id, positions] of Object.entries(first)) {
    const ok = positions.some((start) =>
      words.every((word, offset) => {
        if (offset === 0) return true;
        const entry = index.postings[word];
        return Boolean(entry && entry[id] && entry[id].includes(start + offset));
      })
    );
    if (ok) found.add(id);
  }
  return found;
}

function intersect(current, next) {
  const out = new Set();
  for (const id of current) if (next.has(id)) out.add(id);
  return out;
}

function search(index, query) {
  const all = Object.keys(index.tokens);
  const parts = String(query).match(QUERY_RE) || [];
  let result = new Set(all);
  const exclude = new Set();

  for (const part of parts) {
    const negative = part.startsWith('-');
    const body = negative ? part.slice(1) : part;
    if (body === '') continue;

    let hits;
    if (body.startsWith('"') && body.endsWith('"') && body.length >= 2) {
      const words = tokenize(body.slice(1, -1));
      hits = docsForPhrase(index, words);
    } else {
      hits = docsForTerm(index, body.toLowerCase());
    }

    if (negative) for (const id of hits) exclude.add(id);
    else result = intersect(result, hits);
  }

  return all.filter((id) => result.has(id) && !exclude.has(id));
}

if (require.main === module) {
  const docs = [
    { id: 'd1', text: 'Regex is a powerful pattern language for text.' },
    { id: 'd2', text: 'Python and JavaScript both support regex patterns.' },
    { id: 'd3', text: 'A pattern language can match text fast.' },
    { id: 'd4', text: 'سلام دنیا — متن نمونه برای جست‌وجو' },
  ];
  const index = buildIndex(docs);
  const queries = ['regex', 'regex -python', '"pattern language"', '"language pattern"', 'pattern -fast', 'متن'];
  for (const query of queries) {
    console.log(`${query} → [${search(index, query).join(', ')}]`);
  }
  console.log(`tokens d2 → ${JSON.stringify(index.tokens.d2)}`);
}

module.exports = { tokenize, buildIndex, search };
