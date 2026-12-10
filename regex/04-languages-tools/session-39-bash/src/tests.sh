#!/usr/bin/env bash
# تست‌های جلسهٔ ۳۹: regex در خط فرمان
set -u

pass=0
fail=0

check() {
  local name="$1"
  local got="$2"
  local want="$3"
  if [ "$got" = "$want" ]; then
    pass=$((pass + 1))
  else
    fail=$((fail + 1))
    printf 'FAIL: %s (got=%s want=%s)\n' "$name" "$got" "$want"
  fi
}

# grep
check "grep anchored" "$(printf 'cat\ndog\nconcat\n' | grep -E '^(cat|dog)$' | tr '\n' ' ')" "cat dog "
check "grep count" "$(printf 'a1b22\n' | grep -oE '[0-9]' | wc -l | tr -d ' ')" "3"
check "grep numbers" "$(printf 'a1b22\n' | grep -oE '[0-9]+' | tr '\n' ' ')" "1 22 "
check "grep case" "$(printf 'Cat\ncat\n' | grep -c '^cat$')" "1"
check "grep invert" "$(printf 'a\nb\n' | grep -v '^a$' | tr '\n' ' ')" "b "
check "grep word" "$(printf 'cat\nconcat\n' | grep -E '\bcat\b' | tr '\n' ' ')" "cat "

# sed
check "sed BRE backref" "$(echo 'ab-12' | sed 's/^\([a-z]*\)-\([0-9]*\)$/\2-\1/')" "12-ab"
check "sed ERE groups" "$(echo 'a1b22' | sed -E 's/([0-9]+)/[\1]/g')" "a[1]b[22]"
check "sed range" "$(printf 'a\nb\nc\n' | sed -n '2,3p' | tr '\n' ' ')" "b c "
check "sed delete" "$(printf 'a\nb\nc\n' | sed '/b/d' | tr '\n' ' ')" "a c "
check "sed plus" "$(echo 'aaa' | sed -E 's/a+/b/')" "b"
check "sed count" "$(echo 'aaa' | sed -E 's/a/b/2')" "aba"
check "sed \\d پشتیبانی نمی‌شود" "$(echo 'a1' | sed -E 's/\\d/#/')" "a1"

# awk
check "awk sum" "$(printf 'a 1\nb 22\n' | awk '{sum += $2} END {print sum}')" "23"
check "awk pattern" "$(printf 'cat\ndog\n' | awk '/^cat$/')" "cat"
check "awk gsub" "$(echo 'a1b2' | awk '{gsub(/[0-9]/, "#"); print}')" "a#b#"
check "awk substr" "$(echo 'abcdef' | awk '{print substr($0, 2, 3)}')" "bcd"
check "awk fields" "$(echo 'a,b,c' | awk -F',' '{print NF}')" "3"
check "awk match" "$(echo 'ab12' | awk '{if (match($0, /[0-9]+/)) print RSTART, RLENGTH}')" "3 2"
check "awk length" "$(echo 'abc' | awk '{print length($0)}')" "3"

echo "Bash $pass passed, $fail failed"
[ "$fail" -eq 0 ]
