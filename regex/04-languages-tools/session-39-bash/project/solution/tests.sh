#!/usr/bin/env bash
# تست پروژهٔ جلسهٔ ۳۹
set -u

source "$(dirname "$0")/clean.sh"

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

check "keep_animals" "$(printf 'cat\ndog\nconcat\n' | keep_animals | tr '\n' ' ')" "cat dog "
check "numbers_line" "$(printf 'a1b22\n' | numbers_line)" "1 22"
check "digit_count" "$(printf 'a1b22\n' | digit_count)" "3"
check "swap_pair" "$(echo 'ab-12' | swap_pair)" "12-ab"
check "bracket_numbers" "$(echo 'a1b22' | bracket_numbers)" "a[1]b[22]"
check "sum_column" "$(printf 'a 1\nb 22\n' | sum_column)" "23"
check "first_number_position" "$(echo 'ab12' | first_number_position)" "3 2"
check "first_number_position none" "$(echo 'ab' | first_number_position)" "none"
check "mask_digits" "$(echo 'a1b2' | mask_digits)" "a#b#"
check "field_count" "$(echo 'a,b,c' | field_count)" "3"

echo "Bash project $pass passed, $fail failed"
[ "$fail" -eq 0 ]
