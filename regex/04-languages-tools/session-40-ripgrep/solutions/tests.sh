#!/usr/bin/env bash
# تست پاسخ‌های جلسهٔ ۴۰
set -u

source "$(dirname "$0")/solutions.sh"
DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DIR/src/corpus" || exit 2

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

check "count_word" "$(count_word cat)" "3"
check "files_with" "$(files_with TODO | xargs -n1 basename | tr '\n' ' ')" "code.js notes.md "
check "markdown_files" "$(markdown_files TODO | xargs -n1 basename)" "notes.md"
check "non_markdown_files" "$(non_markdown_files cat | xargs -n1 basename)" "code.js"
check "fixed_files" "$(fixed_files 'a.b' | xargs -n1 basename)" "notes.md"
check "multiline_files" "$(multiline_files 'a\nsecond' | xargs -n1 basename)" "nested.txt"
check "json_matches" "$(json_matches cat notes.md)" "1"
check "no match" "$("$RG" zzzz . >/dev/null 2>&1; echo $?)" "1"
check "bad pattern" "$("$RG" '(' . >/dev/null 2>&1; echo $?)" "2"

echo "ripgrep solutions $pass passed, $fail failed"
[ "$fail" -eq 0 ]
