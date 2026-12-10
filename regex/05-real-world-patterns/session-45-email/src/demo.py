"""خروجی واقعی جلسهٔ ۴۵."""

import re

from email_tools import domain, extract, is_valid, local_part, mask, normalize

print("=== جلسهٔ ۴۵: ایمیل ===")
for value in ["a@b.co", "first.last+tag@sub.example.com", "a@b", "a@b..com", "a@-b.com", "A@Ex.COM"]:
    print(f"{value:<30} valid={is_valid(value)}")
print("")
print(f"extract → {extract('mail a@b.co و c@d.org.')}")
print(f"local_part('A.B@Ex.com') → {local_part('A.B@Ex.com')!r}")
print(f"domain('A.B@Ex.Com') → {domain('A.B@Ex.Com')!r}")
print(f"mask('saeed@example.com') → {mask('saeed@example.com')!r}")
print(f"mask('ab@example.com') → {mask('ab@example.com')!r}")
print(f"replace با گروه → {re.sub(r'([^@])[^@]*@', r'\1***@', 'saeed@example.com')!r}")
print(f"normalize('  A@Ex.COM ') → {normalize('  A@Ex.COM ')!r}")
