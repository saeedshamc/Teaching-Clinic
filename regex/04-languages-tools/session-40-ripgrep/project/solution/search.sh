#!/usr/bin/env bash
# پروژهٔ جلسهٔ ۴۰: جستجوی مخزن
set -u

RG="${RG:-rg}"
TARGET="${TARGET:-.}"

search_with_lines() {
  "$RG" -n "$1" "$TARGET"
}

count_word() {
  "$RG" -o -w "$1" "$TARGET" | wc -l | tr -d ' '
}

only_type() {
  "$RG" -t "$1" -l "$2" "$TARGET" | sort
}

exclude_glob() {
  "$RG" -g "!$1" -l "$2" "$TARGET" | sort
}

literal_files() {
  "$RG" -F -l "$1" "$TARGET" | sort
}

multiline_files() {
  "$RG" -U -l "$1" "$TARGET" | sort
}

exit_code() {
  "$RG" "$1" "$TARGET" >/dev/null 2>&1
  echo $?
}
