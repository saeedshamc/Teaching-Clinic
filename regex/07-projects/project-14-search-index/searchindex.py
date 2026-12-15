"""پروژهٔ ۱۴: نمایهٔ واژگانی با جست‌وجوی AND، نفی و عبارت دقیق."""

import re

WORD_RE = re.compile(r"[A-Za-z\u0600-\u06FF0-9_]+")
QUERY_RE = re.compile(r'-?"[^"]*"|-?[^\s]+')


def tokenize(text):
    return WORD_RE.findall(str(text).lower())


def build_index(docs):
    index = {"postings": {}, "tokens": {}}
    for doc in docs:
        doc_id = str(doc["id"])
        words = tokenize(doc["text"])
        index["tokens"][doc_id] = words
        for position, word in enumerate(words):
            by_doc = index["postings"].setdefault(word, {})
            by_doc.setdefault(doc_id, []).append(position)
    return index


def docs_for_term(index, word):
    entry = index["postings"].get(word)
    return set(entry.keys()) if entry else set()


def docs_for_phrase(index, words):
    if not words:
        return set()
    first = index["postings"].get(words[0])
    if not first:
        return set()
    found = set()
    for doc_id, positions in first.items():
        for start in positions:
            ok = True
            for offset, word in enumerate(words):
                if offset == 0:
                    continue
                entry = index["postings"].get(word)
                if not entry or doc_id not in entry or (start + offset) not in entry[doc_id]:
                    ok = False
                    break
            if ok:
                found.add(doc_id)
                break
    return found


def search(index, query):
    all_ids = list(index["tokens"].keys())
    parts = QUERY_RE.findall(str(query))
    result = set(all_ids)
    exclude = set()

    for part in parts:
        negative = part.startswith("-")
        body = part[1:] if negative else part
        if body == "":
            continue

        if len(body) >= 2 and body.startswith('"') and body.endswith('"'):
            hits = docs_for_phrase(index, tokenize(body[1:-1]))
        else:
            hits = docs_for_term(index, body.lower())

        if negative:
            exclude |= hits
        else:
            result &= hits

    return [doc_id for doc_id in all_ids if doc_id in result and doc_id not in exclude]


if __name__ == "__main__":
    docs = [
        {"id": "d1", "text": "Regex is a powerful pattern language for text."},
        {"id": "d2", "text": "Python and JavaScript both support regex patterns."},
        {"id": "d3", "text": "A pattern language can match text fast."},
        {"id": "d4", "text": "سلام دنیا — متن نمونه برای جست‌وجو"},
    ]
    index = build_index(docs)
    for query in ["regex", "regex -python", '"pattern language"', '"language pattern"', "pattern -fast", "متن"]:
        print(f"{query} \u2192 [{', '.join(search(index, query))}]")
    print(f"tokens d2 \u2192 {index['tokens']['d2']}")
