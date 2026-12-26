# جلسهٔ ۷۰ — Tries (پایان فاز ۴)

## اهداف یادگیری
- trie structure برای string storage
- insert/search/prefix search
- autocomplete و word break
- trie vs hash map برای strings
- memory considerations

## پیش‌نیازها
- session-55 (hashing — برای مقایسه)، 66 (trees)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Trie چیست؟

Tree برای strings — هر edge یک character:

```
root
 └─ c
    └─ a
       └─ t (end)
          └─ s (end)
```

کلمات `cat` و `cats` در یک trie.

## مبحث ۲ — operations

```python
class TrieNode:
    def __init__(self):
        self.children = {}   # char -> TrieNode
        self.is_end = False  # word ends here

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self._find(word)
        return node is not None and node.is_end

    def starts_with(self, prefix):
        return self._find(prefix) is not None

    def _find(self, s):
        node = self.root
        for ch in s:
            if ch not in node.children: return None
            node = node.children[ch]
        return node
```

- insert/search/prefix: **O(L)** — L = length of word
- memory: O(total chars) — می‌تواند زیاد باشد

## مبحث ۳ — autocomplete

```python
def get_words_with_prefix(self, prefix):
    node = self._find(prefix)
    if not node: return []
    results = []
    def dfs(n, path):
        if n.is_end: results.append(path)
        for ch, child in n.children.items():
            dfs(child, path + ch)
    dfs(node, prefix)
    return results
```

## مبحث ۴ — word break

```python
def word_break(s, word_dict):
    trie = Trie()
    for w in word_dict: trie.insert(w)
    @lru_cache(maxsize=None)
    def can_break(i):
        if i == len(s): return True
        node = trie.root
        for j in range(i, len(s)):
            ch = s[j]
            if ch not in node.children: break
            node = node.children[ch]
            if node.is_end and can_break(j+1): return True
        return False
    return can_break(0)
```

## مبحث ۵ — trie vs hash map

| | Trie | Hash Map |
|---|---|---|
| prefix search | O(L) | O(n) scan |
| memory | بیشتر (nodes per char) | کمتر |
| insert/search exact | O(L) | O(L) avg |
| use case | autocomplete، dictionary | general lookup |

## مبحث ۶ — پیاده‌سازی

`src/python/tries.py` و `src/typescript/tries.ts`:

- `Trie` class (insert/search/starts_with)
- `get_words_with_prefix` (autocomplete)
- `word_break`
- `count_words_with_prefix`

تست‌های یکسان.

## مبحث ۷ — compressed trie (Patricia)

بهینه‌سازی: edges می‌توانند string باشند نه single char → memory کمتر. برای این جلسه structural trie کافی است.

## کد
- هر دو پیاده‌سازی + تست‌های یکسان

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| memory زیاد | node per char | compressed trie یا hash برای short words |
| prefix search O(n) | scan all keys | trie برای prefix |
| word break exponential | no memo | @lru_cache |
| case sensitivity | 'A' vs 'a' | normalize قبل insert |

## بهترین Practices
- [ ] trie برای prefix-heavy workloads (autocomplete، spell check)
- [ ] hash map برای exact match ساده‌تر
- [ ] compressed trie برای memory-critical
- [ ] memoization برای word break

## جمع‌بندی

Trie را پیاده کردید — فاز ۴ (DSA I) کامل شد. در فاز ۵: graphs، DP، backtracking، و غیره.

**فاز بعدی:** فاز ۵ — DSA II (جلسات ۷۱–۹۰)

## لینک‌های مرتبط
- session-55 — hashing (برای مقایسه)
- session-66 — trees (trie یک tree است)
