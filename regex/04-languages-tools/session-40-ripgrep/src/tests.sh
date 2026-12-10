#!/usr/bin/env bash
# تست‌های جلسهٔ ۴۰: ripgrep
set -u

RG="${RG:-rg}"
DIR="$(cd "$(dirname "$0")" && pwd)"

if ! command -v "$RG" >/dev/null 2>&1; then
  echo "rg پیدا نشد؛ RG=/path/to/rg را تنظیم کن" >&2
  exit 2
fi

pass=0
fail=0

check() {
  if [ "$2" = "$3" ]; then
    pass=$((pass + 1))
  else
    fail=$((fail + 1))
    printf 'FAIL: %s (got=%s want=%s)\n' "$1" "$2" "$3"
  fi
}

cd "$DIR/corpus" || exit 2

check "نسخه" "$("$RG" --version | head -1 | cut -d' ' -f1)" "ripgrep"
check "شمارش cat" "$("$RG" -o -w cat . | wc -l | tr -d ' ')" "3"
check "فایل‌های TODO" "$("$RG" -l TODO . | wc -l | tr -d ' ')" "2"
check "نوع md" "$("$RG" -t md -l TODO . | wc -l | tr -d ' ')" "1"
check "glob txt" "$("$RG" -g '*.txt' -l 'a1b22' . | wc -l | tr -d ' ')" "1"
check "glob منفی" "$("$RG" -g '!*.md' -l cat . | wc -l | tr -d ' ')" "1"
check "fixed string" "$("$RG" -F -l 'a.b' . | wc -l | tr -d ' ')" "1"
check "regex نقطه" "$("$RG" -o 'a.b' . | wc -l | tr -d ' ')" "3"
check "PCRE در این build نیست" "$("$RG" -P '(?<=a)b' . 2>&1 | grep -c 'PCRE2 is not available')" "1"
check "multiline" "$("$RG" -U -l 'a\nsecond' . | wc -l | tr -d ' ')" "1"
check "invert" "$("$RG" -v -w cat code.js | wc -l | tr -d ' ')" "4"
check "only matching" "$("$RG" -o -w '[a-z]+' data.txt | head -2 | tr '\n' ' ')" "phone color "
check "شمارش خط cat" "$("$RG" -c -w cat . | wc -l | tr -d ' ')" "2"
check "line number" "$("$RG" -n -w cat notes.md | cut -d: -f1)" "3"
check "case sensitive" "$("$RG" -c 'Cat' . | wc -l | tr -d ' ')" "0"
check "case insensitive" "$("$RG" -i -c 'todo' notes.md | cut -d: -f2)" "1"
check "no match exit 1" "$("$RG" 'zzzz' . >/dev/null 2>&1; echo $?)" "1"
check "error exit 2" "$("$RG" '(' . >/dev/null 2>&1; echo $?)" "2"
check "json" "$("$RG" --json -w cat notes.md | grep -c '"type":"match"')" "1"
check "hidden file skip" "$(touch .hidden && "$RG" -l 'secret' . | wc -l | tr -d ' '; rm -f .hidden)" "0"

echo "ripgrep $pass passed, $fail failed"
[ "$fail" -eq 0 ]
