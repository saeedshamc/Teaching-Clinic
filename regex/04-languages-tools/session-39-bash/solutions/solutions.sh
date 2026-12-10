#!/usr/bin/env bash
# پاسخ تمرین‌های جلسهٔ ۳۹
set -u

full_lines() {
  grep -E '^(cat|dog)$'
}

all_numbers() {
  grep -oE '[0-9]+' | tr '\n' ' ' | sed 's/ $//'
}

count_digits() {
  grep -oE '[0-9]' | wc -l | tr -d ' '
}

swap_pair() {
  sed 's/^\([a-z]*\)-\([0-9]*\)$/\2-\1/'
}

bracket_numbers() {
  sed -E 's/([0-9]+)/[\1]/g'
}

sum_second() {
  awk '{sum += $2} END {print sum}'
}

match_position() {
  awk '{if (match($0, /[0-9]+/)) print RSTART, RLENGTH}'
}

mask_digits() {
  awk '{gsub(/[0-9]/, "#"); print}'
}
