# راه‌حل‌ها — جلسهٔ ۷۰

۱. هر char یک edge؛ `is_end` برای word boundary.
۲. walk تا 'a','c' — node وجود دارد → true.
۳. autocomplete: trie DFS + frequency map → sort by score.
۴. word_break: trie walk از هر position + memoization.
۵. Aho-Corasick: trie + failure links → multi-pattern search O(n+m).
۶. palindrome_pairs: برای هر word، reversed را trie/hash جستجو کنید.
۷. compressed trie: edge label می‌تواند string باشد نه char — memory کمتر.
