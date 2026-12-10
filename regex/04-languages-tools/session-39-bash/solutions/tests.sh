#!/usr/bin/env bash
# تست پاسخ‌های جلسهٔ ۳۹
set -u

source "$(dirname "$0")/solutions.sh"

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

check "full_lines" "$(printf 'cat\ndog\nconcat\n' | full_lines | tr '\n' ' ')" "cat dog "
check "all_numbers" "$(printf 'a1b22\n' | all_numbers)" "1 22"
check "count_digits" "$(printf 'a1b22\n' | count_digits)" "3"
check "swap_pair" "$(echo 'ab-12' | swap_pair)" "12-ab"
check "bracket_numbers" "$(echo 'a1b22' | bracket_numbers)" "a[1]b[22]"
check "sum_second" "$(printf 'a 1\nb 22\n' | sum_second)" "23"
check "match_position" "$(echo 'ab12' | match_position)" "3 2"
check "mask_digits" "$(echo 'a1b2' | mask_digits)" "a#b#"

echo "Bash solutions $pass passed, $fail failed"
[ "$fail" -eq 0 ]
