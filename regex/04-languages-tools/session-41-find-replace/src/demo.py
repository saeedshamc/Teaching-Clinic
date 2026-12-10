"""خروجی واقعی جلسهٔ ۴۱."""

import re

from replace import (
    count_matches,
    preview,
    replace_all,
    replace_in_files,
    replace_multiline,
    template,
)

print("=== جلسهٔ ۴۱: Find & Replace ===")
print(f"replace_all('a1b22') → {replace_all('a1b22', r'(\d+)', r'[\1]')!r}")
print(f"replace_all با نام → {replace_all('ab 12', r'(?P<w>[a-z]+)', r'<\g<w>>')!r}")
print(f"replace_all با IGNORECASE → {replace_all('Cat cat', 'cat', 'dog', re.I)!r}")
print("")
files = {"a.txt": "v1", "b.txt": "v2", "c.txt": "none"}
result = replace_in_files(files, r"v(\d)", r"V\1")
print(f"replace_in_files → {result['files']!r}")
print(f"changed={result['changed']} matches={result['matches']}")
print("")
print("preview:")
print(preview("a\nb", "a\nB"))
print("")
print(f"template('w') → {template('w')!r}")
print(f"template() → {template()!r}")
print(f"replace_multiline → {replace_multiline('a\nb', r'a\nb', 'AB')!r}")
print(f"replace_all بدون DOTALL → {replace_all('a\nb', r'a.b', 'AB')!r}")
print(f"count_matches → {count_matches('a1b22', r'\d')}")
