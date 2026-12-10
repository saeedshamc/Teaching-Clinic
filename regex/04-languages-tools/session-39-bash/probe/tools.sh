#!/usr/bin/env bash
# جلسهٔ ۳۹: probe ابزارهای خط فرمان
set -u

echo "bash: $BASH_VERSION"
echo "grep: $(grep --version | head -1)"
echo "sed: $(sed --version | head -1)"
echo "awk: $(awk --version 2>/dev/null | head -1 || awk -W version 2>&1 | head -1)"
echo ""

echo "=== grep ==="
printf 'cat\ndog\nconcat\n' | grep -E '^(cat|dog)$'
echo "grep -o: $(printf 'a1b22\n' | grep -oE '[0-9]+' | tr '\n' ' ')"
echo "grep -c: $(printf 'a1b22\n' | grep -oE '[0-9]' | wc -l)"
echo "grep -P: $(printf 'ab\n' | grep -P '(?<=a)b' 2>&1 || echo 'پشتیبانی ندارد')"
echo "grep -i: $(printf 'Cat\n' | grep -i '^cat$')"
echo "grep -v: $(printf 'a\nb\n' | grep -v '^a$' | tr '\n' ' ')"
echo ""

echo "=== sed ==="
echo "BRE backref: $(echo 'ab-12' | sed 's/^\([a-z]*\)-\([0-9]*\)$/\2-\1/')"
echo "ERE: $(echo 'a1b22' | sed -E 's/([0-9]+)/[\1]/g')"
echo "address: $(printf 'a\nb\nc\n' | sed -n '2,3p' | tr '\n' ' ')"
echo "delete: $(printf 'a\nb\nc\n' | sed '/b/d' | tr '\n' ' ')"
echo "in-place dry run: $(echo 'x1' | sed -E 's/[0-9]/#/' )"
echo "sed +: $(echo 'aaa' | sed -E 's/a+/b/')"
echo "sed \\d: $(echo 'a1' | sed -E 's/\d/#/' 2>&1)"
echo ""

echo "=== awk ==="
echo "field: $(printf 'a 1\nb 22\n' | awk '{sum += $2} END {print sum}')"
echo "pattern: $(printf 'cat\ndog\n' | awk '/^cat$/')"
echo "sub: $(echo 'a1b2' | awk '{gsub(/[0-9]/, "#"); print}')"
echo "substr: $(echo 'abcdef' | awk '{print substr($0, 2, 3)}')"
echo "split: $(echo 'a,b,c' | awk -F',' '{print NF}')"
echo "match: $(echo 'ab12' | awk '{if (match($0, /[0-9]+/)) print RSTART, RLENGTH}')"
echo "length: $(echo 'abc' | awk '{print length($0)}')"
