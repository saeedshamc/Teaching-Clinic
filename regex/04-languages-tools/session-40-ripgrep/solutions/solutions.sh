#!/usr/bin/env bash
# پاسخ تمرین‌های جلسهٔ ۴۰
set -u

RG="${RG:-rg}"

count_word() {
  "$RG" -o -w "$1" . | wc -l | tr -d ' '
}

files_with() {
  "$RG" -l "$1" . | sort
}

markdown_files() {
  "$RG" -t md -l "$1" . | sort
}

non_markdown_files() {
  "$RG" -g '!*.md' -l "$1" . | sort
}

fixed_files() {
  "$RG" -F -l "$1" . | sort
}

multiline_files() {
  "$RG" -U -l "$1" . | sort
}

json_matches() {
  "$RG" --json -w "$1" "$2" | grep -c '"type":"match"'
}
