#!/usr/bin/env bash
# پروژهٔ جلسهٔ ۳۹: پاک‌سازی و گزارش
set -u

keep_animals() {
  grep -E '^(cat|dog)$'
}

numbers_line() {
  grep -oE '[0-9]+' | paste -sd' ' -
}

digit_count() {
  grep -oE '[0-9]' | wc -l | tr -d ' '
}

swap_pair() {
  sed 's/^\([a-z]*\)-\([0-9]*\)$/\2-\1/'
}

bracket_numbers() {
  sed -E 's/([0-9]+)/[\1]/g'
}

sum_column() {
  awk -v col="${1:-2}" '{sum += $col} END {print sum}'
}

first_number_position() {
  awk '{if (match($0, /[0-9]+/)) print RSTART, RLENGTH; else print "none"}'
}

mask_digits() {
  awk '{gsub(/[0-9]/, "#"); print}'
}

field_count() {
  awk -F',' '{print NF}'
}
