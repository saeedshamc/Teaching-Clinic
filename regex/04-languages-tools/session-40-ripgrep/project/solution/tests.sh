#!/usr/bin/env bash
# تست پروژهٔ جلسهٔ ۴۰
set -u

source "$(dirname "$0")/search.sh"
DIR="$(cd "$(dirname "$0")/../.." && pwd)"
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

check "search_with_lines" "$(search_with_lines 'TODO' | wc -l | tr -d ' ')" "2"
check "count_word" "$(count_word cat)" "3"
check "only_type" "$(only_type md TODO | xargs -n1 basename)" "notes.md"
check "exclude_glob" "$(exclude_glob '*.md' cat | xargs -n1 basename)" "code.js"
check "literal_files" "$(literal_files 'a.b' | xargs -n1 basename)" "notes.md"
check "multiline_files" "$(multiline_files 'a\nsecond' | xargs -n1 basename)" "nested.txt"
check "exit 0" "$(exit_code cat)" "0"
check "exit 1" "$(exit_code zzzz)" "1"
check "exit 2" "$(exit_code '(')" "2"

echo "ripgrep project $pass passed, $fail failed"
[ "$fail" -eq 0 ]
