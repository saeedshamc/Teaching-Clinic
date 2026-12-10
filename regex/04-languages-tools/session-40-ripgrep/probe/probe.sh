#!/usr/bin/env bash
# جلسهٔ ۴۰: probe واقعی ripgrep
set -u

RG="${RG:-rg}"
DIR="$(cd "$(dirname "$0")/.." && pwd)"

if ! command -v "$RG" >/dev/null 2>&1; then
  echo "rg نصب نیست؛ RG=/path/to/rg تنظیم کن" >&2
  exit 2
fi

echo "ripgrep: $("$RG" --version | head -1)"
echo "PCRE2: $("$RG" --version | grep -o 'PCRE2.*' | head -1)"
echo ""
echo "=== پایه ==="
"$RG" -n -w cat "$DIR/src/corpus" || true
echo ""
echo "=== شمارش ==="
"$RG" -c -w cat "$DIR/src/corpus" || true
echo ""
echo "=== فایل‌ها ==="
"$RG" -l TODO "$DIR/src/corpus" || true
echo ""
echo "=== نوع و glob ==="
"$RG" -t md -l TODO "$DIR/src/corpus" || true
"$RG" -g '!*.md' -l cat "$DIR/src/corpus" || true
echo ""
echo "=== PCRE و multiline ==="
"$RG" -P -o '(?<=a)b' "$DIR/src/corpus" || true
"$RG" -U -n 'a\nsecond' "$DIR/src/corpus" || true
echo ""
echo "=== fixed و نقطه ==="
"$RG" -F -n 'a.b' "$DIR/src/corpus" || true
"$RG" -n 'a.b' "$DIR/src/corpus" || true
echo ""
echo "=== کدهای خروج ==="
"$RG" zzzz "$DIR/src/corpus" >/dev/null 2>&1; echo "no match: $?"
"$RG" '(' "$DIR/src/corpus" >/dev/null 2>&1; echo "bad pattern: $?"
